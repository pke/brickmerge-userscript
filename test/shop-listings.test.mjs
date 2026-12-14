import { after, before, test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import puppeteer from "puppeteer"
import { installQuoteFixture } from "./listing-quote.mjs"
import browserOptions from "./browser.cjs"
import { classified } from "./catalog-cases.mjs"

const script = readFileSync(new URL("../brickmerge.user.js", import.meta.url), "utf8")
const badge = "[data-bm-listing]"
const matches = [...script.matchAll(/^\/\/ @match\s+(\S+)/gm)].map(([, pattern]) =>
  new RegExp("^" + pattern.replace(/[.?]/g, "\\$&").replaceAll("*", ".*") + "$"))
let browser
before(async () => { browser = await puppeteer.launch(await browserOptions(puppeteer)) })
after(async () => { await browser?.close() })

async function open(t, path, markup) {
  const page = await browser.newPage()
  t.after(() => page.close())
  page.setDefaultTimeout(4500)
  const url = "https://" + path
  assert.ok(matches.some(match => match.test(url)), url)
  const body = `<!doctype html><title>LEGO 10358</title>
    <style>body {font:12px sans-serif} h3,p {margin:0}</style><main>${markup}</main>`
  await page.setRequestInterception(true)
  page.on("request", req => req.isNavigationRequest()
    ? req.respond({ contentType: "text/html; charset=utf-8", body })
    : req.abort())
  await page.goto(url)
  await page.evaluate(installQuoteFixture)
  await page.evaluate(() => {
    window.requests = []
    window.GM_xmlhttpRequest = options => { requests.push(options) }
    window.reply = (index = 0, amount = "15.99") => requests[index].onload({ status: 200, responseText: quote(requests[index].url, amount) })
  })
  await page.addScriptTag({ content: script })
  return page
}

async function check(page, id, label = "Bestpreis:", count = 1, inLink = false) {
  await page.waitForFunction(() => requests.length)
  assert.deepEqual(await page.evaluate(() => requests.map(r => [r.url, r.anonymous])),
    [["https://brickmerge-userscript.hypermedia.rocks/lowest/" + id + "-1", true]])
  await page.evaluate(() => reply())
  await page.waitForSelector(badge)
  assert.deepEqual(await page.$$eval(badge, els => els.map(el =>
    [el.dataset.bmListing, el.textContent, !!el.closest("a")])),
    Array(count).fill([id + "-1", label + " 15,99 €", inLink]))
  assert.equal(await page.$("a [data-bm-listing] a, button [data-bm-listing] a"), null)
  assert.equal(await page.$(".brickmerge-price"), null)
}

test("SteineHelden validates brand, SKU, title and link, also after replacing a product", async t => {
  const card = (sku, name, brand = "LEGO") => `<div class="product-box" data-product-information='{"brand":"${brand}","sku":"${sku}"}'>
    <a class="product-name" href="/fahrzeug-42225/42225">${name} - 42225</a>
    <div class="product-price-wrapper"><span class="product-price">7,25 € <span class="list-price">9,99 €</span></span></div>
  </div>`
  const page = await open(t, "steinehelden.de/search?search=lego+technic",
    `<div class="cms-listing-row">${card("42225", "LEGO", "Other")}${card("42299", "LEGO")}
      ${card("42225", "LEGO Anschlusskabel")}${card("42225", "Gelbes Motorrad")}</div>`)
  await check(page, "42225")
  assert.equal(await page.$eval(badge, el => el.nextElementSibling.className), "product-price-wrapper")
  await page.evaluate(() => { document.querySelector(".product-box:last-child").dataset.productInformation = "{" })
  await page.waitForSelector(badge, { hidden: true })
})

test("JB ignores article packages, crossed-out prices and matches in internal article IDs", async t => {
  const card = (name, slug, extra = "", price = "49 €") => `<article class="cmp-product-thumb">${extra}
    <a class="thumb-title" href="/lego-${slug}/a-42248/">LEGO 42248 ${name}</a>
    <div class="prices"><del class="crossprice">UVP 59 €</del><div class="price">${price}</div></div></article>`
  const page = await open(t, "www.jb-spielwaren.de/lego-technic/",
    `<div class="product-list">${card("Auto", "42248", '<span class="badge-bundle">Artikelpaket</span>')}
    ${card("Ganze Box", "42248")}${card("Auto", "42249")}${card("Auto", "42248", "", "")}
    ${card("Ferrari F80 Auto", "42248")}</div>`)
  await check(page, "42248")
  assert.equal(await page.$eval(badge, el => el.nextElementSibling.className), "prices")
})

test("JB header search shares prices with the grid and drops a stale Doofinder result", async t => {
  const page = await open(t, "www.jb-spielwaren.de/suchergebnis/?query=lego",
    `<div id="page-body"><div class="product-list"><article class="cmp-product-thumb">
      <a class="thumb-title" href="/lego-42248-ferrari/a-42248/">LEGO 42248 Ferrari</a>
      <div class="prices"><div class="price">215,99 €</div></div></article></div></div>`)
  await check(page, "42248")
  await page.evaluate(() => {
    document.body.insertAdjacentHTML("beforeend", `<div class="dfd-results-grid">
      <div class="dfd-card dfd-card-type-products"><div class="dfd-card-title">LEGO 42248 Ferrari</div>
      <div class="dfd-card-row"><div class="dfd-card-pricing"><span class="dfd-card-price dfd-card-price--sale">215,99 €</span>
      <span class="dfd-card-price">269,99 €</span></div></div>
      <a class="dfd-card-link" href="/lego-42248-ferrari/a-42248">Mehr sehen</a></div></div>`)
  })
  const overlay = ".dfd-card " + badge
  await page.waitForSelector(overlay, { timeout: 1800 })
  assert.equal(await page.$eval(overlay, el => el.nextElementSibling.className), "dfd-card-row")
  await page.evaluate(() => { document.querySelector(".dfd-card-link").href = "/lego-42245/a-42245" })
  await page.waitForSelector(overlay, { hidden: true })
  assert.equal(await page.evaluate(() => requests.length), 1)
  assert.equal(await page.$$eval(badge, labels => labels.length), 1)
})

test("Toymi skips bundles, inserts a late result and reuses the price on a duplicate", async t => {
  const card = (name, href = "/LEGO-42233-Technic") => `<div class="productbox">
    <div class="productbox-title"><a href="${href}">${name}</a></div>
    <div class="productbox-price"><span>4,99 € *</span></div></div>`
  const page = await open(t, "www.toymi.eu/?qs=lego+technic", `<div id="product-list">
    ${card("[XMAS-Bundle] LEGO 42233")}${card("LEGO 42233 + 30718")}
    ${card("LEGO 42233", "https://example.org/LEGO-42233")}</div>`)
  await page.evaluate(html => document.querySelector("#product-list").insertAdjacentHTML("beforeend", html),
    card("LEGO® 42233 Technic").repeat(2))
  await check(page, "42233", "Bestpreis:", 2)
  await page.evaluate(() => { document.querySelector(".productbox:last-child .productbox-price span").firstChild.data = "–" })
  await page.waitForFunction(() => document.querySelectorAll("[data-bm-listing]").length === 1)
})

test("Kleinanzeigen compares only an unambiguous priced offer and labels the new price", async t => {
  const ad = (name, slug = "lego-42110", price = "65 € VB", adid = "3594269370") => `<article data-adid="${adid}">
    <h3><a href="/s-anzeige/${slug}/3594269370-23-42110">${name}</a></h3>
    <p>LEGO 10358</p><div class="flex"><p class="text-secondary">${price}</p></div></article>`
  const page = await open(t, "www.kleinanzeigen.de/s-spielzeug/lego-technic/k0c23",
    `<div id="srchrslt-adtable">${ad("Suche LEGO 42110")}${ad("LEGO 1234 42110 Teile", "lego-1234-42110")}${ad("LEGO 42110 nur OVP")}${ad("LEGO 42110 Bauanleitung")}
    ${ad("LEGO 42110 + 42126")}${ad("LEGO 42110", "lego-42110", "VB")}${ad("LEGO 42110", "lego-42126")}
    ${ad("LEGO 42110", "lego-42110", "30 €", "4242")}${ad("Gebraucht Lego Technic 42110")}</div>`)
  await check(page, "42110", "Neupreis:")
  await page.evaluate(() => document.querySelector("article:last-child").dataset.adid = "987")
  await page.waitForSelector(badge, { hidden: true })
})

test("Kleinanzeigen reuses a quote for duplicate ads and prices the next set separately", async t => {
  const page = await open(t, "www.kleinanzeigen.de/s-lego-technic/k0",
    `<div id="srchrslt-adtable">${classified(101, 42110)}${classified(102, 42110)}${classified(103, 42126)}</div>`)
  // Focus the first card so the pointer position cannot change request order.
  await page.focus("article a")
  await page.waitForFunction(() => requests.length === 1)
  await page.evaluate(() => reply(0, "11.99"))
  await page.waitForFunction(() => requests.length === 2, { timeout: 10000 })
  await page.evaluate(() => reply(1, "22.99"))
  await page.waitForFunction(() => document.querySelectorAll("[data-bm-listing]").length === 3)
  assert.deepEqual(await page.evaluate(() => requests.map(r => r.url)), [
    "https://brickmerge-userscript.hypermedia.rocks/lowest/42110-1", "https://brickmerge-userscript.hypermedia.rocks/lowest/42126-1",
  ])
  assert.deepEqual(await page.$$eval(badge, els => els.map(el => el.textContent)), [
    "Neupreis: 11,99 €", "Neupreis: 11,99 €", "Neupreis: 22,99 €",
  ])
})

for (const path of ["suche/lego/", "spielzeug/bausaetze/bausteine/?marke=lego&s=sets"]) {
  test("OTTO " + path + " waits for pricing data and validates brand and product link", async t => {
    const card = (brand, slug, product = "C1953082113", price = "<ofc-pricing-item-v1></ofc-pricing-item-v1>") => `<article data-qa="reptile-product-tile" data-product-id="${product}">
      <a data-link-type="tile" href="/p/ferrari-${slug}-lego-technic-897-st-C1953082113/"></a>
      <span class="reptile-product-brand">${brand}</span><span class="reptile-product-title">Ferrari FXX K (42212), LEGO Technic</span>
      <div class="reptile-pricing-item">${price}</div></article>`
    const page = await open(t, "www.otto.de/" + path,
      `<div id="reptile-search-result">${card("LEGO", "42212", "C1953082113", "<span>UVP 59,99 €</span>")}
      ${card("Other", "42212")}${card("LEGO", "42213")}
       ${card("LEGO", "42212", "C123")}${card("LEGO®", "42212").repeat(2)}</div>`)
    await page.evaluate(() => {
      for (const price of document.querySelectorAll("ofc-pricing-item-v1")) {
        price.attachShadow({ mode: "open" }).innerHTML = "<div>42,53 €</div>"
        price.innerHTML = '<div slot="pricing-data"><span>42,53 €</span><span>UVP 59,99 €</span></div>'
      }
    })
    await check(page, "42212", "Bestpreis:", 2)
    assert.equal(await page.$eval(badge, el => el.nextElementSibling.className), "reptile-pricing-item")
    await page.evaluate(() => { document.querySelector("article:last-child .reptile-product-brand").firstChild.data = "Other" })
    await page.waitForFunction(() => document.querySelectorAll("[data-bm-listing]").length === 1)
  })
}

const bookCard = number => `<li class="tm-produktliste__eintrag">
  <a class="tm-produkt-link" href="/shop/home/artikeldetails/A1076739557">LEGO Technic 42218 John Deere</a>
  <span class="tm-badges__badge">${number}</span><div class="tm-preis-wrapper">
  <span class="tm-preis-wrapper__verkaufspreis">7,89 €</span><s>9,99 €</s></div></li>`

for (const path of ["www.thalia.de/suche?sq=lego", "www.buecher.de/kategorie/lego-technic-10213/"]) {
  test(path + " verifies the displayed set number independently of the article ID", async t => {
    const page = await open(t, path, bookCard("42219") + bookCard("42218"))
    await check(page, "42218")
    await page.evaluate(() => { document.querySelector("li:last-child .tm-badges__badge").firstChild.data = "42200" })
    await page.waitForSelector(badge, { hidden: true })
  })
}

test("A bol.de fragment restores only the LEGO term on bücher.de, without replacing an existing query", async t => {
  const page = await open(t, "www.buecher.de/suche?sq=test#bol?sq=lego", "")
  assert.equal(new URL(page.url()).search, "?sq=test")
  await page.evaluate(() => history.replaceState(null, "", "/suche#bol?sq=lego%20technic&extra=test"))
  // The redirect can destroy the old document before addScriptTag returns a handle.
  await page.evaluateOnNewDocument(script)
  const moved = page.waitForResponse(response => response.url().includes("/suche?sq=lego+technic"))
  await page.evaluate(() => location.reload())
  await moved
  await page.waitForFunction(() => location.search === "?sq=lego+technic" && location.hash === "#bol")
  assert.equal(page.url(), "https://www.buecher.de/suche?sq=lego+technic#bol")
})

const alzaItem = `<div class="browsingitem"><a class="name" href="/spielzeug/lego-technic-42207-ferrari-d12707007.htm">LEGO® Technic 42207 Ferrari</a>
  <div class="price__price-box-wrapper"><span class="js-price-box__primary-price__value">142,94 €</span><s>178,90 €</s></div></div>`

for (const [path, grid, item] of [
  ["www.alza.de/search.htm?exps=lego%20422", 'id="boxes"', alzaItem],
  ["www.alza.at/spielzeug/lego-technic/18851176.htm", 'id="boxes"', alzaItem],
  ["www.proshop.de/?s=lego", 'id="products"', `<li class="site-productlist-item">
    <a class="site-product-link" href="/LEGO/LEGO-Technic-42207-Ferrari/1234567"><h2>LEGO Technic 42207 Ferrari</h2>Other 42170</a>
    <div class="price-container"><span class="site-currency-lg">140 €</span></div></li>`],
  ["www.toys-for-fun.com/de/catalogsearch/result/?q=lego", 'class="cs-grid-layout"', `<div class="cs-product-tile">
    <a class="cs-product-tile__thumbnail-link" href="/de/lego-ferrari-42207.html"></a>
    <div class="cs-product-tile__name-link">LEGO Ferrari 42207</div><div class="price-box">
    <span class="price-wrapper" id="product-price-20399"><span class="price">135 €</span></span></div></div>`],
  ["www.disneystore.de/marken/lego", 'id="product-grid"', `<div class="product__tile">
    <a class="product__tile_link" href="/lego-ferrari-42207-417167954419.html">LEGO Ferrari 42207</a>
    <div class="price"><span class="sales"><span class="value">149.99€</span></span></div></div>`],
  ["www.mueller.de/search/?q=lego", 'class="grid"', `<article class="abc_product-tile">
    <a href="/p/lego-technic-42207-ferrari-PPN3108291/"><span class="abc_product-tile__product-name">LEGO Technic 42207</span></a>
    <span data-testid="plp-currentPrice-label">144 €</span></article>`],
  ["www.galeria.de/marken/lego-r/technic", 'id="productList"', `<div data-testid="product">
    <a href="/produkt/lego-technic-42207-ferrari-5702017816296"><p class="productTitle">LEGO®</p><p class="productInfoLine">Technic - 42207</p></a>
    <div><div data-testid="crossed-price"><span data-testid="display-price">189,99 €</span></div>
    <span data-testid="display-price">129,99 €</span></div></div>`],
]) {
  test(path + " uses the offer and rejects conflicting product links", async t => {
    const page = await open(t, path, `<div ${grid}>${item.replace("42207", "42110")}${item}</div>`)
    await check(page, "42207", path.startsWith("www.alza.at/") ? "Bestpreis DE:" : "Bestpreis:")
    await page.evaluate(() => { [...document.links].filter(link => !link.closest("[data-bm-listing]")).at(-1).href = "https://example.com/lego-42207/" })
    await page.waitForSelector(badge, { hidden: true })
  })
}

test("Smyths reads a split amount and excludes the shop ID and crossed-out price", async t => {
  const item = (id, price) => `<a href="/de/de-de/spielzeug/lego/lego-technic/lego-${id}-auto/p/42242">
    <div data-test="card-title"><h2>LEGO Technic 42242 Auto</h2></div>
    <div><div><span class="text-price-lg">${price}</span><span>,99€</span></div><s>159 €</s></div></a>`
  const page = await open(t, "www.smythstoys.com/de/de-de/search?text=lego",
    `<div id="plp-content">${item("42241", "119")}${item("42242", "109")}</div>`)
  await check(page, "42242", "Bestpreis:", 1, true)
  await page.evaluate(() => { document.querySelector("#plp-content a:last-child").href = "/other" })
  await page.waitForSelector(badge, { hidden: true })
})

test("LEGO uses the official product link, waits for hydration and ignores other domains", async t => {
  const card = `<article data-test="product-leaf"><a data-test="product-leaf-image-link"
    id="product-link-42232" href="/de-de/product/koenigsegg-42232">Koenigsegg</a>
    <span>4104</span><div data-test="product-leaf-price-row"><span data-test="product-leaf-price">449,99 €</span></div></article>`
  const page = await open(t, "www.lego.com/de-de/search?q=technic",
    `<div data-test="product-listing">${card.replace("koenigsegg-42232", "koenigsegg-42201")}
    ${card.replace('href="/', 'href="https://example.com/')}</div>`)
  await page.evaluate(html => document.querySelector('[data-test="product-listing"]').insertAdjacentHTML("beforeend", html), card)
  await check(page, "42232")
  assert.equal(await page.$eval(badge, el => el.nextElementSibling.dataset.test), "product-leaf-price-row")
})

for (const category of [true, false]) {
  test("eBay " + (category ? "category" : "search") + " ignores auctions, parts and price ranges", async t => {
    const card = (name, price = "EUR 90,00", offer = "oder Preisvorschlag") => category ?
      `<div class="su-item-card"><a class="su-item-card__title" href="/itm/257896784363">${name}</a>
        <div><span class="su-item-card__price">${price}</span></div><div>${offer}</div></div>` :
      `<li class="s-card"><a class="s-card__link" href="/itm/257896784363"><div class="s-card__title">${name}</div></a>
        <div><span class="s-card__price">${price}</span></div><div>${offer}</div></li>`
    const page = await open(t, "www.ebay.de/" + (category ? "b/LEGO-Technic/123" : "sch/i.html?_nkw=lego"),
      card("LEGO 42110", "EUR 1,00", "2 Gebote") + card("LEGO 42110 nur OVP") +
      card("LEGO 42110 Bauanleitung") + card("LEGO 42110 nur der Karton") +
      card("LEGO 12345", "EUR 3,00 bis EUR 6,00") + card("LEGO 42110 42112") +
      card("LEGO Technic Mercedes-Benz Arocs 3245 42043 LKW Kran 2793 Teile"))
    await check(page, "42043", "Neupreis:")
  })
}

test("MyToys on OTTO waits for the retail price, even when an RRP is present", async t => {
  const page = await open(t, "www.otto.de/mytoys/", `<a class="reco_cinema__adslink" href="/p/welpe-43269-lego-C12345/">
    <div class="reco_cinema__brand">LEGO®</div><div class="reco_cinema__name">Welpe (43269)</div>
    <ofc-pricing-item-v1 data-testid="pricing_item" suggested-retail-price="13999" style="display:block;height:18px"></ofc-pricing-item-v1></a>`)
  await page.evaluate(() => document.querySelector("[data-testid]").setAttribute("retail-price", "9299"))
  await check(page, "43269", "Bestpreis:", 1, true)
  await page.evaluate(() => document.querySelector("[data-testid]").removeAttribute("retail-price"))
  await page.waitForSelector(badge, { hidden: true })
})
