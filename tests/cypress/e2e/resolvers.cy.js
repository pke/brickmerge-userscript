import { checkOffer } from "../../../cypress/support/offer"

describe("Shop price resolvers", () => {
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
