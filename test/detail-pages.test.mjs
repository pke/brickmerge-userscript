import { after, before, test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import puppeteer from "puppeteer"
import { catalogCases, googlePaths } from "./catalog-cases.mjs"
import browserOptions from "./browser.cjs"

const script = readFileSync(new URL("../brickmerge.user.js", import.meta.url), "utf8")
const patterns = [...script.matchAll(/^\/\/ @match\s+(\S+)/gm)].map(match => match[1])
const matches = url => patterns.some(pattern =>
  new RegExp("^" + pattern.replaceAll(".", "\\.").replaceAll("*", ".*") + "$").test(url))

// Reduced product markup. data-anchor marks the main shop price below the comparison.
const amazon = '<div id="rightCol"><div id="corePrice_feature_div">49 €</div></div><div id="centerCol"><div hidden id="corePriceDisplay_desktop_feature_div">45 €</div><div data-anchor id="corePriceDisplay_desktop_feature_div">49 €</div></div>'
const alza = '<div class="price-detail"><div data-anchor class="price-detail__row"><div data-testid="price-primary">39 €</div></div><div class="price-detail__row">ohne MwSt.</div></div>'
const mms = '<div data-test="mms-pdp-offer-selection"><div data-anchor data-test="mms-product-price">49 €</div><button>Kaufen</button></div>'
const thalia = '<artikel-preis><section data-anchor class="artikel-preis-wrapper"><div class="preis"><p data-test="artikelpreis">44 €</p></div></section></artikel-preis>'
const disney = '<div class="product-detail__content-summary"><div data-anchor class="prices">39 €</div></div><div class="prices">12 €</div>'
const lego = id => `<div data-test="sticky-footer-add-to-bag"><span data-test="product-price-display-price">49 €</span></div>
  <div data-test="product-overview-div"><span data-test="item-value">#${id}</span><h1>Orchidee</h1>
    <div class="ProductOverview_priceAvailabilityWrapper__new"><div data-anchor class="ProductPrice_wrapper__123"><span data-test="product-price-display-price">49 €</span></div>
    <span data-test="product-overview-availability">Jetzt verfügbar</span></div></div>
  <div data-test="product-leaf-price">19 €</div>`
const cases = [
  ["www.alternate.de/LEGO/10311-Orchidee/html/product/1818749", '<div id="product-top-right"><div id="tle-details-price-section" data-anchor><span class="price">39 €</span></div></div>'],
  ["www.amazon.de/dp/B0BV7BMPVS", amazon],
  ["www.amazon.fr/LEGO-Orchidee/dp/TEST", amazon],
  ["www.amazon.es/gp/product/TEST", amazon],
  ["www.alza.at/spielzeug/lego-creator-10311-orchidee-d7390308.htm", alza],
  ["www.alza.de/spielzeug/lego-creator-10311-orchidee-d7390308.htm", alza],
  ["www.thalia.de/shop/home/artikeldetails/A1062255737", thalia, "Orchidee"],
  ["www.bol.de/shop/home/artikeldetails/A1062255737", thalia, "Orchidee"],
  ["www.buecher.de/shop/home/artikeldetails/A1062255737#bol", thalia, "Orchidee"],
  ["www.ebay.de/itm/407166781743", '<div class="x-bin-price" data-anchor><div class="x-price-primary">49 €</div><div class="x-vat-info">(inkl. MwSt.)</div></div>'],
  ["www.ebay.de/itm/167931372380", '<div class="x-item-condensed-card__content"><div class="x-item-condensed-card__banner">VERKAUFT</div><div class="x-item-condensed-card__price" data-anchor>30,99 €</div></div>'],
  ["www.galeria.de/produkt/lego-lego-icons-10311-orchidee-5702017224336", '<div data-testid="productDetails"><div data-anchor><span class="productPrice pdpProductPrice" data-testid="display-price">39 €</span><span class="crossed">49 €</span></div></div>'],
  ["www.jb-spielwaren.de/lego-10311-orchidee/a-10311/", '<div class="widget-item-price" data-anchor><span class="price h1">39 €</span></div><div class="widget-availability"></div>'],
  ["www.kleinanzeigen.de/s-anzeige/lego-botanicals-orchidee-10311/3513386412-23-2127", '<div id="viewad-main-info"><div data-anchor class="boxedarticle--flex--container"><h2 id="viewad-price">39 €</h2></div></div>'],
  ["www.lego.com/de-de/product/orchid-10311", lego("10311"), "Orchidee 10311 | LEGO"],
  ["www.mediamarkt.de/de/product/_lego-10311-orchidee.html", mms],
  ["www.saturn.de/de/product/_lego-10311-orchidee.html", mms],
  ["www.mueller.de/p/lego-10311-orchidee/", '<section class="abc_product-info__price-box" data-anchor><span data-testid="pdp-currentPrice-label">44 €</span></section><div class="sticky"><span data-testid="pdp-currentPrice-label">44 €</span></div>'],
  ["www.otto.de/p/orchidee-10311-lego-botanicals-konstruktionsspielsteine-608-st-made-in-europe-C1512264359/", '<div class="pdp_price"><div data-anchor class="pdp_price__price-and-vat"><div class="pdp_price__price">39 €</div></div></div>'],
  ["www.proshop.de/LEGO/LEGO-10311/123", '<div id="site-product-price-stock-buy-container"><span data-anchor class="site-currency-wrapper">49 €</span></div>'],
  ["www.shopdisney.de/lego-10311.html", disney],
  ["www.disneystore.de/lego-10311.html", disney],
  ["www.smythstoys.com/de/de-de/spielzeug/lego/lego-botanicals/lego-botanicals-10311-orchidee/p/204044", '<main class="productdetail-wrap"><div hidden><div class="ios-price">49 €</div></div><div data-anchor><div class="ios-price">49 €</div></div><a><div class="ios-price">9 €</div></a></main>'],
  ["steinehelden.de/lego-creator-expert-orchidee-10311/", '<div class="product-detail-price-container" data-anchor><p class="product-detail-price">39 €</p></div>'],
  ["www.toymi.eu/LEGO-10311", '<form id="buy_form"><div data-anchor class="price_wrapper"><div class="price h1">39 €</div></div></form>'],
  ["www.toys-for-fun.com/de/lego-orchidee-10311.html", '<div class="product-info-price" data-anchor>49 €</div>']
]
let browser
before(async () => { browser = await puppeteer.launch(await browserOptions(puppeteer)) })
after(async () => { await browser?.close() })

async function open(t, path, markup, title, auto = true) {
  const page = await browser.newPage()
  t.after(() => page.close())
  await page.setRequestInterception(true)
  page.on("request", req => req.isNavigationRequest()
    ? req.respond({ contentType: "text/html; charset=utf-8", body: `<!DOCTYPE html><title>${title}</title><main id="shop">${markup}</main>` })
    : req.abort())
  const url = "https://" + path
  assert.ok(matches(url), "No @match for " + url)
  await page.goto(url)
  await page.evaluate(auto => {
    window.requests = []
    window.reply = i => {
      const {url, onload} = window.requests[i]
      const id = url.split("/").pop()
      onload({ status: 200, responseText: JSON.stringify({
        title: "Bestpreis",
        links: [{ rel: ["self"], title: "33,33 €", href: `https://www.brickmerge.de/${id}_lego` }],
      }) })
    }
    window.GM_xmlhttpRequest = options => {
      window.requests.push(options)
      if (auto) window.reply(window.requests.length - 1)
    }
  }, auto)
  await page.addScriptTag({ content: script })
  return page
}

async function check(page, id = "10311", count = 1) {
  await page.waitForFunction(id => document.querySelector(".brickmerge-price a")?.href.endsWith("/" + id + "-1_lego"), {timeout: 1600}, id)
  const state = await page.evaluate(() => {
    const boxes = document.querySelectorAll(".brickmerge-price")
    const price = document.querySelector("[data-anchor]")
    const rect = boxes[0].getBoundingClientRect()
    return {
      banners: boxes.length, text: boxes[0].innerText, requests: window.requests.length,
      endpoint: window.requests.at(-1).url,
      visible: rect.width > 0 && rect.height > 0,
      immediatelyBefore: boxes[0].nextElementSibling === price,
      above: rect.bottom <= price.getBoundingClientRect().top + 1,
    }
  })
  assert.deepEqual(state, {
    banners: 1, text: "Bestpreis: 33,33 €", requests: count,
    endpoint: `https://brickmerge-userscript.hypermedia.rocks/lowest/${id}-1`,
    visible: true, immediatelyBefore: true, above: true,
  })
}

for (const [path, markup, title = "LEGO 10311 Orchidee"] of cases) {
  test("places one comparison above the main offer at " + path, async t => {
    const heading = markup.includes("<h1") ? "" : "<h1>LEGO 10311 Orchidee</h1>"
    await check(await open(t, path, heading + markup, title))
  })
}

test("every declared domain has a detail or listing placement case", () => {
  const hosts = list => [...new Set(list)].sort()
  const paths = [...cases, ...catalogCases].map(([path]) => path).concat(googlePaths)
  assert.deepEqual(hosts(patterns.map(p => p.split("/")[2])), hosts(paths.map(path => path.split("/")[0])))
})

test("LEGO restores one offer after late hydration and repeated replacement, without refetching", async t => {
  const page = await open(t, "www.lego.com/de-de/product/orchid-10311", "", "LEGO Shop")
  for (let i = 0; i < 3; i++) {
    await page.evaluate(html => { document.querySelector("#shop").innerHTML = html }, lego("10311"))
    await check(page)
  }
  await page.evaluate(() => document.querySelector(".brickmerge-price").remove())
  await check(page)
})

test("LEGO ignores late responses for a previous set during client-side navigation", async t => {
  const page = await open(t, "www.lego.com/de-de/product/orchid-10311", lego("10311"), "Orchidee 10311", false)
  await page.waitForFunction(() => window.requests.length === 1, {timeout: 1600})
  await page.evaluate(html => {
    history.pushState({}, "", "/de-de/product/bonsai-tree-10281")
    document.querySelector("#shop").innerHTML = html
  }, lego("10281"))
  await page.waitForFunction(() => window.requests.length === 2, {timeout: 1600})
  await page.evaluate(() => { window.reply(1); window.reply(0) })
  await check(page, "10281", 2)
  await page.evaluate(() => { history.pushState({}, "", "/de-de"); document.title = "LEGO Home" })
  await page.waitForFunction(() => !document.querySelector(".brickmerge-price"), {timeout: 1600})
})

test("no request for recommendations or unrelated products", async t => {
  const page = await open(t, "www.otto.de/p/test", '<h1>Monitor 2026</h1><div class="pdp_price__price-and-vat">150 €</div>', "Monitor 2026")
  assert.equal(await page.evaluate(() => window.requests.length), 0)
})

test("hydrating a copy of the LEGO buy box does not duplicate its price", async t => {
  const page = await open(t, "www.lego.com/de-de/product/orchid-10311", lego("10311"), "Orchidee 10311")
  await check(page)
  const count = await page.evaluate(async () => {
    const shop = document.querySelector("#shop")
    shop.replaceWith(shop.cloneNode(true))
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    return document.querySelectorAll(".brickmerge-price").length
  })
  assert.equal(count, 1)
  await check(page)
})

test("a price revealed by CSS receives the offer, without a title change", async t => {
  const markup = '<style>.pending { display:none }</style><div class="pending">' + lego("10311") + '</div>'
  const page = await open(t, "www.lego.com/de-de/product/orchid-10311", markup, "Orchidee 10311")
  await page.evaluate(() => document.querySelector(".pending").classList.remove("pending"))
  await check(page)
})

test("LEGO waits for the new product when the URL changes before the buy box", async t => {
  const page = await open(t, "www.lego.com/de-de/product/orchid-10311", lego("10311"), "Orchidee 10311")
  await check(page)
  const pending = await page.evaluate(async () => {
    history.pushState({}, "", "/de-de/product/bonsai-tree-10281")
    document.title = "Bonsai Baum 10281"
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    return [document.querySelectorAll(".brickmerge-price").length, window.requests.length]
  })
  assert.deepEqual(pending, [0, 1])
  await page.evaluate(html => { document.querySelector("#shop").innerHTML = html }, lego("10281"))
  await check(page, "10281", 2)
})
