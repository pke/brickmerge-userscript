import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import puppeteer from "puppeteer"
import browserOptions from "./browser.cjs"
import { detailCases } from "./detail-cases.mjs"
import { targets, catalogs, googleHosts, resolvers, matches, patterns, shops, script } from "./registry.mjs"

const entries = Object.entries(shops)
const routes = entries.flatMap(([host, shop]) => ["detail", "listing"].flatMap(kind =>
  (shop[kind] || []).map(path => ({ host, kind, url: "https://" + host + path }))))

test("each @match has a representative route and every route is enabled", () => {
  const absent = patterns.filter(pattern => !routes.some(({ url }) => matches(url, pattern)))
  assert.deepEqual(absent, [], "Missing URL examples: " + absent.join(", "))
  for (const { url } of routes) assert.ok(patterns.some(pattern => matches(url, pattern)), url)
  assert.equal(new Set(patterns).size, patterns.length)
  assert.ok(!patterns.some(p => /\.(?:digitalo|mytoys)\.de\//.test(p)))
})

test("all registered domains are reachable", () => {
  const hosts = new Set(patterns.map(p => new URL(p).hostname))
  assert.deepEqual(new Set(Object.keys(shops)), hosts)
  assert.deepEqual(new Set([...Object.keys(targets), ...Object.keys(catalogs), ...googleHosts]), hosts)
  for (const [host, shop] of entries) {
    if (shop.detail) assert.ok(targets[host]?.length, host)
  }
})

test("manifest hosts and extension resolvers agree, including aliases", () => {
  const manifest = JSON.parse(readFileSync(new URL("../manifest.json", import.meta.url)))
  const hosts = manifest.content_scripts.filter(c => c.js.includes("./content.js"))
    .flatMap(c => c.matches.map(pattern => new URL(pattern).hostname))
  assert.deepEqual(new Set(hosts), new Set(Object.keys(resolvers)))
  for (const [host, value] of Object.entries(resolvers)) {
    const resolver = typeof value === "string" ? resolvers[value] : value
    assert.ok(resolver?.targetSelector?.length, host)
  }
})

test("every sample URL activates its intended resolver in the userscript", async t => {
  const browser = await puppeteer.launch(await browserOptions(puppeteer))
  t.after(() => browser.close())
  const page = await browser.newPage()
  await page.setRequestInterception(true)
  page.on("request", r => r.isNavigationRequest() ? r.respond({ contentType: "text/html", body: "<!doctype html><main></main>" }) : r.abort())
  for (const { host, url, kind } of routes) {
    const markup = kind === "detail" ? detailCases.find(([path]) => path.startsWith(host + "/"))?.[1] : ""
    assert.ok(kind === "listing" || markup, url)
    await page.goto(url)
    await page.evaluate(html => {
      document.title = "LEGO 10311"
      document.querySelector("main").innerHTML = html
      window.requests = []
      window.GM_xmlhttpRequest = req => requests.push(req.url)
      window.listing = false
      window.IntersectionObserver = class extends IntersectionObserver {
        constructor(...args) { super(...args); window.listing = true }
      }
    }, markup)
    await page.addScriptTag({ content: script })
    const result = await page.evaluate(() => ({ listing, requests }))
    if (kind === "listing") assert.deepEqual(result, { listing: true, requests: [] }, url)
    else assert.deepEqual(result.requests, ["https://brickmerge-userscript.hypermedia.rocks/lowest/10311-1"], url)
  }
})
