// ==UserScript==
// @name           brickmerge® Prices
// @name:de        brickmerge® Preise
// @namespace      https://brickmerge.de/
// @version        1.27.10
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
    const priceSource = "website";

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
     .brickmerge-price {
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
     .brickmerge-price a {
       color: #fff !important;
       font-weight: bold !important;
       text-decoration: underline !important;
     }
     .brickmerge-price a:hover {
       text-decoration: none !important;
     }
     .brickmerge-price img {
       height: 16px;
       display: inline;
       vertical-align: middle;
       margin-right: 0.3rem;
     }
     .brickmerge-price img.small {
       width: 16px;
     }
     .brickmerge-price:has(+ [data-test="mms-product-price"]) {
       margin-inline-start: auto !important;
     }`;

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
      "www.toymi.eu": ["#buy_form .price_wrapper:has(.price.h1)", "#buy_form .delivery-status", ".price.h1"],
      "www.toys-for-fun.com": [".product-info-price"],
    };

    const websiteUrl = id => `https://www.brickmerge.de/${id}`;

    class MissingPrice extends Error {}

    const priceAdapters = {
      website: {
        url: websiteUrl,
        parse(html, id) {
          const page = new DOMParser().parseFromString(html, "text/html");
          const canonical = page.querySelector('link[rel="canonical"]')?.getAttribute("href");
          if (!canonical) throw new Error("Missing brickmerge product URL");
          const url = new URL(canonical, websiteUrl(id));
          if (url.origin !== "https://www.brickmerge.de" || url.pathname.split("_")[0] !== "/" + id) {
            throw new Error("Unexpected brickmerge product page");
          }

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

    const { hostname } = location;
    if (hostname === "www.alternate.de" &&
        /^\/(?:listing\.xhtml|(?:Klemmbausteine\/)?Spielzeug\/LEGO[^/]*)\/?$/.test(location.pathname)) {
      if (priceSource === "website") startListing({
        rootSelector: "main#content", headerSelector: "#header_container",
        cardSelector: "a.productBox", itemSelector: "#listing .grid-container > a.productBox",
        titleSelector: ".product-name", priceSelector: "span.price", attributes: ["href"],
        setId: alternateSetId, place: placeAlternatePrice,
      });
      return;
    }
    if (targets[hostname] === amazon && /^\/s(?:\/|$)/.test(location.pathname)) {
      const cardSelector = '[data-component-type="s-search-result"]';
      if (priceSource === "website") startListing({
        rootSelector: "#search", cardSelector, itemSelector: "#search " + cardSelector,
        titleSelector: "h2",
        priceSelector: ':is([data-cy="price-recipe"], .s-price-instructions-style) ' +
          '.a-price:not(.a-text-price, [data-a-strike="true"], [data-a-color="secondary"])',
        attributes: ["href", "data-asin", "aria-label", "data-a-color", "data-a-strike", "data-cy"],
        setId: amazonSetId, place: placeAmazonPrice,
        priceLabel: hostname === "www.amazon.de" ? "brickmerge" : "brickmerge DE",
      });
      return;
    }
    const selectors = targets[hostname];
    if (!selectors) return;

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
      if (priceSource === "website") startListing({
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

    function makeBox({ title, price, href, icon, iconClass }) {
      const box = document.createElement("div");
      box.className = "brickmerge-price";
      box.setAttribute("role", "status");
      if (icon) {
        const image = document.createElement("img");
        image.src = icon;
        image.alt = "";
        if (Array.isArray(iconClass)) image.className = iconClass.join(" ");
        box.append(image);
      }
      box.append(title + ": ");
      if (href) {
        const link = document.createElement("a");
        link.href = href;
        link.textContent = price;
        box.append(link);
      } else {
        box.append("...");
      }
      return box;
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
        if (!listingStarted && priceSource === "website" && listPath.test(location.pathname)) {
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
      if (!document.querySelector("head style.brickmerge")) {
        const css = document.createElement("style");
        css.className = "brickmerge";
        css.textContent = style;
        document.head.append(css);
      }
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
        label.style.marginBottom = "1.4rem";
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
          priceLabel: hostname === "www.alza.at" ? "brickmerge DE" : "brickmerge",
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
            priceLabel: "brickmerge neu", identify: ebaySetId,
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
          attributes: ["href", "data-adid"], identify: classifiedSetId, priceLabel: "brickmerge neu",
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

    function listingSetId(name) {
      if (!name || !/^(?:(?:Gesponsert|Sponsored|Sponsorisé|Patrocinado)\s*[-–—:·]\s*)?LEGO[®™]?(?=\s|[-–—:])/i.test(name)) return;
      if (/\b(?:bundles?|multipack|doppelpack|ersatzteile?|leuchtsteine?|beleuchtung\w*|lichtset|vitrin[ea]s?|vitrinen|display case|light(?:ing)? kit|led|kompatibel mit)\b/i.test(name)) return;
      if (/(?:éclairage|iluminación|kit de luces|pièces de rechange|piezas de repuesto|compatible (?:avec|con)|\b(?:lot|pack) de \d)/i.test(name)) return;

      // A model year (e.g. 1966), piece count or seller's accessory reference is not a set ID.
      const ids = new Set();
      for (const match of name.matchAll(/\b([1-9]\d{3,4})(?:-([1-9]\d?))?\b(?!-\d)/g)) {
        const [token, number, variant] = match;
        const rest = name.slice(match.index + token.length);
        if (/^\s*[- ]?\s*(?:teile?|teilig\w*|stück|pi[eè]ces?|piezas?|pcs)\b/i.test(rest)) continue;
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
          method: "GET", url: websiteUrl(id), anonymous: true, nocache: true, timeout: 15000,
          onabort: failed, onerror: failed, ontimeout: failed,
          onload({ status, responseText, responseHeaders = "" }) {
            if (finished) return;
            if (status === 401 || status === 403) return finish({ stop: true });
            if (status === 429 || status === 503) {
              const retry = /^retry-after:[ \t]*([^\r\n]+)/im.exec(responseHeaders)?.[1].trim();
              const delay = /^\d+$/.test(retry) ? Number(retry) * 1000 : Date.parse(retry) - Date.now();
              return finish({ pause: Math.max(60000, delay || 0) });
            }
            if (status === 404 || status === 410) return finish({ missing: true });
            if (status !== 200) return failed();
            try {
              finish({ price: priceAdapters.website.parse(responseText, id).price });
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
      titleSelector, priceSelector, attributes, setId, place, priceLabel = "brickmerge",
    }) {
      const badge = "[data-bm-listing]";
      const cards = new WeakMap();
      const prices = new Map();
      const visible = new Set();
      const cache = new Map();
      const starts = [];
      const dwell = 300;
      const minute = 60000;
      let timer, observer, headerHeight, busy = false, stopped = false, nextStart = 0;

      const css = document.createElement("style");
      css.textContent = `
        [data-bm-listing] {
          display: block;
          width: fit-content;
          max-width: 100%;
          margin-inline-end: .25rem;
          padding: .1rem .25rem;
          border-radius: .25rem;
          font: 600 .8125rem/1.35 system-ui, sans-serif;
          color: #830020;
          background: #ffeaef;
          pointer-events: auto;
        }
        #search [data-bm-listing], [data-test="mms-cofr-product-card"] [data-bm-listing] { font-size: 13px; margin: 3px 0; padding: 2px 5px; }
        /* Wrap below the shop price in the narrow desktop price column. */
        @media (min-width: 768px) and (max-width: 1199px) {
          .listing [data-bm-listing] { order: 3; margin-inline-end: 0; }
        }
        @media (prefers-color-scheme: dark) {
          [data-bm-listing] { color: #ffd5df; background: #500d1e; }
        }`;

      function render(item, entry) {
        if (item.label?.isConnected && item.fetchedAt === entry.at) return;
        if (!css.isConnected) document.head.append(css);
        const label = item.label || document.createElement("span");
        item.label = label;
        item.fetchedAt = entry.at;
        label.dataset.bmListing = item.id;
        label.textContent = priceLabel + " " + entry.price;
        label.title = "Brickmerge · Abgerufen am " + new Date(entry.at).toLocaleString("de-DE");
        if (!label.isConnected) place(item.card, item.price, label);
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
        // A continuously visible quote stays readable with its original timestamp.
        // On return check wall time, even if the browser suspended background timers.
        if (item.label && !fresh(item.id)?.price) item.label.remove();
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
          const due = Math.max(rate.next, recent.length >= 6 ? recent[0] + minute : 0);
          if (due > now) return retryIn(due - now);
          if (!stillWanted(id) || now >= until) return;

          recent.push(now);
          await GM.setValue(rateKey, { starts: recent, next: now + 5000 });
          if (!stillWanted(id) || Date.now() >= until) return;
          const result = await requestListingPrice(id);
          const at = Date.now();
          if (at >= until) return;
          finish(id, result, at);
          const entry = fresh(id);
          if (entry) tab.bmQuotes = [...tab.bmQuotes.slice(-63), { id, ...entry }];
          const pause = result.stop ? minute : Math.max(5000, result.pause || 0);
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
            retryIn(Math.max(5000, result.pause || 0));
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

      function isCurrent({ card, price, id }) {
        if (!price.isConnected || !card.contains(price) || setId(card, price) !== id) return false;
        if (price.checkVisibility && !price.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
        const rect = price.getBoundingClientRect();
        const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
        return rect.width && rect.height && y >= headerHeight && card.contains(document.elementFromPoint(x, y));
      }

      // The visible set doubles as the queue. At most one request runs for all cards.
      function pump() {
        if (document.hidden) return;
        const now = performance.now();
        while (starts.length && starts[0] <= now - minute) starts.shift();
        const slot = Math.max(nextStart, starts.length >= 6 ? starts[0] + minute : 0);
        let wakeAt = Infinity, chosen, best = -1;
        for (const item of visible) {
          if (!isCurrent(item)) continue;
          const cached = fresh(item.id);
          if (cached) {
            if (cached.price) render(item, cached);
            else item.label?.remove();
            continue;
          }
          if (item.label?.isConnected || busy || stopped) continue;
          const due = item.checkShared ? item.readyAt : Math.max(item.readyAt, slot);
          if (due > now) {
            wakeAt = Math.min(wakeAt, due);
            continue;
          }
          const priority = item.card.matches(":focus-within") ? 2 : item.card.matches(":hover") ? 1 : 0;
          if (priority > best) {
            best = priority;
            chosen = item.id;
          }
        }
        if (chosen) load(chosen);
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
        const price = card.isConnected && card.matches(itemSelector) && card.querySelector(priceSelector);
        const id = price && setId(card, price);
        const old = cards.get(card);
        if (old && old.id === id && old.price === price) return;
        if (old) {
          observer.unobserve(old.price);
          visible.delete(old);
          prices.delete(old.price);
          cards.delete(card);
        }
        // Cloned cards may already contain the previous set's comparison.
        card.querySelectorAll(badge).forEach(label => label.remove());
        if (!id) return;
        const item = { id, price, card };
        cards.set(card, item);
        prices.set(price, item);
        observer.observe(price);
      }

      observePrices();
      if (header) new ResizeObserver(observePrices).observe(header);
      document.querySelectorAll(itemSelector).forEach(reconcile);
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
          else for (const node of nodes) {
            if (node.nodeType !== 1) continue;
            if (node.matches(cardSelector)) dirty.add(node);
            else node.querySelectorAll(cardSelector).forEach(child => dirty.add(child));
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
