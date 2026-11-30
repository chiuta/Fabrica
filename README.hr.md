# Fabrica

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fabrica je tvornica tečajeva i kvizova: napišete tečaj (podatke, upozorenja, razine i lekcije u jednostavnom Markdownu, pitanja osam vrsta, pojmovnik, tablicu dokaza, završni test s bankom pitanja i nasumičnim odabirom određenim početnom vrijednošću), provjerite ga i izvezete kao **jednu samostalnu HTML datoteku** (po želji ZIP s README-om). Generirana datoteka radi izvan mreže i ima navigaciju, lokalno spremljen napredak, razmaknuto ponavljanje za netočne odgovore, završni test, ispisivu potvrdu o završetku (bez akreditacijske vrijednosti), svijetli/tamni način rada i sučelje na 8 jezika. Uključuje potpuni primjer („Kako čitati deklaraciju na hrani“) i tri početna predloška.

![screenshot](screenshot.en.png)

**Aplikacija uživo:** https://chiuta.github.io/apps/Fabrica/

## Kako se koristi

1. **Predlošci** (gore) → odaberite „Kratki tečaj s testom“, „Vodič s tablicom dokaza“, „Jednostavni kviz“ ili potpuni primjer; ili izravno ispunite ploču **Tečaj**.
2. **Tečaj**: naslov, opis, autor, licencija sadržaja, jezik sadržaja, verzija, upozorenja (predlošci: informativno, nije medicinski / pravni / financijski savjet), osjetljiva područja, boja naglaska, potvrda, razmaknuto ponavljanje.
3. **Sadržaj**: razine i lekcije (pomicanje gore/dolje, dupliciranje, brisanje); tekst lekcije s Markdown trakom (naslovi, popisi, podebljano/kurziv, vanjske i unutarnje poveznice `[tekst](lesson:id)`, tablice, citati, slike); vježbovna pitanja za svaku lekciju.
4. **Vrste pitanja**: jedan odgovor, više odgovora, točno/netočno, dopunjavanje (`[[odgovor|varijanta]]`), redoslijed (gumbima gore/dolje, dostupno s tipkovnice), povezivanje parova, kratki odgovor (prihvaćene varijante; usporedba zanemaruje velika/mala slova, dijakritike i interpunkciju). Svako ima objašnjenje i povratnu informaciju za točne/netočne odgovore.
5. **Pojmovnik** (`{gl:Pojam}` u lekcijama) i **Tablica dokaza**: tvrdnje s razinom (kontrolirane studije / opservacijske / tradicionalne / bez dokaza), tekstualni izvori, označeni u lekcijama s `{ev:ID}`.
6. **Završni test**: prag, broj pitanja izvučenih iz banke, početna vrijednost (ista vrijednost → isto izvlačenje i redoslijed), različito izvlačenje pri svakom pokušaju (početna vrijednost + broj pokušaja), po želji i pitanja iz lekcija. „Simuliraj izvlačenje“ prikazuje rezultat.
7. **Provjera**: prazne lekcije, pitanja bez točnog odgovora, pokvarene unutarnje poveznice, prevelike/vanjske slike ili slike bez alternativnog teksta, nedostajuća upozorenja za osjetljiva područja (izričita ili heuristička), nedostajući izvori za tvrdnje, duplikati itd. „Idi na“ vodi vas do mjesta problema.
8. **Pregled**: točno ona datoteka koja se izvozi, u izoliranom okviru (sandbox), u punoj širini ili u širini telefona (360 px).
9. **Izvoz**: HTML, ZIP (index.html + README.md + izvor `.course.json`), izvor `.course.json`, sigurnosna kopija `.fff.json`. **Uvoz**: `.course.json`, izvezeni HTML ili ZIP (tečaj se iz njih obnavlja), `.fff.json`; pitanja iz **CSV-a** (stupci: `tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; vrste `unic, multi, adevarat-fals, completare, scurt, ordonare, potrivire`; više varijanti odvaja se znakom `|`, parovi znakom `left=right`; graničnik `,` `;` ili tabulator, navodnici prema RFC-u 4180).

Poništi/ponovi: gumbi u zaglavlju, `Ctrl+Z` / `Ctrl+Y` (izvan tekstnih polja) i gumb „Poništi“ u obavijesti nakon brisanja.

## Formati izvoza, vrste pitanja i predlošci: što postoji (2.1.0)

- **Vrste pitanja (8):** jedan odgovor, više odgovora, točno/netočno, dopunjavanje, redoslijed, povezivanje parova, kratki odgovor i, od 2.1.0, **numerički odgovor** (točna vrijednost, ± tolerancija i neobvezna jedinica; kao decimalni razdjelnik prihvaća se zarez ili točka, kao razdjelnik tisućica razmak; usamljeni zarez čita se kao decimalni razdjelnik). U CSV-u: vrsta `numeric` (ili `num`), `corect` = vrijednost, `greșit1` = tolerancija, `greșit2` = jedinica. Redoslijed i povezivanje već su postojali.
- **Predlošci (6):** „Kratki tečaj s testom“, „Vodič s tablicom dokaza“, „Jednostavni kviz“, potpuni primjer i, od 2.1.0, dva tečaja na rumunjskom napisana kao polazište: „Osnove sigurnosti na internetu“ (zaporke, prijava u dva koraka, phishing, sigurnosne kopije) i „Učinkovite tehnike učenja“ (samoprovjera, razmaknuto ponavljanje, planiranje sesije). To su opći savjeti bez bibliografskih izvora: provjerite ih i prilagodite prije uporabe. Njihov je sadržaj samo na rumunjskom (bez obzira na jezik sučelja).
- **Izvoz:** jedna HTML datoteka, ZIP, `.course.json`, `.fff.json`, kviz za Undava (.json; numerička pitanja sada se prenose kao vrsta `num` s tolerancijom) i, od 2.1.0, **SCORM 1.2 paket** (`.zip` s `imsmanifest.xml` + `index.html`, zapisan bez biblioteke, metodom „store“). Paket izvješćuje LMS (`cmi.core.lesson_status`: incomplete / completed / passed / failed; `cmi.core.score.raw/min/max` iz najboljeg rezultata završnog testa; `cmi.suspend_data` s dovršenim lekcijama; `session_time`; `exit`) i ne šalje nikakve mrežne zahtjeve; bez API-ja sustava LMS tečaj radi kao i inače. Pri izvozu provjerava se struktura manifesta (imenski prostor, shema 1.2, zadana organizacija, resurs `sco`, datoteke prisutne u paketu). **NIJE testiran na pravom LMS-u** (Moodle itd.): adapter je u testovima provjeren samo prema simuliranom API-ju, a manifest nije validiran prema službenim XSD-ovima (nisu uključeni u paket). Isprobajte ga na vlastitom LMS-u prije nego što se na njega oslonite. Paket sadrži jedan SCO (cijeli tečaj), bez izvješćivanja po pitanjima.

## Što NE radi i njegova ograničenja

- **Ništa ne akreditira.** Potvrda je lokalni informativni dokument, bez vrijednosti akreditacije ili priznavanja; njezin tekst to kaže.
- Ne provjerava znanstvenu, pravnu ni medicinsku ispravnost sadržaja: validator hvata formalne probleme i (heuristički, prema ključnim riječima) nedostatak upozorenja; odgovornost za sadržaj ostaje na autoru. Razinu dokaza bira autor; Fabrica ne provjerava izvore.
- Bez računa, bez sinkronizacije, bez suradnje u stvarnom vremenu, bez poslužitelja. Napredak polaznika lokalan je (u njegovu pregledniku) i nitko ga ne može potvrditi; test nije pod nadzorom (točni odgovori nalaze se u datoteci).
- Markdown je podskup (naslovi, ugniježđeni popisi, podebljano/kurziv, kod, poveznice, slike, tablice, citati, vodoravna crta); bez sirovog HTML-a, bez matematičkih formula, bez ugrađenog zvuka/videa. Slike su samo `data:` (png/jpeg/gif/webp), pri umetanju smanjene na najviše 1000 px; vanjske poveznice ne provjeravaju se izvan mreže.
- Redoslijed se određuje gumbima (ne povlačenjem). Nasumični redoslijed temelji se na generatoru s početnom vrijednošću, a ne na kriptografskom.
- Generirano sučelje ima 8 jezika, ali je **sadržaj** tečaja samo na jeziku na kojem ga je autor napisao. Početni predlošci su na rumunjskom i engleskom (ostali jezici dobivaju englesku verziju); potpuni primjer je na rumunjskom.
- ZIP kompresija: ugrađeni pisač koristi „stored“ (bez kompresije); čitač prihvaća i komprimirane (deflate) ZIP datoteke kada preglednik pruža `DecompressionStream`.
- Skica se sprema u `localStorage`; ako slike premaše kvotu, pojavljuje se upozorenje i tečaj treba izvesti.

## Privatnost

Radi lokalno i **ništa ne šalje** (`connect-src 'none'`). Skica tečaja čuva se samo u ovom pregledniku (`fff.fabrica.draft`, plus jezik i tema); „Izbriši sve“ ih uklanja. Generirana datoteka ne sadrži telemetriju; napredak polaznika nalazi se u `fff.course.<id>.*` i može se izvesti/uvesti/izbrisati sa stranice tečaja „Postavke i podaci“.

## Sigurnost i CSP

Uređivač: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src about:; object-src 'none'; worker-src blob:; manifest-src 'none'`. Obrazložena odstupanja: `frame-src about:` za pregled u izoliranom okviru (`srcdoc`, `sandbox="allow-scripts allow-modals"`).

Generirana datoteka: `default-src 'none'; script-src 'sha256-<hash>'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'`. **SHA-256 hash izračunava se u pregledniku** (Web Crypto, s JavaScript rezervnom varijantom) pri izvozu, iz točnog teksta umetnute skripte, i upisuje u `<meta http-equiv="Content-Security-Policy">`; nakon izvoza Fabrica ponovno parsira datoteku i provjerava hash, nepostojanje ugrađenih rukovatelja i vanjskih resursa. Podaci tečaja nalaze se u neizvršnom `application/json` bloku (s izbjegnutim `<`, `>`, `&`); svi se tekstovi pri prikazu izbjegavaju, poveznice su ograničene na `https:`, `mailto:` i unutarnje rute.

## Formati

- `.course.json`: `{"format":"fabrica-course","schema":1,"app":"Fabrica","version":"1.0.0","saved":"…","course":{…}}` — shema je verzionirana; uvoz normalizira i validira (vrste, jedinstveni id-jevi, jedan točan odgovor kod jednog odgovora, `data:` slike dopuštene samo vrste slike) i odbija datoteke s novijom shemom.
- `.fff.json` (sigurnosna kopija): `{"format":"fff-bundle","schema":1,"app":"fabrica","version":"1.0.0","updated":"2026-10-14","data":{"draft":{…}}}`.
- Napredak polaznika (iz generirane datoteke): `{"format":"fff-bundle","app":"course:<id>",…,"data":{"progress":{…}}}`.
- Uvoz: `.course.json`, izvezeni `.html`/`.zip`, `.fff.json`, `.csv` (pitanja). Izvoz: `.html`, `.zip`, `.course.json`, `.fff.json`.

## Tehnički podaci

Jedan `index.html` (HTML + CSS + JS ugrađeni, bez vanjskih biblioteka). Motor tečaja (player) zasebna je skripta na stranici; **isti tekst** umeće se u izvezenu datoteku i radi u pregledu, pa je pregled identičan rezultatu. Razmaknuto ponavljanje koristi pojednostavljeni SM-2 (minimalni EF 1,3; intervali 1 dan, 6 dana, zatim množenje s EF; pri neuspjehu interval se vraća na 1 dan). Odabir pitanja za test: Fisher–Yatesovo miješanje s generatorom mulberry32 inicijaliziranim iz hash(početna vrijednost + pokušaj). Vlastiti ZIP pisač/čitač i CRC-32. Pristupačnost: prave legende i oznake, poruke `aria-live`, upravljani fokus pri promjeni stranice, kontrast AA u obje teme (naglasci se mogu odabrati iz pet provjerenih paleta), `prefers-reduced-motion`, tablice koje se mogu pomicati s fokusom. Prečaci u generiranom tečaju: `Alt+Shift+→` / `Alt+Shift+←` (sljedeća/prethodna lekcija).

Testovi (`tests/test.mjs`, Playwright, mreža blokirana) pokrivaju uređivač (struktura s poništavanjem, pitanja, validator, uvoz/izvoz, CSV, ZIP, slike, pregled, axe) i **generiranu datoteku učitanu bez mreže** (0 pageerror/CSP, CSP hash ponovno izračunat u Nodeu, prolazak kroz lekcije, bodovanje svake vrste, trajan napredak, ponavljanje, test s izvlačenjem, potvrda, 8 jezika, axe u obje teme, 360 px).

## Treće strane

Nema koda trećih strana. (Testovi koriste Playwright i axe-core, samo u razvoju.)

## Prijevodi

Sučelje uređivača i generiranih tečajeva: rumunjski i engleski napisao je autor; **fr, it, es, pt, hu, de automatski su prijevodi koje izvorni govornici nisu provjerili**. Upozorenja u predlošcima (informativno/medicinsko/pravno/financijsko) također su automatski prijevodi: prije javne uporabe trebao bi ih provjeriti pravnik/izvorni govornik.

## Licencija

Licencija: MIT — vidi datoteku `LICENSE` u korijenu repozitorija.

## Povijest

- 1.0.0 — 2026-10-14: prvo izdanje.
- 1.1.0 — 2026-10-19: izvoz „Kviz za Undava (.json)“ i uvoz iz Undava datoteka (.json) putem gumba za uvoz CSV-a; prenose se samo pitanja koja imaju ekvivalent (jedan odgovor, točno/netočno, kratki odgovor, dopunjavanje s jednom prazninom).
- 1.1.1 — 2026-10-22: više nema window.confirm / window.prompt: ponovno postavljanje napretka tečaja u playeru, brisanje skice i upit za alternativni tekst slike koriste dijaloge unutar stranice prevedene na 8 jezika; ciljevi dodira od najmanje 24 px za potvrdne okvire i radio gumbe; tehnička oznaka više ne prijavljuje CSP token about:srcdoc kao mrežnog domaćina.
- 1.1.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.
- 1.1.3 — 2026-10-22: fff-kit 1.1.4: ciljevi dodira i minimalna veličina teksta u zajedničkom sučelju.
- 1.1.5 — 2026-10-23: rezervna poruka kada je JavaScript isključen (noscript).
- 2.0.0 — 2026-10-26: prilagodljiv put (neobvezne „dodatne“ lekcije i do 3 pravila po lekciji: rezultat na pitanjima lekcije preporučuje drugu lekciju; samo prijedlog, nikad ne blokira redoslijed) i bilježnica napretka koju polaznik može izvesti (`.caiet.json`) sa SHA-256 otiskom i hashom verzije tečaja; uređivač provjerava više bilježnica odjednom. Otisak je kontrolni zbroj cjelovitosti, a ne potpis: svatko ga može ponovno izračunati. SCORM 1.2 izvoz dodan je u 2.1.0 (vidi dolje); banka nasumičnih pitanja već je postojala u završnom testu (početna vrijednost, miješanje, broj).
- 2.1.0 — 2026-10-27: numerička vrsta pitanja (s tolerancijom), SCORM 1.2 izvoz (nije testiran na pravom LMS-u), dva predloška tečajeva na rumunjskom; Undava most za numerička pitanja.
