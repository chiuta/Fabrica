# Fabrica

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fabrica je továreň na kurzy a kvízy: napíšete kurz (údaje, upozornenia, úrovne a lekcie v jednoduchom Markdowne, otázky ôsmich typov, slovník pojmov, tabuľku dôkazov, záverečný test s bankou otázok a náhodným výberom určeným východiskovou hodnotou), overíte ho a exportujete ako **jeden samostatný súbor HTML** (voliteľne ZIP s README). Vygenerovaný súbor funguje offline a má navigáciu, lokálne uložený postup, rozložené opakovanie pre nesprávne odpovede, záverečný test, tlačiteľné osvedčenie o absolvovaní (bez akreditačnej hodnoty), svetlý/tmavý režim a rozhranie v 8 jazykoch. Obsahuje úplný príklad („Ako čítať etiketu potraviny“) a tri úvodné šablóny.

![screenshot](screenshot.en.png)

**Živá aplikácia:** https://chiuta.github.io/apps/Fabrica/

## Ako ju používať

1. **Šablóny** (hore) → vyberte „Krátky kurz s testom“, „Sprievodca s tabuľkou dôkazov“, „Jednoduchý kvíz“ alebo úplný príklad; alebo priamo vyplňte panel **Kurz**.
2. **Kurz**: názov, popis, autor, licencia obsahu, jazyk obsahu, verzia, upozornenia (šablóny: informatívne, nie lekárska / právna / finančná rada), citlivé oblasti, akcentová farba, osvedčenie, rozložené opakovanie.
3. **Obsah**: úrovne a lekcie (presun nahor/nadol, duplikovanie, odstránenie); text lekcie s lištou Markdown (nadpisy, zoznamy, tučné písmo/kurzíva, externé a interné odkazy `[text](lesson:id)`, tabuľky, citácie, obrázky); precvičovacie otázky ku každej lekcii.
4. **Typy otázok**: jedna správna odpoveď, viac správnych odpovedí, pravda/nepravda, doplňovanie (`[[odpoveď|variant]]`), usporiadanie (tlačidlami nahor/nadol, ovládateľné klávesnicou), priraďovanie dvojíc, krátka odpoveď (akceptované varianty; porovnanie ignoruje veľkosť písmen, diakritiku a interpunkciu). Každá má vysvetlenie a spätnú väzbu pre správne/nesprávne odpovede.
5. **Slovník pojmov** (`{gl:Pojem}` v lekciách) a **Tabuľka dôkazov**: tvrdenia s úrovňou (kontrolované štúdie / pozorovacie / tradičné / bez dôkazov), textové zdroje, v lekciách označené `{ev:ID}`.
6. **Záverečný test**: prah, počet otázok vybraných z banky, východisková hodnota (rovnaká hodnota → rovnaký výber a poradie), pri každom pokuse iný výber (východisková hodnota + číslo pokusu), voliteľne aj otázky z lekcií. „Simulovať výber“ zobrazí výsledok.
7. **Validácia**: prázdne lekcie, otázky bez správnej odpovede, pokazené interné odkazy, príliš veľké/externé obrázky alebo obrázky bez alternatívneho textu, chýbajúce upozornenia pre citlivé oblasti (explicitné alebo heuristické), chýbajúce zdroje tvrdení, duplicity atď. „Prejsť na“ vás zavedie na miesto problému.
8. **Náhľad**: presne ten súbor, ktorý sa exportuje, v izolovanom ráme (sandbox), v plnej šírke alebo v šírke telefónu (360 px).
9. **Export**: HTML, ZIP (index.html + README.md + zdroj `.course.json`), zdroj `.course.json`, záloha `.fff.json`. **Import**: `.course.json`, exportovaný HTML alebo ZIP (kurz sa z nich obnoví), `.fff.json`; otázky z **CSV** (stĺpce: `tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; typy `unic, multi, adevarat-fals, completare, scurt, ordonare, potrivire`; viac variantov sa oddeľuje `|`, dvojice `left=right`; oddeľovač `,` `;` alebo tabulátor, úvodzovky podľa RFC 4180).

Späť/znova: tlačidlá v hlavičke, `Ctrl+Z` / `Ctrl+Y` (mimo textových polí) a tlačidlo „Vrátiť späť“ v oznámení po odstránení.

## Formáty exportu, typy otázok a šablóny: čo existuje (2.1.0)

- **Typy otázok (8):** jedna správna odpoveď, viac správnych odpovedí, pravda/nepravda, doplňovanie, usporiadanie, priraďovanie dvojíc, krátka odpoveď a od verzie 2.1.0 **číselná odpoveď** (správna hodnota, ± tolerancia a voliteľná jednotka; ako desatinný oddeľovač sa akceptuje čiarka alebo bodka, ako oddeľovač tisícov medzera; samostatná čiarka sa číta ako desatinný oddeľovač). V CSV: typ `numeric` (alebo `num`), `corect` = hodnota, `greșit1` = tolerancia, `greșit2` = jednotka. Usporiadanie a priraďovanie už existovali.
- **Šablóny (6):** „Krátky kurz s testom“, „Sprievodca s tabuľkou dôkazov“, „Jednoduchý kvíz“, úplný príklad a od verzie 2.1.0 dva kurzy v rumunčine napísané ako východiská: „Základy bezpečnosti online“ (heslá, dvojstupňové prihlásenie, phishing, zálohy) a „Efektívne techniky učenia“ (sebaskúšanie, rozložené opakovanie, plánovanie učenia). Sú to všeobecné rady bez bibliografických zdrojov: pred použitím ich skontrolujte a upravte. Ich obsah je len v rumunčine (bez ohľadu na jazyk rozhrania).
- **Export:** jeden HTML, ZIP, `.course.json`, `.fff.json`, kvíz pre Undava (.json; číselné otázky sa teraz prenášajú ako typ `num` s toleranciou) a od verzie 2.1.0 **balík SCORM 1.2** (`.zip` s `imsmanifest.xml` + `index.html`, zapísaný bez knižnice, metódou „store“). Balík hlási údaje do LMS (`cmi.core.lesson_status`: incomplete / completed / passed / failed; `cmi.core.score.raw/min/max` z najlepšieho skóre záverečného testu; `cmi.suspend_data` s dokončenými lekciami; `session_time`; `exit`) a nevykonáva žiadne sieťové požiadavky; bez API systému LMS kurz beží ako zvyčajne. Pri exporte sa kontroluje štruktúra manifestu (menný priestor, schéma 1.2, predvolená organizácia, zdroj `sco`, súbory prítomné v balíku). **NEBOL testovaný na skutočnom LMS** (Moodle atď.): adaptér bol v testoch overený len voči simulovanému API a manifest nebol validovaný voči oficiálnym XSD (nie sú súčasťou balíka). Pred spoliehaním sa naň ho vyskúšajte vo vlastnom LMS. Balík obsahuje jediný SCO (celý kurz), bez hlásenia po jednotlivých otázkach.

## Čo NEROBÍ a jeho obmedzenia

- **Nič neakredituje.** Osvedčenie je lokálny informatívny dokument bez akreditačnej alebo uznávacej hodnoty; jeho text to uvádza.
- Neoveruje vedeckú, právnu ani lekársku správnosť obsahu: validátor zachytí formálne problémy a (heuristicky, podľa kľúčových slov) chýbajúce upozornenie; zodpovednosť za obsah zostáva autorovi. Úroveň dôkazov volí autor; Fabrica zdroje neoveruje.
- Žiadne účty, žiadna synchronizácia, žiadna spolupráca v reálnom čase, žiadne servery. Postup študenta je lokálny (v jeho prehliadači) a nikto ho nemôže overiť; test nie je pod dohľadom (správne odpovede sú v súbore).
- Markdown je podmnožina (nadpisy, vnorené zoznamy, tučné písmo/kurzíva, kód, odkazy, obrázky, tabuľky, citácie, vodorovná čiara); žiadny surový HTML, žiadne matematické vzorce, žiadne vložené audio/video. Obrázky sú len `data:` (png/jpeg/gif/webp), pri vložení zmenšené na najviac 1000 px; externé odkazy sa offline nekontrolujú.
- Usporiadanie sa robí tlačidlami (nie ťahaním). Náhodné poradie je založené na generátore s východiskovou hodnotou, nie na kryptografickom.
- Vygenerované rozhranie má 8 jazykov, ale **obsah** kurzu je len v jazyku, v ktorom ho napísal autor. Úvodné šablóny sú v rumunčine a angličtine (ostatné jazyky dostanú anglickú verziu); úplný príklad je v rumunčine.
- Kompresia ZIP: vstavaný zapisovač používa „stored“ (bez kompresie); čítač akceptuje aj komprimované (deflate) ZIP-y, ak prehliadač poskytuje `DecompressionStream`.
- Koncept sa ukladá do `localStorage`; ak obrázky prekročia kvótu, zobrazí sa upozornenie a kurz treba exportovať.

## Súkromie

Beží lokálne a **nič neodosiela** (`connect-src 'none'`). Koncept kurzu sa uchováva len v tomto prehliadači (`fff.fabrica.draft`, plus jazyk a téma); „Odstrániť všetko“ ich vymaže. Vygenerovaný súbor neobsahuje telemetriu; postup študenta je v `fff.course.<id>.*` a dá sa exportovať/importovať/odstrániť zo stránky kurzu „Nastavenia a údaje“.

## Bezpečnosť a CSP

Editor: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src about:; object-src 'none'; worker-src blob:; manifest-src 'none'`. Odôvodnené odchýlky: `frame-src about:` pre náhľad v izolovanom ráme (`srcdoc`, `sandbox="allow-scripts allow-modals"`).

Vygenerovaný súbor: `default-src 'none'; script-src 'sha256-<hash>'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'`. **Hash SHA-256 sa počíta v prehliadači** (Web Crypto, s náhradným riešením v JavaScripte) pri exporte z presného textu vloženého skriptu a zapisuje sa do `<meta http-equiv="Content-Security-Policy">`; po exporte Fabrica súbor znova rozparsuje a skontroluje hash, neprítomnosť inline obslužných rutín a externých zdrojov. Údaje kurzu sú v nevykonateľnom bloku `application/json` (s escapovanými `<`, `>`, `&`); všetky texty sa pri zobrazení escapujú, odkazy sú obmedzené na `https:`, `mailto:` a interné trasy.

## Formáty

- `.course.json`: `{"format":"fabrica-course","schema":1,"app":"Fabrica","version":"1.0.0","saved":"…","course":{…}}` — schéma je verzionovaná; import normalizuje a validuje (typy, jedinečné id, jediná správna možnosť pri jednej správnej odpovedi, obrázky `data:` povolené len typu obrázok) a odmieta súbory s novšou schémou.
- `.fff.json` (záloha): `{"format":"fff-bundle","schema":1,"app":"fabrica","version":"1.0.0","updated":"2026-10-14","data":{"draft":{…}}}`.
- Postup študenta (z vygenerovaného súboru): `{"format":"fff-bundle","app":"course:<id>",…,"data":{"progress":{…}}}`.
- Import: `.course.json`, exportované `.html`/`.zip`, `.fff.json`, `.csv` (otázky). Export: `.html`, `.zip`, `.course.json`, `.fff.json`.

## Technické údaje

Jediný `index.html` (HTML + CSS + JS vložené, bez externých knižníc). Jadro kurzu (prehrávač) je samostatný skript na stránke; **ten istý text** sa vkladá do exportovaného súboru a beží v náhľade, takže náhľad je totožný s výsledkom. Rozložené opakovanie používa zjednodušený SM-2 (minimálny EF 1,3; intervaly 1 deň, 6 dní, potom násobené EF; pri neúspechu sa interval vráti na 1 deň). Výber otázok testu: Fisherovo–Yatesovo zamiešanie s generátorom mulberry32 inicializovaným z hash(východisková hodnota + pokus). Vlastný zapisovač/čítač ZIP a CRC-32. Prístupnosť: skutočné legendy a popisky, správy `aria-live`, riadený fokus pri zmene stránky, kontrast AA v oboch témach (akcenty možno vybrať z piatich overených paliet), `prefers-reduced-motion`, posúvateľné tabuľky s fokusom. Skratky vo vygenerovanom kurze: `Alt+Shift+→` / `Alt+Shift+←` (nasledujúca/predchádzajúca lekcia).

Testy (`tests/test.mjs`, Playwright, sieť zablokovaná) pokrývajú editor (štruktúra so vrátením späť, otázky, validátor, import/export, CSV, ZIP, obrázky, náhľad, axe) a **vygenerovaný súbor načítaný bez siete** (0 pageerror/CSP, hash CSP prepočítaný v Node, prechod lekciami, hodnotenie každého typu, trvalý postup, opakovanie, test s výberom, osvedčenie, 8 jazykov, axe v oboch témach, 360 px).

## Tretie strany

Žiadny kód tretích strán. (Testy používajú Playwright a axe-core, len pri vývoji.)

## Preklady

Rozhranie editora a vygenerovaných kurzov: rumunčinu a angličtinu napísal autor; **fr, it, es, pt, hu, de sú automatické preklady, neoverené rodenými hovoriacimi**. Upozornenia v šablónach (informatívne/lekárske/právne/finančné) sú tiež automatické preklady: pred verejným použitím by ich mal skontrolovať právnik/rodený hovoriaci.

## Licencia

Licencia: MIT — pozri súbor `LICENSE` v koreni repozitára.

## História

- 1.0.0 — 2026-10-14: prvé vydanie.
- 1.1.0 — 2026-10-19: export „Kvíz pre Undava (.json)“ a import zo súborov Undava (.json) cez tlačidlo importu CSV; prenášajú sa len otázky, ktoré majú ekvivalent (jedna správna odpoveď, pravda/nepravda, krátka odpoveď, doplňovanie s jednou medzerou).
- 1.1.1 — 2026-10-22: už žiadne window.confirm / window.prompt: obnovenie postupu kurzu v prehrávači, vymazanie konceptu a výzva na alternatívny text obrázka používajú dialógy na stránke preložené do 8 jazykov; dotykové plochy najmenej 24 px pre zaškrtávacie polia a prepínače; technický štítok už nehlási token CSP about:srcdoc ako sieťového hostiteľa.
- 1.1.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.
- 1.1.3 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu v spoločnom rozhraní.
- 1.1.5 — 2026-10-23: záložná správa pri vypnutom JavaScripte (noscript).
- 2.0.0 — 2026-10-26: adaptívna cesta (voliteľné „doplnkové“ lekcie a až 3 pravidlá na lekciu: skóre z otázok lekcie odporučí inú lekciu; iba návrh, nikdy neblokuje poradie) a študentom exportovateľný zošit postupu (`.caiet.json`) s odtlačkom SHA-256 a hashom verzie kurzu; editor kontroluje viac zošitov naraz. Odtlačok je kontrolný súčet integrity, nie podpis: ktokoľvek ho môže prepočítať. Export SCORM 1.2 pribudol vo verzii 2.1.0 (pozri nižšie); banka náhodných otázok už v záverečnom teste existovala (východisková hodnota, zamiešanie, počet).
- 2.1.0 — 2026-10-27: číselný typ otázky (s toleranciou), export SCORM 1.2 (netestovaný na skutočnom LMS), dve šablóny kurzov v rumunčine; most Undava pre číselné otázky.
