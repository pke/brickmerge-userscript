import { after, before, test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import puppeteer from "puppeteer"
import browserOptions from "./browser.cjs"

const script = readFileSync(new URL("../brickmerge.user.js", import.meta.url), "utf8")
test("the OpenUserJS header grants network access without requesting GM_info", () => {
  const grants = [...script.matchAll(/^\/\/ @grant\s+(\S+)/gm)].map(match => match[1])
  assert.ok(grants.includes("GM_xmlhttpRequest"))
  assert.ok(!grants.includes("GM_info"))
})

const url = "https://www.brickmerge.de/10358-1_lego-advanced-models-transformers-soundwave"
const html = `<link rel="canonical" href="${url}">
  <meta itemprop="mpn" content="10358">
  <meta itemprop="lowPrice" content="109.99"><meta itemprop="priceCurrency" content="EUR">
  <a href="#offerlist">bisheriger Bestpreis: <strong>87,99 &euro;</strong> vor 94 Tagen</a>
  <a href="#offerlist">30 Tage Bestpreis: <strong>109,99 &euro;</strong> heute!</a>`

let browser
before(async () => { browser = await puppeteer.launch(await browserOptions(puppeteer)) })
after(async () => { await browser?.close() })

async function lookup(t, responseText, { api = false, status = 200, number = "10358", smyths = false } = {}) {
  const page = await browser.newPage()
  t.after(() => page.close())
  const target = smyths
    ? '<div id="product-info"><div itemprop="price"></div></div>'
    : '<div id="corePrice_feature_div"></div>'
  await page.setRequestInterception(true)
  page.on("request", req => req.isNavigationRequest()
    ? req.respond({ contentType: "text/html", body: `<title>LEGO ${number}</title>${target}` })
    : req.abort())
  await page.goto(smyths ? "https://www.smythstoys.com/de/de-de/spielzeug/lego/test" : "https://www.amazon.de/dp/TEST")
  await page.evaluate(() => {
    window.GM_info = { script: { version: "1.28.1" } }
    window.urls = []
    window.GM_xmlhttpRequest = options => {
      window.urls.push(options.url)
      window.headers = options.headers
      window.respond = options.onload
    }
  })
  const code = api ? script : script.replace('const detailPriceSource = "api"', 'const detailPriceSource = "website"')
  await page.addScriptTag({ content: code })
  await page.evaluate((status, responseText) => window.respond({ status, responseText }), status, responseText)
  return page.evaluate(() => {
    const boxes = document.querySelectorAll(".brickmerge-price")
    return { urls: window.urls, headers: window.headers, count: boxes.length, text: boxes[0]?.innerText, href: boxes[0]?.querySelector("a")?.href }
  })
}

test("website mode displays the current offer separately from historical lows", async t => {
  const result = await lookup(t, html)
  assert.deepEqual(result.urls, ["https://www.brickmerge.de/10358-1"])
  assert.equal(result.count, 1)
  assert.match(result.text, /Bestpreis: 109,99\s€/)
  assert.equal(result.href, url)
})

test("Smyths product pages use the same single brickmerge lookup", async t => {
  const result = await lookup(t, html, { smyths: true })
  assert.deepEqual(result.urls, ["https://www.brickmerge.de/10358-1"])
  assert.match(result.text, /109,99\s€/)
  assert.equal(result.href, url)
})

test("a matching record low is labelled and an existing variant is preserved", async t => {
  const record = html.replace("87,99", "109,99").replaceAll("10358-1", "10358-2")
  const result = await lookup(t, record, { number: "10358-2" })
  assert.deepEqual(result.urls, ["https://www.brickmerge.de/10358-2"])
  assert.match(result.text, /ALL-TIME-BESTPREIS: 109,99\s€/)
})

for (const [name, body, status] of [
  ["a challenge", "<title>Just a moment...</title>", 403],
  ["an unrelated product", html.replaceAll("10358", "10359"), 200],
  ["a missing offer", html.replace("109.99", ""), 200],
  ["a missing product", "Not found", 404]
]) {
  test(name + " replaces loading with a direct link and no price", async t => {
    const result = await lookup(t, body, { status })
    assert.equal(result.count, 1)
    assert.doesNotMatch(result.text, /geladen|€|NaN/)
    assert.equal(result.href, "https://www.brickmerge.de/10358-1")
  })
}

test("the default API request identifies the userscript version and sends no token", async t => {
  const links = [{ rel: ["self"], title: "99,99 €", href: url }]
  const result = await lookup(t, JSON.stringify({ title: "Bestpreis", links }), { api: true })
  assert.deepEqual(result.urls, ["https://brickmerge-userscript.hypermedia.rocks/lowest/10358-1"])
  assert.deepEqual(result.headers, { "User-Agent": "BrickMergeUserScript/1.28.1" })
  assert.match(result.text, /Bestpreis: 99,99\s€/)
  assert.equal(result.href, url)
})

test("a problem response from the API leaves a usable product link", async t => {
  const result = await lookup(t, '{"title":"Error","status":404}', { api: true, status: 404 })
  assert.equal(result.href, "https://www.brickmerge.de/10358-1")
  assert.doesNotMatch(result.text, /geladen|€/)
})
