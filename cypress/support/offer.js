// Cypress loads the actual extension. Only the shop and price responses are fixtures.
export function checkOffer({ url, set, markup, failure }) {
  const product = `https://www.brickmerge.de/${set}-1_lego`
  const headers = { "access-control-allow-origin": "*" }
  cy.intercept("GET", url, {
    headers: { "content-type": "text/html; charset=utf-8" },
    body: `<!doctype html><title>LEGO ${set}</title><main><h1>LEGO ${set}</h1>
      <section id="offer">${markup}</section></main>`,
  })

  // The standalone content script uses the proxy. The userscript uses product HTML.
  cy.intercept("GET", "https://brickmerge-userscript.hypermedia.rocks/lowest/*", req => {
    expect(req.url).to.equal(`https://brickmerge-userscript.hypermedia.rocks/lowest/${set}`)
    req.alias = "offer"
    if (failure) return req.reply({ headers, ...failure })
    req.reply({
      headers,
      body: { title: "Bestpreis", links: [{ rel: ["self"], title: "33,33 €", href: product }] },
    })
  })
  cy.intercept("GET", "https://www.brickmerge.de/**", req => {
    expect(req.url).to.equal(`https://www.brickmerge.de/${set}-1`)
    req.alias = "offer"
    req.reply({
      headers: { ...headers, "content-type": "text/html" },
      body: `<link rel="canonical" href="${product}">
        <meta itemprop="lowPrice" content="33.33"><meta itemprop="priceCurrency" content="EUR">`,
    })
  })
  cy.intercept("GET", "https://raw.githubusercontent.com/**", { statusCode: 204 })

  cy.visit(url)
  cy.wait("@offer")
  cy.get(".brickmerge-price").should("have.length", 1).and("be.visible")
  cy.get("#offer a .brickmerge-price, #offer [hidden] .brickmerge-price").should("not.exist")
  if (failure) {
    cy.get("#offer .brickmerge-price a").should("have.attr", "href", `https://www.brickmerge.de/${set}-1`)
    cy.get("#offer .brickmerge-price").should("have.text", "Bestpreis nicht verfügbar: Set bei brickmerge öffnen")
    cy.get("#offer").invoke("text").should("not.match", /geladen|TypeError|undefined|SyntaxError|NaN/)
    return
  }
  cy.get("#offer .brickmerge-price a").should("have.attr", "href", product)
  cy.get("#offer .brickmerge-price").invoke("text").should("match", /^Bestpreis:\s*33,33\s+€$/)
}
