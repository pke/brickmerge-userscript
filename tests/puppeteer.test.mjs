import assert from "node:assert/strict"
import test from "node:test"
import puppeteer from "puppeteer"
import browserOptions from "../test/browser.cjs"

test("passes structured request parameters between the page and the test runner", { timeout: 30000 }, async t => {
  const browser = await puppeteer.launch(await browserOptions(puppeteer))
  t.after(() => browser.close())
  const page = await browser.newPage()
  await page.exposeFunction("GM_xmlhttpRequest", ({ a, b }) => ({ x: a + b }))
  const result = await page.evaluate(() => GM_xmlhttpRequest({ a: 5, b: 2 }))
  assert.deepEqual(result, { x: 7 })
})
