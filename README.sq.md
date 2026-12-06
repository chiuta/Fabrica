# Fabrica

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Pa internet (offline):** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fabrica është një fabrikë kursesh dhe kuizesh: ju shkruani një kurs (të dhëna, paralajmërime, nivele dhe mësime në Markdown të thjeshtë, pyetje të tetë llojeve, fjalor, tabelë provash, test përfundimtar me bankë pyetjesh dhe short të përcaktuar nga një farë), e vlerësoni dhe e eksportoni si **një skedar të vetëm HTML, të vetëmjaftueshëm** (opsionalisht një ZIP me një README). Skedari i gjeneruar funksionon pa internet dhe ka navigim, progres të ruajtur lokalisht, përsëritje të shpërndarë në kohë për përgjigjet e gabuara, test përfundimtar, certifikatë përfundimi të printueshme (pa vlerë akreditimi), mënyrë të çelët/të errët dhe ndërfaqe në 8 gjuhë. Përfshin një shembull të plotë ("Si të lexohet një etiketë ushqimore") dhe tre shabllone fillestare.

![pamje ekrani](screenshot.en.png)

**Aplikacioni në internet:** https://chiuta.github.io/apps/Fabrica/

## Si përdoret

1. **Shabllonet** (lart) → zgjidhni "Kurs i shkurtër me test", "Udhëzues me tabelë provash", "Kuiz i thjeshtë" ose shembullin e plotë; ose plotësoni drejtpërdrejt panelin **Kursi**.
2. **Kursi**: titulli, përshkrimi, autori, licenca e përmbajtjes, gjuha e përmbajtjes, versioni, paralajmërimet (shabllonet: informuese, jo këshillë mjekësore / juridike / financiare), fushat e ndjeshme, ngjyra theksuese, certifikata, përsëritja e shpërndarë në kohë.
3. **Përmbajtja**: nivele dhe mësime (lëvizje lart/poshtë, dyfishim, fshirje); teksti i mësimit me një shirit Markdown (tituj, lista, e trashë/e pjerrët, lidhje të jashtme dhe të brendshme `[tekst](lesson:id)`, tabela, citime, imazhe); pyetje praktike për çdo mësim.
4. **Llojet e pyetjeve**: zgjedhje e vetme, zgjedhje e shumëfishtë, e vërtetë/e gabuar, plotësim (`[[përgjigje|variant]]`), renditje (me butona lart/poshtë, e arritshme me tastierë), çiftim, përgjigje e shkurtër (variante të pranuara; krahasimi shpërfill shkronjat e mëdha/të vogla, diakritikët dhe pikësimin). Secila ka një shpjegim dhe reagim për përgjigjet e sakta/të gabuara.
5. **Fjalori** (`{gl:Term}` në mësime) dhe **Tabela e provave**: pohime me një nivel (studime të kontrolluara / vëzhguese / tradicionale / pa prova), burime tekstuale, të shënuara në mësime me `{ev:ID}`.
6. **Testi përfundimtar**: pragu, numri i pyetjeve të nxjerra nga banka, fara (e njëjta vlerë → i njëjti short dhe renditje), një short i ndryshëm në çdo tentativë (fara + numri i tentativës), opsionalisht edhe pyetjet e mësimeve. "Simuloni shortin" tregon rezultatin.
7. **Vlerësimi**: mësime bosh, pyetje pa përgjigje të saktë, lidhje të brendshme të prishura, imazhe shumë të mëdha/të jashtme/pa tekst alternativ, paralajmërime që mungojnë për fushat e ndjeshme (të shprehura ose heuristike), burime që mungojnë për pohimet, dublikime etj. "Shko te" ju çon te vendi i problemit.
8. **Parapamja**: skedari saktësisht siç eksportohet, në një kornizë të izoluar (sandbox), me gjerësi të plotë ose me gjerësi telefoni (360 px).
9. **Eksporti**: HTML, ZIP (index.html + README.md + burimi `.course.json`), burimi `.course.json`, kopja rezervë `.fff.json`. **Importi**: `.course.json`, HTML-ja ose ZIP-i i eksportuar (kursi rikuperohet prej tyre), `.fff.json`; pyetje nga **CSV** (kolonat: `tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; llojet `unic, multi, adevarat-fals, completare, scurt, ordonare, potrivire`; variantet e shumëfishta ndahen me `|`, çiftet me `left=right`; ndarës `,` `;` ose tab, thonjëzim sipas RFC 4180).

Zhbërje/ribërje: butonat e kokës, `Ctrl+Z` / `Ctrl+Y` (jashtë fushave të tekstit) dhe butoni "Zhbëj" në njoftimin pas një fshirjeje.

## Formatet e eksportit, llojet e pyetjeve dhe shabllonet: çfarë ekziston (2.1.0)

- **Llojet e pyetjeve (8):** zgjedhje e vetme, zgjedhje e shumëfishtë, e vërtetë/e gabuar, plotësim, renditje, çiftim, përgjigje e shkurtër dhe, që nga 2.1.0, **përgjigje numerike** (vlera e saktë, ± tolerancë dhe një njësi opsionale; pranohet presje ose pikë si ndarës dhjetor, hapësira si ndarës mijësh; një presje e vetme lexohet si ndarës dhjetor). Në CSV: lloji `numeric` (ose `num`), `corect` = vlera, `greșit1` = toleranca, `greșit2` = njësia. Renditja dhe çiftimi ekzistonin tashmë.
- **Shabllonet (6):** "Kurs i shkurtër me test", "Udhëzues me tabelë provash", "Kuiz i thjeshtë", shembulli i plotë dhe, që nga 2.1.0, dy kurse në rumanisht të shkruara si pika nisjeje: "Siguria bazë në internet" (fjalëkalime, hyrje me dy hapa, phishing, kopje rezervë) dhe "Teknika efektive të të nxënit" (vetëtestimi, përsëritja e shpërndarë në kohë, planifikimi i një sesioni). Janë këshilla të përgjithshme pa burime bibliografike: kontrollojini dhe përshtatini para përdorimit. Përmbajtja e tyre është vetëm në rumanisht (cilado qoftë gjuha e ndërfaqes).
- **Eksporti:** HTML i vetëm, ZIP, `.course.json`, `.fff.json`, kuiz për Undava (.json; pyetjet numerike tani kalojnë si lloji `num` me tolerancë) dhe, që nga 2.1.0, një **paketë SCORM 1.2** (`.zip` me `imsmanifest.xml` + `index.html`, e shkruar pa bibliotekë, metoda "store"). Paketa raporton te LMS (`cmi.core.lesson_status`: incomplete / completed / passed / failed; `cmi.core.score.raw/min/max` nga rezultati më i mirë i testit përfundimtar; `cmi.suspend_data` me mësimet e përfunduara; `session_time`; `exit`) dhe nuk bën asnjë kërkesë rrjeti; pa një API të LMS-së kursi funksionon si zakonisht. Gjatë eksportit kontrollohet struktura e manifestit (hapësira e emrave, skema 1.2, organizimi parazgjedhur, burimi `sco`, skedarët e pranishëm në paketë). **NUK është provuar në një LMS real** (Moodle etj.): përshtatësi është kontrolluar vetëm kundrejt një API të simuluar në teste, dhe manifesti nuk është vlerësuar kundrejt XSD-ve zyrtare (të papërfshira në paketë). Provojeni në LMS-në tuaj para se t'i mbështeteni. Paketa përmban një SCO të vetëm (gjithë kursin), pa raportim për çdo pyetje.

## Çfarë NUK bën, dhe kufijtë e saj

- **Nuk akrediton asgjë.** Certifikata është një dokument informues lokal, pa vlerë akreditimi ose njohjeje; teksti i saj e thotë këtë.
- Nuk verifikon saktësinë shkencore, juridike ose mjekësore të përmbajtjes: vlerësuesi kap probleme formale dhe (heuristikisht, sipas fjalëve kyçe) mungesën e një paralajmërimi; përgjegjësia për përmbajtjen mbetet te autori. Nivelin e provave e zgjedh autori; Fabrica nuk i verifikon burimet.
- Pa llogari, pa sinkronizim, pa bashkëpunim në kohë reale, pa serverë. Progresi i nxënësit është lokal (në shfletuesin e tij) dhe nuk mund të verifikohet nga askush; testi nuk mbikëqyret (përgjigjet e sakta janë në skedar).
- Markdown është një nënbashkësi (tituj, lista të ndërthurura, e trashë/e pjerrët, kod, lidhje, imazhe, tabela, citime, vijë ndarëse); pa HTML të papërpunuar, pa formula matematikore, pa audio/video të ngulitura. Imazhet janë vetëm `data:` (png/jpeg/gif/webp), të zvogëluara në maksimumi 1000 px gjatë futjes; lidhjet e jashtme nuk kontrollohen pa internet.
- Renditja bëhet me butona (jo me zvarritje). Renditja e rastësishme bazohet në një gjenerator me farë, jo në një gjenerator kriptografik.
- Ndërfaqja e gjeneruar ka 8 gjuhë, por **përmbajtja** e kursit është vetëm në gjuhën që ka shkruar autori. Shabllonet fillestare janë në rumanisht dhe anglisht (gjuhët e tjera marrin versionin anglisht); shembulli i plotë është në rumanisht.
- Kompresimi ZIP: shkruesi i integruar përdor "stored" (pa kompresim); lexuesi pranon edhe ZIP të kompresuar (deflate) aty ku shfletuesi ofron `DecompressionStream`.
- Drafti ruhet në `localStorage`; nëse imazhet e tejkalojnë kuotën, shfaqet një paralajmërim dhe kursi duhet eksportuar.

## Privatësia

Funksionon lokalisht dhe **nuk dërgon asgjë** (`connect-src 'none'`). Drafti i kursit ruhet vetëm në këtë shfletues (`fff.fabrica.draft`, plus gjuha dhe tema); "Fshi gjithçka" i heq ato. Skedari i gjeneruar nuk përmban telemetri; progresi i nxënësit është në `fff.course.<id>.*` dhe mund të eksportohet/importohet/fshihet nga faqja "Cilësimet dhe të dhënat" e kursit.

## Siguria dhe CSP

Redaktori: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src about:; object-src 'none'; worker-src blob:; manifest-src 'none'`. Devijime të justifikuara: `frame-src about:` për parapamjen në kornizë të izoluar (`srcdoc`, `sandbox="allow-scripts allow-modals"`).

Skedari i gjeneruar: `default-src 'none'; script-src 'sha256-<hash>'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'`. **Hashi SHA-256 llogaritet në shfletues** (Web Crypto, me rezervë JavaScript) në momentin e eksportit, nga teksti i saktë i skriptit të futur, dhe shkruhet në `<meta http-equiv="Content-Security-Policy">`; pas eksportit, Fabrica e analizon përsëri skedarin dhe kontrollon hashin, mungesën e trajtuesve inline dhe të burimeve të jashtme. Të dhënat e kursit ndodhen në një bllok `application/json` të paekzekutueshëm (me `<`, `>`, `&` të shpëtuara); të gjitha tekstet shpëtohen gjatë shfaqjes, lidhjet kufizohen te `https:`, `mailto:` dhe itinerare të brendshme.

## Formatet

- `.course.json`: `{"format":"fabrica-course","schema":1,"app":"Fabrica","version":"1.0.0","saved":"…","course":{…}}` — skema ka version; importi normalizon dhe vlerëson (llojet, identifikues unikë, një opsion i vetëm i saktë për zgjedhjen e vetme, imazhe `data:` të lejuara vetëm të llojit imazh) dhe refuzon skedarët me skemë më të re.
- `.fff.json` (kopje rezervë): `{"format":"fff-bundle","schema":1,"app":"fabrica","version":"1.0.0","updated":"2026-10-14","data":{"draft":{…}}}`.
- Progresi i nxënësit (nga skedari i gjeneruar): `{"format":"fff-bundle","app":"course:<id>",…,"data":{"progress":{…}}}`.
- Importi: `.course.json`, `.html`/`.zip` i eksportuar, `.fff.json`, `.csv` (pyetje). Eksporti: `.html`, `.zip`, `.course.json`, `.fff.json`.

## Teknike

Një `index.html` i vetëm (HTML + CSS + JS inline, pa biblioteka të jashtme). Motori i kursit (luajtësi) është një skript i veçantë në faqe; **i njëjti tekst** futet në skedarin e eksportuar dhe ekzekutohet në parapamje, kështu që parapamja është identike me rezultatin. Përsëritja e shpërndarë në kohë përdor një SM-2 të thjeshtuar (EF minimal 1.3; intervale 1 ditë, 6 ditë, pastaj shumëzuar me EF; në rast dështimi intervali kthehet në 1 ditë). Përzgjedhja e testit: përzierje Fisher–Yates me një gjenerator mulberry32 të inicializuar nga hash(fara + tentativa). ZIP shkrues/lexues dhe CRC-32 të vetë. Qasshmëria: legjenda dhe etiketa të vërteta, mesazhe `aria-live`, fokus i menaxhuar gjatë ndryshimit të faqes, kontrast AA në të dyja temat (theksat mund të zgjidhen nga pesë paleta të verifikuara), `prefers-reduced-motion`, tabela të lëvizshme me fokus. Shkurtoret në kursin e gjeneruar: `Alt+Shift+→` / `Alt+Shift+←` (mësimi tjetër/i mëparshëm).

Testet (`tests/test.mjs`, Playwright, rrjeti i bllokuar) mbulojnë redaktorin (strukturën me zhbërje, pyetjet, vlerësuesin, importin/eksportin, CSV, ZIP, imazhet, parapamjen, axe) dhe **skedarin e gjeneruar të ngarkuar pa rrjet** (0 pageerror/CSP, hashi CSP i rillogaritur në Node, kalimi nëpër mësime, vlerësimi i çdo lloji, progresi i qëndrueshëm, përsëritja, testi me short, certifikata, 8 gjuhë, axe në të dyja temat, 360 px).

## Palë të treta

Pa kod të palëve të treta. (Testet përdorin Playwright dhe axe-core, vetëm gjatë zhvillimit.)

## Përkthimet

Ndërfaqja e redaktorit dhe e kurseve të gjeneruara: rumanisht dhe anglisht të shkruara nga autori; **fr, it, es, pt, hu, de janë përkthime automatike, të paverifikuara nga folës amtarë**. Paralajmërimet e shabllonëve (informuese/mjekësore/juridike/financiare) janë gjithashtu përkthime automatike: duhet t'i kontrollojë një jurist/folës amtar para përdorimit publik.

## Licenca

Licenca: MIT — shihni skedarin `LICENSE` në rrënjën e depozitës.

## Historiku

- 1.0.0 — 2026-10-14: botimi i parë.
- 1.1.0 — 2026-10-19: eksporti "Kuiz për Undava (.json)" dhe importi nga skedarët Undava (.json) përmes butonit të importit CSV; transferohen vetëm pyetjet që kanë ekuivalent (zgjedhje e vetme, e vërtetë/e gabuar, përgjigje e shkurtër, plotësim me një vend bosh të vetëm).
- 1.1.1 — 2026-10-22: nuk ka më window.confirm / window.prompt: rivendosja e progresit të kursit në luajtës, pastrimi i draftit dhe kërkesa për tekstin alternativ të imazhit përdorin dialogë brenda faqes të përkthyer në 8 gjuhë; objektiva prekjeje prej të paktën 24 px për kutitë e zgjedhjes dhe butonat radio; etiketa teknike nuk e raporton më tokenin CSP about:srcdoc si host rrjeti.
- 1.1.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600,000 iteracione, mbrojtje kundër clickjacking.
- 1.1.3 — 2026-10-22: fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale e tekstit në ndërfaqen e përbashkët.
- 1.1.5 — 2026-10-23: mesazh rezervë kur JavaScript është i çaktivizuar (noscript).
- 2.0.0 — 2026-10-26: rrugë përshtatëse (mësime "shtesë" opsionale dhe deri në 3 rregulla për mësim: rezultati në pyetjet e mësimit rekomandon një mësim tjetër; vetëm sugjerim, nuk e bllokon kurrë renditjen) dhe një fletore progresi e eksportueshme nga nxënësi (`.caiet.json`) me gjurmë SHA-256 dhe hash të versionit të kursit; redaktori kontrollon disa fletore njëherësh. Gjurma është një shumë kontrolli integriteti, jo një nënshkrim: kushdo mund ta rillogarisë. Eksporti SCORM 1.2 u shtua në 2.1.0 (shihni më poshtë); banka e pyetjeve të rastësishme ekzistonte tashmë në testin përfundimtar (fara, përzierja, numri).
- 2.1.0 — 2026-10-27: lloji i pyetjes numerike (me tolerancë), eksporti SCORM 1.2 (i paprovuar në një LMS real), dy shabllone kursesh në rumanisht; ura Undava për pyetjet numerike.
