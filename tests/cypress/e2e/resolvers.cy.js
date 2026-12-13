import { checkOffer } from "../../../cypress/support/offer"

describe("Shop price resolvers", () => {
  // Exercise the extension's own match patterns and layouts. They differ
  // from the userscript, particularly for Amazon, OTTO and Kleinanzeigen.
  for (const [path, markup] of [
    ["www.alza.at/spielzeug/lego-10311.htm", '<div class="price-detail__row">49 €</div>'],
    ["www.alza.de/spielzeug/lego-10311.htm", '<div class="price-detail__row">49 €</div>'],
    ["www.amazon.de/LEGO-10311/dp/TEST", '<div id="corePrice_feature_div">49 €</div>'],
    ["www.amazon.fr/LEGO-10311/dp/TEST", '<div id="corePrice_feature_div">49 €</div>'],
    ["www.amazon.es/LEGO-10311/dp/TEST", '<div id="corePriceDisplay_desktop_feature_div">49 €</div>'],
    ["www.bol.de/shop/home/artikeldetails/A123", '<artikel-informationen>49 €</artikel-informationen>'],
    ["www.ebay.de/itm/166420874641", '<div class="x-bin-price">49 €</div>'],
    ["www.galeria.de/produkt/lego-10311", '<div data-testid="productDetails"><h1>LEGO 10311</h1></div>'],
    ["www.jb-spielwaren.de/lego-10311/a-10311/", '<div class="widget-availability">Lieferbar</div>'],
    ["www.kleinanzeigen.de/s-anzeige/lego-10311/123", '<h2 id="viewad-title">LEGO 10311</h2>'],
    ["www.kleinanzeigen.de/s-anzeige/lego-10311/456", '<div class="ad-keydetails--price-and-shipping">49 €</div>'],
    ["www.lego.com/de-de/product/orchid-10311", '<div class="ProductOverviewstyles__PriceAvailabilityWrapper-1"><span data-test="product-price">49 €</span></div>'],
    ["www.mediamarkt.de/de/product/_lego-10311.html", '<div data-test="mms-pdp-offer-selection">49 €</div>'],
    ["www.mueller.de/p/lego-10311/", '<div class="mu-product-price mu-product-details-page__price">49 €</div>'],
    ["www.proshop.de/LEGO/LEGO-10311/123", '<div id="site-product-price-stock-buy-container"><span class="site-currency-wrapper">49 €</span></div>'],
    ["www.shopdisney.de/lego-10311.html", '<div class="prices">49 €</div>'],
    ["www.saturn.de/de/product/_lego-10311.html", '<div data-test="mms-pdp-offer-selection">49 €</div>'],
    ["www.smythstoys.com/de/de-de/spielzeug/lego/10311", '<div id="product-info"><div itemprop="price">49 €</div></div>'],
    ["steinehelden.de/lego-10311/", '<div itemprop="price">49 €</div>'],
    ["www.thalia.de/shop/home/artikeldetails/A123", '<artikel-informationen>49 €</artikel-informationen>'],
    ["www.toymi.eu/LEGO-10311", '<div class="price h1">49 €</div>'],
    ["www.toys-for-fun.com/de/lego-10311.html", '<div class="product-info-price">49 €</div>'],
  ]) {
    it("places the linked price at " + path, () => {
      checkOffer({ url: "https://" + path, set: "10311", markup })
    })
  }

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
