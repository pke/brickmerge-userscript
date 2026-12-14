import { after, before, test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import puppeteer from "puppeteer"
import { catalogCases, googlePaths, product, jtl, offers, shopify, googleOffer } from "./catalog-cases.mjs"
import { installQuoteFixture } from "./listing-quote.mjs"
import browserOptions from "./browser.cjs"

const script = readFileSync(new URL("../brickmerge.user.js", import.meta.url), "utf8")
const patterns = [...script.matchAll(/^\/\/ @match\s+(\S+)/gm)].map(([, pattern]) =>
  new RegExp("^" + pattern.replace(/[.?]/g, "\\$&").replaceAll("*", ".*") + "$"))
const badge = "[data-bm-listing]"
let browser
before(async () => { browser = await puppeteer.launch(await browserOptions(puppeteer)) })
after(async () => { await browser?.close() })

async function open(t, path, markup, detail = "") {
  const page = await browser.newPage()
  t.after(() => page.close())
  const url = "https://" + path
  assert.ok(patterns.some(pattern => pattern.test(url)), "No @match for " + url)
  const html = `<!doctype html><meta charset="UTF-8"><style>img{width:120px;height:40px} article,a{display:block}</style><main>${markup}</main>`
  await page.setRequestInterception(true)
  page.on("request", r => r.isNavigationRequest() ? r.respond({contentType:"text/html", body:html}) : r.abort())
  await page.goto(url)
  await page.evaluate(installQuoteFixture)
  await page.evaluate(detail => {
    window.lookups = []
    window.reads = []
    window.fetch = async (url, options) => {
      reads.push([String(url), options?.credentials, options?.referrerPolicy])
      return new Response(detail, { headers: { "Content-Type": "text/html" } })
    }
    window.GM_xmlhttpRequest = options => {
      lookups.push([options.method, options.url, options.anonymous])
      options.onload({status:200, responseText: quote(options.url, "299.99")})
    }
  },detail)
  await page.addScriptTag({ content:script })
  return page
}

async function check(page, count=1) {
  await page.waitForFunction(count => document.querySelectorAll("[data-bm-listing]").length >= count,
    {timeout:2200},count)
  assert.deepEqual(await page.evaluate(() => lookups), [["GET","https://brickmerge-userscript.hypermedia.rocks/lowest/42172-1",true]])
  assert.equal(await page.$$eval(badge, els=>els.length), count)
  assert.equal(await page.$(".brickmerge-price"), null)
}

for (const [path,markup] of catalogCases) test(path+" associates the actual model and price",async t=>{
  const page=await open(t,path,markup)
  await check(page)
})

const google = `<div class="tF2Cxc"><a href="https://shop.example/lego-42172"><h3>${product}</h3></a></div>`
test("Google deduplicates organic, Shopping, carousel, sponsored and image cards, and ignores accessories",async t=>{
  const page=await open(t,googlePaths[0],`<div id="search">${google}
    ${googleOffer("299,99 €")}
    <div class="UC8ZCe"><div class="gkQHve">${product}</div><span>€295.00</span></div>
    <div data-offer-id="12345"><div role="heading">${product}</div><span class="VbBaOe">€309.99</span><span>+€4.95 shipping</span></div>
    <div class="ivg-i" data-docid="test"><img alt="McLaren P1 42172 | LEGO® DE"></div>
    ${google.replace(product,"Lichtset für LEGO 42172")}${google.replace(product,"LEGO 42172 + 42173")}
    ${google.replace(product,"LEGO 42172").replace("lego-42172","lego-42174")}</div>`)
  await check(page,5)
  const text=await page.$$eval(badge,els=>els.map(e=>e.textContent))
  assert.match(text[1],/gleicher Preis/)
  assert.equal(await page.$$eval(badge, els => els[1].querySelector("small")?.textContent), "gleicher Preis")
  assert.match(text[2],/4,99.*unter/)
  assert.match(text[3],/10,00/)
  assert.deepEqual(await page.evaluate(()=>reads),[])
  assert.equal(await page.$$eval("[data-bm-summary]",els=>els.length),1)
})

test("Google keeps both the card and the summary after the reuse window closes", async t => {
  const page = await open(t, googlePaths[0], `<div id="search">${google}</div>`)
  await page.evaluate(() => {
    const schedule = window.setTimeout
    window.expired = new Promise(resolve => {
      window.setTimeout = (fn, delay) => delay > 29000
        ? schedule(() => { fn(); schedule(resolve, 10) }, 100)
        : schedule(fn, delay)
    })
  })
  await check(page)
  await page.evaluate(() => window.expired)
  assert.equal(await page.$$eval("[data-bm-summary], [data-bm-listing]", els => els.length), 2)
  assert.equal(await page.evaluate(() => lookups.length), 1)
})

test("Google never uses a bare query or an unrelated result as a set ID",async t=>{
  const page=await open(t,"www.google.com/search?q=PLZ+42172",google)
  await new Promise(resolve=>setTimeout(resolve,480))
  assert.deepEqual(await page.evaluate(()=>[lookups,reads]),[[],[]])
})

test("Google reprices recycled offers without another lookup and ignores an ambiguous price range", async t=>{
  const page=await open(t,googlePaths[1],
    `<div data-offer-id="12345"><div role="heading">${product}</div><span class="VbBaOe">299,99 €</span></div>`)
  await check(page)
  await page.$eval(".VbBaOe",e=>e.firstChild.data="279,99 €")
  await page.waitForFunction(()=>document.querySelector("[data-bm-listing]")?.textContent.includes("20,00"),{timeout:1700})
  await page.$eval(".VbBaOe",e=>e.firstChild.data="279,99 € bis 345,00 €")
  await page.waitForFunction(()=>!document.querySelector("[data-bm-listing]")?.textContent.includes("unter"),{timeout:1600})
  assert.equal(await page.evaluate(()=>lookups.length),1)
})

test("Elbbricks resolves only visible numberless items once and uses the manufacturer's MPN",async t=>{
  const item=jtl.replace("lego-42172-p1","LEGO-Technic-McLaren").replace("42172 ","")
  const page=await open(t,"elbbricks.com/Technic",item+item+'<div style="height:1200px"></div>'+item.replace("McLaren","Other"),
    '<title>LEGO 42172, 300 €</title><span itemprop="mpn">42172</span>')
  await check(page,2)
  assert.deepEqual(await page.evaluate(()=>reads),[["https://elbbricks.com/LEGO-Technic-McLaren","omit","no-referrer"]])
})

test("Older sets require corroboration and merchant, year and piece numbers stay local", async t => {
  const tile = (name, slug) => offers.replace(product, name).replace("lego-42172-p1", slug)
  const page = await open(t, "www.ideeundspiel.com/suche/?q=lego",
    tile("LEGO® City 7738 Helikopter", "lego-city-7738-helikopter") +
    tile("LEGO® City 8888 Polizei", "lego-city-12345") +
    tile("LEGO® Technic 12000 Teile", "lego-technic-12000-teile") +
    tile("LEGO® Technic 1966 Ford", "lego-technic-1966-ford") +
    tile("LEGO® City 42172 und 42173", "lego-42172-42173") +
    tile("LEGO® Technic mit Zubehör für 42172", "lego-42172-zubehor"))
  await page.waitForSelector(badge, { timeout: 1800 })
  assert.deepEqual(await page.$$eval(badge, els => els.map(e => e.dataset.bmListing)), ["7738-1"])
  assert.deepEqual(await page.evaluate(() => lookups), [["GET","https://brickmerge-userscript.hypermedia.rocks/lowest/7738-1",true]])
})

test("The visible WooCommerce sale price wins over a crossed out RRP even with aria-hidden", async t => {
  const page = await open(t,"bausteinstore.de/lego-technic/",`<li class="product">
    <div class="woocommerce-loop-product__title"><a href="/lego-42172/">${product}</a></div>
    <span class="price"><del aria-hidden="true"><bdi>449,99 €</bdi></del>
    <ins aria-hidden="true"><bdi>279,99 €</bdi></ins></span></li>`)
  await check(page)
  assert.match(await page.$eval(badge, el => el.textContent), /20,00.*unter/)
})

test("A Shopify discount percentage does not hide the sale amount", async t => {
  const page = await open(t,"collector-expert.de/search?q=lego",shopify.replace("329,99 €",
    '329,99 € <span class="discount-amount">(-22%)</span>'))
  await check(page)
  assert.match(await page.$eval(badge, el => el.textContent), /30,00.*über/)
})

test("Google suppresses stale offers after a query change and ignores an unrelated card", async t => {
  const page = await open(t,googlePaths[2],google + google.replace(product,"Postleitzahl 42172"))
  await check(page)
  await page.evaluate(() => history.pushState(null, "", "/search?q=PLZ+42172"))
  await page.waitForFunction(() => !document.querySelector("[data-bm-listing], [data-bm-summary]"), {timeout: 1400})
  assert.equal(await page.evaluate(() => lookups.length),1)
})

test("A numberless card cannot request an arbitrary shop URL or reuse a seller SKU as MPN", async t => {
  const item = jtl.replace("42172 ","")
  const page = await open(t,"elbbricks.com/Technic",
    item.replace("/lego-42172-p1","/checkout/delete/42172") +
    item.replace("/lego-42172-p1","https://example.org/LEGO-McLaren") +
    item.replace("/lego-42172-p1","/LEGO-McLaren?track=12345#sku"),
    '<span itemprop="sku">42172</span><span itemprop="mpn">42173</span><span itemprop="mpn">42174</span>')
  await new Promise(resolve => setTimeout(resolve, 750))
  assert.deepEqual(await page.evaluate(() => reads), [["https://elbbricks.com/LEGO-McLaren","omit","no-referrer"]])
  assert.deepEqual(await page.evaluate(() => lookups),[])
})

test("Galaxus uses the explicit product number, even with separate elements for EUR and amount", async t => {
  const page = await open(t, "www.galaxus.de/de/search?q=lego", `<article>
    <a title="LEGO McLaren (3893 Teile, LEGO Technic)" href="/de/s5/product/lego-mclaren-3893-teile-lego-66332225"></a>
    <span><span>EUR</span> <span>329,99</span></span><span>EUR9,12/100Teile</span></article>`,
    '<table><tr><td>Artikelnummer</td><td>12345</td></tr><tr><td>LEGO Produktnummer</td><td>42172</td></tr></table>')
  await check(page)
  assert.equal(await page.evaluate(() => reads.length), 1)
})

test("Shopping accepts the product's own overlay but does not pierce a dialog", async t => {
  const item = `<div class="MUWJ8c" style="position:relative">
    <div class="UC8ZCe"><div class="gkQHve">${product}</div><span class="lmQWe">€299.99</span></div>
    <div class="njFjte" role="button" aria-label="${product}. Current price: €299.99" style="position:absolute;inset:0"></div>
  </div>`
  const page = await open(t, googlePaths[1], item + item.replace("njFjte", "blocking-dialog"))
  await check(page)
  assert.match(await page.$eval(badge, el => el.textContent), /Bestpreis/)
})

test("Image labels stay inside the image and the summary spans the results grid", async t => {
  const page = await open(t, "www.google.com/search?udm=2&q=lego+42172", `<div id="rcnt" style="display:grid;grid-template-columns:30px 1fr">
    <div role="main" style="display:contents"><div class="ivg-i" data-docid="p" style="grid-column:2">
    <div style="width:220px;height:110px"><img style="width:220px;height:110px" alt="${product}"></div>
    <div class="Q6A6Dc">${product}</div></div></div></div>`)
  await check(page)
  const metrics = await page.evaluate(() => {
    const rect = selector => document.querySelector(selector).getBoundingClientRect()
    return [rect("[data-bm-listing]").bottom <= rect(".ivg-i img").bottom,
      rect("[data-bm-summary]").width >= 180, rect(".Q6A6Dc").top >= rect(".ivg-i img").bottom]
  })
  assert.deepEqual(metrics, [true, true, true])
})

test("Shopping accepts a separate twin click target only for the matching product", async t => {
  const tile = (name, overlay) => `<div style="position:relative">
    <div class="MUWJ8c"><div class="UC8ZCe"><div class="gkQHve">${name}</div><span class="lmQWe">€280.00</span></div></div>
    <div class="UC8ZCe"><div class="njFjte" role="button" aria-label="${overlay}. Current price: €280.00" style="position:absolute;inset:0"></div></div>
  </div>`
  const page = await open(t, googlePaths[1], tile(product, product) +
    tile(product, "LEGO Technic 42173") + tile(product + " Wall Frame", product + " Wall Frame"))
  await check(page)
  assert.match(await page.$eval(badge, el => el.textContent), /19,99.*unter/)
})

test("Galaxus accepts an unambiguous product description when the specifications are lazy-loaded", async t => {
  const page = await open(t,"www.galaxus.de/de/search?q=lego", `<article>
    <a title="LEGO McLaren (3893 Teile, LEGO Technic)" href="/de/s5/product/lego-mclaren-3893-teile-lego-66332225"></a>
    <span>EUR329,99</span></article>`,
    '<meta name="description" content="Der LEGO Technic 42172 McLaren ist ein Modell mit 3893 Teilen.">')
  await check(page)
})

test("Galaxus ignores another set mentioned later in an unrelated description", async t => {
  const page = await open(t,"www.galaxus.de/de/search?q=lego", `<article>
    <a title="LEGO McLaren" href="/de/s5/product/lego-mclaren-66332225"></a>
    <span>EUR329,99</span></article>`,
    '<meta name="description" content="Auch als Erweiterung passend zu LEGO Technic 42172.">')
  await page.waitForFunction(() => reads.length === 1, {timeout: 1500})
  await new Promise(resolve => setTimeout(resolve, 450))
  assert.deepEqual(await page.evaluate(() => lookups), [])
})

test("Coolblue uses the named product link and price paragraph, not the image link or RRP", async t => {
  const page = await open(t, "www.coolblue.de/lego/lego-technic", `<li>
    <a href="/produkt/972693/lego-mclaren-42172.html"><img alt="${product}"></a>
    <a href="/produkt/972693/lego-mclaren-42172.html">${product}</a>
    <span>UVP</span><span>€ 449,99</span><p><span>€  299,99</span></p></li>`)
  await check(page)
  assert.match(await page.$eval(badge, el => el.textContent), /Bestpreis/)
})
