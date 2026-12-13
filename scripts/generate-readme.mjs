import { readFileSync, writeFileSync } from "node:fs"
import { pathToFileURL } from "node:url"

function section(markdown, name, lines) {
  const start = "<!-- " + name + ":start -->"
  const end = "<!-- " + name + ":end -->"
  const first = markdown.indexOf(start)
  const last = markdown.indexOf(end)
  if (first < 0 || last < first || first !== markdown.lastIndexOf(start) || last !== markdown.lastIndexOf(end)) {
    throw new Error("Missing, repeated or reversed README markers for " + name)
  }
  return markdown.slice(0, first + start.length) + "\n\n" + lines.join("\n") + "\n\n" + markdown.slice(last)
}

export function renderReadme(markdown, shops) {
  const sites = ["| Anbieter | Produktseiten | Suche und Listen |", "| --- | :---: | :---: |"]
  const examples = []
  const archive = []
  for (const [host, shop] of Object.entries(shops)) {
    const { name, detail, listing, screenshot, example } = shop
    sites.push(`| [${name}](https://${host}) | ${detail?.length ? "Ja" : "–"} | ${listing?.length ? "Ja" : "–"} |`)
    if (example) examples.push(`### ${name}\n\n![${example}](images/examples/${host}.png)\n`)
    if (screenshot) archive.push(`### ${name}\n\n![Preisvergleich bei ${name}](images/${screenshot})\n`)
  }
  return section(section(markdown, "shops", sites), "screenshots", [
    ...examples, "<details>", "<summary>Ältere Aufnahmen der Shopseiten</summary>", "", ...archive, "</details>",
  ])
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const path = new URL("../README.md", import.meta.url)
  const shops = JSON.parse(readFileSync(new URL("../config/shops.json", import.meta.url)))
  const original = readFileSync(path, "utf8")
  const rendered = renderReadme(original, shops)
  if (original !== rendered) writeFileSync(path, rendered)
}
