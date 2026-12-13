import { checkOffer } from "../../../cypress/support/offer"

describe("Shop price resolvers", () => {
  for (const [name, failure] of [
    ["404", { statusCode: 404, body: { title: "Error", status: 404, detail: "LEGO 3871 not found" } }],
    ["503 with stale data", { statusCode: 503, body: { title: "Bestpreis", links: [
      { rel: "self", title: "1 €", href: "https://www.brickmerge.de/stale" },
    ] } }],
    ["malformed JSON", { statusCode: 200, body: "{" }],
    ["missing offer", { statusCode: 200, body: { title: "Bestpreis", links: [] } }],
  ]) {
    it(`replaces the eBay loading indicator with a direct set link for ${name}`, () => {
      checkOffer({
        url: "https://www.ebay.de/itm/166420874641",
        set: "3871",
        markup: '<div class="x-bin-price">49,00 €</div>',
        failure,
      })
    })
  }

  it("finds the Steinehelden product price", () => {
    checkOffer({
      url: "https://steinehelden.de/lego-creator-expert-orchidee-10311/",
      set: "10311",
      markup: '<div class="product-detail-price-container"><p class="product-detail-price">39,99 €</p></div>',
    })
  })

  it("finds the Amazon desktop price", () => {
    checkOffer({
      url: "https://www.amazon.de/LEGO-43230-Disney-Kamera-Maus-Minifiguren/dp/B0BV7BMPVS",
      set: "43230",
      markup: '<div id="corePriceDisplay_desktop_feature_div">119,99 €</div>',
    })
  })

  it("finds the price on an OTTO product page", () => {
    checkOffer({
      url: "https://www.otto.de/p/lego-orchidee-10311-C1512264359/",
      set: "10311",
      markup: '<div class="pdp_price__inner"><div class="pdp_price__price-and-vat">49,99 €</div></div>',
    })
  })

  it("ignores hidden prices and recommendations at Smyths Toys", () => {
    checkOffer({
      url: "https://www.smythstoys.com/de/de-de/spielzeug/lego/lego-botanicals/lego-botanicals-10311-orchidee/p/204044",
      set: "10311",
      markup: `<div class="productdetail-wrap">
        <div hidden><span class="ios-price">49,99 €</span></div>
        <div class="buy"><span class="ios-price">39,99 €</span></div>
        <a href="/recommendation"><div><span class="ios-price">9,99 €</span></div></a>
      </div>`,
    })
  })
})
