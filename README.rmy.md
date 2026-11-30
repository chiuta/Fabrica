# Fabrica

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Palutni nevo-kerdipe:** 2026-11-22

**Stari:** stabilo · **Bi rjetea:** averdo

Čhiba le interfaçosqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fabrica si ek fabrika kurkenqi ta kvizurenqi: ti ğinav ek kursu (datalji, ciparipe, nivelurja ta lekçii ki sasto Markdown, pučipa le oxto soren, glosaru, tabela le dokazenqi, urmakho testo le bankasa le pučipenqo ta le ğeribnasa le semanesqo), ti ʒanes lestar o sasto ta ti iskirdes les sar **ek korkoro HTML-fajlo kaj si pes avrisavo** (kana kames, ZIP e README-sa). O fajlo kaj kerdilo kerel buti bi rjetea ta si les navigaçia, o progresu garavdo ke tuke, ripetiçia rodimasqi le zorale gresalenqo, urmakho testo, ek certifikato anglal te printin (bi akreditarimasqi zor), svetlo/kalo režimo ta interfaço ki 8 čhiba. Si ande leste ek averdo misal („Sar te ğines ek etiketa le xaben“) ta trin sikavne šabloni.

![screenshot](screenshot.en.png)

**Aplikaçia ando rjeti:** https://chiuta.github.io/apps/Fabrica/

## Sar te xasnarel pes

1. **Šabloni** (opral) → ikal „Cinadi kursu e testosa“, „Ghidu e tabelasa le dokazenqi“, „Sasto kvizo“ vaj o averdo misal; vaj pherav direkto o paneli **Kursu**.
2. **Kursu**: anav, glosaripe, autoro, licença le zumavipasqi, čhiba le zumavipasqi, versia, ciparipe (šabloni: informativo, na medicinako / zakonosko / finançiako rodipe), delikatni sfere, rangi le akcentosqi, certifikato, ripetiçia rodimasqi.
3. **Zumavipe**: nivelurja ta lekçii (xuxav opre/tele, duplikarav, našavav); lekçiaqo teksto e Markdown-lila (zaglavja, listi, zoralo/kurbalo, avrutne ta andrutne linkuri `[text](lesson:id)`, tabeli, citati, pikčeri); praktikune pučipa vaš sako lekçia.
4. **Soren pučipenqe**: ekhe alosarimasqo, but alosarimata, čaćipe/xoxaipe, pherdipe (`[[answer|variant]]`), rendosarimos (e butonenca opre/tele, kaj dikhel pes e klaviatura), ekhetanipe le perenqo, cinadi vakeripe (lime variantura; o ćerdipe na dikhel o bare/cine lilavora, o diakritiki ta o semnuri le punktuaçiaqe). Sakone si les eksplikaçia ta feedback vaš o čačo/gresalo vakeripe.
5. **Glosaru** (`{gl:Term}` ande lekçii) ta **Tabela le dokazenqi**: vakeripe e nivelosa (kontrolime studiji / dikhlipaske / tradiçionalone / bi dokazura), teksturalne izvora, markime ande lekçii e `{ev:ID}`.
6. **Urmakho testo**: prago, numaro le pučipenqo ikalde andar i banka, o semanesqo (e ista valoare → e ista ğeribe ta rendo), averčhi ğeribe ki sako zumavipe (semanesqo + numaro le zumavipasqo), kana kames vi o pučipa le lekçienqe. „Simulin o ğeribe“ sikavel o rezultato.
7. **Validaçia**: xoxe lekçii, pučipa bi čačo vakeripe, phagle andrutne linkuri, pikčeri buteder bare/avrutne/bi alt-teksto, našti ciparipa vaš delikatni sfere (eksplicito vaj euristiko), našti izvora vaš vakeripa, duplikati t.v. „Džan ko“ le ğal ko than le problemaqo.
8. **Anglal-dikhipe**: o čačo fajlo sar iskirdo, ande ek izolime frejmo (sandbox), ki sasti phandlipe vaj ki phandlipe le telefonosqo (360 px).
9. **Iskirdipe**: HTML, ZIP (index.html + README.md + o sursa `.course.json`), o sursa `.course.json`, backup `.fff.json`. **Importo**: `.course.json`, o iskirdo HTML vaj ZIP (o kursu pherdol palal lende), `.fff.json`; pučipa andar **CSV** (kolone: `tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; sorta `unic, multi, adevarat-fals, completare, scurt, ordonare, potrivire`; buteder variantura si čhide e `|`, o jori e `left=right`; čhidipe `,` `;` vaj tab, ciparipe RFC 4180).

Undo/redo: o butona andar o zaglavje, `Ctrl+Z` / `Ctrl+Y` (avri andar o teksturalne them) ta o buton „Undo“ ando sikavipe palal o našavipe.

## Formati le iskirdimasqe, sorta pučipenqe ta šabloni: so si (2.1.0)

- **Sorta pučipenqe (8):** ekhe alosarimasqo, but alosarimata, čaćipe/xoxaipe, pherdipe, rendosarimos, ekhetanipe le perenqo, cinadi vakeripe ta, katar 2.1.0, **numerikano vakeripe** (čačo valoare, ± tolerança ta ek vareso unitate kaj ni si mištó te si; o virgula vaj o punkto si lime sar decimalno xarkalipe, o spaçi sar xarkalipe le mijengo; ekh korkori virgula ğinol pes sar decimalno xarkalipe). Ando CSV: sorto `numeric` (vaj `num`), `corect` = i valoare, `greșit1` = i tolerança, `greșit2` = i unitate. O rendosarimos ta o ekhetanipe sas kana-sar.
- **Šabloni (6):** „Cinadi kursu e testosa“, „Ghidu e tabelasa le dokazenqi“, „Sasto kvizo“, o averdo misal ta, katar 2.1.0, duj kursurja ki romanikani čhib ćerde sar sikavne than: „Bazikano siguranca online“ (parole, ladipe ki duj stepa, phishing, backup-uri) ta „Efikasne teknikurja le siklovipasqe“ (korkoro-urmakhipe, ripetiçia rodimasqi, planizaripe le sesiaqo). Si generalne ververipa bi bibliografikane izvora: dikh ta ćer len pe tuke anglal te xasnares len. O zumavipe lengo si numa ki romanikani čhib (sar so si i čhib le interfaçosqi).
- **Iskirdipe:** ekh HTML, ZIP, `.course.json`, `.fff.json`, kvizo vaš Undava (.json; o numerikane pučipa džan akana sar sorto `num` e tolerançasa) ta, katar 2.1.0, ek **paketo SCORM 1.2** (`.zip` e `imsmanifest.xml` + `index.html`, iskirdo bi biblioteka, metoda „store“). O paketo del haval le LMS-ke (`cmi.core.lesson_status`: incomplete / completed / passed / failed; `cmi.core.score.raw/min/max` katar o maj šukar skoru le urmakhone testosqo; `cmi.suspend_data` e ikalde lekçienca; `session_time`; `exit`) ta na kerel khanči rjetako rodipe; bi API le LMS-qo o kursu kerel buti sar sa. Ko iskirdipe dikhel pes i struktura le manifestosqi (namespace, shema 1.2, organizaçia pe default, resursa `sco`, fajluri kaj si ando paketo). **NA ći zumavdilo ko čačo LMS** (Moodle t.v.): o adaptoro zumavdilo numa e simulime API ande testi, ta o manifesto na validirisardilo e oficialne XSD (naj ando paketo). Zumav ko tiro LMS anglal te pharuves pe leste. O paketo ikalavel ek SCO (o sasto kursu), bi hal pe sako pučipe.

## So NA kerel, ta lesqe limitura

- **Khanči na akreditarel.** O certifikato si ek lokalno informativno dokumento, bi akreditarimasqi vaj pekhipasqi zor; lesqo teksto vakerel kadava.
- Na dikhel o sasto, zakonosko vaj medicinako čaćipe le zumavipasqo: o validatoro lel o formale problemi ta (euristik, e lava-ključenca) i ğigi le ciparipasqi; o zumavipe ačhol e autoreske. O nivelo le dokazenqo alosarel les o autoro; Fabrica na dikhel o izvora.
- Bi kontura, bi sinkronizaçia, bi kolaboraçia ando čačo vrjama, bi serveri. O progresu le siklovnesqo si lokalno (ando lesko browseri) ta khonik na šaj te dikhel les; o testo naj dikhlo (o čače vakeripa si ando fajlo).
- O Markdown si ek podsetu (zaglavja, andre ladime listi, zoralo/kurbalo, kodu, linkuri, pikčeri, tabeli, citati, linija); bi čalo HTML, bi matematikane formule, bi andre-čhidi audio/video. O pikčeri si numa `data:` (png/jpeg/gif/webp), cine ʒi ko maximum 1000 px ko čhidipe; o avrutne linkuri na dikhen pes bi rjetea.
- O rendosarimos kerdol e butonenca (na e čhandipasa). O tasvardo rendo si ko generatoro e semanesa, na kriptografiko.
- O interfaço kaj kerdilo si les 8 čhiba, ali o **zumavipe** le kursosqo si numa ki čhib kaj iskirda les o autoro. O sikavne šabloni si ki romanikani ta englezikani čhib (o aver čhiba lel i englezikani versia); o averdo misal si ki romanikani čhib.
- Kompresia ZIP: o andrutno iskirdimasqo xasnarel „stored“ (bi kompresia); o ğinavno lel vi kompresime (deflate) ZIP kana o browseri del `DecompressionStream`.
- O draftu garavol pes ande `localStorage`; te o pikčeri xasnaren i kvota, avel ek ciparipe ta o kursu mangel te ikalel pes.

## Privatnost

Kerel buti lokalno ta **khanči na bičhalel** (`connect-src 'none'`). O draftu le kursosqo si garavdo numa ando kava browseri (`fff.fabrica.draft`, vi i čhib ta i tema); „Našav sa“ lava len avri. O fajlo kaj kerdilo naj les telemetria; o progresu le siklovnesqo si ande `fff.course.<id>.*` ta šaj te iskirdel pes/importinel pes/našavel pes katar i pagina „Setinge ta datalji“ le kursosqi.

## Siguranca ta CSP

O editoro: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src about:; object-src 'none'; worker-src blob:; manifest-src 'none'`. Ćire ververipa: `frame-src about:` vaš o anglal-dikhipe ando izolime frejmo (`srcdoc`, `sandbox="allow-scripts allow-modals"`).

O fajlo kaj kerdilo: `default-src 'none'; script-src 'sha256-<hash>'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'`. **O hash SHA-256 ğinol pes ando browseri** (Web Crypto, e JavaScript fallback-osa) ko iskirdipe, katar o čačo teksto le čhido skriptosqo, ta iskirdol pes ando `<meta http-equiv="Content-Security-Policy">`; palal o iskirdipe, Fabrica pale analizirisarel o fajlo ta dikhel o hash, i nane andre-handleri ta avrutne resursa. O datalji le kursosqe si ande ek bi-ikalimasqo bloko `application/json` (e `<`, `>`, `&` escape-ime); sa o teksturi si escape-ime ko sikavipe, o linkuri si limitime ko `https:`, `mailto:` ta andrutne rutur.

## Formati

- `.course.json`: `{"format":"fabrica-course","schema":1,"app":"Fabrica","version":"1.0.0","saved":"…","course":{…}}` — i shema si versionime; o importo normalizirisarel ta validirisarel (sorta, unikalne id-ura, ekh čačo opçia vaš ekhe alosarimasqo, o pikčeri `data:` ni si mištó ke numa o sorto image) ta našti lel fajluri e nevi shemasa.
- `.fff.json` (backup): `{"format":"fff-bundle","schema":1,"app":"fabrica","version":"1.0.0","updated":"2026-10-14","data":{"draft":{…}}}`.
- Progresu le siklovnesqo (andar o fajlo kaj kerdilo): `{"format":"fff-bundle","app":"course:<id>",…,"data":{"progress":{…}}}`.
- Importo: `.course.json`, iskirdo `.html`/`.zip`, `.fff.json`, `.csv` (pučipa). Iskirdipe: `.html`, `.zip`, `.course.json`, `.fff.json`.

## Teknikano

Ek korkoro `index.html` (HTML + CSS + JS andre, bi avrutne biblioteki). O motoro le kursosqo (player) si ek alag skripto ande i pagina; **o ista teksto** čhidol pes ando iskirdo fajlo ta kerel buti ando anglal-dikhipe, vaj o anglal-dikhipe si sar o rezultato. I ripetiçia rodimasqi xasnarel ek simplifikime SM-2 (minimo EF 1,3; intervali 1 džives, 6 dživa, pale butilardo e EF; ko xasaripe o interval irinel pe 1 džives). O alosarimos le testosqo: Fisher–Yates ververipe e generatoresa mulberry32 kaj lel čhuvipe katar hash(seed + attempt). O korkoro ZIP iskirdimasqo/ğinavno ta CRC-32. Aksesibilitato: čače legendi ta etiketi, hala `aria-live`, fokusu ğilavdo ko ververipe le pagina, kontrasto AA ande duj temi (o akcentura šaj te alosaren pes katar pandž verifikime palete), `prefers-reduced-motion`, tabeli kaj phirel pes ande lende e fokusosa. Kurtone ande o kursu kaj kerdilo: `Alt+Shift+→` / `Alt+Shift+←` (aver/pala lekçia).

O testi (`tests/test.mjs`, Playwright, rjeti phandli) len o editoro (struktura e undo, pučipa, validatoro, importo/iskirdipe, CSV, ZIP, pikčeri, anglal-dikhipe, axe) ta **o fajlo kaj kerdilo ladime bi rjeti** (0 pageerror/CSP, o hash CSP pale ğindo ando Node, phiripe prekal e lekçii, skorinipe vaš sako sorto, progresu kaj ačhol, ripetiçia, testo e ğeribnasa, certifikato, 8 čhiba, axe ande duj temi, 360 px).

## Kodu katar averen

Naj kodu katar averen. (O testi xasnaren Playwright ta axe-core, numa ando kerdipe le aplikaçiaqo.)

## Terčumipa

O interfaço le editorosqo ta le kursenqo kaj kerdile: romanikani ta englezikani iskirde katar o autoro; **fr, it, es, pt, hu, de si automatikane terčumipa, na verifikime katar o rodime vakerne**. O ciparipa ande o šabloni (informativo/medicinako/zakonosko/finançiako) si vi on automatikane terčumipa: ti dikhel len ek avokato/vakerno anglal te xasnaren len anglal sa e manušenqe.

## Licença

Licença: MIT — dikh o fajlo `LICENSE` ando koreno le repozitoriosqo.

## Istoria

- 1.0.0 — 2026-10-14: angluno ikalipe.
- 1.1.0 — 2026-10-19: iskirdipe „Kvizo vaš Undava (.json)“ ta importo katar fajluri Undava (.json) prekal o buton le importosqo CSV; transferirisaren pes numa o pučipa kaj si len ek ekvivalento (ekhe alosarimasqo, čaćipe/xoxaipe, cinadi vakeripe, pherdipe e ekh korkoro than).
- 1.1.1 — 2026-10-22: naj buteder window.confirm / window.prompt: o resetinipe le progresosqo le kursosqo ando player, o šuvlipe le draftosqo ta o pučipe le alt-tekstosqo le pikčerosqo xasnaren dialogi ande i pagina terčume ki 8 čhiba; o ciljura le atingipasqe bareder sar 24 px vaš e kutiji ta o radio-butona; i teknikani etiketa na hal buteder o token CSP about:srcdoc sar rjetako host.
- 1.1.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 e 600 000 iteraçii, ciparipe pale clickjacking.
- 1.1.3 — 2026-10-22: fff-kit 1.1.4: ciljura le atingipasqe ta minimalno baripe le tekstosqo ando interfaço kaj si ekhetane.
- 1.1.5 — 2026-10-23: mesaji kana naj JavaScript (noscript).
- 2.0.0 — 2026-10-26: adaptivno drom (lekçii „extra“ kaj ni si mištó ta ʒi ki 3 reguli vaš sako lekçia: o skoru le pučipenqo le lekçiaqo sugerel aver lekçia; numa sugestia, na phandel kothar o rendo) ta ek carnetu le progresosqo kaj šaj iskirdel o siklovno (`.caiet.json`) e SHA-256 amprenta ta ek hash le versiaqo le kursosqo; o editoro dikhel but carnetura ekhetane. I amprenta si ek kontrolno suma le integriteteske, na ek firma: sako šaj te ğinol la pale. O iskirdipe SCORM 1.2 čhido ande 2.1.0 (dikh tele); i banka le pučipenqi ta o ğeribe sas kana-sar ando urmakho testo (semanesqo, amestekipe, numaro).
- 2.1.0 — 2026-10-27: numerikano sorto pučipenqo (e tolerançasa), iskirdipe SCORM 1.2 (na zumavdo ko čačo LMS), duj šabloni kursenqe ki romanikani čhib; mosto Undava vaš o numerikane pučipa.
