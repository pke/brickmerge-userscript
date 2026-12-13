# brickmerge® Preise

[![GitHub](https://img.shields.io/badge/source-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/pke/brickmerge-userscript)
![GitHub tag checks state](https://img.shields.io/github/checks-status/pke/brickmerge-userscript/master)
![GitHub issues](https://img.shields.io/github/issues/pke/brickmerge-userscript)

GreaseMonkey UserScript welches den Bestpreis von brickmerge® zu Online Shop LEGO® Produktseiten hinzufügt.

<a href="https://greasyfork.org/de/scripts/477807-brickmerge-prices" style="padding: 1em; background: #005200;color: white">Jetzt installieren</a>

oder von https://openuserjs.org/scripts/pke/brickmerge%C2%AE_Prices

## Preisquelle

Auf Produktdetailseiten fragt das Userscript den aktuellen Bestpreis über den Server `brickmerge-userscript.hypermedia.rocks` ab. Der Server ruft die Brickmerge-API mit der Kennung `BrickMergeUserScript/<Version>` auf. Der API-Schlüssel bleibt auf dem Server. Schlägt die Abfrage fehl, führt der Link direkt zum Set, etwa [10358-1](https://www.brickmerge.de/10358-1). Smyths-Angebote sind bereits im Preisvergleich enthalten.

In `brickmerge.user.js` ist `const detailPriceSource = "api"` voreingestellt. Mit `"website"` liest das Script den Preis direkt aus der Produktseite auf `www.brickmerge.de`. Bei einem Script-Blocker muss die Domain der gewählten Preisquelle für XHR freigegeben sein.

## Unterstützte Online Shops

* ![alternate.de Logo](https://www.google.com/s2/favicons?sz=16&domain=alternate.de) [alternate.de](https://alternate.de)
* ![alza.de Logo](https://www.google.com/s2/favicons?sz=16&domain=alza.de) [alza.de](https://alza.de)
* ![alza.at Logo](https://www.google.com/s2/favicons?sz=16&domain=alza.at) [alza.at](https://alza.at)
* ![amazon.de Logo](https://www.google.com/s2/favicons?sz=16&domain=amazon.de) [amazon.de](https://amazon.de)
* ![amazon.es Logo](https://www.google.com/s2/favicons?sz=16&domain=amazon.es) [amazon.es](https://amazon.es)
* ![amazon.fr Logo](https://www.google.com/s2/favicons?sz=16&domain=amazon.fr) [amazon.fr](https://amazon.fr)
* ![bol.de Logo](https://www.google.com/s2/favicons?sz=16&domain=bol.de) [bol.de](https://bol.de) → [buecher.de](https://www.buecher.de)
* ![ebay.de Logo](https://www.google.com/s2/favicons?sz=16&domain=ebay.de) ebay.de
* ![galeria.de Logo](https://www.google.com/s2/favicons?sz=16&domain=galeria.de) galeria.de
* ![jb-spielwaren.de Logo](https://www.google.com/s2/favicons?sz=16&domain=jb-spielwaren.de) jb-spielwaren.de
* ![kleinanzeigen.de Logo](https://www.google.com/s2/favicons?sz=16&domain=kleinanzeigen.de) kleinanzeigen.de
* ![lego.com Logo](https://www.google.com/s2/favicons?sz=16&domain=lego.com) lego.com
* ![mediamarkt.de Logo](https://www.google.com/s2/favicons?sz=16&domain=mediamarkt.de) mediamarkt.de
* ![mueller.de Logo](https://www.google.com/s2/favicons?sz=16&domain=mueller.de) mueller.de
* ![otto.de Logo](https://www.google.com/s2/favicons?sz=16&domain=otto.de) otto.de
* ![proshop.de Logo](https://www.google.com/s2/favicons?sz=16&domain=proshop.de) proshop.de
* ![saturn.de Logo](https://www.google.com/s2/favicons?sz=16&domain=saturn.de) saturn.de
* ![shopdisney.de Logo](https://www.google.com/s2/favicons?sz=16&domain=shopdisney.de) shopdisney.de → [disneystore.de](https://www.disneystore.de)
* ![smythstoys.de Logo](https://www.google.com/s2/favicons?sz=16&domain=smythstoys.de) [smythstoys.com](https://www.smythstoys.com/de/de-de/)
* ![steinehelden.de Logo](https://www.google.com/s2/favicons?sz=16&domain=steinehelden.de) steinehelden.de
* ![thalia.de Logo](https://www.google.com/s2/favicons?sz=16&domain=thalia.de) thalia.de
* ![www.toymi.eu](https://www.google.com/s2/favicons?sz=16&domain=www.toymi.eu) www.toymi.eu
* ![toys-for-fun.com Logo](https://www.google.com/s2/favicons?sz=16&domain=toys-for-fun.com) toys-for-fun.com

MyToys verweist auf OTTO und Digitalo auf die [FAQ von Voelkner](https://www.voelkner.de/digitalo-FAQ.html). Die früheren Detailseiten dieser beiden Shops sind nicht mehr verfügbar.

## Tests

Die Tests verwenden lokale Shopseiten und Preisantworten. Sie benötigen keinen Brickmerge-Schlüssel. Für den ersten Lauf im Projektverzeichnis werden die Testbrowser einmalig installiert.

```sh
yarn install --frozen-lockfile
yarn --cwd tests install --frozen-lockfile
yarn --cwd tests playwright install --only-shell chromium firefox webkit
npm run test:all
```

* `npm test` startet Jest für die API und die Browseranbindung.
* `npm run test:node` prüft die Adapter, Setnummern, Preispositionen und den dynamischen Neuaufbau in Chrome.
* `npm run test:e2e` lädt die Erweiterung über die lokale `manifest.json` in Cypress mit Electron und prüft das Userscript mit Playwright in Chromium, Firefox und WebKit. Die beiden Läufe lassen sich über `npm --prefix tests run test:cypress` und `npm --prefix tests run test:playwright` einzeln starten.

Die nachgebildeten Shopseiten verhindern Ausfälle durch gelöschte Artikel oder Weiterleitungen. Bei Layoutänderungen müssen die Selektoren zusätzlich an aktuellen Produktseiten geprüft werden.

## Neuen Shop vorschlagen

Dazu einfach diese [Eingabemaske](https://github.com/pke/brickmerge-userscript/issues/new?template=new-site.yml) ausfüllen.
Oder selber einen PR erstellen ;)

## Und so sieht es aus

### alternate

![alternate](https://github.com/pke/brickmerge-userscript/blob/master/images/www.alternate.de.png?raw=true)

### alza

![alza](https://github.com/pke/brickmerge-userscript/blob/master/images/www.alza.de.png?raw=true)

### amazon.de

![amazon.de](https://github.com/pke/brickmerge-userscript/blob/master/images/www.amazon.de.png?raw=true)

### disney

![disney](https://github.com/pke/brickmerge-userscript/blob/master/images/disney.png?raw=true)

### ebay

![ebay.de](https://github.com/pke/brickmerge-userscript/blob/master/images/ebay.png?raw=true)

### lego

![lego](https://github.com/pke/brickmerge-userscript/blob/master/images/lego.png?raw=true)

### MediaMarkt

![MediaMarkt](https://github.com/pke/brickmerge-userscript/blob/master/images/www.mediamarkt.de.png?raw=true)

### Saturn

![saturn](https://github.com/pke/brickmerge-userscript/blob/master/images/www.saturn.de.png?raw=true)

### Smythstoys

![Smythstoys](https://github.com/pke/brickmerge-userscript/blob/master/images/smythstoys.png?raw=true)

### toys-for-fun

![toys-for-fun](https://github.com/pke/brickmerge-userscript/blob/master/images/www.toys-for-fun.de.png?raw=true)
### Mueller

![mueller](https://github.com/pke/brickmerge-userscript/blob/master/images/www.mueller.de.png?raw=true)

### Thalia

![thalia](https://github.com/pke/brickmerge-userscript/blob/master/images/www.thalia.de.png?raw=true)

<img src="./public/images/brickmerge.svg" style="background:#b00;height:32px;padding: 0.3rem"/>

## License

MIT
