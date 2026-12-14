import { after, before, test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import puppeteer from "puppeteer"
import { installQuoteFixture } from "./listing-quote.mjs"
import browserOptions from "./browser.cjs"

const script = readFileSync(new URL("../brickmerge.user.js", import.meta.url), "utf8")
const badge = "[data-bm-listing]"
const amount = '<div><span aria-hidden="true">17,99 €</span><span>17,99€</span></div>'
const card = (name, slug, marketplace = false, price = amount) => `
  <article data-test="mms-cofr-product-card">
    <a href="/de/product/_lego-${slug}-2973453.html">
      <h3 data-test="product-list-item-link${marketplace ? "_mp" : ""}">${name}</h3>
    </a>
    <div data-test="cofr-price mms-price">
      <div><div data-test="mms-strike-price-type-rrp"><span aria-hidden="true">27,99 €</span></div></div>
      ${price}
    </div>
  </article>`
const result = card("LEGO Technic 42210 2 Fast 2 Furious", "technic-42210-2-fast-2-furious")
const grid = html => '<div data-test="mms-search-srp-productlist">' + html + '</div>'

let browser
before(async () => { browser = await puppeteer.launch(await browserOptions(puppeteer)) })
after(async () => { await browser?.close() })

async function open(t, host, path, markup) {
  const page = await browser.newPage()
  page.setDefaultTimeout(4000)
  t.after(() => page.close())
  const url = "https://www." + host + ".de/de/" + path
  assert.ok([...script.matchAll(/^\/\/ @match\s+(\S+)\*$/gm)].some(([, prefix]) => url.startsWith(prefix)))
  const body = `<!doctype html><title>LEGO 10358</title>
    <style>h3 { font-size:14px; margin:0 }</style><main>${markup}</main>`
  await page.setRequestInterception(true)
  page.on("request", req => req.isNavigationRequest()
    ? req.respond({ contentType: "text/html; charset=utf-8", body })
    : req.abort())
  await page.goto(url)
  await page.evaluate(installQuoteFixture)
  await page.evaluate(() => {
    window.main = document.querySelector("main")
    window.requests = []
    window.GM_xmlhttpRequest = options => { requests.push(options) }
    window.reply = (index = 0) => requests[index].onload({ status: 200, responseText: quote(requests[index].url, "15.99") })
  })
  await page.addScriptTag({ content: script })
  return page
}

async function requested(page, id) {
  await page.waitForFunction(() => requests.length, { timeout: 3500 })
  assert.deepEqual(await page.evaluate(() => requests.map(r => [r.url, r.anonymous])),
    [["https://brickmerge-userscript.hypermedia.rocks/lowest/" + id, true]])
}

for (const host of ["mediamarkt", "saturn"]) {
  test(host + " search ignores RRP, non-LEGO, mixed sets, wrong links and recommendations", async t => {
    const skip = card("LEGO 42123", "42123", false, "") +
      card("LEGO 42123", "42124") + card("LEGO 42123 + 10358", "42123-10358") +
      card("LEGO 42123", "42123").replace("/de/product/", "https://example.org/de/product/") +
      card("LEGO 42123", "42123").replace("_lego-", "_other-") + card("Other 42123", "42123")
    const page = await open(t, host, "search.html?query=lego+auto", card("LEGO 10358", "10358") + grid(skip + result))
    await requested(page, "42210-1")
    await page.evaluate(() => reply())
    await page.waitForSelector(badge)
    assert.deepEqual(await page.$$eval(badge, els => els.map(el =>
      [el.textContent, el.nextElementSibling.dataset.test, !!el.closest("a")])),
      [["brickmerge 15,99 €", "cofr-price mms-price", false]])
  })

  test(host + " category supports marketplace cards, late prices, duplicates and changing links", async t => {
    const first = card("LEGO 42105 KATAMARAN Playset", "42105-katamaran", true, "")
    const page = await open(t, host, "category/lego-technic-4253.html", grid(first))
    await page.evaluate(amount => main.querySelector('[data-test~="cofr-price"]').insertAdjacentHTML("beforeend", amount), amount)
    await requested(page, "42105-1")
    await page.evaluate(() => reply())
    await page.waitForSelector(badge)
    await page.evaluate(() => {
      const first = main.querySelector("article")
      first.after(first.cloneNode(true))
    })
    await page.waitForFunction(() => document.querySelectorAll("[data-bm-listing]").length === 2)
    await page.evaluate(() => { main.querySelector("a").href = "/de/product/_lego-42199-test-2973453.html" })
    await page.waitForFunction(() => !document.querySelector("article").querySelector("[data-bm-listing]"))
    assert.deepEqual(await page.$$eval(badge, labels => labels.map(el => el.dataset.bmListing)), ["42105-1"])
    assert.equal(await page.evaluate(() => requests.length), 1)
  })
}

test("a list can become a product and return to the cached result in the same document", async t => {
  const page = await open(t, "saturn", "search.html?query=lego+auto", grid(result))
  await requested(page, "42210-1")
  await page.evaluate(() => reply())
  await page.waitForSelector(badge)
  await page.evaluate(() => {
    history.pushState(null, "", "/de/product/_lego-10311-orchidee-1234567.html")
    main.innerHTML = '<h1>LEGO Orchidee 10311</h1><div data-test="mms-pdp-offer-selection"><div data-test="mms-product-price">33 €</div></div>'
  })
  await page.waitForFunction(() => requests.length === 2)
  assert.equal(await page.evaluate(() => requests[1].url), "https://brickmerge-userscript.hypermedia.rocks/lowest/10311-1")
  await page.evaluate(markup => {
    history.pushState(null, "", "/de/category/lego-technic-7580.html")
    main.innerHTML = markup
    requests[1].onload({ status: 200, responseText: JSON.stringify({
      title: "Bestpreis",
      links: [{ rel: ["self"], title: "19,99 €", href: "https://www.brickmerge.de/10311-1_lego" }],
    }) })
  }, grid(result))
  await page.waitForSelector(badge, { timeout: 2000 })
  assert.equal(await page.$eval(badge, el => el.dataset.bmListing), "42210-1")
  assert.equal(await page.$(".brickmerge-price"), null)
  assert.equal(await page.evaluate(() => requests.length), 2)
})
