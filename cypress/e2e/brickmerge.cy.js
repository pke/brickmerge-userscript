import { checkOffer } from "../support/offer"

describe("Brickmerge extension", () => {
  it("injects the comparison into the Alternate buy box", () => {
    checkOffer({
      url: "https://www.alternate.de/LEGO/10311-Orchidee/html/product/1818749",
      set: "10311",
      markup: '<div id="product-top-right"><div id="tle-details-price-section"><span class="price">49,99 €</span></div></div>',
    })
  })
})
