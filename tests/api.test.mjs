import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { beforeEach, test } from "node:test"
import request from "supertest"
import lowest from "../api/lowest/[id].js"

process.env.API_KEY = "test-token"
const releaseVersion = readFileSync("brickmerge.user.js", "utf8").match(/^\/\/ @version\s+(\S+)/m)[1]

// Supertest supplies the HTTP server. Provide the Vercel helpers used by the handler.
function server(req, res) {
  req.query = Object.fromEntries(new URL(req.url, "http://localhost").searchParams)
  res.status = code => {
    res.statusCode = code
    return res
  }
  res.json = body => res.end(JSON.stringify(body))
  return lowest(req, res)
}

beforeEach(t => {
  t.mock.method(globalThis, "fetch", async input => {
    const url = new URL(input)
    assert.equal(url.origin + url.pathname, "https://www.brickmerge.de/_app.php")
    assert.equal(url.searchParams.get("find"), "31132-1")
    return Response.json({
      offers: { lowPrice: "69.99", priceCurrency: "EUR" },
      url: "https://www.brickmerge.de/31132-1_lego-creator",
    })
  })
})

for (const [agent, version] of [
  ["Mozilla/5.0 brickmerge/1.26.2 Tampermonkey/5.3", "1.26.2"],
  ["BrickMergeUserScript/1.28.0", "1.28.0"],
  ["Mozilla/5.0", releaseVersion],
  ["brickmerge/1.2.3invalid", releaseVersion],
]) {
  test(`sends only the product and version to Brickmerge for ${agent}`, async () => {
    await request(server).get("/?id=31132-1").set("User-Agent", agent).expect(200)
    assert.equal(fetch.mock.callCount(), 1)
    const [, options] = fetch.mock.calls[0].arguments
    assert.deepEqual(options.headers, { "User-Agent": `BrickMergeUserScript/${version}` })
  })
}

test("returns 404 if id is missing", async () => {
  await request(server)
    .get("/23423432")
    .expect("Content-Type", "application/problem+json")
    .expect(404, {
      status: 404,
      title: "Error",
      detail: "LEGO undefined not found"
    })
  assert.equal(fetch.mock.callCount(), 0)
})

for (const [agent, self, icon] of [
  ["Mozilla/5.0", "self", "icon"],
  ["brickmerge/1.26.2", ["self"], ["icon"]],
]) {
  test(`returns the expected SIREN link relations for ${agent}`, async () => {
    const { body } = await request(server)
      .get("/?id=31132")
      .set("User-Agent", agent)
      .expect(200)
      .expect("Content-Type", "application/siren+json")
    assert.equal(body.title, "Bestpreis")
    assert.deepEqual(body.links[0].rel, self)
    assert.match(body.links[0].title, /€/)
    assert.deepEqual(body.links[1].rel, icon)
    assert.equal(body.links[1].type, "image/svg+xml")
  })
}

for (const method of ["post", "patch", "delete", "options"]) {
  test(`rejects ${method} requests`, async () => {
    await request(server)[method]("/")
      .expect("Content-Type", "application/problem+json")
      .expect(405, {
        status: 405,
        title: "Error",
        detail: "Method not allowed"
      })
    assert.equal(fetch.mock.callCount(), 0)
  })
}
