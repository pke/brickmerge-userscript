import { after, before, test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import puppeteer from "puppeteer"
import { installQuoteFixture } from "./listing-quote.mjs"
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

async function open(t, markup, path = "/listing.xhtml?q=lego+auto", gm, source = script) {
  const page = await browser.newPage()
  t.after(() => !page.isClosed() && page.close())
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
  await page.evaluate(installQuoteFixture)
  await page.evaluate(() => {
    window.grid = document.querySelector(".grid-container")
    window.requests = []
    window.GM_xmlhttpRequest = options => {
      requests.push(options)
      return { abort: () => { options.aborted = true; options.onabort() } }
    }
    window.reply = (index, status = 200, responseHeaders = "", url = requests[index].url, amount = "43.55") =>
      requests[index].onload({ status, responseHeaders, responseText: quote(url, amount) })

    // Keep real layout and DOM observers. Advance only the userscript's timers.
    const timers = new Map()
    let now = 0, serial = 0
    performance.now = () => now
    const epoch = new Date(2026, 11, 13, 9, 41, 5).getTime()
    Date.now = () => epoch + now
    window.setTimeout = (fn, delay) => {
      timers.set(++serial, { fn, at: now + delay })
      return serial
    }
    window.clearTimeout = id => timers.delete(id)
    window.tick = async (ms, frames = true) => {
      if (frames) await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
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
  if (gm) await gm.attach(page)
  await page.addScriptTag({ content: source })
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
  ]), ["GET", true, "https://brickmerge-userscript.hypermedia.rocks/lowest/10358-2", 0, "Bestpreis: 43,55 €"])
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

test("duplicates share a request and cloned cards can only reuse prices younger than 30 seconds", async t => {
  const page = await open(t, first + first, "/Klemmbausteine/Spielzeug/LEGO-Technic")
  assert.deepEqual(await tick(page, 300), ["42229-1"])
  await page.evaluate(() => grid.append(grid.firstElementChild.cloneNode(true)))
  assert.deepEqual(await tick(page, 500), ["42229-1"])
  await page.evaluate(() => reply(0))
  await tick(page, 0)
  assert.deepEqual(await labels(page), Array(3).fill("42229-1"))
  await page.evaluate(() => grid.replaceWith(grid.cloneNode(true)))
  assert.deepEqual(await tick(page, 29999), ["42229-1"])
  assert.equal((await labels(page)).length, 3)
  await tick(page, 1)
  await page.evaluate(() => {
    const current = document.querySelector(".grid-container")
    current.replaceWith(current.cloneNode(true))
  })
  assert.deepEqual(await tick(page, 299), ["42229-1"])
  assert.deepEqual(await labels(page), [])
  assert.deepEqual(await tick(page, 1), ["42229-1", "42229-1"])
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
  assert.deepEqual(await tick(page, 499), ["42229-1"])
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

test("an unavailable proxy pauses the queue for at least one minute", async t => {
  const page = await open(t, first + second)
  await tick(page, 300)
  await page.evaluate(() => reply(0, 502))
  assert.deepEqual(await tick(page, 59999), ["42229-1"])
  assert.deepEqual(await tick(page, 1), ["42229-1", "77242-1"])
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

const cards = count => '<style>.grid-container{display:grid;grid-template-columns:repeat(3,1fr)}</style>' +
  Array.from({ length: count }, (_, i) => card(42220 + i)).join("")

test("eight visible prices take 7.8 seconds at 500 ms per response, without overlapping requests", async t => {
  const page = await open(t, cards(8))
  await tick(page, 300)
  for (let i = 0; i < 8; i++) {
    assert.equal((await tick(page, 500)).length, i + 1)
    await page.evaluate(index => reply(index), i)
    await tick(page, 0)
    if (i < 7) await tick(page, 500)
  }
  assert.equal((await labels(page)).length, 8)
  assert.equal(await page.evaluate(() => performance.now()), 7800)
})

test("manual website mode retains the five-second pause after each product page", async t => {
  const source = script.replace('const listingPriceSource = "api"', 'const listingPriceSource = "website"')
  const page = await open(t, first + second, undefined, undefined, source)
  await tick(page, 300)
  assert.equal(await page.evaluate(() => requests[0].url), "https://www.brickmerge.de/42229-1")
  await page.evaluate(() => requests[0].onload({ status: 200, responseText:
    `<link rel="canonical" href="${requests[0].url}_lego"><meta itemprop="lowPrice" content="12.34">
     <meta itemprop="priceCurrency" content="EUR">` }))
  assert.deepEqual(await tick(page, 4999), ["42229-1"])
  assert.deepEqual(await labels(page), ["42229-1"])
  assert.deepEqual(await tick(page, 1), ["42229-1", "77242-1"])
})

test("a non-EUR API price must never appear as a comparison", async t => {
  const page = await open(t, first)
  await tick(page, 300)
  await page.evaluate(() => reply(0, 200, "", undefined, "40,00 USD"))
  await tick(page, 0)
  assert.deepEqual(await labels(page), [])
})

test("limits the entire document to twenty API starts per rolling minute", async t => {
  const page = await open(t, cards(21))
  await tick(page, 300)
  for (let i = 0; i < 20; i++) {
    await page.evaluate(index => reply(index), i)
    await tick(page, 500)
  }
  assert.equal((await tick(page, 49999)).length, 20)
  assert.equal((await tick(page, 1)).length, 21)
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
    reply(0, 200, "", undefined, "unbekannt")
    grid.prepend(grid.firstElementChild.cloneNode(true))
  })
  assert.deepEqual(await tick(page, 5000), ["42229-1", "77242-1"])
  await page.evaluate(() => reply(1))
  assert.deepEqual(await tick(page, 5000), ["42229-1", "77242-1"])
  assert.deepEqual(await labels(page), ["77242-1"])
})

const hide = page => page.evaluate(() => {
  Object.defineProperty(document, "hidden", { configurable: true, value: true })
  document.dispatchEvent(new Event("visibilitychange"))
})
const show = page => page.evaluate(() => {
  delete document.hidden
  document.dispatchEvent(new Event("visibilitychange"))
})
const badge = "[data-bm-listing]"

test("the tooltip is reachable and shows the original response time", async t => {
  const page = await open(t, first)
  await tick(page, 2500)
  await page.evaluate(() => reply(0))
  await tick(page, 0)
  await page.evaluate(() => grid.append(grid.firstElementChild.cloneNode(true)))
  await tick(page, 6000)
  const tips = await page.$$eval(badge, els => els.map(el => {
    const rect = el.getBoundingClientRect()
    return [el.title, document.elementFromPoint(rect.left + 4, rect.top + 4) === el]
  }))
  for (const [title, hoverable] of tips) {
    assert.match(title, /09:41:07/)
    assert.equal(hoverable, true)
  }
})

test("continuously visible prices stay readable without polling, even across scroll events", async t => {
  const page = await open(t, first + first)
  await tick(page, 300)
  await page.evaluate(() => reply(0))
  await tick(page, 0)
  assert.deepEqual(await tick(page, 300000), ["42229-1"])
  await page.evaluate(() => document.dispatchEvent(new Event("scrollend")))
  assert.deepEqual(await tick(page, 1000), ["42229-1"])
  assert.deepEqual(await labels(page), ["42229-1", "42229-1"])
})

test("fresh lookups bypass the browser HTTP cache", async t => {
  const page = await open(t, first)
  await tick(page, 300)
  assert.equal(await page.evaluate(() => requests[0].nocache), true)
})

test("re-entry keeps the same unmarked price until a fresh response arrives", async t => {
  const page = await open(t, first + '<div style="height:1500px"></div>')
  await tick(page, 300)
  await page.evaluate(() => reply(0))
  await tick(page, 0)
  const before = await page.$eval(badge, el => {
    window.original = el
    window.originalLogo = el.querySelector("img")
    window.originalAmount = el.querySelector("strong")
    return el.outerHTML
  })
  await tick(page, 30000)
  await page.evaluate(() => scrollTo(0, 900))
  assert.deepEqual(await tick(page, 1000), ["42229-1"])
  await page.evaluate(() => scrollTo(0, 0))
  assert.deepEqual(await tick(page, 299), ["42229-1"])
  assert.equal(await page.$eval(badge, el => el.outerHTML), before)
  assert.deepEqual(await tick(page, 1), ["42229-1", "42229-1"])
  assert.equal(await page.$eval(badge, el => el.outerHTML), before)
  await page.evaluate(() => reply(1, 200, "", undefined, "39.99"))
  await tick(page, 0)
  assert.equal(await page.$eval(badge, el => el === window.original &&
    el.querySelector("img") === originalLogo && el.querySelector("strong") === originalAmount), true)
  assert.equal(await page.$eval(badge, el => el.textContent), "Bestpreis: 39,99 €")
})

test("returning to a tab respects the original 30-second deadline, including with suspended timers", async t => {
  const page = await open(t, first)
  await tick(page, 300)
  await page.evaluate(() => reply(0))
  await tick(page, 0)
  await hide(page)
  await tick(page, 29000)
  await show(page)
  assert.deepEqual(await tick(page, 999), ["42229-1"])
  assert.deepEqual(await labels(page), ["42229-1"])
  await hide(page)
  await page.evaluate(() => { const clock = Date.now; Date.now = () => clock() + 10000 })
  await show(page)
  assert.deepEqual(await tick(page, 299), ["42229-1"])
  assert.deepEqual(await labels(page), ["42229-1"])
  assert.deepEqual(await tick(page, 1), ["42229-1", "42229-1"])
})

test("visible cards without a price load before a background refresh", async t => {
  const page = await open(t, first)
  await tick(page, 300)
  await page.evaluate(() => reply(0))
  await tick(page, 30000)
  await hide(page)
  await page.evaluate(html => grid.insertAdjacentHTML("beforeend", html), second)
  await tick(page, 0)
  await show(page)
  assert.deepEqual(await tick(page, 300), ["42229-1", "77242-1"])
  assert.deepEqual(await labels(page), ["42229-1"])
  await page.evaluate(() => reply(1))
  assert.deepEqual(await tick(page, 5000), ["42229-1", "77242-1", "42229-1"])
  assert.deepEqual(await labels(page), ["42229-1", "77242-1"])
})

test("a failed refresh leaves the previous quote unchanged without polling", async t => {
  const page = await open(t, first)
  await tick(page, 300)
  await page.evaluate(() => reply(0))
  await tick(page, 0)
  const previous = await page.$eval(badge, el => el.outerHTML)
  await hide(page)
  await tick(page, 30000)
  await show(page)
  await tick(page, 300)
  await page.evaluate(() => requests[1].onerror())
  assert.deepEqual(await tick(page, 120000), ["42229-1", "42229-1"])
  assert.equal(await page.$eval(badge, el => el.outerHTML), previous)
})

test("a confirmed removal clears a quote after re-entry", async t => {
  const page = await open(t, first)
  await tick(page, 300)
  await page.evaluate(() => reply(0))
  await tick(page, 30000)
  await hide(page)
  await show(page)
  await tick(page, 300)
  assert.deepEqual(await labels(page), ["42229-1"])
  await page.evaluate(() => reply(1, 404))
  await tick(page, 0)
  assert.deepEqual(await labels(page), [])
})

for (const status of [404, 410]) {
  test("a " + status + " suppresses retries for five minutes, then allows a new lookup", async t => {
    const page = await open(t, first)
    await tick(page, 300)
    await page.evaluate(status => reply(0, status), status)
    await hide(page)
    await tick(page, 297000)
    await show(page)
    assert.deepEqual(await tick(page, 2999), ["42229-1"])
    await hide(page)
    await tick(page, 1)
    await show(page)
    assert.deepEqual(await tick(page, 300), ["42229-1", "42229-1"])
  })
}

// Two independent browser pages share only the manager APIs granted by the script.
// Keep the manager data out of both page contexts, as it is in Tampermonkey.
function manager() {
  const tabs = new Map(), storage = new Map()
  const grants = [...script.matchAll(/^\/\/ @grant\s+GM\.(\w+)/gm)].map(match => match[1])
  return {
    storage, tabs,
    async attach(page) {
      const id = tabs.size + 1
      tabs.set(id, {})
      await page.exposeFunction("managerCall", (method, key, value) => {
        switch (method) {
          case "getTab": return tabs.get(id)
          case "getTabs": return Object.fromEntries(tabs)
          case "saveTab": tabs.set(id, key); return
          case "getValue": return storage.get(key) ?? value
          case "setValue": storage.set(key, value); return
          default: throw new Error("Missing test manager method: " + method)
        }
      })
      await page.evaluate(grants => {
        // Model two visible windows, even when Chrome backgrounds one test page.
        Object.defineProperty(document, "hidden", { configurable: true, value: false })
        document.addEventListener("visibilitychange", e => e.stopImmediatePropagation())
        window.pendingManagerCalls = 0
        window.GM = Object.fromEntries(grants.map(method => [method, async (...args) => {
          pendingManagerCalls++
          try { return await managerCall(method, ...args) }
          finally { pendingManagerCalls-- }
        }]))
      }, grants)
    }
  }
}

async function pair(t, a = first, b = first) {
  const gm = manager()
  const pages = []
  for (const markup of [a, b]) {
    const page = await open(t, markup, "/listing.xhtml?q=lego", gm)
    await tick(page, 0)
    pages.push(page)
  }
  async function advance(ms) {
    return Promise.all(pages.map(async page => {
      await page.evaluate(ms => tick(ms, false), ms)
      await page.waitForFunction(() => !pendingManagerCalls, { polling: 5, timeout: 2000 })
      return page.evaluate(() => requests.length)
    }))
  }
  return { pages, advance, gm }
}

test("two tabs share one in-flight request and the same original price timestamp", async t => {
  const { pages, advance, gm } = await pair(t)
  await advance(300)
  // Allow for two simultaneous attempts to reserve the network slot.
  const calls = await advance(1000)
  assert.equal(calls[0] + calls[1], 1)
  await pages[calls.indexOf(1)].evaluate(() => reply(0))
  await advance(0)
  await advance(1500)
  await advance(0)
  for (const page of pages) {
    assert.deepEqual(await labels(page), ["42229-1"])
    assert.match(await page.$eval(badge, el => el.title), /09:41:06/)
  }
  assert.doesNotMatch(JSON.stringify([...gm.storage]), /42229|43,55|brickmerge\.de/)
})

test("a second tab cannot start another set before the global spacing after a reply", async t => {
  const { pages, advance } = await pair(t, first, "")
  await advance(300)
  await pages[0].evaluate(() => reply(0))
  await advance(0)
  await pages[1].evaluate(html => { grid.innerHTML = html }, second)
  await tick(pages[1], 0)
  assert.deepEqual(await advance(499), [1, 0])
  assert.deepEqual(await advance(1), [1, 1])
})

test("a 429 in one tab also pauses the other tab until Retry-After", async t => {
  const { pages, advance } = await pair(t, first, "")
  await advance(300)
  await pages[0].evaluate(() => reply(0, 429, "Retry-After: 120\r\n"))
  await advance(0)
  await pages[1].evaluate(html => { grid.innerHTML = html }, second)
  await tick(pages[1], 0)
  assert.deepEqual(await advance(119999), [1, 0])
  assert.deepEqual(await advance(1), [1, 1])
})

test("a negative result is shared across tabs without copying a price or a product page", async t => {
  const { pages, advance } = await pair(t, first, "")
  await advance(300)
  await pages[0].evaluate(() => reply(0, 404))
  await advance(0)
  await pages[1].evaluate(html => { grid.innerHTML = html }, first)
  await tick(pages[1], 0)
  assert.deepEqual(await advance(90000), [1, 0])
  assert.deepEqual(await labels(pages[1]), [])
})

test("the rolling minute follows a user across tabs even after closing the first tab", async t => {
  const items = cards(20)
  const { pages, advance, gm } = await pair(t, items, "")
  await advance(300)
  for (let i = 0; i < 20; i++) {
    await pages[0].evaluate(i => reply(i), i)
    await advance(0)
    await advance(500)
  }
  await pages.shift().close()
  gm.tabs.delete(1)
  await pages[0].evaluate(html => { grid.innerHTML = html }, second)
  await tick(pages[0], 0)
  assert.deepEqual(await advance(49999), [0])
  assert.deepEqual(await advance(1), [1])
})

test("a cached set further down the visible list does not wait behind an uncached set", async t => {
  const { pages, advance } = await pair(t, second, "")
  await advance(300)
  await pages[0].evaluate(() => reply(0))
  await advance(0)
  await pages[1].evaluate(html => { grid.innerHTML = html }, first + second)
  await tick(pages[1], 0)
  await advance(300)
  assert.deepEqual(await advance(0), [1, 0])
  assert.deepEqual(await labels(pages[1]), ["77242-1"])
})

test("a newly visible card reuses another tab’s price during a rate pause", async t => {
  const { pages, advance, gm } = await pair(t, first, "")
  await advance(300)
  await pages[0].evaluate(() => reply(0))
  await advance(0)
  gm.storage.get("brickmerge.listing.rate").next += 5000
  await pages[1].evaluate(html => { grid.innerHTML = html }, second)
  await tick(pages[1], 0)
  await advance(300)
  await pages[1].evaluate(html => { grid.insertAdjacentHTML("beforeend", html) }, first)
  await tick(pages[1], 0)
  await advance(300)
  assert.deepEqual(await advance(0), [1, 0])
  assert.deepEqual(await labels(pages[1]), ["42229-1"])
})

test("a tab waiting for a shared quote retains its remaining lifetime, including after the producer closes", async t => {
  const { pages, advance, gm } = await pair(t, first, "")
  await advance(300)
  await pages[0].evaluate(() => reply(0))
  await advance(0)
  await advance(27000)
  await pages[1].evaluate(html => { grid.innerHTML = html }, first)
  await tick(pages[1], 0)
  await advance(300)
  await advance(0)
  assert.deepEqual(await labels(pages[1]), ["42229-1"])
  await pages.shift().close()
  gm.tabs.delete(1)
  await advance(2700)
  await pages[0].evaluate(html => { grid.innerHTML = html }, first)
  await tick(pages[0], 0)
  assert.deepEqual(await advance(300), [1])
  assert.deepEqual(await labels(pages[0]), [])
})

test("expired tab data is discarded even without further browsing, while the visible quote remains", async t => {
  const { pages, advance, gm } = await pair(t, first, "")
  await advance(300)
  await pages[0].evaluate(() => reply(0))
  await advance(0)
  assert.match(JSON.stringify([...gm.tabs.values()]), /43,55/)
  await advance(30000)
  assert.doesNotMatch(JSON.stringify([...gm.tabs.values()]), /43,55|42229/)
  assert.deepEqual(await labels(pages[0]), ["42229-1"])
})

test("closing the tab making a request cannot permanently block its waiting peer", async t => {
  const { pages, advance, gm } = await pair(t, first, "")
  assert.deepEqual(await advance(300), [1, 0])
  await pages[1].evaluate(html => { grid.innerHTML = html }, first)
  await tick(pages[1], 0)
  assert.deepEqual(await advance(300), [1, 0])
  await pages.shift().close()
  gm.tabs.delete(1)
  assert.deepEqual(await advance(5000), [1])
  await pages[0].evaluate(() => reply(0))
  await advance(0)
  await advance(0)
  assert.deepEqual(await labels(pages[0]), ["42229-1"])
})
