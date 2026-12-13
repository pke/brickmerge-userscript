const browserOptions = require("../test/browser.cjs")

it("passes structured request parameters between the page and the test runner", async () => {
  const { default: puppeteer } = await import("puppeteer")
  const browser = await puppeteer.launch(await browserOptions(puppeteer))
  try {
    const page = await browser.newPage()
    await page.exposeFunction("GM_xmlhttpRequest", ({ a, b }) => ({ x: a + b }))
    const result = await page.evaluate(() => GM_xmlhttpRequest({ a: 5, b: 2 }))
    expect(result).toEqual({ x: 7 })
  } finally {
    await browser.close()
  }
}, 30000)
