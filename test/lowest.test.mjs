import test from "node:test"
import assert from "node:assert/strict"
import lowestPrice from "../api/lowest/[id].js"

async function query(t, id, response, version = "1.27.5") {
  const requests = []
  t.mock.method(globalThis, "fetch", async input => {
    requests.push(new URL(input))
    return response
  })
  const req = { method: "GET", headers: { "user-agent": "brickmerge/" + version }, query: { id } }
  return new Promise(resolve => {
    lowestPrice(req, {
      status(code) { this.statusCode = code },
      setHeader() {},
      json(body) { resolve({ status: this.statusCode, body, requests }) }
    })
  })
}

const product = {
  offers: { lowPrice: "109.99", priceCurrency: "EUR" },
  url: "https://www.brickmerge.de/10358-1_lego-advanced-models-transformers-soundwave",
  additionalProperty: { name: "All-Time-Bestpreis", value: "true" }
}

// Use a dummy credential so a local key can never appear in assertion output.
process.env.API_KEY = "test+token"

for (const [id, expected] of [["10358", "10358-1"], ["10358-1", "10358-1"], ["10358-2", "10358-2"]]) {
  test(`only requests Brickmerge for ${id} as ${expected}`, async t => {
    const { status, body, requests } = await query(t, id, Response.json(product))
    assert.equal(requests.length, 1)
    assert.equal(requests[0].origin + requests[0].pathname, "https://www.brickmerge.de/_app.php")
    assert.equal(requests[0].searchParams.get("find"), expected)
    assert.equal(requests[0].searchParams.get("json_token"), "test+token")
    assert.equal(status, 200)
    assert.equal(body.title, "ALL-TIME-BESTPREIS")
    assert.deepEqual(body.links[0].rel, ["self"])
    assert.match(body.links[0].title, /109,99/)
    assert.equal(body.links[0].href, product.url)
  })
}

test("older userscripts receive string link relations", async t => {
  const { body } = await query(t, "10358", Response.json(product), "1.26.0")
  assert.equal(body.links[0].rel, "self")
  assert.equal(body.links[1].rel, "icon")
})

for (const [upstream, expected] of [[403, 502], [404, 404], [200, 502]]) {
  test(`HTML with status ${upstream} returns ${expected} without a second lookup`, async t => {
    const { status, body, requests } = await query(t, "10358", new Response("<!DOCTYPE html>", { status: upstream }))
    assert.equal(status, expected)
    assert.equal(body.status, expected)
    assert.equal(requests.length, 1)
  })
}
