# Fabrica

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete (offline):** plene

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fabrica estas fabriko de kursoj kaj kvizoj: vi verkas kurson (datumoj, avertoj, niveloj kaj lecionoj en simpla Markdown, demandoj de ok tipoj, glosaro, tabelo de pruvoj, fina testo kun demandobanko kaj ĝi tiras per semo difinita), validigas ĝin kaj eksportas ĝin kiel **unu memstaran HTML-dosieron** (laŭvole ZIP kun README). La generita dosiero funkcias senrete kaj havas navigadon, loke konservitan progreson, intervalan ripetadon por malĝustaj respondoj, finan teston, presebla atestilo pri kompletigo (sen akredita valoro), helan/malhelan reĝimon kaj interfacon en 8 lingvoj. Ĝi inkluzivas kompletan ekzemplon ("Kiel legi nutraĵan etikedon") kaj tri komencajn ŝablonojn.

![ekrankopio](screenshot.en.png)

**Reta aplikaĵo:** https://chiuta.github.io/apps/Fabrica/

## Kiel uzi

1. **Ŝablonoj** (supre) → elektu "Mallonga kurso kun testo", "Gvidilo kun tabelo de pruvoj", "Simpla kvizo" aŭ la kompletan ekzemplon; aŭ plenigu rekte la panelon **Kurso**.
2. **Kurso**: titolo, priskribo, aŭtoro, enhava permesilo, enhava lingvo, versio, avertoj (ŝablonoj: informa, ne medicina / jura / financa konsilo), sentemaj fakoj, emfaza koloro, atestilo, intervala ripetado.
3. **Enhavo**: niveloj kaj lecionoj (movi supren/malsupren, duobligi, forigi); leciona teksto kun Markdown-breto (titoloj, listoj, grasa/kursiva, eksteraj kaj internaj ligiloj `[text](lesson:id)`, tabeloj, citaĵoj, bildoj); ekzercaj demandoj por ĉiu leciono.
4. **Demandotipoj**: unuopa elekto, multobla elekto, vera/malvera, plenigo (`[[answer|variant]]`), ordigo (per butonoj supren/malsupren, uzebla per klavaro), parigo, mallonga respondo (akceptitaj variantoj; la komparo ignoras usklecon, supersignojn kaj interpunkcion). Ĉiu havas klarigon kaj reagon por ĝustaj/malĝustaj respondoj.
5. **Glosaro** (`{gl:Term}` en lecionoj) kaj **Tabelo de pruvoj**: asertoj kun nivelo (kontrolitaj studoj / observaj / tradiciaj / sen pruvoj), tekstaj fontoj, markitaj en lecionoj per `{ev:ID}`.
6. **Fina testo**: sojlo, nombro de demandoj tiritaj el la banko, semo (sama valoro → sama tirado kaj ordo), malsama tirado ĉe ĉiu provo (semo + prova numero), laŭvole ankaŭ la demandoj de la lecionoj. "Simuli la tiradon" montras la rezulton.
7. **Validigo**: malplenaj lecionoj, demandoj sen ĝusta respondo, rompitaj internaj ligiloj, tro grandaj/eksteraj bildoj aŭ sen alternativa teksto, mankantaj avertoj por sentemaj fakoj (eksplicitaj aŭ heŭristikaj), mankantaj fontoj por asertoj, duobloj ktp. "Iri al" kondukas vin al la loko de la problemo.
8. **Antaŭrigardo**: la dosiero ĝuste kiel eksportita, en izolita kadro (sandbox), en plena larĝo aŭ en telefona larĝo (360 px).
9. **Eksporto**: HTML, ZIP (index.html + README.md + fonto `.course.json`), la fonto `.course.json`, savkopio `.fff.json`. **Importo**: `.course.json`, la eksportita HTML aŭ ZIP (la kurso restariĝas el ili), `.fff.json`; demandoj el **CSV** (kolumnoj: `tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; tipoj `unic, multi, adevarat-fals, completare, scurt, ordonare, potrivire`; pluraj variantoj estas apartigitaj per `|`, paroj per `left=right`; disigilo `,` `;` aŭ tabo, citilo laŭ RFC 4180).

Malfari/refari: la butonoj de la kapo, `Ctrl+Z` / `Ctrl+Y` (ekster tekstaj kampoj) kaj la butono "Malfari" en la sciigo post forigo.

## Eksportaj formatoj, demandotipoj kaj ŝablonoj: kio ekzistas (2.1.0)

- **Demandotipoj (8):** unuopa elekto, multobla elekto, vera/malvera, plenigo, ordigo, parigo, mallonga respondo kaj, ekde 2.1.0, **nombra respondo** (ĝusta valoro, ± toleremo kaj laŭvola unuo; komo aŭ punkto estas akceptata kiel dekuma disigilo, spacoj kiel miloj-disigilo; sola komo estas legata kiel dekuma disigilo). En CSV: tipo `numeric` (aŭ `num`), `corect` = la valoro, `greșit1` = la toleremo, `greșit2` = la unuo. Ordigo kaj parigo jam ekzistis.
- **Ŝablonoj (6):** "Mallonga kurso kun testo", "Gvidilo kun tabelo de pruvoj", "Simpla kvizo", la kompleta ekzemplo kaj, ekde 2.1.0, du kursoj en la rumana verkitaj kiel deirpunktoj: "Baza reta sekureco" (pasvortoj, dupaŝa saluto, trompaj retmesaĝoj (phishing), savkopioj) kaj "Efikaj lernoteknikoj" (mem-testado, intervala ripetado, planado de sesio). Ili estas ĝeneralaj konsiloj sen bibliografiaj fontoj: kontrolu kaj adaptu ilin antaŭ uzo. Ilia enhavo estas nur rumana (kia ajn la interfaca lingvo).
- **Eksporto:** unuopa HTML, ZIP, `.course.json`, `.fff.json`, kvizo por Undava (.json; nombraj demandoj nun transiras kiel tipo `num` kun toleremo) kaj, ekde 2.1.0, **SCORM 1.2-pakaĵo** (`.zip` kun `imsmanifest.xml` + `index.html`, verkita sen biblioteko, metodo "store"). La pakaĵo raportas al la LMS (`cmi.core.lesson_status`: incomplete / completed / passed / failed; `cmi.core.score.raw/min/max` el la plej bona poentaro de la fina testo; `cmi.suspend_data` kun finitaj lecionoj; `session_time`; `exit`) kaj faras neniun retan peton; sen LMS-API la kurso funkcias kiel kutime. Ĉe eksporto la strukturo de la manifesto estas kontrolata (nomspaco, skemo 1.2, implicita organizo, rimedo `sco`, dosieroj ĉeestantaj en la pakaĵo). **Ĝi NE estis testita en reala LMS** (Moodle ktp.): la adaptilo estis kontrolita nur kontraŭ simulita API en la testoj, kaj la manifesto ne estis validigita kontraŭ la oficialaj XSD (ne inkluzivitaj en la pakaĵo). Provu ĝin en via propra LMS antaŭ ol fidi ĝin. La pakaĵo enhavas unu solan SCO (la tutan kurson), sen raportado po demando.

## Kion ĝi NE faras, kaj ĝiaj limoj

- **Ĝi akreditas nenion.** La atestilo estas loka informa dokumento, sen akredita aŭ rekona valoro; ĝia teksto tion diras.
- Ĝi ne kontrolas la sciencan, juran aŭ medicinan ĝustecon de la enhavo: la validigilo kaptas formalajn problemojn kaj (heŭristike, per ŝlosilvortoj) la mankon de averto; la respondeco pri la enhavo restas ĉe la aŭtoro. La nivelon de pruvo elektas la aŭtoro; Fabrica ne kontrolas la fontojn.
- Neniuj kontoj, neniu sinkronigo, neniu realtempa kunlaboro, neniuj serviloj. La progreso de la lernanto estas loka (en lia retumilo) kaj neniu povas ĝin kontroli; la testo ne estas gardata (la ĝustaj respondoj estas en la dosiero).
- Markdown estas subaro (titoloj, ingitaj listoj, grasa/kursiva, kodo, ligiloj, bildoj, tabeloj, citaĵoj, horizontala streko); neniu kruda HTML, neniaj matematikaj formuloj, neniu enigita sono/video. Bildoj estas nur `data:` (png/jpeg/gif/webp), grandeco ŝrumpigita ĝis maksimume 1000 px ĉe enmeto; eksteraj ligiloj ne estas kontrolataj senrete.
- Ordigo okazas per butonoj (ne per treno). La hazarda ordo baziĝas sur generilo kun semo, ne sur kriptografia generilo.
- La generita interfaco havas 8 lingvojn, sed la **enhavo** de la kurso estas nur en la lingvo, en kiu la aŭtoro verkis. La komencaj ŝablonoj estas en la rumana kaj angla (la aliaj lingvoj ricevas la anglan version); la kompleta ekzemplo estas en la rumana.
- ZIP-kunpremo: la enkonstruita skribilo uzas "stored" (sen kunpremo); la legilo akceptas ankaŭ kunpremitajn (deflate) ZIP-ojn kie la retumilo provizas `DecompressionStream`.
- La malneto estas konservata en `localStorage`; se bildoj superas la kvoton, aperas averto kaj la kurso devas esti eksportita.

## Privateco

Ĝi funkcias loke kaj **sendas nenion** (`connect-src 'none'`). La kursa malneto estas konservata nur en ĉi tiu retumilo (`fff.fabrica.draft`, plus lingvo kaj temo); "Forigi ĉion" forigas ilin. La generita dosiero enhavas neniun telemetrion; la progreso de la lernanto estas en `fff.course.<id>.*` kaj povas esti eksportata/importata/forigata el la paĝo "Agordoj kaj datumoj" de la kurso.

## Sekureco kaj CSP

La redaktilo: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src about:; object-src 'none'; worker-src blob:; manifest-src 'none'`. Pravigitaj devioj: `frame-src about:` por la antaŭrigardo en izolita kadro (`srcdoc`, `sandbox="allow-scripts allow-modals"`).

La generita dosiero: `default-src 'none'; script-src 'sha256-<hash>'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'`. **La SHA-256-haŝo estas kalkulata en la retumilo** (Web Crypto, kun JavaScript-rezerva solvo) ĉe la eksporto, el la preciza teksto de la enmetita skripto, kaj skribata en `<meta http-equiv="Content-Security-Policy">`; post la eksporto, Fabrica denove analizas la dosieron kaj kontrolas la haŝon, la foreston de enliniaj traktiloj kaj de eksteraj rimedoj. La kursaj datumoj loĝas en nenplenumebla bloko `application/json` (kun eskapitaj `<`, `>`, `&`); ĉiuj tekstoj estas eskapataj ĉe montrado, ligiloj estas limigitaj al `https:`, `mailto:` kaj internaj vojoj.

## Formatoj

- `.course.json`: `{"format":"fabrica-course","schema":1,"app":"Fabrica","version":"1.0.0","saved":"…","course":{…}}` — la skemo estas versiita; la importo normaligas kaj validigas (tipoj, unikaj identigiloj, unusola ĝusta opcio por unuopa elekto, `data:`-bildoj permesitaj nur de bilda tipo) kaj rifuzas dosierojn kun pli nova skemo.
- `.fff.json` (savkopio): `{"format":"fff-bundle","schema":1,"app":"fabrica","version":"1.0.0","updated":"2026-10-14","data":{"draft":{…}}}`.
- Progreso de la lernanto (el la generita dosiero): `{"format":"fff-bundle","app":"course:<id>",…,"data":{"progress":{…}}}`.
- Importo: `.course.json`, eksportita `.html`/`.zip`, `.fff.json`, `.csv` (demandoj). Eksporto: `.html`, `.zip`, `.course.json`, `.fff.json`.

## Teknikaĵoj

Unusola `index.html` (HTML + CSS + JS enliniaj, neniuj eksteraj bibliotekoj). La kursa motoro (ludilo) estas aparta skripto en la paĝo; **la sama teksto** estas enmetata en la eksportitan dosieron kaj funkcias en la antaŭrigardo, tial la antaŭrigardo identas al la rezulto. La intervala ripetado uzas simpligitan SM-2 (minimuma EF 1.3; intervaloj 1 tago, 6 tagoj, poste multobligitaj per EF; ĉe malsukceso la intervalo revenas al 1 tago). Testa elekto: miksado Fisher–Yates per generilo mulberry32 inicialigita el hash(semo + provo). Propra ZIP-skribilo/legilo kaj CRC-32. Alirebleco: veraj legendoj kaj etikedoj, mesaĝoj `aria-live`, administrata fokuso ĉe paĝoŝanĝo, AA-kontrasto en ambaŭ temoj (emfazoj elekteblaj el kvin kontrolitaj paletoj), `prefers-reduced-motion`, ruleblaj tabeloj kun fokuso. Fulmklavoj en la generita kurso: `Alt+Shift+→` / `Alt+Shift+←` (sekva/antaŭa leciono).

La testoj (`tests/test.mjs`, Playwright, reto blokita) kovras la redaktilon (strukturo kun malfaro, demandoj, validigilo, importo/eksporto, CSV, ZIP, bildoj, antaŭrigardo, axe) kaj la **generitan dosieron ŝargitan sen reto** (0 pageerror/CSP, CSP-haŝo rekalkulita en Node, trairado de la lecionoj, poentado de ĉiu tipo, daŭra progreso, ripetado, testo kun tirado, atestilo, 8 lingvoj, axe en ambaŭ temoj, 360 px).

## Triaj partioj

Neniu triaparta kodo. (La testoj uzas Playwright kaj axe-core, nur dum evoluigo.)

## Tradukoj

La interfaco de la redaktilo kaj de la generitaj kursoj: la rumana kaj angla verkitaj de la aŭtoro; **fr, it, es, pt, hu, de estas aŭtomataj tradukoj, nekontrolitaj de denaskaj parolantoj**. La avertoj de la ŝablonoj (informaj/medicinaj/juraj/financaj) estas ankaŭ aŭtomataj tradukoj: ili devus esti kontrolitaj de juristo/denaska parolanto antaŭ publika uzo.

## Permesilo

Permesilo: MIT — vidu la dosieron `LICENSE` en la radiko de la deponejo.

## Historio

- 1.0.0 — 2026-10-14: unua eldono.
- 1.1.0 — 2026-10-19: eksporto "Kvizo por Undava (.json)" kaj importo el Undava-dosieroj (.json) per la CSV-importa butono; nur demandoj kun ekvivalento estas transdonataj (unuopa elekto, vera/malvera, mallonga respondo, plenigo kun unusola truo).
- 1.1.1 — 2026-10-22: ne plu window.confirm / window.prompt: restarigo de kursa progreso en la ludilo, viŝo de la malneto kaj la demando pri alternativa teksto de bildo uzas en-paĝajn dialogojn tradukitajn en la 8 lingvojn; tuŝceloj de almenaŭ 24 px por markobutonoj kaj radiobutonoj; la teknika etikedo ne plu raportas la CSP-ĵetonon about:srcdoc kiel reta gastiganto.
- 1.1.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.
- 1.1.3 — 2026-10-22: fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco en la komuna interfaco.
- 1.1.5 — 2026-10-23: rezerva mesaĝo kiam JavaScript estas malŝaltita (noscript).
- 2.0.0 — 2026-10-26: adapta vojo (laŭvolaj "kromaj" lecionoj kaj ĝis 3 reguloj por leciono: la poentaro pri la demandoj de la leciono rekomendas alian lecionon; nur sugesto, ĝi neniam blokas la ordon) kaj progresa kajero eksportebla de la lernanto (`.caiet.json`) kun SHA-256-fingrospuro kaj haŝo de la kursa versio; la redaktilo kontrolas plurajn kajerojn samtempe. La fingrospuro estas integreca kontrolsumo, ne subskribo: ĉiu povas rekalkuli ĝin. SCORM 1.2-eksporto aldonita en 2.1.0 (vidu sube); la hazarda demandobanko jam ekzistis en la fina testo (semo, miksado, nombro).
- 2.1.0 — 2026-10-27: nombra demandotipo (kun toleremo), SCORM 1.2-eksporto (netestita en reala LMS), du kursaj ŝablonoj en la rumana; ponto al Undava por nombraj demandoj.
