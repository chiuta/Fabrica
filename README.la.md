# Fabrica

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine rete (offline):** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fabrica est officina cursuum et quaestionariorum: cursum scribis (data, monita, gradus et lectiones in simplici Markdown, quaestiones octo generum, glossarium, tabulam probationum, probationem finalem cum copia quaestionum et sortitione ex semine determinata), eum comprobas et exportas ut **unum fasciculum HTML per se sufficientem** (si vis, ZIP cum README). Fasciculus generatus sine rete operatur et habet navigationem, progressum localiter servatum, repetitionem intervallatam pro responsis erroneis, probationem finalem, testimonium perfectionis imprimendum (sine valore accreditationis), modum lucidum/obscurum et interfaciem in 8 linguis. Exemplum plenum ("Quomodo titulus nutrimentorum legatur") et tria exemplaria initialia continet.

![imago tabulae](screenshot.en.png)

**Applicatio in rete:** https://chiuta.github.io/apps/Fabrica/

## Quomodo utaris

1. **Exemplaria** (in summo) → elige "Cursus brevis cum probatione", "Ductor cum tabula probationum", "Quaestionarium simplex" aut exemplum plenum; aut ipsum tabulatum **Cursus** imple.
2. **Cursus**: titulus, descriptio, auctor, licentia contentus, lingua contentus, versio, monita (exemplaria: informativum, non consilium medicum / iuridicum / oeconomicum), argumenta sensitiva, color insignis, testimonium, repetitio intervallata.
3. **Contentum**: gradus et lectiones (sursum/deorsum move, duplica, dele); textus lectionis cum taenia Markdown (tituli, indices, crassum/obliquum, nexus externi et interni `[text](lesson:id)`, tabulae, citationes, imagines); quaestiones exercitationis pro singulis lectionibus.
4. **Genera quaestionum**: electio una, electio multiplex, verum/falsum, completio (`[[answer|variant]]`), ordinatio (cum globulis sursum/deorsum, per claviaturam accessibilis), copulatio parium, responsum breve (variantes acceptae; comparatio litterarum maiusculas/minusculas, signa diacritica et interpunctionem neglegit). Singula explicationem et responsum pro responsis rectis/erroneis habent.
5. **Glossarium** (`{gl:Term}` in lectionibus) et **Tabula probationum**: asserta cum gradu (studia moderata / observationalia / traditionalia / sine probatione), fontes textuales, in lectionibus per `{ev:ID}` notati.
6. **Probatio finalis**: limen, numerus quaestionum ex copia sortitarum, semen (idem valor → eadem sortitio et ordo), alia sortitio in singulis conatibus (semen + numerus conatus), si vis etiam quaestiones lectionum. "Sortitionem simula" eventum ostendit.
7. **Comprobatio**: lectiones vacuae, quaestiones sine responso recto, nexus interni fracti, imagines nimis magnae/externae/sine textu alternativo, monita deficientia pro argumentis sensitivis (expressa aut heuristica), fontes deficientes pro assertis, duplicata, etc. "Ire ad" te ad locum problematis ducit.
8. **Praevisio**: fasciculus prorsus ut exportatur, in tabulato isolato (sandbox), in plena latitudine aut in latitudine telephoni (360 px).
9. **Exportatio**: HTML, ZIP (index.html + README.md + fons `.course.json`), fons `.course.json`, exemplar subsidiarium `.fff.json`. **Importatio**: `.course.json`, HTML aut ZIP exportatum (cursus ex iis recuperatur), `.fff.json`; quaestiones ex **CSV** (columnae: `tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; genera `unic, multi, adevarat-fals, completare, scurt, ordonare, potrivire`; variantes multae per `|` separantur, paria per `left=right`; delimitator `,` `;` aut tabulator, citatio secundum RFC 4180).

Revocatio/reiteratio: globuli in capite, `Ctrl+Z` / `Ctrl+Y` (extra campos textus) et globulus "Revoca" in nuntio post deletionem.

## Formae exportationis, genera quaestionum et exemplaria: quid exstet (2.1.0)

- **Genera quaestionum (8):** electio una, electio multiplex, verum/falsum, completio, ordinatio, copulatio parium, responsum breve et, ab 2.1.0, **responsum numericum** (valor rectus, ± tolerantia et unitas facultativa; comma vel punctum ut separator decimalis accipitur, spatia ut separator millium; comma sola ut separator decimalis legitur). In CSV: genus `numeric` (aut `num`), `corect` = valor, `greșit1` = tolerantia, `greșit2` = unitas. Ordinatio et copulatio iam exstabant.
- **Exemplaria (6):** "Cursus brevis cum probatione", "Ductor cum tabula probationum", "Quaestionarium simplex", exemplum plenum et, ab 2.1.0, duo cursus Romanice scripti ut puncta initii: "Securitas fundamentalis in rete" (tesserae, ingressus duorum graduum, phishing, exemplaria subsidiaria) et "Technicae efficaces discendi" (se ipsum probare, repetitio intervallata, sessionis ordinatio). Sunt consilia generalia sine fontibus bibliographicis: ea ante usum inspice et accommoda. Contentum eorum Romanice solum est (quaecumque interfaciei lingua).
- **Exportatio:** HTML unicum, ZIP, `.course.json`, `.fff.json`, quaestionarium pro Undava (.json; quaestiones numericae nunc ut genus `num` cum tolerantia transeunt) et, ab 2.1.0, **fasciculus SCORM 1.2** (`.zip` cum `imsmanifest.xml` + `index.html`, sine bibliotheca scriptus, methodus "store"). Fasciculus LMS refert (`cmi.core.lesson_status`: incomplete / completed / passed / failed; `cmi.core.score.raw/min/max` ex optimo puncto probationis finalis; `cmi.suspend_data` cum lectionibus absolutis; `session_time`; `exit`) et nullam rogationem retis facit; sine API LMS cursus ut solet operatur. In exportatione structura manifesti comprobatur (spatium nominum, schema 1.2, ordo praedefinitus, res `sco`, fasciculi in fasciculo praesentes). **NON in vera LMS probatus est** (Moodle etc.): adaptator tantum contra API simulatam in probationibus comprobatus est, et manifestum contra XSD officiales (in fasciculo non inclusas) non est validatum. In tua LMS tenta antequam ei confidas. Fasciculus unum SCO (totum cursum) continet, sine relatione per quaestionem.

## Quid NON faciat, et limites eius

- **Nihil accreditat.** Testimonium est documentum informativum locale, sine valore accreditationis aut recognitionis; textus eius hoc dicit.
- Correctionem scientificam, iuridicam aut medicam contentus non verificat: comprobator problemata formalia et (heuristice, per verba clavis) defectum monitionis deprehendit; responsabilitas pro contento apud auctorem manet. Gradum probationis auctor eligit; Fabrica fontes non verificat.
- Sine rationibus, sine synchronizatione, sine collaboratione tempore reali, sine servis. Progressus discipuli localis est (in navigatro eius) et a nemine verificari potest; probatio non custoditur (responsa recta in fasciculo sunt).
- Markdown est pars (tituli, indices inclusi, crassum/obliquum, codex, nexus, imagines, tabulae, citationes, linea horizontalis); sine HTML crudo, sine formulis mathematicis, sine audio/video inserto. Imagines solum `data:` sunt (png/jpeg/gif/webp), ad maximum 1000 px in insertione contractae; nexus externi sine rete non comprobantur.
- Ordinatio per globulos fit (non trahendo). Ordo fortuitus in generatore cum semine nititur, non in generatore cryptographico.
- Interfacies generata 8 linguas habet, sed **contentum** cursus solum in lingua est quam auctor scripsit. Exemplaria initialia Romanice et Anglice sunt (aliae linguae versionem Anglicam accipiunt); exemplum plenum Romanice est.
- Compressio ZIP: scriptor inclusus "stored" (sine compressione) adhibet; lector etiam ZIP compressos (deflate) accipit ubi navigator `DecompressionStream` praebet.
- Exemplar rude in `localStorage` servatur; si imagines quotam excedunt, monitio apparet et cursus exportandus est.

## Secretum

Localiter operatur et **nihil mittit** (`connect-src 'none'`). Exemplar rude cursus in hoc navigatro solum servatur (`fff.fabrica.draft`, praeterea lingua et thema); "Dele omnia" ea removet. Fasciculus generatus nullam telemetriam continet; progressus discipuli in `fff.course.<id>.*` est et ex pagina cursus "Optiones et data" exportari/importari/deleri potest.

## Securitas et CSP

Editor: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src about:; object-src 'none'; worker-src blob:; manifest-src 'none'`. Discrepantiae iustificatae: `frame-src about:` pro praevisione in tabulato isolato (`srcdoc`, `sandbox="allow-scripts allow-modals"`).

Fasciculus generatus: `default-src 'none'; script-src 'sha256-<hash>'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'`. **Hash SHA-256 in navigatro computatur** (Web Crypto, cum subsidio JavaScript) tempore exportationis, ex textu exacto scripti inserti, et in `<meta http-equiv="Content-Security-Policy">` scribitur; post exportationem Fabrica fasciculum iterum resolvit et hash, absentiam tractatorum inline et fontium externorum comprobat. Data cursus in bloco non exsecutabili `application/json` sunt (cum `<`, `>`, `&` effugatis); omnes textus in exhibitione effugantur, nexus ad `https:`, `mailto:` et vias internas restringuntur.

## Formae

- `.course.json`: `{"format":"fabrica-course","schema":1,"app":"Fabrica","version":"1.0.0","saved":"…","course":{…}}` — schema versionatum est; importatio normalizat et validat (genera, identificatores singulares, una sola optio recta pro electione una, imagines `data:` solum generis imaginis permissae) et fasciculos cum schemate recentiore respuit.
- `.fff.json` (exemplar subsidiarium): `{"format":"fff-bundle","schema":1,"app":"fabrica","version":"1.0.0","updated":"2026-10-14","data":{"draft":{…}}}`.
- Progressus discipuli (ex fasciculo generato): `{"format":"fff-bundle","app":"course:<id>",…,"data":{"progress":{…}}}`.
- Importatio: `.course.json`, `.html`/`.zip` exportatum, `.fff.json`, `.csv` (quaestiones). Exportatio: `.html`, `.zip`, `.course.json`, `.fff.json`.

## Technica

Unum `index.html` (HTML + CSS + JS inline, sine bibliothecis externis). Motor cursus (lusor) scriptum separatum in pagina est; **idem textus** in fasciculum exportatum inseritur et in praevisione exsecutur, itaque praevisio eventui identica est. Repetitio intervallata SM-2 simplificato utitur (EF minimus 1.3; intervalla 1 dies, 6 dies, deinde per EF multiplicata; in defectu intervallum ad 1 diem redit). Selectio probationis: permixtio Fisher–Yates cum generatore mulberry32 ex hash(semen + conatus) initiato. Scriptor/lector ZIP proprius et CRC-32. Accessibilitas: legendae et tituli veri, nuntii `aria-live`, focus in mutatione paginae gestus, contrastus AA in utroque themate (accentus ex quinque paletis comprobatis eligi possunt), `prefers-reduced-motion`, tabulae volubiles cum foco. Compendia in cursu generato: `Alt+Shift+→` / `Alt+Shift+←` (lectio proxima/prior).

Probationes (`tests/test.mjs`, Playwright, rete interclusum) editorem (structuram cum revocatione, quaestiones, comprobatorem, importationem/exportationem, CSV, ZIP, imagines, praevisionem, axe) et **fasciculum generatum sine rete onustum** (0 pageerror/CSP, hash CSP in Node iterum computatum, transitus per lectiones, punctatio cuiusque generis, progressus perseverans, repetitio, probatio cum sortitione, testimonium, 8 linguae, axe in utroque themate, 360 px) complectuntur.

## Tertiae partes

Nullus codex tertiarum partium. (Probationes Playwright et axe-core utuntur, in evolutione tantum.)

## Versiones

Interfacies editoris et cursuum generatorum: Romanice et Anglice ab auctore scriptae; **fr, it, es, pt, hu, de versiones automaticae sunt, a locutoribus nativis non verificatae**. Monita exemplarium (informativa/medica/iuridica/oeconomica) etiam versiones automaticae sunt: ab iurisperito/locutore nativo ante usum publicum comprobanda sunt.

## Licentia

Licentia: MIT — vide fasciculum `LICENSE` in radice repositorii.

## Historia

- 1.0.0 — 2026-10-14: prima editio.
- 1.1.0 — 2026-10-19: exportatio "Quaestionarium pro Undava (.json)" et importatio ex fasciculis Undava (.json) per globulum importationis CSV; solae quaestiones quae aequivalens habent transferuntur (electio una, verum/falsum, responsum breve, completio cum una lacuna).
- 1.1.1 — 2026-10-22: non iam window.confirm / window.prompt: restitutio progressus cursus in lusore, purgatio exemplaris rudis et rogatio textus alternativi imaginis dialogis in pagina in 8 linguas versis utuntur; fines tactus minimum 24 px pro capsulis electionis et globulis radio; titulus technicus signum CSP about:srcdoc non iam ut hospitem retis refert.
- 1.1.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.
- 1.1.3 — 2026-10-22: fff-kit 1.1.4: fines tactus et magnitudo textus minima in interfacie communi.
- 1.1.5 — 2026-10-23: nuntius subsidiarius cum JavaScript deactivatum est (noscript).
- 2.0.0 — 2026-10-26: via adaptiva (lectiones "additicias" facultativae et usque ad 3 regulas per lectionem: punctum in quaestionibus lectionis aliam lectionem commendat; suggestio tantum, ordinem numquam impedit) et libellus progressus a discipulo exportabilis (`.caiet.json`) cum vestigio SHA-256 et hash versionis cursus; editor plures libellos simul comprobat. Vestigium est summa comprobationis integritatis, non subscriptio: quivis eam iterum computare potest. Exportatio SCORM 1.2 in 2.1.0 addita est (vide infra); copia quaestionum fortuitarum in probatione finali iam exstabat (semen, permixtio, numerus).
- 2.1.0 — 2026-10-27: genus quaestionis numericae (cum tolerantia), exportatio SCORM 1.2 (in vera LMS non probata), duo exemplaria cursuum Romanice; pons ad Undava pro quaestionibus numericis.
