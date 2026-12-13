export const product = "LEGO® Technic 42172 McLaren P1"
export const googleOffer = (price, shop = "") => `<div class="sh-dgr__content">
  <small>${shop}</small><h3>${product}</h3><span class="a8Pemb">${price}</span></div>`

export const classified = (id, set, price = "65 € VB", name = "") => `<article data-adid="${id}">
  <h3><a href="/s-anzeige/lego-${set}/${id}-23-1">LEGO Technic ${set} ${name}</a></h3>
  <p class="text-secondary">${price}</p></article>`

export const jtl = `<div class="productbox"><div class="productbox-title"><a href="/lego-42172-p1">${product}</a></div>
  <div class="productbox-price">329,99 € *</div></div>`
export const offers = `<a class="_product-card-content_xyz" href="/offers/lego-42172-p1-4857AB/"><span class="_product-card-title_xyz">${product}</span>
  <span class="_product-card-price_xyz">329,99 €</span></a>`
export const shopify = `<div class="card"><h3 class="card__title"><a href="/products/lego-42172-p1">${product}</a></h3>
  <div class="price price--on-sale"><s>449,99 €</s><span class="price-item--sale">329,99 €</span></div></div>`
const cs = `<div class="m-product-card"><a href="/i/322222/lego-p1-42172"><h3 class="m-product-card__name">${product}</h3></a>
  <div class="m-product-card__price">EUR 329,99</div></div>`

export const catalogCases = [
  ["www.amazon.it/s?k=lego", `<div id="search"><div data-component-type="s-search-result" data-asin="B012345678">
    <div data-cy="title-recipe"><h2>LEGO</h2><a href="/dp/B012345678"><h2>Technic McLaren 42172, 3893 pezzi</h2></a></div>
    <div data-cy="price-recipe"><span class="a-price">329,99 €</span></div></div></div>`],
  ["www.thalia.at/kategorie/lego-technic-10213/", `<li class="tm-produktliste__eintrag"><a class="tm-produkt-link" href="/shop/home/artikeldetails/A123456">${product}</a><span class="tm-preis-wrapper__verkaufspreis">329,99 €</span></li>`],
  ["www.ideeundspiel.com/produkte/spielzeug/konstruktionsspielzeug/", offers],
  ["www.duo-shop.de/suche/?q=lego", offers],
  ["www.cw-mobile.de/catalogsearch/result/?q=lego", `<form class="product-item"><a class="product-item-link" href="/lego-42172.html">${product}</a>
    <div class="price-final_price"><span class="price">329,99 €</span></div></form>`],
  ["www.brickmo.com/lego/lego-technic/", `<div class="product--box"><a class="product--title" href="/lego/92732/lego-42172-p1">${product}</a><span class="price--default">€ 329,99 *</span></div>`],
  ["lucky-bricks.de/LEGO", jtl], ["kiseba.com/lego",jtl], ["elbbricks.com/Technic",jtl],
  ["brickcoast.de/LEGO-Technic",jtl],
  ["www.office-partner.de/search?query=lego", `<div class="listing-box"><a class="listing-box__link" href="/lego-42172-n2008256930"></a>
    <div class="listing-box__product-name">${product}</div><div class="price-widget"><div class="price">329,99 €</div></div></div>`],
  ["www.jacob.de/markenwelt/lego/", `<div class="product-box"><a class="jacob-product-name" href="/produkt/lego-42172-p1-1234567/">${product}</a>
    <div class="jacob-article-manufacturer-number">Hersteller-Nr.: 42172</div><span class="product-price">329,99 €</span></div>`],
  ["www.csmegastore.de/l/4076/lego-technik",cs], ["www.computersalg.de/search?q=lego", cs],
  ["www.coolshop.de/spielzeug/bau-und-konstruktionsspielzeug/", `<div class="product__card"><a class="product__card-link" href="/produkt/lego-42172/23FY4Z/">LEGO - McLaren (42172).</a>
    <div class="product__card-price">€ 330</div></div>`],
  ["collector-expert.de/collections/alle-lego-sets",shopify],
  ["www.kaufland.de/s/?search_value=lego",`<a class="base-product-tile" href="/product/495388608/"><span class="product-title">${product}</span><div class="product-price__final-price">329,99 €</div></a>`],
  ["www.ltoys.lu/page/brand/lego",`<a href="/product/205799"><article><img alt="McLaren P1 (42172)"><h3>LEGO®</h3><h2>McLaren P1</h2>
    <div class="text-xl">329,99 €</div><del>449,99 €</del></article></a>`],
  ["bausteinstore.de/lego-technic/", `<li class="product"><div class="woocommerce-loop-product__title"><a href="/lego-42172/">${product}</a></div>
    <span class="price"><del>449,99 €</del><ins><bdi>329,99 €</bdi></ins></span></li>`],
  ["www.coolblue.de/lego/lego-technic", `<li><a href="/produkt/972693/lego-mclaren-42172.html">${product}</a><del>€ 449,99</del><p><span>€ 329,99</span></p></li>`],
  ["www.conrad.de/de/o/lego-technic-0602022.html",`<article data-product-id="3165272"><h2><a href="/de/p/42172-lego-mclaren-3165272.html">42172 LEGO® Technic McLaren</a></h2>
    <span>329,99 €</span></article>`],
  ["www.galaxus.de/de/search?q=lego",`<article><a title="LEGO McLaren (42172, LEGO Technic)" href="/de/s5/product/lego-mclaren-42172-lego-technic-lego-53984348"></a><span>EUR329,99</span><span>EUR9,12/100Teile</span></article>`],
  ["www.joybuy.de/cms/lego",`<div class="style_UK_product_card_content__x"><a href="/dp/lego-42172/1234567"></a><div class="style_title__XX">${product}</div>
    <div class="style_mainPriceText_wrapper__ABC">329,99 €</div></div>`],
]

export const googlePaths = [
  "www.google.de/search?q=LEGO+42172",
  "www.google.com/search?q=lego+technic&udm=28",
  "www.google.at/search?q=LEGO+42172",
]
