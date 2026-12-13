// Reduced product markup. data-anchor marks the main shop price below the comparison.
const amazon = '<div id="rightCol"><div id="corePrice_feature_div">49 €</div></div><div id="centerCol"><div hidden id="corePriceDisplay_desktop_feature_div">45 €</div><div data-anchor id="corePriceDisplay_desktop_feature_div">49 €</div></div>'
const alza = '<div class="price-detail"><div data-anchor class="price-detail__row"><div data-testid="price-primary">39 €</div></div><div class="price-detail__row">ohne MwSt.</div></div>'
const mms = '<div data-test="mms-pdp-offer-selection"><div data-anchor data-test="mms-product-price">49 €</div><button>Kaufen</button></div>'
const thalia = '<artikel-preis><section data-anchor class="artikel-preis-wrapper"><div class="preis"><p data-test="artikelpreis">44 €</p></div></section></artikel-preis>'
const disney = '<div class="product-detail__content-summary"><div data-anchor class="prices">39 €</div></div><div class="prices">12 €</div>'
export const lego = id => `<div data-test="sticky-footer-add-to-bag"><span data-test="product-price-display-price">49 €</span></div>
  <div data-test="product-overview-div"><span data-test="item-value">#${id}</span><h1>Orchidee</h1>
    <div class="ProductOverview_priceAvailabilityWrapper__new"><div data-anchor class="ProductPrice_wrapper__123"><span data-test="product-price-display-price">49 €</span></div>
    <span data-test="product-overview-availability">Jetzt verfügbar</span></div></div>
  <div data-test="product-leaf-price">19 €</div>`
export const detailCases = [
  ["www.alternate.de/LEGO/10311-Orchidee/html/product/1818749", '<div id="product-top-right"><div id="tle-details-price-section" data-anchor><span class="price">39 €</span></div></div>'],
  ["www.amazon.de/dp/B0BV7BMPVS", amazon],
  ["www.amazon.fr/LEGO-Orchidee/dp/TEST", amazon],
  ["www.amazon.es/gp/product/TEST", amazon],
  ["www.alza.at/spielzeug/lego-creator-10311-orchidee-d7390308.htm", alza],
  ["www.alza.de/spielzeug/lego-creator-10311-orchidee-d7390308.htm", alza],
  ["www.thalia.de/shop/home/artikeldetails/A1062255737", thalia, "Orchidee"],
  ["www.bol.de/shop/home/artikeldetails/A1062255737", thalia, "Orchidee"],
  ["www.buecher.de/shop/home/artikeldetails/A1062255737#bol", thalia, "Orchidee"],
  ["www.ebay.de/itm/407166781743", '<div class="x-bin-price" data-anchor><div class="x-price-primary">49 €</div><div class="x-vat-info">(inkl. MwSt.)</div></div>'],
  ["www.ebay.de/itm/167931372380", '<div class="x-item-condensed-card__content"><div class="x-item-condensed-card__banner">VERKAUFT</div><div class="x-item-condensed-card__price" data-anchor>30,99 €</div></div>'],
  ["www.galeria.de/produkt/lego-lego-icons-10311-orchidee-5702017224336", '<div data-testid="productDetails"><div data-anchor><span class="productPrice pdpProductPrice" data-testid="display-price">39 €</span><span class="crossed">49 €</span></div></div>'],
  ["www.jb-spielwaren.de/lego-10311-orchidee/a-10311/", '<div class="widget-item-price" data-anchor><span class="price h1">39 €</span></div><div class="widget-availability"></div>'],
  ["www.kleinanzeigen.de/s-anzeige/lego-botanicals-orchidee-10311/3513386412-23-2127", '<div id="viewad-main-info"><div data-anchor class="boxedarticle--flex--container"><h2 id="viewad-price">39 €</h2></div></div>'],
  ["www.lego.com/de-de/product/orchid-10311", lego("10311"), "Orchidee 10311 | LEGO"],
  ["www.mediamarkt.de/de/product/_lego-10311-orchidee.html", mms],
  ["www.saturn.de/de/product/_lego-10311-orchidee.html", mms],
  ["www.mueller.de/p/lego-10311-orchidee/", '<section class="abc_product-info__price-box" data-anchor><span data-testid="pdp-currentPrice-label">44 €</span></section><div class="sticky"><span data-testid="pdp-currentPrice-label">44 €</span></div>'],
  ["www.otto.de/p/orchidee-10311-lego-botanicals-konstruktionsspielsteine-608-st-made-in-europe-C1512264359/", '<div class="pdp_price"><div data-anchor class="pdp_price__price-and-vat"><div class="pdp_price__price">39 €</div></div></div>'],
  ["www.proshop.de/LEGO/LEGO-10311/123", '<div id="site-product-price-stock-buy-container"><span data-anchor class="site-currency-wrapper">49 €</span></div>'],
  ["www.shopdisney.de/lego-10311.html", disney],
  ["www.disneystore.de/lego-10311.html", disney],
  ["www.smythstoys.com/de/de-de/spielzeug/lego/lego-botanicals/lego-botanicals-10311-orchidee/p/204044", '<main class="productdetail-wrap"><div hidden><div class="ios-price">49 €</div></div><div data-anchor><div class="ios-price">49 €</div></div><a><div class="ios-price">9 €</div></a></main>'],
  ["steinehelden.de/lego-creator-expert-orchidee-10311/", '<div class="product-detail-price-container" data-anchor><p class="product-detail-price">39 €</p></div>'],
  ["www.toymi.eu/LEGO-10311", '<form id="buy_form"><div data-anchor class="price_wrapper"><div class="price h1">39 €</div></div></form>'],
  ["www.toys-for-fun.com/de/lego-orchidee-10311.html", '<div class="product-info-price" data-anchor>49 €</div>']
]
