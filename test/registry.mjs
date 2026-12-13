import { readFileSync } from "node:fs"
import { runInNewContext } from "node:vm"

const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8")
export const script = read("brickmerge.user.js")
export const shops = JSON.parse(read("config/shops.json"))
export const patterns = [...script.matchAll(/^\/\/ @match\s+(\S+)/gm)].map(([, pattern]) => pattern)

export function matches(url, pattern) {
  const patternText = pattern.split("*").map(part => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".*")
  return new RegExp("^" + patternText + "$").test(url.split("#")[0])
}

// The distributable scripts are self-contained IIFEs. On an unsupported host
// they populate their registries and exit before accessing the page.
function registries(source) {
  const location = new URL("https://example.invalid/")
  const context = { location, document: { location }, window: {} }
  runInNewContext(source.replace(/const (targets|shops|googleHosts|resolvers) = (\{|\[)/g,
    "const $1 = globalThis.$1 = $2"), context)
  return context
}
export const { targets, shops: catalogs, googleHosts } = registries(script)
export const { resolvers } = registries(read("content.js"))
