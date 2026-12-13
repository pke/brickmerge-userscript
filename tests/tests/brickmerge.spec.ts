import { expect, test, type Page } from "@playwright/test"
import { resolve } from "node:path"

const userscript = resolve(__dirname, "../../brickmerge.user.js")
const offerUrl = "https://brickmerge-userscript.hypermedia.rocks/lowest/10311-1"
const setUrl = "https://www.brickmerge.de/10311-1"
const productUrl = setUrl + "_lego-botanicals-orchidee"
const offerJson = JSON.stringify({
  title: "Bestpreis",
  links: [{ rel: ["self"], title: "33,33 €", href: productUrl }],
})

// Exercise the script's fetch fallback in each browser without visiting a live shop.
async function openProduct(page: Page, url: string, html: string, status = 200) {
  const requests: string[] = []
  await page.route("**/*", route => {
    const request = route.request()
    if (request.url() === url && request.isNavigationRequest()) {
      return route.fulfill({ contentType: "text/html", body: "<!doctype html>" + html })
    }
    if (request.resourceType() === "fetch") {
      requests.push(request.url())
      return route.fulfill({
        status, contentType: status === 200 ? "application/siren+json" : "application/problem+json",
        headers: { "Access-Control-Allow-Origin": "*" },
        body: status === 200 ? offerJson : JSON.stringify({ status, title: "Service unavailable" }),
      })
    }
    return route.abort()
  })
  await page.goto(url)
  await page.addScriptTag({ path: userscript })
  return requests
}

async function expectOffer(page: Page) {
  const box = page.locator(".brickmerge-price")
  await expect(box).toHaveCount(1)
  await expect(box).toBeVisible()
  await expect(box).toHaveText("Bestpreis: 33,33 €")
  await expect(box.getByRole("link")).toHaveAttribute("href", productUrl)
}

test("Alternate keeps the banner above the price when the buy box is rebuilt", async ({ page }) => {
  const offer = '<div id="tle-details-price-section"><span class="price">49,99 €</span></div>'
  const requests = await openProduct(page,
    "https://www.alternate.de/LEGO/10311-Orchidee/html/product/1818749",
    `<h1>LEGO 10311 Orchidee</h1><div id="product-top-right">${offer}</div>`)
  const buyBox = page.locator("#product-top-right")
  const checkPosition = async () => {
    await expectOffer(page)
    const price = buyBox.locator(".brickmerge-price + #tle-details-price-section .price")
    await expect(price).toBeVisible()
    const bannerRect = await buyBox.locator(".brickmerge-price").boundingBox()
    const priceRect = await price.boundingBox()
    expect(bannerRect!.y + bannerRect!.height).toBeLessThanOrEqual(priceRect!.y + 1)
  }
  await checkPosition()
  await buyBox.evaluate((node, html) => { node.innerHTML = html }, offer)
  await checkPosition()
  expect(requests).toEqual([offerUrl])
})

test("OTTO shows one linked price for the set in the main heading", async ({ page }) => {
  const requests = await openProduct(page,
    "https://www.otto.de/p/orchidee-10311-lego-botanicals-C1512264359/",
    `<title>Orchidee</title><h1>LEGO Orchidee 10311</h1>
     <main><div class="pdp_price__price-and-vat">49,99 €</div></main>`)
  await expectOffer(page)
  await expect(page.locator("main .brickmerge-price")).toBeVisible()
  expect(requests).toEqual([offerUrl])
})

test("LEGO restores the price after hydration without another lookup", async ({ page }) => {
  const requests = await openProduct(page, "https://www.lego.com/de-de/product/orchid-10311",
    `<title>Orchidee</title><aside data-test="sticky-footer-add-to-bag">
       <span data-test="product-price-display-price">49,99 €</span>
     </aside><main></main>`)
  const main = page.locator("main")
  const offer = `<div data-test="product-overview-div">
    <span data-test="item-value">#10311</span>
    <div><span data-test="product-price-display-price">49,99 €</span></div>
  </div>`
  for (let i = 0; i < 3; i++) {
    await main.evaluate((element, html) => { element.innerHTML = html }, offer)
    await expectOffer(page)
    await expect(main.locator(".brickmerge-price")).toBeVisible()
  }
  expect(requests).toEqual([offerUrl])
})

test("a failed price lookup leaves a direct set link instead of a stale price", async ({ page }) => {
  const requests = await openProduct(page,
    "https://www.alternate.de/LEGO/10311-Orchidee/html/product/1818749",
    `<h1>LEGO 10311 Orchidee</h1><div id="tle-details-price-section">49,99 €</div>`, 503)
  const box = page.locator(".brickmerge-price")
  await expect(box).toHaveCount(1)
  await expect(box).toHaveText("Bestpreis nicht verfügbar: Set bei brickmerge öffnen")
  await expect(box.getByRole("link")).toHaveAttribute("href", setUrl)
  expect(requests).toEqual([offerUrl])
})
