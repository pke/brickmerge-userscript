# brickmerge® Preise

[![GitHub](https://img.shields.io/badge/source-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/pke/brickmerge-userscript)
![GitHub tag checks state](https://img.shields.io/github/checks-status/pke/brickmerge-userscript/master)
![GitHub issues](https://img.shields.io/github/issues/pke/brickmerge-userscript)

Das Userscript ergänzt LEGO®-Produktseiten, Suchergebnisse und Produktlisten um den Bestpreis von brickmerge®.

<a href="https://greasyfork.org/de/scripts/477807-brickmerge-prices" style="padding: 1em; background: #005200;color: white">Jetzt installieren</a>

oder von https://openuserjs.org/scripts/pke/brickmerge%C2%AE_Prices

## Preisquelle

Auf Produktseiten und in Listen fragt das Userscript den Bestpreis für jedes Set einzeln über den Server `brickmerge-userscript.hypermedia.rocks` ab. Der Server ruft die Brickmerge-API mit der Kennung `BrickMergeUserScript/<Version>` auf. Der API-Schlüssel bleibt auf dem Server. Schlägt die Abfrage auf einer Produktseite fehl, führt der Link direkt zum Set, etwa [10358-1](https://www.brickmerge.de/10358-1). Smyths-Angebote sind bereits im Preisvergleich enthalten.

In `brickmerge.user.js` verwenden `detailPriceSource` und `listingPriceSource` standardmäßig `"api"`. Die Quellen lassen sich getrennt einstellen. Mit `"website"` liest das Script den Preis direkt aus der Produktseite auf `www.brickmerge.de`. Bei einem Script-Blocker muss die Domain der gewählten Preisquelle für XHR freigegeben sein.

## Suchergebnisse und Produktlisten

Das rote Banner mit Logo entspricht dem auf Produktseiten. Ein unterstrichener Preis öffnet das Set bei Brickmerge. Ist die ganze Karte bereits verlinkt, bleibt der Link des Händlers erhalten.

Bei Alternate ergänzt das Script die Liste und das Mosaik in der [Suche](https://www.alternate.de/listing.xhtml?q=lego+auto) und in den [LEGO-Kategorien](https://www.alternate.de/Spielzeug/LEGO) um den aktuellen Brickmerge-Preis. Die Produktkarte führt weiterhin zu Alternate. Das Script gleicht die Setnummer im Namen mit der im Produktlink ab und überspringt Bundles und uneindeutige Treffer.

Auf [Amazon.de](https://www.amazon.de/s?k=lego+technic), [Amazon.fr](https://www.amazon.fr/s?k=lego+technic), [Amazon.es](https://www.amazon.es/s?k=lego+technic) und [Amazon.it](https://www.amazon.it/s?k=lego+technic) erscheint der Vergleich in Suchergebnissen und gefilterten Listen direkt unter dem Angebotspreis. In Frankreich, Spanien und Italien kennzeichnet `Bestpreis DE` den deutschen Vergleichspreis. Versandkosten ins Ausland werden nicht neu berechnet. Auch bei englischer Anzeige erkennt das Script getrennte Überschriften für Marke und Produkt. Es sucht eine eindeutige Setnummer im LEGO-Produkttitel und gleicht die ASIN mit den verfügbaren Produktlinks ab. Es ignoriert unter anderem Modelljahre, Teilezahlen, erkennbare Beleuchtungssets und Angebote mit mehreren Setnummern. Es ruft keine zusätzlichen Amazon-Produktseiten ab.

Bei [MediaMarkt](https://www.mediamarkt.de/de/search.html?query=lego+auto) und [Saturn](https://www.saturn.de/de/search.html?query=lego+auto) erscheint der Vergleich über dem Preis in der Suche und in Kategorien. Die LEGO-Setnummer muss im Titel und im Produktlink übereinstimmen. Das gilt auch für Marktplatzangebote und nachgeladene Karten.

Bei [SteineHelden](https://steinehelden.de/search?search=lego+technic), [JB Spielwaren](https://www.jb-spielwaren.de/lego-technic/), [Toymi](https://www.toymi.eu/?qs=lego+technic) und [OTTO](https://www.otto.de/spielzeug/bausaetze/bausteine/?marke=lego&s=sets) prüft das Script die Setnummer im Titel und im Produktlink. Bei SteineHelden muss zusätzlich die Artikelnummer übereinstimmen. Bei JB funktioniert der Vergleich auch im Suchfenster der Kopfzeile. Erkennbare Artikelpakete und ganze Boxen werden übersprungen. Auf OTTO wartet das Script, bis die Karte einen Angebotspreis enthält.

Bei [Kleinanzeigen](https://www.kleinanzeigen.de/s-lego-technic/k0) bezeichnet `Neupreis` den Neupreis zum Vergleich mit dem Angebot. Zustand und Vollständigkeit des angebotenen Sets werden nicht bewertet. Der Titel muss LEGO und eine eindeutige fünfstellige Setnummer enthalten, die auch im Anzeigenlink steht. Anzeigen ohne Eurobetrag, erkennbare Gesuche, Konvolute und reine Verpackungsangebote werden übersprungen. Für den Preisabruf verwendet das Script nur die Setnummer.

Auch [Alza.de](https://www.alza.de/search.htm?exps=lego%20422), [Alza.at](https://www.alza.at/search.htm?exps=lego%20422), [Proshop](https://www.proshop.de/LEGO-Technic), [Smyths Toys](https://www.smythstoys.com/de/de-de/search?text=lego+technic), [Toys for Fun](https://www.toys-for-fun.com/de/lego/technic.html), [Disney Store](https://www.disneystore.de/marken/lego), [Müller](https://www.mueller.de/search/?q=lego+technic) und [Galeria](https://www.galeria.de/marken/lego-r/technic) unterstützen die Suche und die LEGO-Kategorien. Die Setnummer wird mit dem Produktlink abgeglichen. Auf Alza.at kennzeichnet `Bestpreis DE` den deutschen Vergleichspreis. Im [LEGO Shop](https://www.lego.com/de-de/themes/technic) steht die Setnummer am Ende des Produktlinks.

Bei [Thalia.de](https://www.thalia.de/suche?sq=lego%20technic), [Thalia.at](https://www.thalia.at/kategorie/lego-technic-10213/) und [bücher.de](https://www.buecher.de/kategorie/lego-technic-10213/) prüft das Script den Artikeltitel und die angezeigte Setnummer, sofern vorhanden. Wenn die Weiterleitung von bol.de den LEGO-Suchbegriff hinter dem Fragment #bol ablegt, stellt das Script die Suche auf bücher.de wieder her.

Bei [eBay](https://www.ebay.de/sch/i.html?_nkw=lego+technic) zeigt `Neupreis` den Vergleich für eindeutig bezeichnete LEGO-Sets mit fünfstelliger Setnummer. Erkennbare Auktionen, Preisbereiche und Zubehörangebote werden übersprungen.

### Weitere Händler und Google

Die Suche und ausgewählte Kategorien sind auch für diese Händler eingerichtet.

| Händlergruppe | Weitere Anbieter |
| --- | --- |
| Spielwaren und Klemmbausteine | idee+spiel, duo-shop, Brickmo, Lucky Bricks, Kiseba, Elbbricks, Collector Expert, LToys, Bausteinstore und BrickCoast |
| Technik und Versand | CW Mobile, Office Partner, Jacob, CS Megastore (auch ComputerSalg), Coolshop, Coolblue, Conrad und Galaxus |
| Marktplätze | Kaufland.de und Joybuy.de |

Bei eindeutigen Eurobeträgen erscheint neben dem deutschen Vergleichspreis der Abstand zum Angebot. `gleicher Preis` bedeutet hier, dass der angezeigte Artikelpreis exakt dem aktuellen Brickmerge-Preis entspricht. `5,00 € unter bm` bedeutet, dass der Händler das Set fünf Euro günstiger anbietet. Versand, Gutscheine und die Vertrauenswürdigkeit des Angebots sind nicht eingerechnet. Bei uneindeutigen Beträgen entfällt der Abstand.

Auf Elbbricks und Galaxus kann die Setnummer auf der Karte fehlen. Für sichtbare LEGO-Artikel prüft das Script dann höchstens eine öffentliche Produktseite alle zehn Sekunden pro Tab. Es verwendet dazu ausschließlich Produktpfade desselben Händlers ohne Parameter, Cookies, Weiterleitungen oder Referrer. Es prüft die Herstellernummer, bei Galaxus auch die ausdrücklich genannte LEGO-Produktnummer oder eine eindeutige Modellangabe am Anfang der Beschreibung. Jeder Produktpfad wird pro Seite höchstens einmal abgefragt.

Auf [Google.de](https://www.google.de/search?q=LEGO+42172), Google.at und Google.com berücksichtigt das Script bei Suchen mit dem Wort LEGO normale Treffer, Shopping, Produktkarussells, gesponserte Produkte und Bilder. Jeder Treffer muss selbst ein Set erkennen lassen. Bei einer eindeutigen Setnummer in der Suche erscheint nach dem ersten passenden Preisabruf zusätzlich ein Link zum Set. Das Script gleicht die Suchanfrage lokal ab. Für die Preisabfrage geht nur die Setnummer an Brickmerge. Das Script öffnet keine Händlerlinks aus Google.

### Wie aktuell ist der Preis?

Der Vergleich startet, wenn mindestens die Hälfte des Shoppreises 300 ms lang sichtbar ist. Neue Karten ohne Vergleichspreis haben Vorrang vor Aktualisierungen. Innerhalb beider Gruppen kommen Karten mit Tastaturfokus oder unter dem Mauszeiger zuerst an die Reihe. Beim schnellen Scrollen fallen ausstehende Vergleiche für ausgeblendete Karten weg.

* **30 Sekunden ab dem Abruf** können weitere Karten desselben Sets den Preis übernehmen. Die Frist beginnt dabei nicht von vorn. Auch nachgeladene Karten und andere Shop-Tabs profitieren davon.
* **Beim erneuten Einblenden** einer Karte oder eines Tabs prüft das Script die Frist. Nach Ablauf der Frist bleibt der bisherige Preis sichtbar, während das Script einen neuen abfragt. Bei einem Netzwerkfehler bleibt der letzte Preis stehen. Bestätigt Brickmerge, dass es kein Angebot mehr gibt, entfernt das Script den Preis.
* **Beim Lesen** bleibt ein durchgehend sichtbarer Preis stehen. Es gibt keine laufenden Aktualisierungen im Hintergrund. Bewege den Mauszeiger über den Vergleichspreis, um Datum und Uhrzeit des Abrufs zu sehen.
* **Fünf Minuten** wartet das Script bei einem fehlenden Set oder einem bestätigten Set ohne Angebot. Netzwerkfehler lösen stattdessen eine Pause aus. Eine vom Server angeforderte längere Wartezeit hat Vorrang.

### Mehrere Tabs

Mit Tampermonkey teilen sich die Shoplisten eines Profils eine laufende Abfrage für dasselbe Set. Es läuft höchstens eine Listenabfrage gleichzeitig. Das Script wartet nach jeder API-Antwort mindestens 500 ms und startet höchstens 20 Abfragen innerhalb von 60 Sekunden. Für die optionale Quelle `website` gelten weiterhin fünf Sekunden Pause und höchstens sechs Starts in 60 Sekunden. Diese Grenzen gelten auch beim Wechsel zwischen Shops.

Das Script benötigt dafür die Tampermonkey-Funktionen `GM.getTab`, `GM.saveTab`, `GM.getTabs`, `GM.getValue` und `GM.setValue`. Die Tabdaten enthalten die kurzzeitig nutzbaren Setnummern, Preise und Abrufzeiten. Für die Abfragegrenzen speichert das Script dauerhaft nur Zeitangaben. Es speichert keine Produktseiten. Fehlen die benötigten Funktionen, gelten Cache und Abfragegrenzen innerhalb der einzelnen Seite.

## Unterstützte Online Shops

Die Tabelle zeigt, auf welchen Seiten das Userscript Preise ergänzt. Bei bol.de und shopDisney werden auch die Weiterleitungsziele bücher.de und Disney Store unterstützt.

<!-- shops:start -->

| Anbieter | Produktseiten | Suche und Listen |
| --- | :---: | :---: |
| [Alternate](https://www.alternate.de) | Ja | Ja |
| [Alza.at](https://www.alza.at) | Ja | Ja |
| [Alza.de](https://www.alza.de) | Ja | Ja |
| [Amazon.de](https://www.amazon.de) | Ja | Ja |
| [Amazon.es](https://www.amazon.es) | Ja | Ja |
| [Amazon.fr](https://www.amazon.fr) | Ja | Ja |
| [Amazon.it](https://www.amazon.it) | – | Ja |
| [Bausteinstore](https://bausteinstore.de) | – | Ja |
| [bol.de](https://www.bol.de) | Ja | Ja |
| [BrickCoast](https://brickcoast.de) | – | Ja |
| [Brickmo](https://www.brickmo.com) | – | Ja |
| [bücher.de](https://www.buecher.de) | Ja | Ja |
| [Collector Expert](https://collector-expert.de) | – | Ja |
| [ComputerSalg](https://www.computersalg.de) | – | Ja |
| [Conrad](https://www.conrad.de) | – | Ja |
| [Coolblue](https://www.coolblue.de) | – | Ja |
| [Coolshop](https://www.coolshop.de) | – | Ja |
| [CS Megastore](https://www.csmegastore.de) | – | Ja |
| [CW Mobile](https://www.cw-mobile.de) | – | Ja |
| [Disney Store](https://www.disneystore.de) | Ja | Ja |
| [duo-shop](https://www.duo-shop.de) | – | Ja |
| [eBay](https://www.ebay.de) | Ja | Ja |
| [Elbbricks](https://elbbricks.com) | – | Ja |
| [Galeria](https://www.galeria.de) | Ja | Ja |
| [Galaxus](https://www.galaxus.de) | – | Ja |
| [Google.at](https://www.google.at) | – | Ja |
| [Google.com](https://www.google.com) | – | Ja |
| [Google.de](https://www.google.de) | – | Ja |
| [idee+spiel](https://www.ideeundspiel.com) | – | Ja |
| [Jacob](https://www.jacob.de) | – | Ja |
| [JB Spielwaren](https://www.jb-spielwaren.de) | Ja | Ja |
| [Joybuy](https://www.joybuy.de) | – | Ja |
| [Kaufland](https://www.kaufland.de) | – | Ja |
| [Kiseba](https://kiseba.com) | – | Ja |
| [Kleinanzeigen](https://www.kleinanzeigen.de) | Ja | Ja |
| [LEGO Shop](https://www.lego.com) | Ja | Ja |
| [LToys](https://www.ltoys.lu) | – | Ja |
| [Lucky Bricks](https://lucky-bricks.de) | – | Ja |
| [MediaMarkt](https://www.mediamarkt.de) | Ja | Ja |
| [Müller](https://www.mueller.de) | Ja | Ja |
| [Office Partner](https://www.office-partner.de) | – | Ja |
| [OTTO](https://www.otto.de) | Ja | Ja |
| [Proshop](https://www.proshop.de) | Ja | Ja |
| [Saturn](https://www.saturn.de) | Ja | Ja |
| [shopDisney](https://www.shopdisney.de) | Ja | Ja |
| [Smyths Toys](https://www.smythstoys.com) | Ja | Ja |
| [SteineHelden](https://steinehelden.de) | Ja | Ja |
| [Thalia.at](https://www.thalia.at) | – | Ja |
| [Thalia.de](https://www.thalia.de) | Ja | Ja |
| [Toymi](https://www.toymi.eu) | Ja | Ja |
| [Toys for Fun](https://www.toys-for-fun.com) | Ja | Ja |

<!-- shops:end -->

Die frühere MyToys-Adresse führt zu [MyToys bei OTTO](https://www.otto.de/mytoys/). Dort unterstützt das Script auch die Produktkarussells.

## Tests

Die Tests verwenden lokale Shopseiten und Preisantworten. Sie benötigen keinen Brickmerge-Schlüssel. Für die gesamte Testsuite empfiehlt sich Node.js 24 oder 26 mit Yarn Classic. Vor dem ersten Lauf im Projektverzeichnis werden die Testbrowser einmalig installiert.

```sh
yarn install --frozen-lockfile
yarn --cwd tests install --frozen-lockfile
yarn --cwd tests playwright install --only-shell chromium firefox webkit
npm run test:all
```

* `npm test` prüft die HTTP-API und die Browseranbindung mit dem Testläufer von Node.js.
* `npm run test:node` prüft die Adapter, Setnummern, Preispositionen, Suchergebnisse, Produktlisten, das JB-Suchfenster sowie den dynamischen Neuaufbau in Chrome.
* `npm run test:e2e` lädt die Erweiterung über die lokale `manifest.json` in Cypress mit Electron und prüft das Userscript mit Playwright in Chromium, Firefox und WebKit. Die beiden Läufe lassen sich über `npm --prefix tests run test:cypress` und `npm --prefix tests run test:playwright` einzeln starten.

Die nachgebildeten Shopseiten verhindern Ausfälle durch gelöschte Artikel oder Weiterleitungen. Bei Layoutänderungen müssen die Selektoren zusätzlich an aktuellen Produktseiten geprüft werden.

## Neuen Shop vorschlagen

Dazu einfach diese [Eingabemaske](https://github.com/pke/brickmerge-userscript/issues/new?template=new-site.yml) ausfüllen.
Oder selber einen PR erstellen ;)

## Und so sieht es aus

Die folgenden Beispiele zeigen das aktuelle Userscript auf vereinfachten, lokalen Testseiten. Alle Preise sind Beispieldaten.

<!-- screenshots:start -->

### Alternate

![Bestpreis über dem Angebotspreis der Orchidee](images/examples/www.alternate.de.png)

### Google.de

![Suchergebnisse mit Preisabstand zum Brickmerge-Bestpreis](images/examples/www.google.de.png)

### Kleinanzeigen

![Neupreis zum Vergleich mit zwei gebrauchten Sets](images/examples/www.kleinanzeigen.de.png)

<details>
<summary>Ältere Aufnahmen der Shopseiten</summary>

### Alternate

![Preisvergleich bei Alternate](images/www.alternate.de.png)

### Alza.de

![Preisvergleich bei Alza.de](images/www.alza.de.png)

### Amazon.de

![Preisvergleich bei Amazon.de](images/www.amazon.de.png)

### eBay

![Preisvergleich bei eBay](images/ebay.png)

### JB Spielwaren

![Preisvergleich bei JB Spielwaren](images/www.jb-spielwaren.de.png)

### LEGO Shop

![Preisvergleich bei LEGO Shop](images/lego.png)

### MediaMarkt

![Preisvergleich bei MediaMarkt](images/www.mediamarkt.de.png)

### Müller

![Preisvergleich bei Müller](images/www.mueller.de.png)

### OTTO

![Preisvergleich bei OTTO](images/www.otto.de.png)

### Proshop

![Preisvergleich bei Proshop](images/www.proshop.de.png)

### Saturn

![Preisvergleich bei Saturn](images/www.saturn.de.png)

### shopDisney

![Preisvergleich bei shopDisney](images/disney.png)

### Smyths Toys

![Preisvergleich bei Smyths Toys](images/smythstoys.png)

### SteineHelden

![Preisvergleich bei SteineHelden](images/steinehelden.de.png)

### Thalia.de

![Preisvergleich bei Thalia.de](images/www.thalia.de.png)

### Toys for Fun

![Preisvergleich bei Toys for Fun](images/www.toys-for-fun.com.png)

</details>

<!-- screenshots:end -->

## Shopliste und Screenshots aktualisieren

In `config/shops.json` stehen die Anbieter und lokale Beispielpfade je Seitentyp. Für jedes neue `@match` muss mindestens ein passender Beispielpfad vorhanden sein. Die Tests laden diese Pfade mit lokalem HTML. Die Einträge `screenshot` verweisen auf archivierte Shop-Aufnahmen, `example` kennzeichnet aktuelle Beispiele aus `scripts/generate-screenshots.mjs`.

* `npm run docs:generate` aktualisiert die beiden markierten README-Abschnitte.
* `npm run docs:screenshots` erzeugt die aktuellen Beispiele mit Puppeteer und komprimiert sie verlustfrei. Anschließend wird die README aktualisiert.
* `npm run docs:compress` optimiert die eingebundenen PNGs ohne Browser. Die jeweils kleinere Datei bleibt erhalten.
* `npm run docs:check` prüft die README und die Bilddateien.

<img src="./public/images/brickmerge.svg" style="background:#b00;height:32px;padding: 0.3rem"/>

## License

MIT
