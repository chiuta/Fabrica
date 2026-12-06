# Fabrica

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní · **Offline:** plně

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fabrica je továrna na kurzy a kvízy: napíšete kurz (údaje, upozornění, úrovně a lekce v jednoduchém Markdownu, otázky osmi typů, slovníček, tabulka důkazů, závěrečný test s bankou otázek a losováním určeným semínkem), zkontrolujete ho a exportujete jako **jediný samostatný soubor HTML** (volitelně ZIP s README). Vygenerovaný soubor funguje offline a má navigaci, lokálně ukládaný postup, rozložené opakování chybných odpovědí, závěrečný test, tisknutelný certifikát o dokončení (bez akreditační hodnoty), světlý/tmavý režim a rozhraní v 8 jazycích. Obsahuje kompletní příklad („Jak číst výživový štítek“) a tři startovací šablony.

![snímek obrazovky](screenshot.en.png)

**Živá aplikace:** https://chiuta.github.io/apps/Fabrica/

## Jak používat

1. **Šablony** (nahoře) → vyberte „Krátký kurz s testem“, „Průvodce s tabulkou důkazů“, „Jednoduchý kvíz“ nebo kompletní příklad; nebo vyplňte přímo panel **Kurz**.
2. **Kurz**: název, popis, autor, licence obsahu, jazyk obsahu, verze, upozornění (šablony: informativní, nejde o lékařskou / právní / finanční radu), citlivé oblasti, zvýrazňovací barva, certifikát, rozložené opakování.
3. **Obsah**: úrovně a lekce (posun nahoru/dolů, duplikace, smazání); text lekce s lištou Markdownu (nadpisy, seznamy, tučné/kurzíva, externí a interní odkazy `[text](lesson:id)`, tabulky, citace, obrázky); procvičovací otázky u každé lekce.
4. **Typy otázek**: jedna správná odpověď, více správných odpovědí, pravda/nepravda, doplňování (`[[answer|variant]]`), řazení (tlačítky nahoru/dolů, ovladatelné klávesnicí), přiřazování dvojic, krátká odpověď (přijímané varianty; porovnání ignoruje velikost písmen, diakritiku a interpunkci). Každá má vysvětlení a zpětnou vazbu pro správnou/chybnou odpověď.
5. **Slovníček** (`{gl:Term}` v lekcích) a **Tabulka důkazů**: tvrzení s úrovní (kontrolované studie / observační / tradiční / bez důkazů), textové zdroje, v lekcích označené `{ev:ID}`.
6. **Závěrečný test**: práh, počet otázek losovaných z banky, semínko (stejná hodnota → stejné losování a pořadí), jiné losování při každém pokusu (semínko + číslo pokusu), volitelně i otázky z lekcí. „Simulovat losování“ ukáže výsledek.
7. **Kontrola**: prázdné lekce, otázky bez správné odpovědi, rozbité interní odkazy, příliš velké/externí obrázky nebo obrázky bez alternativního textu, chybějící upozornění u citlivých oblastí (výslovná nebo heuristická), chybějící zdroje u tvrzení, duplicity atd. „Přejít na“ vás zavede na místo problému.
8. **Náhled**: přesně ten soubor, jaký se exportuje, v izolovaném rámci (sandbox), v plné šířce nebo v šířce telefonu (360 px).
9. **Export**: HTML, ZIP (index.html + README.md + zdroj `.course.json`), zdroj `.course.json`, záloha `.fff.json`. **Import**: `.course.json`, exportované HTML nebo ZIP (kurz se z nich obnoví), `.fff.json`; otázky z **CSV** (sloupce: `tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; typy `unic, multi, adevarat-fals, completare, scurt, ordonare, potrivire`; více variant se odděluje znakem `|`, dvojice zápisem `left=right`; oddělovač `,` `;` nebo tabulátor, uvozování podle RFC 4180).

Zpět/znovu: tlačítka v záhlaví, `Ctrl+Z` / `Ctrl+Y` (mimo textová pole) a tlačítko „Zpět“ v oznámení po smazání.

## Exportní formáty, typy otázek a šablony: co existuje (2.1.0)

- **Typy otázek (8):** jedna správná odpověď, více správných odpovědí, pravda/nepravda, doplňování, řazení, přiřazování dvojic, krátká odpověď a od verze 2.1.0 **číselná odpověď** (správná hodnota, ± tolerance a volitelná jednotka; jako desetinný oddělovač se přijímá čárka nebo tečka, mezery jako oddělovač tisíců; samotná čárka se čte jako desetinný oddělovač). V CSV: typ `numeric` (nebo `num`), `corect` = hodnota, `greșit1` = tolerance, `greșit2` = jednotka. Řazení a přiřazování již existovaly.
- **Šablony (6):** „Krátký kurz s testem“, „Průvodce s tabulkou důkazů“, „Jednoduchý kvíz“, kompletní příklad a od verze 2.1.0 dva kurzy v rumunštině napsané jako výchozí body: „Základy bezpečnosti online“ (hesla, dvoufázové přihlášení, phishing, zálohy) a „Efektivní techniky učení“ (sebetestování, rozložené opakování, plánování studijní seance). Jde o obecné rady bez bibliografických zdrojů: před použitím je zkontrolujte a upravte. Jejich obsah je pouze rumunsky (bez ohledu na jazyk rozhraní).
- **Export:** jediné HTML, ZIP, `.course.json`, `.fff.json`, kvíz pro Undava (.json; číselné otázky se nyní přenášejí jako typ `num` s tolerancí) a od verze 2.1.0 **balíček SCORM 1.2** (`.zip` s `imsmanifest.xml` + `index.html`, zapsaný bez knihovny, metodou „store“). Balíček hlásí LMS (`cmi.core.lesson_status`: incomplete / completed / passed / failed; `cmi.core.score.raw/min/max` z nejlepšího skóre závěrečného testu; `cmi.suspend_data` s dokončenými lekcemi; `session_time`; `exit`) a nevytváří žádný síťový požadavek; bez API LMS kurz běží jako obvykle. Při exportu se kontroluje struktura manifestu (jmenný prostor, schéma 1.2, výchozí organizace, zdroj `sco`, soubory přítomné v balíčku). **NEBYL testován na skutečném LMS** (Moodle atd.): adaptér byl v testech ověřen pouze proti simulovanému API a manifest nebyl validován proti oficiálním XSD (nejsou součástí balíčku). Než se na něj spolehnete, vyzkoušejte ho na vlastním LMS. Balíček obsahuje jediné SCO (celý kurz), bez hlášení po jednotlivých otázkách.

## Co NEDĚLÁ, a jeho limity

- **Nic neakredituje.** Certifikát je lokální informativní dokument bez akreditační či uznávací hodnoty; jeho text to uvádí.
- Neověřuje vědeckou, právní ani lékařskou správnost obsahu: validátor zachytí formální problémy a (heuristicky, podle klíčových slov) chybějící upozornění; odpovědnost za obsah zůstává na autorovi. Úroveň důkazů volí autor; Fabrica zdroje neověřuje.
- Žádné účty, žádná synchronizace, žádná spolupráce v reálném čase, žádné servery. Postup studenta je lokální (v jeho prohlížeči) a nikdo ho nemůže ověřit; test není pod dohledem (správné odpovědi jsou v souboru).
- Markdown je podmnožina (nadpisy, vnořené seznamy, tučné/kurzíva, kód, odkazy, obrázky, tabulky, citace, vodorovná čára); žádné surové HTML, žádné matematické vzorce, žádné vložené audio/video. Obrázky jsou pouze `data:` (png/jpeg/gif/webp), při vložení zmenšené na nejvýše 1000 px; externí odkazy se offline nekontrolují.
- Řazení se provádí tlačítky (ne přetahováním). Náhodné pořadí je založeno na generátoru se semínkem, nikoli na kryptografickém.
- Vygenerované rozhraní má 8 jazyků, ale **obsah** kurzu je pouze v jazyce, ve kterém ho autor napsal. Startovací šablony jsou v rumunštině a angličtině (ostatní jazyky dostanou anglickou verzi); kompletní příklad je v rumunštině.
- Komprese ZIP: vestavěný zapisovač používá „stored“ (bez komprese); čtečka přijímá i komprimované (deflate) soubory ZIP, pokud prohlížeč poskytuje `DecompressionStream`.
- Koncept se ukládá do `localStorage`; pokud obrázky překročí kvótu, zobrazí se upozornění a kurz je nutné exportovat.

## Soukromí

Běží lokálně a **nic neodesílá** (`connect-src 'none'`). Koncept kurzu se uchovává pouze v tomto prohlížeči (`fff.fabrica.draft`, plus jazyk a motiv); „Smazat vše“ je odstraní. Vygenerovaný soubor neobsahuje žádnou telemetrii; postup studenta je v `fff.course.<id>.*` a lze jej exportovat/importovat/smazat na stránce kurzu „Nastavení a data“.

## Zabezpečení a CSP

Editor: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src about:; object-src 'none'; worker-src blob:; manifest-src 'none'`. Odůvodněné odchylky: `frame-src about:` pro náhled v izolovaném rámci (`srcdoc`, `sandbox="allow-scripts allow-modals"`).

Vygenerovaný soubor: `default-src 'none'; script-src 'sha256-<hash>'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'`. **Hash SHA-256 se počítá v prohlížeči** (Web Crypto, s náhradním řešením v JavaScriptu) při exportu, z přesného textu vloženého skriptu, a zapisuje se do `<meta http-equiv="Content-Security-Policy">`; po exportu Fabrica soubor znovu zpracuje a zkontroluje hash, nepřítomnost inline handlerů a externích zdrojů. Data kurzu jsou v nespustitelném bloku `application/json` (se zakódovanými znaky `<`, `>`, `&`); všechny texty se při zobrazení escapují, odkazy jsou omezeny na `https:`, `mailto:` a interní trasy.

## Formáty

- `.course.json`: `{"format":"fabrica-course","schema":1,"app":"Fabrica","version":"1.0.0","saved":"…","course":{…}}` — schéma je verzované; import normalizuje a validuje (typy, jedinečná id, jediná správná možnost u otázky s jednou správnou odpovědí, obrázky `data:` povoleny pouze obrazového typu) a odmítá soubory s novějším schématem.
- `.fff.json` (záloha): `{"format":"fff-bundle","schema":1,"app":"fabrica","version":"1.0.0","updated":"2026-10-14","data":{"draft":{…}}}`.
- Postup studenta (z vygenerovaného souboru): `{"format":"fff-bundle","app":"course:<id>",…,"data":{"progress":{…}}}`.
- Import: `.course.json`, exportované `.html`/`.zip`, `.fff.json`, `.csv` (otázky). Export: `.html`, `.zip`, `.course.json`, `.fff.json`.

## Technické informace

Jediný `index.html` (HTML + CSS + JS vložené přímo, žádné externí knihovny). Jádro kurzu (přehrávač) je samostatný skript na stránce; **tentýž text** se vkládá do exportovaného souboru a běží v náhledu, takže náhled je totožný s výsledkem. Rozložené opakování používá zjednodušený SM-2 (minimální EF 1.3; intervaly 1 den, 6 dní, poté násobeno EF; při chybě se interval vrací na 1 den). Výběr testu: míchání Fisher–Yates s generátorem mulberry32 inicializovaným z hash(semínko + pokus). Vlastní zapisovač/čtečka ZIP a CRC-32. Přístupnost: skutečné legendy a popisky, hlášení `aria-live`, řízené zaměření při změně stránky, kontrast AA v obou motivech (akcenty lze vybrat z pěti ověřených palet), `prefers-reduced-motion`, posuvné tabulky se zaměřením. Zkratky ve vygenerovaném kurzu: `Alt+Shift+→` / `Alt+Shift+←` (další/předchozí lekce).

Testy (`tests/test.mjs`, Playwright, síť zablokována) pokrývají editor (struktura s undo, otázky, validátor, import/export, CSV, ZIP, obrázky, náhled, axe) a **vygenerovaný soubor načtený bez sítě** (0 pageerror/CSP, hash CSP znovu spočítaný v Node, průchod lekcemi, vyhodnocení každého typu, trvalý postup, opakování, test s losováním, certifikát, 8 jazyků, axe v obou motivech, 360 px).

## Třetí strany

Žádný kód třetích stran. (Testy používají Playwright a axe-core, pouze při vývoji.)

## Překlady

Rozhraní editoru a vygenerovaných kurzů: rumunština a angličtina napsané autorem; **fr, it, es, pt, hu, de jsou automatické překlady, neověřené rodilými mluvčími**. Upozornění v šablonách (informativní/lékařské/právní/finanční) jsou rovněž automatické překlady: před veřejným použitím by je měl zkontrolovat právník/rodilý mluvčí.

## Licence

Licence: MIT — viz soubor `LICENSE` v kořeni repozitáře.

## Historie

- 1.0.0 — 2026-10-14: první vydání.
- 1.1.0 — 2026-10-19: export „Kvíz pro Undava (.json)“ a import ze souborů Undava (.json) tlačítkem importu CSV; přenášejí se jen otázky, které mají ekvivalent (jedna správná odpověď, pravda/nepravda, krátká odpověď, doplňování s jednou mezerou).
- 1.1.1 — 2026-10-22: už žádné window.confirm / window.prompt: reset postupu kurzu v přehrávači, vymazání konceptu a výzva k alternativnímu textu obrázku používají dialogy na stránce přeložené do 8 jazyků; dotykové cíle alespoň 24 px pro zaškrtávací políčka a přepínače; technický štítek již nehlásí token CSP about:srcdoc jako síťového hostitele.
- 1.1.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu.
- 1.1.3 — 2026-10-22: fff-kit 1.1.4: dotykové cíle a minimální velikost textu ve sdíleném rozhraní.
- 1.1.5 — 2026-10-23: záložní zpráva při vypnutém JavaScriptu (noscript).
- 2.0.0 — 2026-10-26: adaptivní cesta (volitelné „doplňkové“ lekce a až 3 pravidla na lekci: skóre z otázek lekce doporučí jinou lekci; jen návrh, nikdy neblokuje pořadí) a studentem exportovatelný sešit postupu (`.caiet.json`) s otiskem SHA-256 a hashem verze kurzu; editor kontroluje několik sešitů najednou. Otisk je kontrolní součet integrity, nikoli podpis: kdokoli ho může přepočítat. Export SCORM 1.2 přidán ve verzi 2.1.0 (viz níže); banka náhodně losovaných otázek v závěrečném testu již existovala (semínko, míchání, počet).
- 2.1.0 — 2026-10-27: číselný typ otázky (s tolerancí), export SCORM 1.2 (netestováno na skutečném LMS), dvě šablony kurzů v rumunštině; most k Undava pro číselné otázky.
