import { after, before, test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import puppeteer from "puppeteer"
import { installQuoteFixture } from "./listing-quote.mjs"
import browserOptions from "./browser.cjs"

const script = readFileSync(new URL("../brickmerge.user.js", import.meta.url), "utf8")
const badge = "[data-bm-listing]"
const asin = "B0FPXFKGQR"
const price = `<span class="a-price" data-a-color="base"><span class="a-offscreen">39,99 €</span></span>`
const card = (name, offer = price, product = asin) => `
  <div data-component-type="s-search-result" data-asin="${product}">
    <div data-cy="title-recipe"><a href="/product/dp/${product}/ref=test"><h2><span>${name}</span></h2></a></div>
    <div data-cy="price-recipe"><a href="/dp/${product}">${offer}<span class="a-price a-text-price">64,99 €</span></a></div>
  </div>`

let browser
before(async () => { browser = await puppeteer.launch(await browserOptions(puppeteer)) })
after(async () => { await browser?.close() })

async function open(t, markup, path = "/s?k=lego+technic", domain = "de") {
  const page = await browser.newPage()
  t.after(() => page.close())
  const url = "https://www.amazon." + domain + path
  const body = `<!doctype html><title>LEGO 10358</title>
    <style>h2 { font-size:14px; margin:0 } .a-price { display:inline-block }</style>
    <main id="search"><div class="s-main-slot">${markup}</div></main>`
  await page.setRequestInterception(true)
  page.on("request", req => req.isNavigationRequest()
    ? req.respond({ contentType: "text/html; charset=utf-8", body })
    : req.abort())
  await page.goto(url)
  await page.evaluate(installQuoteFixture)
  await page.evaluate(() => {
    window.grid = document.querySelector(".s-main-slot")
    window.requests = []
    window.GM_xmlhttpRequest = options => { requests.push(options) }
    window.reply = () => requests[0].onload({ status: 200, responseText: quote(requests[0].url, "43.55") })
  })
  await page.addScriptTag({ content: script })
  return page
}

async function requested(page, id) {
  await page.waitForFunction(() => requests.length, { timeout: 3500 })
  assert.deepEqual(await page.evaluate(() => requests.map(r => [r.url, r.anonymous])),
    [["https://brickmerge-userscript.hypermedia.rocks/lowest/" + id, true]])
}

test("Amazon.de search paths are enabled and identical sets share the comparison outside the price link", async t => {
  for (const path of ["/s?*", "/s/*"]) assert.ok(script.includes("@match          https://www.amazon.de" + path))
  const ford = "LEGO Technic 1966 Ford GT40 MKII Rennwagen 42223"
  const page = await open(t, card(ford) + card("LEGO 42223 Technic, 1234 Teile", price, "B012345678"))
  await requested(page, "42223-1")
  await page.evaluate(() => reply())
  await page.waitForFunction(() => document.querySelectorAll("[data-bm-listing]").length === 2)
  assert.deepEqual(await page.$$eval(badge, labels => labels.map(el =>
    [el.dataset.bmListing, el.textContent, el.previousElementSibling.tagName, !!el.closest("a")])),
    Array(2).fill(["42223-1", "Bestpreis: 43,55 €", "A", false]))
  assert.equal(await page.evaluate(() => requests.length), 1)
})

test("three-digit prices fit on one line in the Amazon four-column grid", async t => {
  const page = await open(t, '<div style="width:230px">' + card("LEGO 42172") + '</div>')
  await requested(page, "42172-1")
  await page.evaluate(() => requests[0].onload({status: 200, responseText: quote(requests[0].url, "293.98")}))
  await page.waitForSelector(badge)
  const metrics = await page.$eval(badge, el => {
    const rect = el.getBoundingClientRect()
    const price = el.querySelector("a").getBoundingClientRect()
    const logo = el.querySelector("img").getBoundingClientRect()
    return [rect.width <= 230, price.right <= rect.right, price.top < logo.bottom && price.bottom > logo.top]
  })
  assert.deepEqual(metrics, [true, true, true])
})

test("narrow results show the detail banner, logo and linked price without clipping either theme", async t => {
  const page = await open(t, '<div style="width:160px">' + card("LEGO 42223") + '</div>')
  await requested(page, "42223-1")
  await page.evaluate(() => reply())
  await page.waitForSelector(badge)
  for (const value of ["light", "dark"]) {
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value }])
    const result = await page.$eval(badge, el => {
      const css = getComputedStyle(el)
      const image = el.querySelector("img")
      const link = el.querySelector("a")
      return [css.backgroundColor, css.color, css.fontSize, image?.src.endsWith("/brickmerge.svg"),
        link?.href, link?.textContent, el.scrollWidth <= el.clientWidth, el.clientWidth <= 160]
    })
    assert.deepEqual(result, ["rgb(187, 0, 0)", "rgb(255, 255, 255)", "14px", true,
      "https://www.brickmerge.de/42223-1", "43,55 €", true, true])
  }
})

test("Amazon skips accessories, ambiguous IDs, carousels, mismatched links and reference prices", async t => {
  const other = [
    card("Light kit für LEGO 10358"), card("LEGO Leuchtsteine (54930) - Ersatzteile"),
    card("LEGO Technic 1966 Ford GT40"), card("LEGO 12345 Teile"), card("LEGO 42223 und 10358"),
    card("LEGO 10358 Bundle"), card("LEGO 10358", ""), card("LEGO 10358", price, ""),
    card("LEGO 10358").replace("s-search-result", "s-carousel"),
    card("LEGO 10358").replace('href="/dp/' + asin, 'href="/dp/B012345678'),
    card("LEGO 10358", price.replace("base", "secondary")),
  ].join("")
  const page = await open(t, other + card("LEGO® Icons Ferrari F2004 und Michael Schumacher 11375-2"), "/s/ref=nb_sb_noss?field-keywords=lego")
  await requested(page, "11375-2")
  await page.evaluate(() => reply())
  await page.waitForSelector(badge)
  assert.equal(await page.$$eval(badge, els => els.length), 1)
})

test("Amazon observes late offers and removes a comparison when the ASIN or title changes", async t => {
  const page = await open(t, card("LEGO Botanicals Wildblumenstrauß 10313", ""))
  await page.evaluate(price => grid.querySelector(".a-text-price").insertAdjacentHTML("beforebegin", price), price)
  await requested(page, "10313-1")
  await page.evaluate(() => reply())
  await page.waitForSelector(badge)
  await page.evaluate(() => { grid.firstElementChild.dataset.asin = "B012345678" })
  await page.waitForSelector(badge, { hidden: true })
  await page.evaluate(asin => { grid.firstElementChild.dataset.asin = asin }, asin)
  await page.waitForSelector(badge)
  await page.evaluate(() => { grid.querySelector("h2 span").firstChild.data = "Vitrine für LEGO 10313" })
  await page.waitForSelector(badge, { hidden: true })
  assert.equal(await page.evaluate(() => requests.length), 1)
})

test("Amazon never attaches an outstanding response to a replacement result and reuses it on return", async t => {
  const first = card("LEGO Technic BMW M4 GT3 EVO Rennwagen 42226")
  const page = await open(t, first)
  await requested(page, "42226-1")
  await page.evaluate(next => {
    document.querySelector("#search").outerHTML = '<main id="search">' + next + '</main>'
    reply()
  }, card("LEGO Botanicals Wildblumenstrauß 10313", price, "B012345678"))
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  assert.equal(await page.$(badge), null)
  await page.evaluate(first => { document.querySelector("#search").innerHTML = first }, first)
  await page.waitForSelector(badge, { timeout: 2000 })
  assert.equal(await page.$eval(badge, el => el.dataset.bmListing), "42226-1")
  assert.equal(await page.evaluate(() => requests.length), 1)
})

for (const [domain, path, title, accessory] of [
  ["fr", "/s?k=lego+technic", "LEGO Technic La voiture de course 1966 Ford GT40 MKII 42223, 12345 pièces", "LEGO 42210 Kit éclairage"],
  ["es", "/s?i=toys&rh=p_89%3ALEGO", "LEGO Technic Coche de Carreras Ford GT40 MKII de 1966 - 42223, 12345 piezas", "LEGO 42210 Kit de luces"],
]) {
  test("Amazon." + domain + " shows the German reference price and skips local accessories and piece counts", async t => {
    for (const pattern of ["/s", "/s?*", "/s/*"]) {
      assert.ok(script.split("\n").includes("// @match          https://www.amazon." + domain + pattern))
    }
    const page = await open(t, card(accessory) + card(title), path, domain)
    await requested(page, "42223-1")
    await page.evaluate(() => reply())
    await page.waitForSelector(badge)
    assert.deepEqual(await page.$$eval(badge, labels => labels.map(el =>
      [el.textContent, el.parentElement.parentElement === grid.lastElementChild, !!el.closest("a")])),
      [["Bestpreis DE: 43,55 €", true, false]])
  })
}

for (const domain of ["de", "fr", "es"]) {
  test("Amazon." + domain + " joins a separate English LEGO heading only to its own linked product", async t => {
    const split = name => card(name).replace('<div data-cy="title-recipe">',
      '<div data-cy="title-recipe"><div><h2><span>LEGO</span></h2></div>')
    const page = await open(t,
      split("Technic 42223").replace("/product/dp/" + asin, "/product/dp/B012345678") +
      split("Light Kit 10358") + split("Technic 42210 and 42229") +
      split("Technic 42229").replace(">LEGO<", ">Other<") +
      split("Technic 2 Fast 2 Furious Nissan Skyline GT-R (R34) Speedster 42210"),
      "/s?k=lego+technic", domain)
    await requested(page, "42210-1")
    await page.evaluate(() => reply())
    await page.waitForSelector(badge)
    assert.equal(await page.$$eval(badge, els => els.length), 1)
    await page.evaluate(() => { grid.lastElementChild.querySelector("h2 span").firstChild.data = "Other" })
    await page.waitForSelector(badge, { hidden: true })
  })
}
