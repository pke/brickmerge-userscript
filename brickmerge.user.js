// ==UserScript==
// @name           brickmerge® Prices
// @name:de        brickmerge® Preise
// @namespace      https://brickmerge.de/
// @version        1.27.5
// @license        MIT
// @description    Displays lowest brickmerge® price next to offer price
// @description:de Zeigt den bisherigen Bestpreis von brickmerge® parallel zum aktuellen Preis an
// @author         Philipp Kursawe <pke@pke.fyi>
// @match          https://www.alternate.de/LEGO/*
// @match          https://www.alternate.de/html/product/*
// @match          https://www.alza.de/spielzeug/lego-*
// @match          https://www.alza.at/spielzeug/lego-*
// @match          https://www.amazon.de/*dp/*
// @match          https://www.amazon.de/*gp/product/*
// @match          https://www.amazon.de/*gp/aw/d/*
// @match          https://www.amazon.es/*dp/*
// @match          https://www.amazon.es/*gp/product/*
// @match          https://www.amazon.es/*gp/aw/d/*
// @match          https://www.amazon.fr/*dp/*
// @match          https://www.amazon.fr/*gp/product/*
// @match          https://www.amazon.fr/*gp/aw/d/*
// @match          https://www.bol.de/shop/home/artikeldetails/*
// @match          https://www.buecher.de/shop/home/artikeldetails/*
// @match          https://www.disneystore.de/lego-*
// @match          https://www.digitalo.de/products/*/*-LEGO-*
// @match          https://www.ebay.de/itm/*
// @match          https://www.galeria.de/produkt/lego-*
// @match          https://www.jb-spielwaren.de/*
// @match          https://www.kleinanzeigen.de/s-anzeige/*
// @match          https://www.lego.com/de-de/product/*
// @match          https://www.mediamarkt.de/de/product/_lego-*
// @match          https://www.mueller.de/p/lego-*
// @match          https://www.otto.de/p/*
// @match          https://www.proshop.de/LEGO/*
// @match          https://www.shopdisney.de/lego-*
// @match          https://www.saturn.de/de/product/_lego-*
// @match          https://www.smythstoys.com/de/de-de/spielzeug/lego/*
// @match          https://steinehelden.de/*
// @match          https://www.thalia.de/shop/home/artikeldetails/*
// @match          https://www.toys-for-fun.com/de/lego*
// @match          https://www.toymi.eu/LEGO-*
// @icon           https://www.google.com/s2/favicons?sz=64&domain=brickmerge.de
// @homepageURL	   https://github.com/pke/brickmerge-userscript
// @supportURL     https://github.com/pke/brickmerge-userscript/discussions
// @downloadURL    https://raw.githubusercontent.com/pke/brickmerge-userscript/master/brickmerge.user.js
// @run-at         document-end
// @grant          GM_xmlhttpRequest
// @grant          GM_info
// @connect        www.brickmerge.de
// @connect        brickmerge-userscript.hypermedia.rocks
// ==/UserScript==

(function() {
    'use strict';
    'use esversion:11';

    // Switch to "api" once the server can query brickmerge again.
    const priceSource = "website";

    // Browser tests can also run the script without a userscript manager.
    const request = typeof GM_xmlhttpRequest === "function" ? GM_xmlhttpRequest :
      async ({ url, headers, timeout, onload, onerror }) => {
        try {
          const response = await fetch(url, { headers, signal: AbortSignal.timeout(timeout) });
          onload({ status: response.status, responseText: await response.text() });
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
     [data-test="mms-product-price"] + .brickmerge-price {
       margin-inline-start: auto !important;
     }`;

    const logo = `https://raw.githubusercontent.com/pke/brickmerge-userscript/master/public/images/brickmerge.svg`;

    // Each selector identifies the block immediately above the comparison.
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
      "www.digitalo.de": [".large_order_5"],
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
            throw new Error("Missing brickmerge price");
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
        headers: typeof GM_info === "undefined" ? {} : {
          "User-Agent": `${navigator.userAgent} brickmerge/${GM_info.script.version} ${GM_info.scriptHandler}/${GM_info.version}`,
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
    const selectors = targets[hostname];
    if (!selectors) return;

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

    const adapter = priceAdapters[priceSource];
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
      if (anchor.nextElementSibling !== active.box) anchor.after(active.box);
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
      if (!pending && changes.some(affectsProduct)) scheduleSync();
    }).observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ["class", "style", "hidden", "aria-hidden", "data-test", "data-testid"],
    });
    window.addEventListener("popstate", scheduleSync);
    window.addEventListener("resize", scheduleSync);
    window.navigation?.addEventListener("currententrychange", scheduleSync);
    sync();
})();
