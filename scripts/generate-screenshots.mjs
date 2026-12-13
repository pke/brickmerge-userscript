import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import puppeteer from "puppeteer"
import browserOptions from "../test/browser.cjs"
import { detailCases } from "../test/detail-cases.mjs"
import { googleOffer, classified } from "../test/catalog-cases.mjs"
import { compressPng } from "./png.mjs"

const shops = JSON.parse(readFileSync("config/shops.json", "utf8"))
const script = readFileSync("brickmerge.user.js", "utf8")
const logo = readFileSync("public/images/brickmerge.svg")

const layouts = {
  "www.alternate.de": {
    kind: "detail", heading: "LEGO® Icons 10311 · Orchidee",
    markup: detailCases.find(([path]) => path.startsWith("www.alternate.de/"))[1],
  },
  "www.google.de": {
    kind: "listing", heading: "LEGO 42172", count: 2,
    markup: `<div id="search">${googleOffer("299,99 €", "Angebot A")}${googleOffer("309,99 €", "Angebot B")}</div>`,
  },
  "www.kleinanzeigen.de": {
    kind: "listing", heading: "LEGO Technic", count: 2,
    markup: `<div id="srchrslt-adtable">${classified(101, 42110, "65 € VB", "· gebraucht")}
      ${classified(102, 42110, "85 €", "· mit OVP")}</div>`,
  },
}

const css = `
  body { margin: 0; font: 16px/1.4 system-ui, sans-serif; color: #172335; }
  main { padding: 26px 32px 32px; border: 1px solid #d5dbe3; }
  header, small { color: #4a596c; font-size: 14px; }
  h1 { margin: 4px 0 20px; font-size: 24px; }
  h3 { margin: 3px 0 12px; font-size: 16px; }
  h3 a { color: #174893; text-decoration: none; }
  #srchrslt-adtable, #search { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  article, .sh-dgr__content { border-top: 1px solid #d5dbe3; padding-top: 12px; }
  .price, .a8Pemb, .text-secondary { display: block; font-size: 21px; font-weight: 650; margin: 6px 0; }
`

async function capture(browser, host, shop) {
  const { kind, heading, markup, count } = layouts[host]
  const url = "https://" + host + shop[kind][0]
  const page = await browser.newPage()
  await page.setViewport({ width: 760, height: 560, deviceScaleFactor: 2 })
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }])
  await page.setRequestInterception(true)
  page.on("request", req => {
    if (req.isNavigationRequest() && req.url() === url) return req.respond({
      contentType: "text/html; charset=utf-8",
      body: `<!doctype html><html lang="de"><title>${heading}</title><style>${css}</style>
        <main><header>${shop.name}</header><h1>${heading}</h1>${markup}</main></html>`,
    })
    if (req.url().endsWith("/brickmerge.svg")) return req.respond({ contentType: "image/svg+xml", body: logo })
    return req.abort()
  })
  await page.goto(url)
  await page.evaluate(() => {
    window.GM_xmlhttpRequest = ({ url, onload }) => {
      const id = url.split("/").pop()
      const price = { "10311-1": "33.33", "42110-1": "119.99", "42172-1": "299.99" }[id]
      const href = "https://www.brickmerge.de/" + id + "_lego"
      const responseText = url.includes("/lowest/")
        ? JSON.stringify({ title: "Bestpreis", links: [{ rel: ["self"], title: price.replace(".", ",") + " €", href }] })
        : `<link rel="canonical" href="${href}"><meta itemprop="lowPrice" content="${price}"><meta itemprop="priceCurrency" content="EUR">`
      onload({ status: 200, responseText })
    }
  })
  await page.addScriptTag({ content: script })
  if (count) await page.waitForFunction(n => document.querySelectorAll("[data-bm-listing]").length === n, { timeout: 5000 }, count)
  else await page.waitForSelector(".brickmerge-price a[href$='_lego']", { timeout: 5000 })
  await page.evaluate(() => Promise.all(Array.from(document.images, image => image.decode())))
  const png = await (await page.$("main")).screenshot({ type: "png" })
  await page.close()
  return Buffer.from(png)
}

function save(path, input) {
  const png = compressPng(input)
  if (png.length < input.length || !compressOnly) writeFileSync(path, png)
  console.log(`${path}: ${input.length} → ${png.length} bytes`)
}

const compressOnly = process.argv.includes("--compress")
const browser = compressOnly ? null : await puppeteer.launch(await browserOptions(puppeteer))
try {
  if (!compressOnly) mkdirSync("images/examples", { recursive: true })
  for (const [host, shop] of Object.entries(shops)) {
    if (compressOnly && shop.screenshot) {
      const path = "images/" + shop.screenshot
      save(path, readFileSync(path))
    }
    if (!shop.example) continue
    const path = "images/examples/" + host + ".png"
    save(path, compressOnly ? readFileSync(path) : await capture(browser, host, shop))
  }
} finally {
  await browser?.close()
}
