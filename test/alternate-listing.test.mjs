import { after, before, test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import puppeteer from "puppeteer"
import browserOptions from "./browser.cjs"

const script = readFileSync(new URL("../brickmerge.user.js", import.meta.url), "utf8")
const card = (id, name = "LEGO " + id) => `<a class="productBox" href="/LEGO/${id}-Test/html/product/100123456">
  <div class="product-name">${name}</div>
  <div class="col-auto"><span class="price">47,39 €</span></div></a>`
const first = card("42229")
const second = card("77242")

let browser
before(async () => { browser = await puppeteer.launch(await browserOptions(puppeteer)) })
after(async () => { await browser?.close() })

async function open(t, markup, path = "/listing.xhtml?q=lego+auto") {
  const page = await browser.newPage()
  t.after(() => page.close())
  const url = "https://www.alternate.de" + path
  assert.ok([...script.matchAll(/^\/\/ @match\s+(\S+)\*$/gm)].some(([, prefix]) => url.startsWith(prefix)))
  const body = `<!doctype html><title>LEGO 10358</title>
    <style>a { display:block; height:60px } .price { display:inline-block; height:20px }</style>
    <main id="content"><div id="listing"><div class="grid-container">${markup}</div></div></main>`
  await page.setRequestInterception(true)
  page.on("request", req => req.isNavigationRequest()
    ? req.respond({ contentType: "text/html; charset=utf-8", body })
    : req.abort())
  await page.goto(url)
  await page.evaluate(() => {
    window.grid = document.querySelector(".grid-container")
    window.requests = []
    window.GM_xmlhttpRequest = options => {
      requests.push(options)
      return { abort: () => { options.aborted = true; options.onabort() } }
    }
    window.reply = (index, status = 200, responseHeaders = "", url = requests[index].url) =>
      requests[index].onload({ status, responseHeaders, responseText:
        `<link rel="canonical" href="${url}_lego"><meta itemprop="lowPrice" content="43.55">
        <meta itemprop="priceCurrency" content="EUR">` })

    // Keep real layout and DOM observers. Advance only the userscript's timers.
    const timers = new Map()
    let now = 0, serial = 0
    performance.now = () => now
    window.setTimeout = (fn, delay) => {
      timers.set(++serial, { fn, at: now + delay })
      return serial
    }
    window.clearTimeout = id => timers.delete(id)
    window.tick = async ms => {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      const end = now + ms
      for (;;) {
        const [id, task] = [...timers].sort((a, b) => a[1].at - b[1].at)[0] || []
        if (!task || task.at > end) break
        timers.delete(id)
        now = task.at
        task.fn()
        await Promise.resolve()
      }
      now = end
      return requests.map(r => r.url.split("/").pop())
    }
  })
  await page.addScriptTag({ content: script })
  return page
}

const tick = (page, ms) => page.evaluate(ms => tick(ms), ms)
const labels = page => page.evaluate(() => Array.from(document.querySelectorAll("[data-bm-listing]"), el => el.dataset.bmListing))

test("only unambiguous Alternate sets qualify, including the mosaic's joined title and variant", async t => {
  const markup = card("1117", "SIKU 1117") + card("10358", "LEGO 10359") +
    card("10358", "LEGO 10358 Bundle") + card("10358", "LEGO 10358 + 10431") +
    card("10358-2", "<span>LEGO</span>10358-2 Test") + '<div id="tle-details-price-section"></div>'
  const page = await open(t, markup, "/Spielzeug/LEGO?listing=1")
  assert.deepEqual(await tick(page, 299), [])
  assert.deepEqual(await tick(page, 1), ["10358-2"])
  await page.evaluate(() => reply(0))
  assert.deepEqual(await tick(page, 60000), ["10358-2"])
  assert.deepEqual(await labels(page), ["10358-2"])
  assert.deepEqual(await page.evaluate(() => [
    requests[0].method, requests[0].anonymous, requests[0].url,
    document.querySelectorAll("a a, .brickmerge-price").length,
    document.querySelector("[data-bm-listing]").textContent
  ]), ["GET", true, "https://www.brickmerge.de/10358-2", 0, "brickmerge 43,55 €"])
})

test("skips offscreen and briefly visible prices, then loads after scrolling stops", async t => {
  const page = await open(t, first + '<div style="height:900px"></div>' + second)
  assert.deepEqual(await tick(page, 150), [])
  await page.evaluate(() => grid.lastElementChild.scrollIntoView())
  assert.deepEqual(await tick(page, 299), [])
  assert.deepEqual(await tick(page, 1), ["77242-1"])
  await page.evaluate(() => reply(0))
  await tick(page, 6000)
  assert.deepEqual(await labels(page), ["77242-1"])
})

test("duplicates share a request, a cloned grid reuses the result and expiry removes it", async t => {
  const page = await open(t, first + first, "/Klemmbausteine/Spielzeug/LEGO-Technic")
  assert.deepEqual(await tick(page, 300), ["42229-1"])
  await page.evaluate(() => grid.append(grid.firstElementChild.cloneNode(true)))
  assert.deepEqual(await tick(page, 500), ["42229-1"])
  await page.evaluate(() => reply(0))
  await tick(page, 0)
  assert.deepEqual(await labels(page), Array(3).fill("42229-1"))
  await page.evaluate(() => grid.replaceWith(grid.cloneNode(true)))
  assert.deepEqual(await tick(page, 299999), ["42229-1"])
  assert.equal((await labels(page)).length, 3)
  assert.deepEqual(await tick(page, 1), ["42229-1"])
  assert.deepEqual(await labels(page), [])
})

test("late results cannot overwrite a recycled card, and new cards respect the delay", async t => {
  const page = await open(t, "")
  assert.deepEqual(await tick(page, 1000), [])
  await page.evaluate(html => { grid.innerHTML = html }, first)
  assert.deepEqual(await tick(page, 300), ["42229-1"])
  await page.evaluate(() => {
    const link = grid.firstElementChild
    link.href = link.href.replace("42229", "77242")
    link.querySelector(".product-name").firstChild.data = "LEGO 77242"
    reply(0)
  })
  assert.deepEqual(await tick(page, 4999), ["42229-1"])
  assert.deepEqual(await labels(page), [])
  assert.deepEqual(await tick(page, 1), ["42229-1", "77242-1"])
  await page.evaluate(() => reply(1))
  await tick(page, 0)
  assert.deepEqual(await labels(page), ["77242-1"])
})

test("a hidden tab waits for fresh dwell time and prioritizes the focused card", async t => {
  const page = await open(t, first + second)
  await page.evaluate(() => {
    grid.lastElementChild.focus()
    Object.defineProperty(document, "hidden", { configurable: true, value: true })
    document.dispatchEvent(new Event("visibilitychange"))
  })
  assert.deepEqual(await tick(page, 60000), [])
  await page.evaluate(() => {
    delete document.hidden
    document.dispatchEvent(new Event("visibilitychange"))
  })
  assert.deepEqual(await tick(page, 299), [])
  assert.deepEqual(await tick(page, 1), ["77242-1"])
})

test("a throttled request pauses the queue for Retry-After, a challenge stops it", async t => {
  const page = await open(t, first + second + card("30735"))
  await tick(page, 300)
  await page.evaluate(() => reply(0, 429, "Retry-After: 120\r\n"))
  assert.deepEqual(await tick(page, 119999), ["42229-1"])
  assert.deepEqual(await tick(page, 1), ["42229-1", "77242-1"])
  await page.evaluate(() => reply(1, 403))
  assert.equal((await tick(page, 300000)).length, 2)
  assert.deepEqual(await labels(page), [])
})

test("times out an unresponsive request, ignores its late success and skips missing sets", async t => {
  const page = await open(t, first + second + card("30735"))
  await tick(page, 15300)
  assert.ok(await page.evaluate(() => requests[0].aborted))
  await page.evaluate(() => reply(0))
  assert.deepEqual(await tick(page, 30000), ["42229-1", "77242-1"])
  await page.evaluate(() => reply(1, 404))
  assert.deepEqual(await tick(page, 5000), ["42229-1", "77242-1", "30735-1"])
  assert.deepEqual(await labels(page), [])
})

test("limits the entire document to six starts per rolling minute", async t => {
  const page = await open(t, Array.from({ length: 7 }, (_, i) => card(42220 + i)).join(""))
  await tick(page, 300)
  for (let i = 0; i < 6; i++) {
    await page.evaluate(index => reply(index), i)
    await tick(page, 5000)
  }
  assert.equal((await tick(page, 29999)).length, 6)
  assert.equal((await tick(page, 1)).length, 7)
})

test("follows a replaced results area and ignores a wrong product even with status 200", async t => {
  const page = await open(t, first)
  await tick(page, 150)
  await page.evaluate(html => {
    const main = document.querySelector("main")
    const replacement = main.cloneNode(true)
    replacement.querySelector(".grid-container").innerHTML = html
    main.replaceWith(replacement)
  }, second + card("30735"))
  assert.deepEqual(await tick(page, 300), ["77242-1"])
  await page.evaluate(() => reply(0, 200, "", "https://www.brickmerge.de/42229-1"))
  assert.deepEqual(await tick(page, 60000), ["77242-1"])
  assert.deepEqual(await labels(page), [])
})

test("a missing price affects just that set and repeated cards share the negative cache", async t => {
  const page = await open(t, first + second)
  await tick(page, 300)
  await page.evaluate(() => {
    requests[0].onload({ status: 200, responseText: `<link rel="canonical" href="${requests[0].url}_lego">` })
    grid.prepend(grid.firstElementChild.cloneNode(true))
  })
  assert.deepEqual(await tick(page, 5000), ["42229-1", "77242-1"])
  await page.evaluate(() => reply(1))
  assert.deepEqual(await tick(page, 5000), ["42229-1", "77242-1"])
  assert.deepEqual(await labels(page), ["77242-1"])
})
