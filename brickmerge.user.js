// ==UserScript==
// @name           brickmerge® Prices
// @name:de        brickmerge® Preise
// @namespace      https://brickmerge.de/
// @version        1.28.1
// @license        MIT
// @description    Shows the lowest brickmerge® price above the shop price
// @description:de Zeigt den brickmerge®-Bestpreis über dem Shoppreis an
// @author         Philipp Kursawe <pke@pke.fyi>
// @match          https://www.alternate.de/LEGO/*
// @match          https://www.alternate.de/html/product/*
// @match          https://www.alternate.de/listing.xhtml*
// @match          https://www.alternate.de/Spielzeug/LEGO*
// @match          https://www.alternate.de/Klemmbausteine/Spielzeug/LEGO*
// @match          https://www.alza.de/search.htm*
// @match          https://www.alza.de/spielzeug/lego-*
// @match          https://www.alza.at/search.htm*
// @match          https://www.alza.at/spielzeug/lego-*
// @match          https://www.amazon.de/s
// @match          https://www.amazon.de/s?*
// @match          https://www.amazon.de/s/*
// @match          https://www.amazon.de/*dp/*
// @match          https://www.amazon.de/*gp/product/*
// @match          https://www.amazon.de/*gp/aw/d/*
// @match          https://www.amazon.es/s
// @match          https://www.amazon.es/s?*
// @match          https://www.amazon.es/s/*
// @match          https://www.amazon.es/*dp/*
// @match          https://www.amazon.es/*gp/product/*
// @match          https://www.amazon.es/*gp/aw/d/*
// @match          https://www.amazon.fr/s
// @match          https://www.amazon.fr/s?*
// @match          https://www.amazon.fr/s/*
// @match          https://www.amazon.fr/*dp/*
// @match          https://www.amazon.fr/*gp/product/*
// @match          https://www.amazon.fr/*gp/aw/d/*
// @match          https://www.bol.de/suche
// @match          https://www.bol.de/suche?*
// @match          https://www.bol.de/kategorie/lego*
// @match          https://www.bol.de/shop/home/artikeldetails/*
// @match          https://www.buecher.de/suche
// @match          https://www.buecher.de/suche?*
// @match          https://www.buecher.de/kategorie/lego*
// @match          https://www.buecher.de/shop/home/artikeldetails/*
// @match          https://www.disneystore.de/search?*
// @match          https://www.disneystore.de/marken/lego*
// @match          https://www.disneystore.de/lego-*
// @match          https://www.ebay.de/sch/*
// @match          https://www.ebay.de/b/LEGO*
// @match          https://www.ebay.de/itm/*
// @match          https://www.galeria.de/suche?*
// @match          https://www.galeria.de/marken/lego*
// @match          https://www.galeria.de/produkt/lego-*
// @match          https://www.jb-spielwaren.de/*
// @match          https://www.kleinanzeigen.de/s-anzeige/*
// @match          https://www.kleinanzeigen.de/s-*/k*
// @match          https://www.kleinanzeigen.de/s-*/c*
// @match          https://www.kleinanzeigen.de/s-*/l*
// @match          https://www.lego.com/de-de/search?*
// @match          https://www.lego.com/de-de/themes/*
// @match          https://www.lego.com/de-de/categories/*
// @match          https://www.lego.com/de-de/product/*
// @match          https://www.mediamarkt.de/de/search.html*
// @match          https://www.mediamarkt.de/de/category/*
// @match          https://www.mediamarkt.de/de/product/_lego-*
// @match          https://www.mueller.de/search/*
// @match          https://www.mueller.de/b/lego/*
// @match          https://www.mueller.de/p/lego-*
// @match          https://www.otto.de/mytoys/*
// @match          https://www.otto.de/p/*
// @match          https://www.otto.de/suche/*
// @match          https://www.otto.de/spielzeug/*
// @match          https://www.proshop.de/?*s=*
// @match          https://www.proshop.de/LEGO-*
// @match          https://www.proshop.de/LEGO/*
// @match          https://www.shopdisney.de/search?*
// @match          https://www.shopdisney.de/marken/lego*
// @match          https://www.shopdisney.de/lego-*
// @match          https://www.saturn.de/de/search.html*
// @match          https://www.saturn.de/de/category/*
// @match          https://www.saturn.de/de/product/_lego-*
// @match          https://www.smythstoys.com/de/de-de/search?*
// @match          https://www.smythstoys.com/de/de-de/search/*
// @match          https://www.smythstoys.com/de/de-de/spielzeug/lego/*
// @match          https://steinehelden.de/*
// @match          https://www.thalia.de/suche
// @match          https://www.thalia.de/suche?*
// @match          https://www.thalia.de/kategorie/lego*
// @match          https://www.thalia.de/shop/home/artikeldetails/*
// @match          https://www.toys-for-fun.com/de/catalogsearch/result/*
// @match          https://www.toys-for-fun.com/de/lego*
// @match          https://www.toymi.eu/LEGO-*
// @match          https://www.toymi.eu/lego*
// @match          https://www.toymi.eu/LEGO_*
// @match          https://www.toymi.eu/?*qs=*
// @match          https://www.toymi.eu/search*
// @match          https://www.toymi.eu/navi.php?*qs=*
// @match          https://www.amazon.it/s
// @match          https://www.amazon.it/s?*
// @match          https://www.amazon.it/s/*
// @match          https://www.thalia.at/suche
// @match          https://www.thalia.at/suche?*
// @match          https://www.thalia.at/kategorie/lego*
// @match          https://www.ideeundspiel.com/produkte/*
// @match          https://www.ideeundspiel.com/suche*
// @match          https://www.ideeundspiel.com/search*
// @match          https://www.ideeundspiel.com/angebote*
// @match          https://www.ideeundspiel.com/offers?*
// @match          https://www.duo-shop.de/produkte/*
// @match          https://www.duo-shop.de/suche*
// @match          https://www.duo-shop.de/search*
// @match          https://www.duo-shop.de/angebote*
// @match          https://www.duo-shop.de/offers?*
// @match          https://www.cw-mobile.de/catalogsearch/*
// @match          https://www.cw-mobile.de/home/spielwaren/*
// @match          https://www.brickmo.com/lego*
// @match          https://www.brickmo.com/neu-bei-brickmo/*
// @match          https://www.brickmo.com/search*
// @match          https://www.brickmo.com/neuheiten/*
// @match          https://lucky-bricks.de/*
// @match          https://kiseba.com/*
// @match          https://elbbricks.com/*
// @match          https://brickcoast.de/*
// @match          https://www.office-partner.de/search*
// @match          https://www.office-partner.de/freizeit-hobby/*
// @match          https://www.jacob.de/markenwelt/lego*
// @match          https://www.jacob.de/suche*
// @match          https://www.jacob.de/search*
// @match          https://www.jacob.de/produkte/*lego*
// @match          https://www.csmegastore.de/l/*
// @match          https://www.csmegastore.de/s/*
// @match          https://www.csmegastore.de/search*
// @match          https://www.csmegastore.de/suche*
// @match          https://www.csmegastore.de/q/*
// @match          https://www.computersalg.de/l/*
// @match          https://www.computersalg.de/s/*
// @match          https://www.computersalg.de/search*
// @match          https://www.computersalg.de/suche*
// @match          https://www.computersalg.de/q/*
// @match          https://www.coolshop.de/spielzeug/*
// @match          https://www.coolshop.de/suche*
// @match          https://www.coolshop.de/search*
// @match          https://collector-expert.de/collections/*
// @match          https://collector-expert.de/search*
// @match          https://www.kaufland.de/s/*
// @match          https://www.kaufland.de/c/*lego*
// @match          https://www.ltoys.lu/page/*
// @match          https://www.ltoys.lu/search*
// @match          https://www.ltoys.lu/suche*
// @match          https://www.ltoys.lu/category/*
// @match          https://bausteinstore.de/*
// @match          https://www.coolblue.de/lego*
// @match          https://www.coolblue.de/suche*
// @match          https://www.coolblue.de/search*
// @match          https://www.conrad.de/de/o/*
// @match          https://www.conrad.de/de/search*
// @match          https://www.conrad.de/de/marken/*
// @match          https://www.conrad.de/de/brands/*
// @match          https://www.galaxus.de/de/search*
// @match          https://www.galaxus.de/de/s*/producttype/*
// @match          https://www.galaxus.de/de/brand/*
// @match          https://www.galaxus.de/de/s*/brand/*
// @match          https://www.joybuy.de/cms/*
// @match          https://www.joybuy.de/search*
// @match          https://www.joybuy.de/s/*
// @match          https://www.joybuy.de/category/*
// @match          https://www.google.de/search?*
// @match          https://www.google.de/shopping*
// @match          https://www.google.de/images?*
// @match          https://www.google.com/search?*
// @match          https://www.google.com/shopping*
// @match          https://www.google.com/images?*
// @match          https://www.google.at/search?*
// @match          https://www.google.at/shopping*
// @match          https://www.google.at/images?*
// @icon           https://www.google.com/s2/favicons?sz=64&domain=brickmerge.de
// @homepageURL	   https://github.com/pke/brickmerge-userscript
// @supportURL     https://github.com/pke/brickmerge-userscript/discussions
// @downloadURL    https://raw.githubusercontent.com/pke/brickmerge-userscript/master/brickmerge.user.js
// @run-at         document-end
// @grant          GM_xmlhttpRequest
// @grant          GM.getTab
// @grant          GM.saveTab
// @grant          GM.getTabs
// @grant          GM.getValue
// @grant          GM.setValue
// @connect        www.brickmerge.de
// @connect        brickmerge-userscript.hypermedia.rocks
// ==/UserScript==

(function() {
    'use strict';
    'use esversion:11';

    const detailPriceSource = "api";
    const listingPriceSource = "api";

    // Browser tests can also run the script without a userscript manager.
    const request = typeof GM_xmlhttpRequest === "function" ? GM_xmlhttpRequest :
      async ({ url, headers, timeout, nocache, onload, onerror }) => {
        try {
          const response = await fetch(url, { headers, cache: nocache ? "no-store" : "default", signal: AbortSignal.timeout(timeout) });
          onload({
            status: response.status, responseText: await response.text(),
            responseHeaders: "Retry-After: " + (response.headers.get("Retry-After") || ""),
          });
        } catch {
          onerror();
        }
      };

    const style = `
     .brickmerge-banner {
       background-color: #b00 !important;
       color: #fff !important;
       display: block !important;
       width: fit-content;
       max-width: 100%;
       box-sizing: border-box;
       font: 600 14px/1.45 system-ui, sans-serif !important;
       white-space: normal !important;
       margin: 0.5rem 0 !important;
       padding: 0.3rem 0.5rem !important;
     }
     .brickmerge-banner > span {
       display: inline-block;
       vertical-align: middle;
       max-width: 100%;
     }
     .brickmerge-banner strong, .brickmerge-banner a {
       display: inline !important;
       font: inherit !important;
       white-space: nowrap !important;
       color: #fff !important;
       font-weight: bold !important;
     }
     .brickmerge-banner a {
       text-decoration: underline !important;
     }
     .brickmerge-banner a:hover {
       text-decoration: none !important;
     }
     .brickmerge-banner img {
       height: 16px !important;
       width: 85px !important;
       max-width: 100% !important;
       object-fit: contain;
       display: inline-block !important;
       font: 10px/1 system-ui, sans-serif !important;
       vertical-align: middle;
       margin-right: 0.3rem;
     }
     .brickmerge-banner img.small {
       width: 16px !important;
     }
     .brickmerge-price:has(+ [data-test="mms-product-price"]) {
       margin-inline-start: auto !important;
     }`;

    function ensureBannerStyle() {
      if (document.querySelector("head style.brickmerge")) return;
      const css = document.createElement("style");
      css.className = "brickmerge";
      css.textContent = style;
      document.head.append(css);
    }

    const logo = `https://raw.githubusercontent.com/pke/brickmerge-userscript/master/public/images/brickmerge.svg`;

    // Place the comparison immediately before the first visible price block.
    // Prefer the main offer over sticky copies and recommendation cards.
    const amazon = [
      "#corePriceDisplay_desktop_feature_div", "#corePrice_feature_div",
      "#apex_desktop", "#usedBuySection", "#price"
    ];
    const alza = ['.price-detail__row:has([data-testid="price-primary"])', ".price-detail__row"];
    const thalia = ['artikel-preis .artikel-preis-wrapper', 'artikel-preis [data-test="artikelpreis"]', "artikel-informationen"];
    const disney = [".product-detail__content-summary .prices", ".product-detail .prices", "div.prices"];
    const mms = ['[data-test="mms-pdp-offer-selection"] [data-test="mms-product-price"]', '[data-test="mms-pdp-offer-selection"]'];
    const targets = {
      "www.alternate.de": ["#tle-details-price-section", "#product-top-right .price"],
      "www.alza.at": alza,
      "www.alza.de": alza,
      "www.amazon.de": amazon,
      "www.amazon.es": amazon,
      "www.amazon.fr": amazon,
      "www.amazon.it": amazon,
      "www.bol.de": thalia,
      "www.buecher.de": thalia,
      "www.disneystore.de": disney,
      "www.ebay.de": [".x-bin-price", ".x-price-primary", ".x-item-condensed-card__content .x-item-condensed-card__price"],
      "www.galeria.de": ['div:has(> .pdpProductPrice[data-testid="display-price"]:not(.crossed))', 'div[data-testid="productDetails"] h1'],
      "www.jb-spielwaren.de": [".widget-item-price", ".widget-availability"],
      "www.kleinanzeigen.de": ["#viewad-main-info .boxedarticle--flex--container:has(#viewad-price)", "#viewad-price", ".ad-keydetails--price-and-shipping"],
      "www.lego.com": [
        '[data-test="product-overview-div"] div:has(> [data-test="product-price-display-price"])',
        '[data-test="product-overview-div"] [data-test="product-price"]',
        '[class*="PriceAvailabilityWrapper"] [data-test="product-price"]'
      ],
      "www.mediamarkt.de": mms,
      "www.mueller.de": ['section[class*="product-info__price-box"]:has([data-testid="pdp-currentPrice-label"])', ".mu-product-price.mu-product-details-page__price"],
      "www.otto.de": [".pdp_price__price-and-vat", ".pdp_price__inner"],
      "www.proshop.de": ["#site-product-price-stock-buy-container .site-currency-wrapper"],
      "www.saturn.de": mms,
      "www.shopdisney.de": disney,
      "www.smythstoys.com": ['.productdetail-wrap div:has(> .ios-price)', '#product-info div[itemprop="price"]'],
      "steinehelden.de": [".product-detail-price-container", "div[itemprop=offers] .product--tax"],
      "www.thalia.de": thalia,
      "www.thalia.at": thalia,
      "www.toymi.eu": ["#buy_form .price_wrapper:has(.price.h1)", "#buy_form .delivery-status", ".price.h1"],
      "www.toys-for-fun.com": [".product-info-price"],
    };

    const websiteUrl = id => `https://www.brickmerge.de/${id}`;

    function checkProduct(url, id) {
      if (url.origin !== "https://www.brickmerge.de" || url.pathname.split("_")[0] !== "/" + id) {
        throw new Error("Unexpected brickmerge product page");
      }
    }

    class MissingPrice extends Error {}

    const priceAdapters = {
      website: {
        url: websiteUrl,
        parse(html, id) {
          const page = new DOMParser().parseFromString(html, "text/html");
          const canonical = page.querySelector('link[rel="canonical"]')?.getAttribute("href");
          if (!canonical) throw new Error("Missing brickmerge product URL");
          const url = new URL(canonical, websiteUrl(id));
          checkProduct(url, id);

          const price = Number(page.querySelector('meta[itemprop="lowPrice"]')?.content);
          const currency = page.querySelector('meta[itemprop="priceCurrency"]')?.content;
          if (!Number.isFinite(price) || price <= 0 || currency !== "EUR") {
            throw new MissingPrice("Missing brickmerge price");
          }

          const history = [...page.querySelectorAll('a[href="#offerlist"]')]
            .find(link => /^bisheriger Bestpreis:/i.test(link.textContent.trim()));
          const record = history?.querySelector("strong")?.textContent.replace(/[^\d,]/g, "").replace(",", ".");
          return {
            title: price <= Number(record) ? "ALL-TIME-BESTPREIS" : "Bestpreis",
            price: price.toLocaleString("de-DE", { style: "currency", currency }),
            href: url.href,
            icon: logo,
          };
        },
      },
      api: {
        url: id => `https://brickmerge-userscript.hypermedia.rocks/lowest/${id}`,
        headers: typeof GM_info === "undefined" || !GM_info?.script?.version ? {} : {
          "User-Agent": `BrickMergeUserScript/${GM_info.script.version}`,
        },
        parse(json) {
          const { title, links } = JSON.parse(json);
          const self = links?.find(link => link.rel?.includes("self"));
          const icon = links?.find(link => link.rel?.includes("icon"));
          if (!self?.title || !self.href?.startsWith("https://")) {
            throw new Error("Missing brickmerge offer");
          }
          return { title, price: self.title, href: self.href, icon: icon?.href || logo, iconClass: icon?.class };
        },
      },
    };

    const listingAdapter = priceAdapters[listingPriceSource];
    const { hostname } = location;
    if (hostname === "www.alternate.de" &&
        /^\/(?:listing\.xhtml|(?:Klemmbausteine\/)?Spielzeug\/LEGO[^/]*)\/?$/.test(location.pathname)) {
      startListing({
        rootSelector: "main#content", headerSelector: "#header_container",
        cardSelector: "a.productBox", itemSelector: "#listing .grid-container > a.productBox",
        titleSelector: ".product-name", priceSelector: "span.price", attributes: ["href"],
        setId: alternateSetId, place: placeAlternatePrice,
      });
      return;
    }
    if (targets[hostname] === amazon && /^\/s(?:\/|$)/.test(location.pathname)) {
      const cardSelector = '[data-component-type="s-search-result"]';
      startListing({
        rootSelector: "#search", cardSelector, itemSelector: "#search " + cardSelector,
        titleSelector: "h2",
        priceSelector: ':is([data-cy="price-recipe"], .s-price-instructions-style) ' +
          '.a-price:not(.a-text-price, [data-a-strike="true"], [data-a-color="secondary"])',
        attributes: ["href", "data-asin", "aria-label", "data-a-color", "data-a-strike", "data-cy"],
        setId: amazonSetId, place: placeAmazonPrice,
        priceLabel: hostname === "www.amazon.de" ? "Bestpreis" : "Bestpreis DE",
      });
      return;
    }
    if (!targets[hostname]) {
      if (window.self !== window.top) return;
      const googleHosts = ["www.google.de", "www.google.at", "www.google.com"];
      const google = googleHosts.includes(hostname);
      if (google && !/\bLEGO\b/i.test(new URLSearchParams(location.search).get("q") || "")) return;
      const catalog = google ? googleListing() : catalogListing(hostname);
      if (catalog) startListing(catalog);
      return;
    }
    const selectors = targets[hostname];

    // bol.de sometimes redirects /suche?sq=... to /suche#bol?sq=..., losing the query.
    if (hostname === "www.buecher.de" && location.pathname === "/suche" &&
        !location.search && location.hash.startsWith("#bol?")) {
      const term = new URLSearchParams(location.hash.slice(5)).get("sq");
      if (term && /\bLEGO\b/i.test(term)) {
        const url = new URL("/suche#bol", location.origin);
        url.searchParams.set("sq", term);
        location.replace(url.href);
        return;
      }
    }

    const listing = shopListing(location.pathname);
    if (listing) {
      startListing({
        ...listing,
        setId(card, price) {
          const title = card.querySelector(listing.titleSelector);
          // Ignore an RRP without a current offer while a price component is loading.
          if (!title || !(listing.hasPrice || hasEuroPrice)(price)) return;
          return listing.identify(card, title);
        },
      });
      if (!listing.withDetail) return;
    }

    // These shops replace the list with a product in the same document.
    const legoShop = hostname === "www.lego.com";
    const legoListPath = /^\/de-de\/(?:search$|themes\/|categories\/)/;
    const mediaShop = selectors === mms;
    const mediaListPath = /^\/de\/(?:search\.html$|category\/)/;
    const listPath = legoShop ? legoListPath : mediaListPath;
    let listingStarted = false;

    function startLegoListing() {
      const cardSelector = '[data-test="product-leaf"]';
      const titleSelector = 'a[data-test="product-leaf-image-link"]';
      startListing({
        rootSelector: '[data-test="product-listing"]', cardSelector, titleSelector,
        itemSelector: '[data-test="product-listing"] ' + cardSelector,
        priceSelector: '[data-test="product-leaf-price"]',
        attributes: ["href", "id", "data-test"],
        setId(card, price) {
          if (!legoListPath.test(location.pathname) || !hasEuroPrice(price)) return;
          const link = card.querySelector(titleSelector);
          if (link?.origin !== location.origin) return;
          const code = /^\/de-de\/product\/[^/]+-([1-9]\d{3,4})\/?$/.exec(link.pathname)?.[1];
          if (code && (!link.id || link.id === "product-link-" + code)) return code + "-1";
        },
        place: (card, price, label) => (price.closest('[data-test="product-leaf-price-row"]') || price).before(label),
      });
    }

    function startMediaListing() {
      const cardSelector = '[data-test="mms-cofr-product-card"]';
      const titleSelector = '[data-test="product-list-item-link"], [data-test="product-list-item-link_mp"]';
      startListing({
        rootSelector: "main", cardSelector, titleSelector,
        itemSelector: '[data-test="mms-search-srp-productlist"] ' + cardSelector,
        // The crossed-out RRP is nested one level deeper. Observe only the actual amount.
        priceSelector: '[data-test~="cofr-price"] > div > span[aria-hidden="true"]',
        attributes: ["href", "data-test", "aria-hidden"],
        setId: (card, price) => mediaSetId(card.querySelector(titleSelector), price),
        place: (card, price, label) => price.closest('[data-test~="cofr-price"]').before(label),
      });
    }

    function getSetNumber() {
      const pattern = /\b(\d{4,7}(?:-\d{1,2})?)\b/;
      if (hostname === "www.lego.com") {
        if (!location.pathname.includes("/product/")) return;
        const code = document.querySelector('[data-test="product-overview-div"] [data-test="item-value"]');
        const pathId = location.pathname.match(/-(\d{4,7})\/?$/)?.[1];
        const displayedId = code?.textContent.match(pattern)?.[1];
        // Navigation can update the URL and the visible offer in different frames.
        if (pathId && displayedId && displayedId.split("-")[0] !== pathId) return;
        return displayedId || pathId || document.title.match(pattern)?.[1];
      }
      const heading = document.querySelector("h1")?.textContent || "";
      for (const text of [heading, document.title]) {
        const match = /LEGO/i.test(text) && text.match(pattern);
        if (match) return match[1];
      }
      if (hostname === "steinehelden.de") return heading.match(pattern)?.[1] || document.title.match(pattern)?.[1];
    }

    function findAnchor() {
      for (const selector of selectors) {
        for (const element of document.querySelectorAll(selector)) {
          if (element.closest('a, button, [hidden], [aria-hidden="true"]')) continue;
          if (!element.getClientRects().length || getComputedStyle(element).visibility === "hidden") continue;
          return element;
        }
      }
    }

    function makeBox(offer) {
      const box = document.createElement("div");
      box.className = "brickmerge-price";
      box.setAttribute("role", "status");
      renderBanner(box, offer);
      return box;
    }

    function renderBanner(box, { title, price, href, icon, iconClass }) {
      box.classList.add("brickmerge-banner");
      box.replaceChildren();
      if (icon) {
        const image = document.createElement("img");
        image.src = icon;
        image.alt = "brickmerge";
        if (Array.isArray(iconClass)) image.className = iconClass.join(" ");
        box.append(image);
      }
      const caption = document.createElement("span");
      caption.textContent = title + ": ";
      box.append(caption);
      if (!price) return caption.append("...");
      // Never nest links inside the shop's own link or button.
      const amount = document.createElement(href ? "a" : "strong");
      if (href) amount.href = href;
      amount.textContent = price;
      caption.append(amount);
      return amount;
    }

    const adapter = priceAdapters[detailPriceSource];
    let active;
    function fetchPrice(entry) {
      const { id } = entry;
      const show = offer => {
        if (entry !== active) return;
        entry.box.remove();
        entry.box = makeBox(offer);
        sync();
      };
      const unavailable = () => show({
        title: "Bestpreis nicht verfügbar", price: "Set bei brickmerge öffnen", href: websiteUrl(id),
      });
      request({
        method: "GET",
        url: adapter.url(id),
        headers: adapter.headers,
        timeout: 15000,
        onabort: unavailable,
        onerror: unavailable,
        ontimeout: unavailable,
        onload({ status, responseText }) {
          if (status !== 200) return unavailable();
          let offer;
          try {
            offer = adapter.parse(responseText, id);
          } catch {
            return unavailable();
          }
          show(offer);
        },
      });
    }

    // Hydration may replace just the price, the entire buy box, or even <body>.
    // Keep the offer while its anchor is missing and reuse it when the DOM returns.
    function sync() {
      if ((mediaShop && !location.pathname.startsWith("/de/product/")) ||
          (legoShop && !location.pathname.startsWith("/de-de/product/"))) {
        active?.box.remove();
        active = undefined;
        if (!listingStarted && listPath.test(location.pathname)) {
          listingStarted = true;
          if (legoShop) startLegoListing();
          else startMediaListing();
        }
        return;
      }
      // Some shops clone the existing DOM, including the comparison itself.
      for (const copy of document.querySelectorAll(".brickmerge-price")) {
        if (copy !== active?.box) copy.remove();
      }
      const number = getSetNumber();
      const id = number && !number.includes("-") ? number + "-1" : number;
      if (active && active.id !== id) {
        active.box.remove();
        active = undefined;
      }
      if (!id) return;
      const anchor = findAnchor();
      if (!anchor) {
        active?.box.remove();
        return;
      }
      ensureBannerStyle();
      const firstLookup = !active;
      if (firstLookup) active = { id, box: makeBox({ title: "Bestpreis wird geladen" }) };
      active.anchor = anchor;
      if (anchor.previousElementSibling !== active.box) anchor.before(active.box);
      if (firstLookup) fetchPrice(active);
    }

    let pending = false;
    function scheduleSync() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        sync();
      });
    }
    function affectsProduct(change) {
      if (change.type === "characterData") {
        return change.target.parentElement?.closest('title, h1, [data-test="item-value"]');
      }
      if (change.type === "attributes" && active?.box.isConnected) {
        return change.target.contains(active.anchor) || change.target.matches(selectors.join(","));
      }
      return true;
    }
    new MutationObserver(changes => {
      if (listingStarted && !active && listPath.test(location.pathname)) return;
      if (!pending && changes.some(affectsProduct)) scheduleSync();
    }).observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ["class", "style", "hidden", "aria-hidden", "data-test", "data-testid"],
    });
    window.addEventListener("popstate", scheduleSync);
    window.addEventListener("resize", scheduleSync);
    window.navigation?.addEventListener("currententrychange", scheduleSync);
    sync();

    function alternateSetId(card) {
      const name = card.querySelector(".product-name")?.textContent.trim();
      if (!name || card.origin !== location.origin ||
          /\b(?:bundles?|multipack|doppelpack)\b|(?:[+&/]|und)\s*(?:LEGO\s*)?\d{4,5}\b/i.test(name)) return;
      // The mosaic has no space after the brand. The trailing product ID belongs to Alternate.
      const title = /^LEGO[®™]?\s*([1-9]\d{3,4})(?:-([1-9]\d?))?(?=[\s,]|$)/i.exec(name);
      const path = /^\/LEGO\/([1-9]\d{3,4})(?:-([1-9]\d?)(?=-|\/))?(?:-[^/]+)?\/html\/product\/\d+\/?$/i.exec(card.pathname);
      if (title && path && title[1] === path[1] && (title[2] || "1") === (path[2] || "1")) {
        return title[1] + "-" + (title[2] || "1");
      }
    }

    function placeAlternatePrice(card, price, label) {
      // The entire card is already a link. Keep it clickable, including the comparison.
      const left = card.querySelector(".card-footer .last-column.g-0 > .col:first-child");
      if (left && !left.children.length && !left.textContent.trim()) {
        label.style.setProperty("margin-bottom", "1.4rem", "important");
        left.append(label);
      } else {
        const column = price.parentElement;
        (column.matches(".col-auto") ? column : price).before(label);
      }
    }

    function amazonSetId(card, price) {
      // ASINs identify offers, not LEGO sets. Title and price can change in different frames.
      const asin = card.dataset.asin;
      if (!/^[A-Z0-9]{10}$/.test(asin || "")) return;
      const recipe = card.querySelector('[data-cy="title-recipe"]');
      const heading = recipe?.querySelector("h2") || card.querySelector("h2");
      if (!heading) return;
      const name = heading.textContent.trim() || heading.getAttribute("aria-label")?.trim();
      // English results can put the brand and linked model in separate headings.
      const split = /^LEGO[®™]?$/i.test(name);
      const title = split ? recipe?.querySelector("a[href] h2") : heading;
      if (!title || (split && title === heading)) return;
      const link = title.closest("a") || title.querySelector("a");
      for (const anchor of [link, price.closest("a")]) {
        const product = anchor?.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:\/|$)/);
        if (product && product[1] !== asin) return;
      }

      return listingSetId(split ? name + " " + title.textContent.trim() : name);
    }

    function mediaSetId(title, price) {
      if (!title || !mediaListPath.test(location.pathname) || !price.textContent.includes("€")) return;
      const link = title.closest("a") || title.querySelector("a");
      if (link?.origin !== location.origin) return;
      // Drop the shop article number. A following "-2-fast-2-furious" is part of the name.
      const slug = /^\/de\/product\/_lego-(.+)-\d+\.html$/i.exec(link.pathname)?.[1];
      const id = listingSetId(title.textContent.trim());
      if (id && slug?.split("-").includes(id.split("-")[0])) return id;
    }

    // Check an independent product reference. Shop and classified IDs are not set numbers.
    function linkedSetId(link, name, slug = link.pathname) {
      if (link.origin !== location.origin || !slug || !name) return;
      if (/\b(?:ganze box|artikelpaket|anschlusskabel|einzelteile|einzeiteile|bauanleitung\w*|aufkleber)\b/i.test(name)) return;
      const id = listingSetId(name);
      if (id && slug.split(/[/-]/).includes(id.split("-")[0])) return id;
    }

    function steineSetId(card, link) {
      let product;
      try {
        product = JSON.parse(card.dataset.productInformation);
      } catch {
        return;
      }
      if (product?.brand !== "LEGO") return;
      const id = linkedSetId(link, "LEGO " + link.textContent.trim());
      if (id && String(product.sku) === id.split("-")[0]) return id;
    }

    function classifiedSetId(card, link) {
      const match = /^\/s-anzeige\/([^/]+)\/(\d+)-/.exec(link.pathname);
      if (!match || match[2] !== card.dataset.adid) return;
      const name = link.textContent.trim();
      if (!/\bLEGO\b/i.test(name)) return;
      if (/\b(?:suche|gesucht?|kaufe|tausche|konvolut|sammlung|paket|anleitung\w*|kompatibel|zubehör|defekt)\b/i.test(name)) return;
      if (/\b(?:leerkarton|leer\w*|nur (?:die |der )?(?:ovp|karton|verpackung)|ohne (?:steine|inhalt)|kein lego)\b/i.test(name)) return;
      const id = linkedSetId(link, "LEGO " + name, match[1]);
      if (/^\d{5}-/.test(id)) return id;
    }

    function ottoSetId(card) {
      const title = card.querySelector(".reptile-product-title");
      const brand = card.querySelector(".reptile-product-brand")?.textContent.trim();
      if (!title || !/^LEGO[®™]?$/i.test(brand)) return;
      const link = card.querySelector('a[data-link-type="tile"]');
      const match = /^\/p\/(.+)-([a-z0-9]+)\/?$/i.exec(link?.pathname);
      if (match && match[2] === card.dataset.productId) {
        return linkedSetId(link, brand + " " + title.textContent.trim(), match[1]);
      }
    }

    function hasEuroPrice(price) {
      const amount = price.textContent.split(/UVP|Regulärer Preis/i, 1)[0];
      return /[1-9][\d.,]*\s*€/.test(amount);
    }

    function ebaySetId(card, title) {
      const link = title.closest("a");
      if (link?.origin !== location.origin || !/^\/itm\/(?:[^/]+\/)?\d+\/?$/.test(link.pathname)) return;
      const name = title.textContent.trim();
      if (/\b(?:gebote?|auktion|verkauft|beendet)\b|\bbis\s+(?:EUR|€)/i.test(card.textContent)) return;
      if (/\b(?:(?:bau)?anleitung\w*|konvolut|sammlung|paket|leer\w*|aufkleber|ersatz\w*|zubehör|defekt|einzelteile|moc|kompatibel)\b/i.test(name)) return;
      if (/\b(?:nur (?:die |der )?(?:ovp|karton|verpackung)|ohne (?:steine|inhalt)|kein lego)\b/i.test(name)) return;
      const id = listingSetId(name);
      if (/^\d{5}-/.test(id)) return id;
    }

    function shopListing(path) {
      // Keep observation scoped to the grid. A label goes outside the price element
      // so its own text can never be mistaken for an offer on a later update.
      function grid(rootSelector, cardSelector, titleSelector, priceSelector, options = {}) {
        return {
          rootSelector, cardSelector, titleSelector, priceSelector,
          itemSelector: rootSelector + " :is(" + cardSelector + ")", attributes: ["href"],
          place: (card, price, label) => price.before(label),
          identify: (card, title) => linkedSetId(title.closest("a"), title.textContent.trim()),
          ...options,
        };
      }
      if (selectors === thalia && (path === "/suche" || path.startsWith("/kategorie/"))) {
        return grid("main", ".tm-produktliste__eintrag", "a.tm-produkt-link, .tm-badges__badge", ".tm-preis-wrapper__verkaufspreis", {
          priceLabel: hostname === "www.thalia.at" ? "Bestpreis DE" : "Bestpreis",
          identify(card) {
            const link = card.querySelector("a.tm-produkt-link");
            if (link?.origin !== location.origin || !/^\/shop\/home\/artikeldetails\/A\d+/.test(link.pathname)) return;
            const id = listingSetId(link.textContent.trim());
            const code = card.querySelector(".tm-badges__badge")?.textContent.trim();
            if (id && (!/^\d{4,5}$/.test(code) || id === code + "-1")) return id;
          },
          place: (card, price, label) => (price.closest(".tm-preis-wrapper") || price).before(label),
        });
      }
      if (selectors === alza && (path === "/search.htm" || /^\/spielzeug\/lego-[^/]+\/\d+\.htm$/.test(path))) {
        return grid("#boxes", ".browsingitem", "a.name", ".js-price-box__primary-price__value", {
          priceLabel: hostname === "www.alza.at" ? "Bestpreis DE" : "Bestpreis",
          identify(card, link) {
            const slug = /^\/spielzeug\/(lego-.+)-d\d+\.htm$/i.exec(link.pathname)?.[1];
            if (slug) return linkedSetId(link, link.textContent.trim(), slug);
          },
          place: (card, price, label) => (price.closest(".price__price-box-wrapper") || price).before(label),
        });
      }
      if (hostname === "www.proshop.de" && (path === "/" || path.startsWith("/LEGO-"))) {
        return grid("#products", ".site-productlist-item", "a.site-product-link h2", ".price-container .site-currency-lg", {
          identify(card, title) {
            const link = title.closest("a");
            const slug = /^\/LEGO\/([^/]+)\/\d+\/?$/.exec(link.pathname)?.[1];
            if (slug) return linkedSetId(link, title.textContent.trim(), slug);
          },
          place: (card, price, label) => price.closest(".price-container").before(label),
        });
      }
      if (hostname === "www.smythstoys.com" && (/^\/de\/de-de\/search\/?$/.test(path) || path.includes("/c/"))) {
        return grid("#plp-content", "a", '[data-test="card-title"]', "div:has(> .text-price-lg)", {
          identify(card, title) {
            const slug = /\/lego\/(.+)\/p\/\d+\/?$/i.exec(card.pathname)?.[1];
            if (slug) return linkedSetId(card, title.textContent.trim(), slug);
          },
          place: (card, price, label) => price.parentElement.before(label),
        });
      }
      if (hostname === "www.toys-for-fun.com" && /^\/de\/(?:catalogsearch\/result\/|lego(?:\/|\.html$))/.test(path)) {
        return grid(".cs-grid-layout", ".cs-product-tile", ".cs-product-tile__name-link",
          '.price-wrapper[id^="product-price-"] .price', {
            identify(card, title) {
              const link = card.querySelector("a.cs-product-tile__thumbnail-link");
              if (link) return linkedSetId(link, title.textContent.trim(), link.pathname.replace(/\.html$/, ""));
            },
            place: (card, price, label) => (price.closest(".price-box") || price).before(label),
          });
      }
      if (selectors === disney && (path === "/search" || path.startsWith("/marken/"))) {
        return grid("#product-grid", ".product__tile", "a.product__tile_link", ".price .sales .value", {
          identify(card, link) {
            const slug = /^\/(lego-.+)-\d+\.html$/i.exec(link.pathname)?.[1];
            if (slug) return linkedSetId(link, link.textContent.trim(), slug);
          },
          place: (card, price, label) => price.closest(".price").before(label),
        });
      }
      if (hostname === "www.mueller.de" && !path.startsWith("/p/")) {
        return grid("main", 'article[class*="product-tile"]', 'a[href*="/p/lego-"] [class*="product-tile__product-name"]',
          '[data-testid="plp-currentPrice-label"]', {
            place: (card, price, label) => (price.closest('[class*="product-tile__product-price"]') || price).before(label),
          });
      }
      if (hostname === "www.galeria.de" && !path.startsWith("/produkt/")) {
        return grid("#productList", '[data-testid="product"]', ".productTitle, .productInfoLine",
          '[data-testid="display-price"]:not([data-testid="crossed-price"] *)', {
            identify(card) {
              const info = card.querySelector(".productInfoLine");
              const link = info?.closest("a");
              const brand = link?.querySelector(".productTitle")?.textContent.trim();
              const slug = /^\/produkt\/(lego-.+)-\d+$/i.exec(link?.pathname)?.[1];
              if (slug && brand) return linkedSetId(link, brand + " " + info.textContent.trim(), slug);
            },
            place: (card, price, label) => price.parentElement.before(label),
          });
      }
      if (hostname === "www.ebay.de" && !path.startsWith("/itm/")) {
        return grid("body", ".s-card, .su-item-card", "a.s-card__link .s-card__title, a.su-item-card__title",
          ".s-card__price, .su-item-card__price", {
            priceLabel: "Neupreis", identify: ebaySetId,
            hasPrice: price => /^(?:EUR\s*[1-9][\d.,]*|[1-9][\d.,]*\s*€)$/.test(price.textContent.trim()),
            place: (card, price, label) => price.parentElement.before(label),
          });
      }
      if (hostname === "www.otto.de" && path.startsWith("/mytoys/")) {
        return grid("body", "a.reco_cinema__adslink", ".reco_cinema__brand, .reco_cinema__name",
          '[data-testid="pricing_item"]', {
            attributes: ["href", "retail-price"],
            hasPrice: price => /^[1-9]\d*$/.test(price.getAttribute("retail-price")),
            identify(link) {
              const brand = link.querySelector(".reco_cinema__brand")?.textContent.trim();
              const name = link.querySelector(".reco_cinema__name")?.textContent.trim();
              const slug = /^\/p\/(.+)-[a-z0-9]+\/?$/i.exec(link.pathname)?.[1];
              if (slug && name && /^LEGO[®™]?$/i.test(brand)) return linkedSetId(link, brand + " " + name, slug);
            },
          });
      }
      if (hostname === "steinehelden.de" && (path === "/search" || path.startsWith("/lego/") ||
          document.querySelector(".cms-element-product-listing"))) {
        return {
          rootSelector: "#content-main", cardSelector: ".product-box",
          itemSelector: ".cms-listing-row .product-box",
          titleSelector: "a.product-name", priceSelector: ".product-price-wrapper .product-price",
          attributes: ["href", "data-product-information"], identify: steineSetId,
          place: (card, price, label) => price.closest(".product-price-wrapper").before(label),
        };
      }
      if (hostname === "www.jb-spielwaren.de") {
        // The header opens a Doofinder layer next to #page-body, even on a detail page.
        // Share the queue and cache with any product grid underneath it.
        return {
          rootSelector: "body", cardSelector: ".cmp-product-thumb, .dfd-card",
          itemSelector: ".product-list .cmp-product-thumb, .dfd-results-grid .dfd-card-type-products",
          titleSelector: "a.thumb-title, .dfd-card-title",
          priceSelector: ".prices .price, .dfd-card-row .dfd-card-pricing .dfd-card-price",
          attributes: ["href", "data-value"], withDetail: /\/a-\d+\/?$/.test(path),
          identify(card, title) {
            if (card.querySelector(".badge-bundle")) return;
            const link = title.matches("a") ? title : card.querySelector("a.dfd-card-link");
            const slug = /^\/([^/]+)\/a-\d+\/?$/.exec(link?.pathname)?.[1];
            if (slug) return linkedSetId(link, title.textContent.trim(), slug);
          },
          place: (card, price, label) => price.closest(".prices, .dfd-card-row").before(label),
        };
      }
      if (hostname === "www.toymi.eu" && (!path.startsWith("/LEGO-") || document.body.dataset.page === "2")) {
        return {
          rootSelector: "#content", cardSelector: ".productbox",
          itemSelector: "#product-list .productbox",
          titleSelector: ".productbox-title a", priceSelector: ".productbox-price",
          attributes: ["href"], identify: (card, link) => linkedSetId(link, link.textContent.trim()),
          place: (card, price, label) => price.before(label),
        };
      }
      if (hostname === "www.kleinanzeigen.de" && !path.startsWith("/s-anzeige/")) {
        return {
          rootSelector: "#srchrslt-results", cardSelector: "article[data-adid]",
          itemSelector: "#srchrslt-adtable article[data-adid]",
          titleSelector: ':is(h2,h3) a[href*="/s-anzeige/"]',
          priceSelector: "p.text-secondary, .aditem-main--middle--price-shipping--price",
          attributes: ["href", "data-adid"], identify: classifiedSetId, priceLabel: "Neupreis",
          place: (card, price, label) => (price.parentElement.matches(".flex") ? price.parentElement : price).before(label),
        };
      }
      if (hostname === "www.otto.de" && !path.startsWith("/p/")) {
        return {
          rootSelector: "#reptile-content", itemSelector: '#reptile-search-result article[data-qa="reptile-product-tile"]',
          cardSelector: 'article[data-qa="reptile-product-tile"]',
          titleSelector: ".reptile-product-title, .reptile-product-brand", priceSelector: ".reptile-pricing-item",
          attributes: ["href", "data-product-id", "data-link-type"], identify: ottoSetId,
          place: (card, price, label) => price.before(label),
        };
      }
    }

    // Listing-only domains. Selectors identify the card, product name and current price.
    // Generic price selectors require a single fully parseable amount (fourth field).
    function catalogListing(host) {
      const marketplace = ['a[class*="product-card-content_"][href*="/offers/"]',
        '[class*="product-card-title_"]', '[class*="product-card-price_"]'];
      const jtl = [".productbox", ".productbox-title a", ".productbox-price"];
      const cs = [".m-product-card", ".m-product-card__name", ".m-product-card__price"];
      const shops = {
        "www.ideeundspiel.com": marketplace, "www.duo-shop.de": marketplace,
        "lucky-bricks.de": jtl, "kiseba.com": jtl, "elbbricks.com": jtl,
        "brickcoast.de": jtl,
        "collector-expert.de": [".card", ".card__title a",
          ".price--on-sale .price-item--sale, .price:not(.price--on-sale) .price__regular .price-item--regular"],
        "www.computersalg.de": cs, "www.csmegastore.de": cs,
        "www.cw-mobile.de": [".product-item", "a.product-item-link", ".price-final_price .price:not(.old-price *)"],
        "www.brickmo.com": [".product--box", "a.product--title", ".price--default"],
        "www.office-partner.de": [".listing-box", ".listing-box__product-name", ".price-widget .price"],
        "www.jacob.de": [".product-box", "a.jacob-product-name", ".product-price"],
        "www.coolshop.de": [".product__card", "a.product__card-link", ".product__card-price"],
        "www.kaufland.de": ["a.base-product-tile", ".product-title", ".product-price__final-price"],
        "www.ltoys.lu": ['a[href*="/product/"] article', "h3", "div.text-xl"],
        "bausteinstore.de": ["li.product", ".woocommerce-loop-product__title a", ".price bdi"],
        "www.coolblue.de": ["li", 'a[href*="/produkt/"]', "p span", true],
        "www.conrad.de": ["article[data-product-id]", "h2 a", "span", true],
        "www.galaxus.de": ["article", 'a[href*="/product/"]', "span, div", true],
        "www.joybuy.de": ['div[class*="product_card_content__"]', 'div[class*="style_title__"]',
          'div[class*="mainPriceText_wrapper__"]'],
      };
      const spec = shops[host];
      if (!spec) return;
      const [cardSelector, titleSelector, priceSelector, strictAmount] = spec;
      const lookup = host === "elbbricks.com" || host === "www.galaxus.de" ? productReferences() : null;
      return {
        rootSelector: "body", cardSelector, itemSelector: cardSelector, priceSelector,
        titleSelector: titleSelector + ", .jacob-article-manufacturer-number",
        attributes: ["href", "title", "alt", "hidden", "aria-hidden", "data-product-id"],
        priceLabel: /\.(at|lu)$/.test(host) ? "Bestpreis DE" : "Bestpreis",
        place: (card, price, label) => price.after(label),
        resolveProduct: lookup?.resolve,
        readCard(card) {
          const title = [...card.querySelectorAll(titleSelector)].find(node =>
            node.closest(cardSelector) === card && (node.textContent.trim() || node.title || (host === "www.galaxus.de" && node.querySelector("img[alt]"))));
          if (!title) return;
          const link = title.closest("a[href]") || card.querySelector('a.listing-box__link, a[href*="/dp/"]');
          if (link?.origin !== location.origin) return;
          let name = title.textContent.trim() || title.title;
          if (host === "www.ltoys.lu") name += " " + (card.querySelector("img[alt]")?.alt || "");
          if (host === "www.galaxus.de") name = title.title || title.querySelector("img[alt]")?.alt || name;
          name = name.trim().replace(/^(?:NEU\s*[-–—]\s*|Produktbild\s+)/i, "")
            .replace(/^(\d{5})\s+LEGO[®™]?/i, "LEGO $1");
          if (!/^LEGO[®™]?(?:\s|[-–—:])/i.test(name) || accessory(name)) return;
          let id = listingSetId(name);
          // Older models often follow the theme name. Require the number in the slug too.
          if (!id && !/\b\d{5}\b/.test(name)) {
            const older = name.match(/\b[1-9]\d{3}\b/g) || [];
            if (older.length === 1 && link.pathname.split(/[-/_]/).includes(older[0])) {
              id = listingSetId(name.replace(older[0], "Set " + older[0]));
            }
          }
          const mpn = card.querySelector(".jacob-article-manufacturer-number")?.textContent.match(/\b\d{5}\b/)?.[0];
          if (mpn && id && mpn !== id.split("-")[0]) return;
          if (!id && mpn && !/\b\d{5}\b/.test(name)) id = listingSetId(name + " " + mpn);
          if (id && conflictingProduct(link, id)) return;
          const lookupURL = !id && !/\b\d{5}\b/.test(name) && lookup?.url(link);
          if (!id && !lookupURL) return;
          const offer = euroOffer(card, priceSelector, cardSelector, strictAmount);
          if (!offer) return;
          if (lookupURL) return lookup.read(lookupURL, offer);
          return { ...offer, id };
        },
      };
    }

    function conflictingProduct(link, id) {
      const slug = link?.pathname.split("/").filter(Boolean).pop() || "";
      const numbers = slug.match(/(?<!\d)[1-9]\d{4}(?!\d)/g);
      return /(?:^|[-_])lego/i.test(slug) && numbers && !numbers.includes(id.split("-")[0]);
    }

    function accessory(name) {
      return /\b(?:(?:bau)?anleitung\w*|instructions?|lichtsets?|beleuchtung\w*|leerkarton|leerverpackung|ersatz\w*|konvolut|zubehör|aufkleber|vitrin\w*|wandbild|wandrahmen|wandhalterung|acrylbox|schaukasten|wall (?:mount|frame)|light(?:ing)? kit|moc|kompatibel|compatible|led|bundle\w*|multipack|nur (?:die )?ovp|display case|gebraucht\w*|used)\b/i.test(name);
    }

    // Only compare a single, positive EUR amount. Never subtract an RRP, range or unit price.
    function euroCents(text) {
      const value = text.trim().replace(/\s*\*+$/, "").trim();
      if (!/^(?:€|EUR)|(?:€|EUR)$/i.test(value)) return;
      const raw = value.replace(/^(?:€|EUR)\s*|\s*(?:€|EUR)$/gi, "");
      if (!/^(?:\d{1,5}|\d{1,2}(?:\.\d{3}|,\d{3}|[ \u00a0\u202f]\d{3}))(?:[.,]\d{2})?$/.test(raw)) return;
      const fraction = raw.match(/[.,](\d{2})$/)?.[1];
      const euros = (fraction ? raw.slice(0, -3) : raw).replace(/\D/g, "");
      return Number(euros) * 100 + Number(fraction || 0) || undefined;
    }

    function euroOffer(card, selector, cardSelector, strict = false) {
      const offers = [];
      for (const price of card.querySelectorAll(selector)) {
        const text = price.textContent.trim();
        if (!/(?:€|EUR)\s*\d|\d\s*(?:€|EUR)/i.test(text)) continue;
        if (price.closest(cardSelector) !== card ||
            price.closest("del, s, strike, [hidden], .old-price, .compare-at-price, [data-bm-listing]") ||
            price.querySelector("[data-bm-listing]")) continue;
        if (price.checkVisibility && !price.checkVisibility({ checkVisibilityCSS: true })) continue;
        const discount = price.querySelector(".discount-amount")?.textContent.trim();
        const cents = euroCents(discount && text.endsWith(discount) ? text.slice(0, -discount.length) : text);
        if (strict && !cents) continue;
        offers.push({ price, cents });
      }
      const first = offers[0];
      if (first && offers.some(item => item.cents !== first.cents)) first.cents = undefined;
      return first;
    }

    function priceDifference(cents, reference) {
      const base = euroCents(reference);
      if (!cents || !base) return "";
      if (cents === base) return "gleicher Preis";
      const amount = (Math.abs(cents - base) / 100).toLocaleString("de-DE", { style: "currency", currency: "EUR" });
      return amount + (cents < base ? " unter bm" : " über bm");
    }

    function googleListing() {
      const cardSelector = ".tF2Cxc, .g, .sh-dgr__content, .UC8ZCe, [data-offer-id], .ivg-i, [data-docid]";
      const titleSelector = 'h3, .gkQHve, .tAxDx, [role="heading"], .Q6A6Dc, img[alt]';
      const priceSelector = ".VbBaOe, .a8Pemb, .T14wmb, .lmQWe";
      let summary;

      function query() {
        const q = new URLSearchParams(location.search).get("q") || "";
        if (/\bLEGO\b/i.test(q) && !accessory(q)) return q;
      }

      function readCard(card) {
        if (!query()) return;
        const image = card.matches(".ivg-i, [data-docid]");
        const organic = card.matches(".tF2Cxc, .g");
        const titles = organic ? "a[href] h3" : image ? "img[alt], .Q6A6Dc" : "h3, .gkQHve, .tAxDx, [role=heading]";
        const title = [...card.querySelectorAll(titles)].find(node =>
          node.closest(cardSelector) === card && (node.alt || node.textContent.trim()));
        if (!title) return;
        const name = (title.alt || title.textContent).trim();
        if (!/\bLEGO\b/i.test(name) || accessory(name)) return;
        const id = listingSetId("LEGO " + name);
        if (!id || conflictingProduct(title.closest("a[href]"), id)) return;
        let offer = euroOffer(card, priceSelector, cardSelector);
        if (!offer && !organic && !image) offer = euroOffer(card, "span", cardSelector, true);
        // Organic links and images often have no comparable offer.
        return { id, ...offer, price: offer?.price || title };
      }

      function onQuote(item, entry) {
        const q = query();
        if (!q || listingSetId("LEGO " + q) !== item.id) return;
        if (!entry.price) return summary?.remove();
        const root = document.querySelector("#search, #rso") || document.querySelector("main, [role=main]");
        if (!root || root.closest(cardSelector)) return;
        if (!summary?.isConnected) {
          summary = document.createElement("a");
          summary.dataset.bmSummary = item.id;
          summary.rel = "noreferrer noopener";
          summary.target = "_blank";
          summary.href = websiteUrl(item.id);
          if (getComputedStyle(root).display === "contents" && root.closest("#rcnt")) {
            root.closest("#rcnt").before(summary);
          } else root.prepend(summary);
        }
        renderBanner(summary, {
          title: "LEGO " + item.id.replace(/-1$/, "") + " · Bestpreis DE", price: entry.price, icon: logo,
        });
        summary.title = item.label.title;
      }

      return {
        rootSelector: "body", cardSelector, itemSelector: cardSelector, titleSelector,
        attributes: ["href", "alt", "data-offer-id", "data-docid", "aria-hidden", "hidden"],
        priceSelector: priceSelector + ", span", priceLabel: "Bestpreis DE",
        readCard, onQuote,
        ownsOverlay(card, hit) {
          // Shopping places the click target over its visual card, as a sibling.
          const overlay = hit?.closest(".njFjte[role=button]");
          if (!overlay || !card.matches(".UC8ZCe")) return false;
          const name = card.querySelector(".gkQHve")?.textContent.trim();
          return Boolean(name && overlay.getAttribute("aria-label")?.startsWith(name + "."));
        },
        place(card, price, label) {
          if (card.matches(".ivg-i, [data-docid]")) {
            const frame = card.querySelector("img[alt]")?.parentElement;
            if (frame) {
              if (getComputedStyle(frame).position === "static") frame.style.position = "relative";
              label.dataset.bmImage = "";
              frame.append(label);
              return;
            }
          }
          if (card.matches(".UC8ZCe")) {
            const row = price.closest('[role="group"]');
            (row && card.contains(row) ? row : price).after(label);
            return;
          }
          const anchor = price.closest("a");
          const target = anchor && anchor !== card && card.contains(anchor) ? anchor : price;
          target.after(label);
        },
        onNavigate(refresh) {
          let current = location.href;
          const changed = () => {
            if (location.href === current) return;
            current = location.href;
            summary?.remove();
            refresh();
          };
          window.navigation?.addEventListener("currententrychange", changed);
          window.addEventListener("popstate", changed);
        },
      };
    }

    // Some LEGO cards omit the manufacturer's number. Only allow public product paths,
    // with no query, cookies, redirect, or referrer. URLs stay local to this page.
    function productReferences() {
      const known = new Map();
      let stopped = false;
      return {
        url(link) {
          const product = hostname === "elbbricks.com" ? /^\/LEGO-[\w-]+\/?$/i :
            /^\/de\/s\d+\/product\/lego-[\w-]+-\d+\/?$/i;
          if (link.origin === location.origin && product.test(link.pathname)) return link.origin + link.pathname;
        },
        read(url, offer) {
          if (known.has(url)) {
            const id = known.get(url);
            if (id) return { ...offer, id };
          } else if (!stopped) return { ...offer, lookupURL: url };
        },
        async resolve(url) {
          if (stopped || known.has(url)) return;
          known.set(url, null);
          try {
            const response = await fetch(url, {
              credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", signal: AbortSignal.timeout(8000),
            });
            if (!response.ok) {
              if ([401, 403, 429, 503].includes(response.status)) stopped = true;
              return;
            }
            if (!response.headers.get("content-type")?.includes("text/html")) return;
            const template = document.createElement("template");
            template.innerHTML = await response.text();
            const numbers = new Set();
            function add(value) {
              const number = String(value).trim();
              if (/^[1-9]\d{4}$/.test(number)) numbers.add(number);
            }
            for (const node of template.content.querySelectorAll('[itemprop="mpn"]')) {
              add(node.getAttribute("content") || node.textContent);
            }
            if (hostname === "www.galaxus.de") {
              // The specification table can be deferred until the visitor expands it.
              for (const meta of template.content.querySelectorAll('meta[name="description"], meta[property="og:description"]')) {
                const description = meta.content.trim();
                const model = /^(?:(?:das|der|die)\s+)?LEGO[®™]?\s+(?:(?:set|technic|city|icons|friends|star wars|duplo)[®™]?\s+)?([1-9]\d{4})\b/i.exec(description);
                if (model && !accessory(description) && listingSetId("LEGO " + description) === model[1] + "-1") add(model[1]);
              }
              for (const row of template.content.querySelectorAll("tr")) {
                const [field, value] = row.cells;
                if (/^(?:LEGO Produktnummer|Herstellernr\.)$/.test(field?.textContent.trim())) add(value?.textContent);
              }
            }
            for (const node of template.content.querySelectorAll('script[type="application/ld+json"]')) {
              let data;
              try { data = JSON.parse(node.textContent); } catch { continue; }
              for (const product of [data?.["@graph"] || data].flat()) {
                if (product?.["@type"] === "Product") add(product.mpn);
              }
            }
            if (numbers.size === 1) known.set(url, numbers.values().next().value + "-1");
          } catch {
            // A missing or unreadable MPN must not turn a merchant SKU into a price lookup.
          }
        },
      };
    }

    function listingSetId(name) {
      if (!name || !/^(?:(?:Gesponsert|Sponsored|Sponsorisé|Patrocinado|Sponsorizzato)\s*[-–—:·]\s*)?LEGO[®™]?(?=\s|[-–—:])/i.test(name)) return;
      if (/\b(?:bundles?|multipack|doppelpack|ersatzteile?|leuchtsteine?|beleuchtung\w*|lichtset|vitrin[ea]s?|vitrinen|display case|light(?:ing)? kit|led|kompatibel mit)\b/i.test(name)) return;
      if (/(?:éclairage|iluminación|kit de luces|kit di luci|illuminazione|ricambi|compatibile con|pièces de rechange|piezas de repuesto|compatible (?:avec|con)|\b(?:lot|pack) de \d)/i.test(name)) return;

      // A model year (e.g. 1966), piece count or seller's accessory reference is not a set ID.
      const ids = new Set();
      for (const match of name.matchAll(/\b([1-9]\d{3,4})(?:-([1-9]\d?))?\b(?!-\d)/g)) {
        const [token, number, variant] = match;
        const rest = name.slice(match.index + token.length);
        if (/^\s*[- ]?\s*(?:teile?|teilig\w*|stück|pi[eè]ces?|piezas?|pezzi|pcs)\b/i.test(rest)) continue;
        if (number.length === 4 && (/^(?:19|20)\d{2}$/.test(number) ||
            !/(?:LEGO[®™]?|Set(?:-?Nr\.?)?)\s*$/i.test(name.slice(0, match.index)))) continue;
        ids.add(number + "-" + (variant || "1"));
      }
      if (ids.size === 1) return ids.values().next().value;
    }

    function placeAmazonPrice(card, price, label) {
      // Amazon groups the current and crossed-out price inside the same product link.
      const link = price.closest("a");
      (link && card.contains(link) ? link : price).after(label);
    }

    function requestListingPrice(id) {
      return new Promise(resolve => {
        let handle, finished = false;
        const finish = result => {
          if (finished) return;
          finished = true;
          clearTimeout(watchdog);
          resolve(result);
        };
        const failed = () => finish({ pause: 30000 });
        // Anonymous GM requests can use fetch, which may ignore the manager's timeout.
        const watchdog = setTimeout(() => {
          failed();
          handle?.abort?.();
        }, 15000);
        const options = {
          method: "GET", url: listingAdapter.url(id), headers: listingAdapter.headers,
          anonymous: true, nocache: true, timeout: 15000,
          onabort: failed, onerror: failed, ontimeout: failed,
          onload({ status, responseText, responseHeaders = "" }) {
            if (finished) return;
            if (status === 401 || status === 403) return finish({ stop: true });
            if (status === 429 || status === 502 || status === 503) {
              const retry = /^retry-after:[ \t]*([^\r\n]+)/im.exec(responseHeaders)?.[1].trim();
              const delay = /^\d+$/.test(retry) ? Number(retry) * 1000 : Date.parse(retry) - Date.now();
              return finish({ pause: Math.max(60000, delay || 0) });
            }
            if (status === 404 || status === 410) return finish({ missing: true });
            if (status !== 200) return failed();
            try {
              const { price, href } = listingAdapter.parse(responseText, id);
              if (listingPriceSource === "api") checkProduct(new URL(href), id);
              if (price === "unbekannt") return finish({ missing: true });
              if (!euroCents(price)) return failed();
              finish({ price });
            } catch (error) {
              // No offer is specific to one set. Stop on challenges or unexpected pages.
              finish(error instanceof MissingPrice ? { missing: true } : { stop: true });
            }
          },
        };
        try { handle = request(options); } catch { failed(); }
      });
    }

    function startListing({
      rootSelector, headerSelector, cardSelector, itemSelector,
      titleSelector, priceSelector, attributes, setId, place, priceLabel = "Bestpreis",
      readCard, resolveProduct, onQuote, onNavigate, ownsOverlay,
    }) {
      const badge = "[data-bm-listing]";
      const cards = new WeakMap();
      const prices = new Map();
      const visible = new Set();
      const cache = new Map();
      const starts = [];
      let nextProduct = 0;
      const dwell = 300;
      const minute = 60000;
      const { spacing, maxStarts } = listingPriceSource === "api"
        ? { spacing: 500, maxStarts: 20 }
        : { spacing: 5000, maxStarts: 6 };
      let timer, observer, headerHeight, busy = false, stopped = false, nextStart = 0;

      const css = document.createElement("style");
      css.textContent = `
        [data-bm-listing].brickmerge-banner {
          margin: 3px .25rem 3px 0 !important;
          padding: 3px 6px !important;
          pointer-events: auto;
        }
        [data-bm-listing] img {
          width: 68px !important; height: 13px !important;
        }
        [data-bm-listing] > small {
          display: block; font: 500 12px/1.4 system-ui, sans-serif; color: inherit;
        }
        /* Leave the shop price visible in Alternate's fixed-height rows. */
        a.productBox [data-bm-listing] {
          margin-block: 0 !important;
          padding-block: 0 !important;
        }
        a[data-bm-summary] {
          margin: 8px 16px !important; text-decoration: underline;
          grid-column: 1 / -1; max-width: calc(100% - 32px); justify-self: start;
        }
        [data-bm-listing][data-bm-image] {
          position: absolute; inset: 4px auto auto 4px; max-width: calc(100% - 8px);
          z-index: 1; pointer-events: none;
          font-size: 12px !important; line-height: 1.2 !important;
          margin: 0 !important; padding-block: 1px !important;
        }
        [data-bm-image] img {
          width: 60px !important; height: 12px !important;
        }
        /* Wrap below the shop price in the narrow desktop price column. */
        @media (min-width: 768px) and (max-width: 1199px) {
          .listing [data-bm-listing] { order: 3; margin-inline-end: 0 !important; }
        }`;

      function render(item, entry) {
        item.refresh = false;
        if (item.label?.isConnected && item.fetchedAt === entry.at) return;
        ensureBannerStyle();
        if (!css.isConnected) document.head.append(css);
        const label = item.label || document.createElement("span");
        item.label = label;
        item.fetchedAt = entry.at;
        label.dataset.bmListing = item.id;
        label.title = "Brickmerge · Abgerufen am " + new Date(entry.at).toLocaleString("de-DE");
        if (!label.isConnected) place(item.card, item.price, label);
        if (!item.amount) {
          const interactive = label.closest('a, button, [role="button"], [role="link"], [data-bm-image]');
          item.amount = renderBanner(label, {
            title: priceLabel, price: entry.price, icon: logo,
            href: interactive ? undefined : websiteUrl(item.id),
          });
          if (item.cents) {
            item.difference = document.createElement("small");
            label.append(item.difference);
          }
        } else {
          // Keep the link and its keyboard focus when a new quote arrives.
          item.amount.textContent = entry.price;
        }
        if (item.difference) item.difference.textContent = priceDifference(item.cents, entry.price);
        onQuote?.(item, entry);
      }

      function remember(id, price, at) {
        const entry = { price, at, expires: at + (price ? 30000 : 5 * minute) };
        if (cache.size >= 64) cache.delete(cache.keys().next().value);
        cache.set(id, entry);
        setTimeout(() => {
          if (cache.get(id) === entry) cache.delete(id);
        }, Math.max(0, entry.expires - Date.now()));
      }

      function fresh(id) {
        const entry = cache.get(id);
        const now = Date.now();
        if (entry && now >= entry.at && now < entry.expires) return entry;
        cache.delete(id);
      }

      function enter(item) {
        item.readyAt = performance.now() + dwell;
        item.checkShared = shared;
        // Refresh on return only. Keep the last confirmed price until we know more.
        item.refresh = item.label?.isConnected && !fresh(item.id)?.price;
      }

      function schedule() {
        clearTimeout(timer);
        if (!document.hidden) timer = setTimeout(pump, 0);
      }

      const shared = typeof GM !== "undefined" &&
        ["getTab", "saveTab", "getTabs", "getValue", "setValue"].every(name => typeof GM[name] === "function");
      const rateKey = "brickmerge.listing.rate";
      const token = shared && crypto.randomUUID();

      function retryIn(ms) {
        nextStart = performance.now() + ms;
      }

      function finish(id, result, at) {
        stopped = Boolean(result.stop);
        if (result.price || result.missing) remember(id, result.price, at);
        else {
          // A failed request must not keep retrying while the card stays in view.
          for (const item of visible) if (item.id === id) item.readyAt = Infinity;
        }
      }

      function stillWanted(id) {
        return !document.hidden && [...visible].some(item => item.id === id &&
          item.readyAt <= performance.now() && isCurrent(item));
      }

      // Each tab writes only its own slot. A contender first announces itself, then
      // verifies ownership after promotion. A late contender cannot evict a running
      // request. A closed tab disappears and a suspended tab loses its lease.
      async function available(id, promoted = false) {
        const tabs = Object.values(await GM.getTabs());
        const now = Date.now();
        // A single snapshot can fill other visible cards even during a rate pause.
        const ids = new Set();
        for (const item of visible) {
          item.checkShared = false;
          ids.add(item.id);
        }
        let taken = false;
        for (const tab of tabs) {
          const lock = tab.bmLock;
          if (lock && lock.token !== token && lock.until > now &&
              (lock.active || (!promoted && lock.token < token))) taken = true;
          for (const quote of tab.bmQuotes || []) {
            if (ids.has(quote.id) && quote.at <= now && quote.expires > now &&
                (cache.get(quote.id)?.at ?? 0) < quote.at) {
              remember(quote.id, quote.price, quote.at);
            }
          }
        }
        if (fresh(id)) return false;
        if (taken) {
          retryIn(400 + Math.random() * 200);
          return false;
        }
        return true;
      }

      // Expiration never starts a price request. Do not overwrite an in-flight
      // reservation when its response and the cleanup timer arrive together.
      let cleanupTimer;
      function planCleanup(tab) {
        clearTimeout(cleanupTimer);
        if (!tab.bmQuotes.length) return;
        const expires = Math.min(...tab.bmQuotes.map(q => q.expires));
        cleanupTimer = setTimeout(cleanup, Math.max(0, expires - Date.now()));
      }

      async function cleanup() {
        try {
          const tab = await GM.getTab();
          if (busy) {
            cleanupTimer = setTimeout(cleanup, 1000);
            return;
          }
          if (!tab.bmQuotes || tab.bmLock) return;
          tab.bmQuotes = tab.bmQuotes.filter(q => q.expires > Date.now());
          planCleanup(tab);
          await GM.saveTab(tab);
        } catch {
          // A suspended or unloaded tab may lose the manager connection.
          // Readers always check the absolute deadline independently.
        }
      }

      async function sharedLoad(id) {
        if (!await available(id) || performance.now() < nextStart || !stillWanted(id)) return;
        const tab = await GM.getTab();
        const until = Date.now() + 20000;
        tab.bmQuotes = (tab.bmQuotes || []).filter(q => q.expires > Date.now());
        tab.bmLock = { token, until, active: false };
        await GM.saveTab(tab);
        try {
          if (!await available(id)) return;
          tab.bmLock.active = true;
          await GM.saveTab(tab);
          if (!await available(id, true)) return;

          // Only timestamps survive closed tabs. Neither IDs nor prices are persistent.
          const rate = await GM.getValue(rateKey, { starts: [], next: 0 });
          const now = Date.now();
          const recent = rate.starts.filter(at => at > now - minute);
          const due = Math.max(rate.next, recent.length >= maxStarts ? recent[0] + minute : 0);
          if (due > now) return retryIn(due - now);
          if (!stillWanted(id) || now >= until) return;

          recent.push(now);
          await GM.setValue(rateKey, { starts: recent, next: now + spacing });
          if (!stillWanted(id) || Date.now() >= until) return;
          const result = await requestListingPrice(id);
          const at = Date.now();
          if (at >= until) return;
          finish(id, result, at);
          const entry = fresh(id);
          if (entry) tab.bmQuotes = [...tab.bmQuotes.slice(-63), { id, ...entry }];
          const pause = result.stop ? minute : Math.max(spacing, result.pause || 0);
          await GM.setValue(rateKey, { starts: recent, next: at + pause });
        } finally {
          delete tab.bmLock;
          tab.bmQuotes = tab.bmQuotes.filter(q => q.expires > Date.now());
          planCleanup(tab);
          await GM.saveTab(tab);
        }
      }

      async function load(id) {
        busy = true;
        try {
          if (shared) await sharedLoad(id);
          else {
            starts.push(performance.now());
            const result = await requestListingPrice(id);
            retryIn(Math.max(spacing, result.pause || 0));
            finish(id, result, Date.now());
          }
        } catch {
          // A manager failure must not create an unthrottled retry loop.
          for (const item of visible) item.checkShared = false;
          retryIn(30000);
        } finally {
          busy = false;
          schedule();
        }
      }

      async function resolveReference(url) {
        busy = true;
        try {
          await resolveProduct(url);
        } finally {
          nextProduct = performance.now() + 10000;
          busy = false;
          for (const item of [...prices.values()]) {
            if (item.lookupURL === url) reconcile(item.card);
          }
          schedule();
        }
      }

      function isCurrent({ card, price, id, lookupURL, cents }) {
        if (!price.isConnected || !card.contains(price)) return false;
        if (readCard) {
          const current = readCard(card);
          if (!current || current.price !== price || current.id !== id ||
              current.lookupURL !== lookupURL || current.cents !== cents) return false;
        } else if (setId(card, price) !== id) return false;
        if (price.checkVisibility && !price.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
        const rect = price.getBoundingClientRect();
        const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
        const hit = document.elementFromPoint(x, y);
        return rect.width && rect.height && y >= headerHeight && (card.contains(hit) || ownsOverlay?.(card, hit));
      }

      // The visible set doubles as the queue. At most one request runs for all cards.
      function pump() {
        if (document.hidden) return;
        const now = performance.now();
        while (starts.length && starts[0] <= now - minute) starts.shift();
        const slot = Math.max(nextStart, starts.length >= maxStarts ? starts[0] + minute : 0);
        let wakeAt = Infinity, chosen, best = -1;
        for (const item of visible) {
          if (!isCurrent(item)) continue;
          const cached = fresh(item.id);
          if (cached) {
            if (cached.price) render(item, cached);
            else {
              item.label?.remove();
              onQuote?.(item, cached);
            }
            continue;
          }
          if ((item.label?.isConnected && !item.refresh) || busy || stopped) continue;
          const due = item.lookupURL ? Math.max(item.readyAt, nextProduct) :
            item.checkShared ? item.readyAt : Math.max(item.readyAt, slot);
          if (due > now) {
            wakeAt = Math.min(wakeAt, due);
            continue;
          }
          const interest = item.card.matches(":focus-within") ? 2 : item.card.matches(":hover") ? 1 : 0;
          const priority = interest + (item.label?.isConnected ? 0 : 3);
          if (priority > best) {
            best = priority;
            chosen = item;
          }
        }
        if (chosen?.lookupURL) resolveReference(chosen.lookupURL);
        else if (chosen) load(chosen.id);
        else if (Number.isFinite(wakeAt)) timer = setTimeout(pump, Math.min(2147483647, Math.ceil(wakeAt - now)));
      }

      const header = headerSelector && document.querySelector(headerSelector);
      function observePrices() {
        const height = Math.ceil(header?.getBoundingClientRect().height || 0);
        if (height === headerHeight) return;
        headerHeight = height;
        observer?.disconnect();
        visible.clear();
        observer = new IntersectionObserver((entries, source) => {
          if (source !== observer) return;
          for (const entry of entries) {
            const item = prices.get(entry.target);
            if (!item) continue;
            if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
              if (!visible.has(item)) enter(item);
              visible.add(item);
            } else visible.delete(item);
          }
          schedule();
        }, { threshold: 0.5, rootMargin: "-" + height + "px 0px 0px" });
        for (const price of prices.keys()) observer.observe(price);
      }

      function reconcile(card) {
        const candidate = card.isConnected && card.matches(itemSelector);
        const offer = candidate && readCard?.(card);
        const price = candidate && (readCard ? offer?.price : card.querySelector(priceSelector));
        const id = price && (readCard ? offer.id : setId(card, price));
        const { lookupURL, cents } = offer || {};
        const old = cards.get(card);
        if (old && old.id === id && old.price === price &&
            old.lookupURL === lookupURL && old.cents === cents) return;
        if (old) {
          observer.unobserve(old.price);
          visible.delete(old);
          prices.delete(old.price);
          cards.delete(card);
        }
        // Cloned cards may already contain the previous set's comparison.
        card.querySelectorAll(badge).forEach(label => {
          if (!readCard || label.closest(cardSelector) === card) label.remove();
        });
        if (!id && !lookupURL) return;
        const item = { id, price, card, lookupURL, cents };
        cards.set(card, item);
        prices.set(price, item);
        observer.observe(price);
      }

      observePrices();
      if (header) new ResizeObserver(observePrices).observe(header);
      document.querySelectorAll(itemSelector).forEach(reconcile);
      onNavigate?.(() => {
        document.querySelectorAll(itemSelector).forEach(reconcile);
        schedule();
      });
      let root;
      const changesObserver = new MutationObserver(changes => {
        if (!root.isConnected) watchRoot();
        const dirty = new Set();
        for (const change of changes) {
          const target = change.type === "characterData" ? change.target.parentElement : change.target;
          if (!target || target.closest(badge)) continue;
          if (change.type === "characterData" && !target.closest(titleSelector) && !target.closest(priceSelector)) continue;
          const nodes = [...change.addedNodes, ...change.removedNodes];
          if (nodes.length && nodes.every(node => node.matches?.(badge))) continue;
          const card = target.closest(cardSelector);
          if (card) dirty.add(card);
          if (!card || readCard) for (const node of nodes) {
            if (node.nodeType !== 1) continue;
            if (node.matches(cardSelector)) dirty.add(node);
            if (readCard || !node.matches(cardSelector)) node.querySelectorAll(cardSelector).forEach(child => dirty.add(child));
          }
        }
        dirty.forEach(reconcile);
        if (dirty.size) schedule();
      });
      function watchRoot() {
        changesObserver.disconnect();
        root = document.querySelector(rootSelector) || document.documentElement;
        changesObserver.observe(root, {
          subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attributes,
        });
        // Detect replacement of the results area without watching every subtree on the page.
        for (let parent = root.parentElement; parent; parent = parent.parentElement) {
          changesObserver.observe(parent, { childList: true });
        }
      }
      watchRoot();
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) for (const item of visible) enter(item);
        schedule();
      });
      document.addEventListener("scrollend", schedule);
      document.addEventListener("pointerup", schedule);
      document.addEventListener("focusin", schedule);
      window.addEventListener("pageshow", schedule);
    }
})();
