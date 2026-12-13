import { readFileSync } from "node:fs"
import { join } from "node:path"
import semverGt from "semver/functions/gt.js"
import valid from "semver/functions/valid.js"

// Some clients omit the userscript version. Use the deployed release for Brickmerge
// while keeping the legacy response format for those clients.
const releaseVersion = readFileSync(join(process.cwd(), "brickmerge.user.js"), "utf8")
  .match(/^\/\/ @version\s+(\S+)/m)[1]

function getBrickmergeTitle(additionalProperty = []) {
  const properties = Array.isArray(additionalProperty) ? additionalProperty : [additionalProperty]
  const record = properties.some(prop => prop?.name === "All-Time-Bestpreis" && prop.value === "true")
  return record ? "ALL-TIME-BESTPREIS" : "Bestpreis"
}

function createResponse({ offers, url, additionalProperty }, version) {
  const useArrays = semverGt(version, "1.26.0")
  const price = Number(offers?.lowPrice)
  return {
    title: getBrickmergeTitle(additionalProperty),
    links: [
      {
        rel: useArrays ? ["self"] : "self",
        title: Number.isFinite(price) && price > 0
          ? price.toLocaleString("de-DE", { style: "currency", currency: offers.priceCurrency || "EUR" })
          : "unbekannt",
        href: url,
      },
      {
        rel: useArrays ? ["icon"] : "icon",
        type: "image/svg+xml",
        href: "https://raw.githubusercontent.com/pke/brickmerge-userscript/master/public/images/brickmerge.svg",
      },
    ],
  }
}

function errorResponse(res, status, detail) {
  res.status(status)
  res.setHeader("Content-Type", "application/problem+json")
  res.json({ title: "Error", status, detail })
}

export default async function lowestPrice(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*")
  if (req.method !== "GET") {
    return errorResponse(res, 405, "Method not allowed")
  }
  const { id } = req.query
  if (typeof id !== "string" || !/^\d+(-\d+)?$/.test(id)) {
    return errorResponse(res, 404, `LEGO ${id} not found`)
  }
  if (!process.env.API_KEY) {
    return errorResponse(res, 503, "Brickmerge API unavailable")
  }

  const url = new URL("https://www.brickmerge.de/_app.php")
  url.searchParams.set("find", id.includes("-") ? id : `${id}-1`)
  url.searchParams.set("json_token", process.env.API_KEY)
  const clientVersion = valid(/(?:^|\s)brickmerge(?:userscript)?\/(\d+\.\d+\.\d+)(?=\s|$)/i
    .exec(req.headers["user-agent"])?.[1])

  try {
    const response = await fetch(url, {
      headers: { "User-Agent": `BrickMergeUserScript/${clientVersion || releaseVersion}` },
    })
    if (response.status === 404) {
      return errorResponse(res, 404, `LEGO ${id} not found`)
    }
    if (!response.ok) {
      return errorResponse(res, 502, "Brickmerge API unavailable")
    }
    const product = await response.json()
    if (!product?.url) {
      return errorResponse(res, 502, "Invalid brickmerge response")
    }
    const data = createResponse(product, clientVersion || "1.26.0")
    res.status(200)
    res.setHeader("Content-Type", "application/siren+json")
    res.json(data)
  } catch {
    return errorResponse(res, 502, "Brickmerge API unavailable")
  }
}
