import { after, before, test } from "node:test"
import assert from "node:assert/strict"
import puppeteer from "puppeteer"
import { catalogCases, googlePaths } from "./catalog-cases.mjs"
import browserOptions from "./browser.cjs"
import { detailCases as cases, lego } from "./detail-cases.mjs"
import { patterns, script, matches } from "./registry.mjs"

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
  assert.ok(patterns.some(pattern => matches(url, pattern)), "No @match for " + url)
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
