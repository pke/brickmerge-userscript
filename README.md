# brickmerge® Preise

[![GitHub](https://img.shields.io/badge/source-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/pke/brickmerge-userscript)
![GitHub tag checks state](https://img.shields.io/github/checks-status/pke/brickmerge-userscript/master)
![GitHub issues](https://img.shields.io/github/issues/pke/brickmerge-userscript)

Das Userscript ergänzt LEGO®-Produktseiten, Suchergebnisse und Produktlisten um den Bestpreis von brickmerge®.

<a href="https://greasyfork.org/de/scripts/477807-brickmerge-prices" style="padding: 1em; background: #005200;color: white">Jetzt installieren</a>

oder von https://openuserjs.org/scripts/pke/brickmerge%C2%AE_Prices

## Preisquelle

Auf Produktdetailseiten fragt das Userscript den aktuellen Bestpreis über den Server `brickmerge-userscript.hypermedia.rocks` ab. Der Server ruft die Brickmerge-API mit der Kennung `BrickMergeUserScript/<Version>` auf. Der API-Schlüssel bleibt auf dem Server. Schlägt die Abfrage fehl, führt der Link direkt zum Set, etwa [10358-1](https://www.brickmerge.de/10358-1). Smyths-Angebote sind bereits im Preisvergleich enthalten.

In `brickmerge.user.js` ist `const detailPriceSource = "api"` voreingestellt. Mit `"website"` liest das Script den Preis direkt aus der Produktseite auf `www.brickmerge.de`. Bei einem Script-Blocker muss die Domain der gewählten Preisquelle für XHR freigegeben sein.

## Suchergebnisse und Produktlisten

Bei Alternate ergänzt das Script die Liste und das Mosaik in der [Suche](https://www.alternate.de/listing.xhtml?q=lego+auto) und in den [LEGO-Kategorien](https://www.alternate.de/Spielzeug/LEGO) um den aktuellen Brickmerge-Preis. Die Produktkarte führt weiterhin zu Alternate. Das Script gleicht die Setnummer im Namen mit der im Produktlink ab und überspringt Bundles und uneindeutige Treffer.

Auf [Amazon.de](https://www.amazon.de/s?k=lego+technic), [Amazon.fr](https://www.amazon.fr/s?k=lego+technic), [Amazon.es](https://www.amazon.es/s?k=lego+technic) und [Amazon.it](https://www.amazon.it/s?k=lego+technic) erscheint der Vergleich in Suchergebnissen und gefilterten Listen direkt unter dem Angebotspreis. In Frankreich, Spanien und Italien kennzeichnet `brickmerge DE` den deutschen Vergleichspreis. Versandkosten ins Ausland werden nicht neu berechnet. Auch bei englischer Anzeige erkennt das Script getrennte Überschriften für Marke und Produkt. Es sucht eine eindeutige Setnummer im LEGO-Produkttitel und gleicht die ASIN mit den verfügbaren Produktlinks ab. Es ignoriert unter anderem Modelljahre, Teilezahlen, erkennbare Beleuchtungssets und Angebote mit mehreren Setnummern. Es ruft keine zusätzlichen Amazon-Produktseiten ab.

Bei [MediaMarkt](https://www.mediamarkt.de/de/search.html?query=lego+auto) und [Saturn](https://www.saturn.de/de/search.html?query=lego+auto) erscheint der Vergleich über dem Preis in der Suche und in Kategorien. Die LEGO-Setnummer muss im Titel und im Produktlink übereinstimmen. Das gilt auch für Marktplatzangebote und nachgeladene Karten.

Bei [SteineHelden](https://steinehelden.de/search?search=lego+technic), [JB Spielwaren](https://www.jb-spielwaren.de/lego-technic/), [Toymi](https://www.toymi.eu/?qs=lego+technic) und [OTTO](https://www.otto.de/spielzeug/bausaetze/bausteine/?marke=lego&s=sets) prüft das Script die Setnummer im Titel und im Produktlink. Bei SteineHelden muss zusätzlich die Artikelnummer übereinstimmen. Bei JB funktioniert der Vergleich auch im Suchfenster der Kopfzeile. Erkennbare Artikelpakete und ganze Boxen werden übersprungen. Auf OTTO wartet das Script, bis die Karte einen Angebotspreis enthält.

Bei [Kleinanzeigen](https://www.kleinanzeigen.de/s-lego-technic/k0) bezeichnet `brickmerge neu` den Neupreis zum Vergleich mit dem Angebot. Zustand und Vollständigkeit des angebotenen Sets werden nicht bewertet. Der Titel muss LEGO und eine eindeutige fünfstellige Setnummer enthalten, die auch im Anzeigenlink steht. Anzeigen ohne Eurobetrag, erkennbare Gesuche, Konvolute und reine Verpackungsangebote werden übersprungen. Für den Preisabruf verwendet das Script nur die Setnummer.

Auch [Alza.de](https://www.alza.de/search.htm?exps=lego%20422), [Alza.at](https://www.alza.at/search.htm?exps=lego%20422), [Proshop](https://www.proshop.de/LEGO-Technic), [Smyths Toys](https://www.smythstoys.com/de/de-de/search?text=lego+technic), [Toys for Fun](https://www.toys-for-fun.com/de/lego/technic.html), [Disney Store](https://www.disneystore.de/marken/lego), [Müller](https://www.mueller.de/search/?q=lego+technic) und [Galeria](https://www.galeria.de/marken/lego-r/technic) unterstützen die Suche und die LEGO-Kategorien. Die Setnummer wird mit dem Produktlink abgeglichen. Auf Alza.at kennzeichnet `brickmerge DE` den deutschen Vergleichspreis. Im [LEGO Shop](https://www.lego.com/de-de/themes/technic) steht die Setnummer am Ende des Produktlinks.

Bei [Thalia.de](https://www.thalia.de/suche?sq=lego%20technic), [Thalia.at](https://www.thalia.at/kategorie/lego-technic-10213/) und [bücher.de](https://www.buecher.de/kategorie/lego-technic-10213/) prüft das Script den Artikeltitel und die angezeigte Setnummer, sofern vorhanden. Wenn die Weiterleitung von bol.de den LEGO-Suchbegriff hinter dem Fragment #bol ablegt, stellt das Script die Suche auf bücher.de wieder her.

Bei [eBay](https://www.ebay.de/sch/i.html?_nkw=lego+technic) zeigt `brickmerge neu` den Vergleich für eindeutig bezeichnete LEGO-Sets mit fünfstelliger Setnummer. Erkennbare Auktionen, Preisbereiche und Zubehörangebote werden übersprungen.

### Weitere Händler und Google

Die Suche und ausgewählte Kategorien sind auch für diese Händler eingerichtet.

| Händlergruppe | Weitere Anbieter |
| --- | --- |
| Spielwaren und Klemmbausteine | idee+spiel, duo-shop, Brickmo, Lucky Bricks, Kiseba, Elbbricks, Collector Expert, LToys, Bausteinstore und BrickCoast |
| Technik und Versand | CW Mobile, Office Partner, Jacob, CS Megastore (auch ComputerSalg), Coolshop, Coolblue, Conrad und Galaxus |
| Marktplätze | Kaufland.de und Joybuy.de |

Bei eindeutigen Eurobeträgen erscheint neben dem deutschen Vergleichspreis der Abstand zum Angebot. `Bestpreis` bedeutet hier, dass der angezeigte Artikelpreis exakt dem aktuellen Brickmerge-Preis entspricht. `5,00 € unter bm` bedeutet, dass der Händler das Set fünf Euro günstiger anbietet. Versand, Gutscheine und die Vertrauenswürdigkeit des Angebots sind nicht eingerechnet. Bei uneindeutigen Beträgen entfällt der Abstand.

Auf Elbbricks und Galaxus kann die Setnummer auf der Karte fehlen. Für sichtbare LEGO-Artikel prüft das Script dann höchstens eine öffentliche Produktseite alle zehn Sekunden pro Tab. Es verwendet dazu ausschließlich Produktpfade desselben Händlers ohne Parameter, Cookies, Weiterleitungen oder Referrer. Es prüft die Herstellernummer, bei Galaxus auch die ausdrücklich genannte LEGO-Produktnummer oder eine eindeutige Modellangabe am Anfang der Beschreibung. Jeder Produktpfad wird pro Seite höchstens einmal abgefragt.

Auf [Google.de](https://www.google.de/search?q=LEGO+42172), Google.at und Google.com berücksichtigt das Script bei Suchen mit dem Wort LEGO normale Treffer, Shopping, Produktkarussells, gesponserte Produkte und Bilder. Jeder Treffer muss selbst ein Set erkennen lassen. Bei einer eindeutigen Setnummer in der Suche erscheint nach dem ersten passenden Preisabruf zusätzlich ein Link zum Set. Das Script gleicht die Suchanfrage lokal ab. Für die Preisabfrage geht nur die Setnummer an Brickmerge. Das Script öffnet keine Händlerlinks aus Google.

### Wie aktuell ist der Preis?

Der Vergleich startet, wenn mindestens die Hälfte des Shoppreises 300 ms lang sichtbar ist. Karten mit Tastaturfokus oder unter dem Mauszeiger haben Vorrang. Beim schnellen Scrollen fallen ausstehende Vergleiche für ausgeblendete Karten weg. Die Listenansicht verwendet die öffentlichen Produktseiten von Brickmerge über die Preisquelle `website`.

* **30 Sekunden ab dem Abruf** können weitere Karten desselben Sets den Preis übernehmen. Die Frist beginnt dabei nicht von vorn. Auch nachgeladene Karten und andere Shop-Tabs profitieren davon.
* **Beim erneuten Einblenden** einer Karte oder eines Tabs prüft das Script die Frist. Ist sie abgelaufen, verschwindet der alte Preis und das Script fragt ihn erneut ab, sobald die Warteschlange es zulässt.
* **Beim Lesen** bleibt ein durchgehend sichtbarer Preis stehen. Es gibt keine laufenden Aktualisierungen im Hintergrund. Bewege den Mauszeiger über den Vergleichspreis, um Datum und Uhrzeit des Abrufs zu sehen.
* **Fünf Minuten** wartet das Script bei einem fehlenden Set oder einem bestätigten Set ohne Angebot. Netzwerkfehler lösen stattdessen eine Pause aus. Eine vom Server angeforderte längere Wartezeit hat Vorrang.

### Mehrere Tabs

Mit Tampermonkey teilen sich die Shoplisten eines Profils eine laufende Abfrage für dasselbe Set. Es läuft höchstens eine Listenabfrage gleichzeitig, mit mindestens fünf Sekunden Pause nach der Antwort und maximal sechs Starts innerhalb von 60 Sekunden. Das gilt auch beim Wechsel zwischen Shops.

Das Script benötigt dafür die Tampermonkey-Funktionen `GM.getTab`, `GM.saveTab`, `GM.getTabs`, `GM.getValue` und `GM.setValue`. Die Tabdaten enthalten die kurzzeitig nutzbaren Setnummern, Preise und Abrufzeiten. Für die Abfragegrenzen speichert das Script dauerhaft nur Zeitangaben. Es speichert keine Produktseiten. Fehlen die benötigten Funktionen, gelten Cache und Abfragegrenzen innerhalb der einzelnen Seite.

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

Die frühere MyToys-Adresse führt zu [MyToys bei OTTO](https://www.otto.de/mytoys/). Dort unterstützt das Script auch die Produktkarussells.

## Tests

Die Tests verwenden lokale Shopseiten und Preisantworten. Sie benötigen keinen Brickmerge-Schlüssel. Für den ersten Lauf im Projektverzeichnis werden die Testbrowser einmalig installiert.

```sh
yarn install --frozen-lockfile
yarn --cwd tests install --frozen-lockfile
yarn --cwd tests playwright install --only-shell chromium firefox webkit
npm run test:all
```

* `npm test` startet Jest für die API und die Browseranbindung.
* `npm run test:node` prüft die Adapter, Setnummern, Preispositionen, Suchergebnisse, Produktlisten, das JB-Suchfenster sowie den dynamischen Neuaufbau in Chrome.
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
