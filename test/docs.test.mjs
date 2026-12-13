import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { PNG } from "pngjs"
import { renderReadme } from "../scripts/generate-readme.mjs"
import { compressPng } from "../scripts/png.mjs"

const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8")
const shops = JSON.parse(readFileSync(new URL("../config/shops.json", import.meta.url)))

test("README lists the configured sites and screenshots without rewriting editorial text", () => {
  const rendered = renderReadme(readme, shops)
  assert.equal(rendered, readme, "Run npm run docs:generate")
  const extended = renderReadme(readme, { ...shops, "test.invalid": { name: "Test", listing: ["/search"] } })
  assert.match(extended, /\[Test\]\(https:\/\/test\.invalid\)/)
  assert.equal(renderReadme(extended, shops), readme)
  assert.equal(renderReadme("intro\n" + readme + "ending", shops), "intro\n" + readme + "ending")
  assert.throws(() => renderReadme("no sections", shops), /marker/i)
})

test("all README screenshots exist and decode as PNG", () => {
  const images = [...readme.matchAll(/!\[.*?\]\((images\/[^)]+\.png)\)/g)]
  assert.ok(images.length > 0)
  for (const [, path] of images) {
    const png = PNG.sync.read(readFileSync(new URL("../" + path, import.meta.url)))
    assert.ok(png.width > 0 && png.height > 0, path)
  }
})

test("compression preserves pixels, including transparency, and never grows the PNG", () => {
  for (const alpha of [255, 128]) {
    const png = new PNG({ width: 120, height: 80 })
    png.data.fill(255)
    png.data[3] = alpha
    const input = PNG.sync.write(png, { deflateLevel: 0 })
    const output = compressPng(input)
    assert.ok(output.length < input.length)
    assert.deepEqual(PNG.sync.read(output).data, png.data)
    assert.deepEqual(compressPng(output), output)
  }
})
