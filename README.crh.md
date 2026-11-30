# Fabrica

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañıltma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fabrica — kurslar ve viktorinalar içün fabrika: kurs yazasıñız (malümat, tenbiler, deracalar ve dersler adiy Markdown ile, sekiz çeşit sualler, luğat, delil cedveli, sual bankı ve tohum ile belgilengen tesadüfiy saylav ile soñki imtihan), onı tekşerip **bir kendi kendine yeterli HTML dosyası** olaraq (istege köre README ile ZIP) ihraç etersiñiz. Yaratılğan dosya oflayn çalışa ve içinde navigatsiya, yerli saqlanğan ilerleyiş, yañlış cevaplar içün aralıqlı tekrarlama, soñki imtihan, basılabilir tamamlama şehadetnamesi (akreditatsiya kıymeti yoq), açıq/qaranğı rejim ve 8 tilde interfeys bar. İçinde tam bir misal ("Ozıq-tülük etiketkasını nasıl oqumalı") ve üç başlanğıç şablon bar.

![screenshot](screenshot.en.png)

**Canlı ilova:** https://chiuta.github.io/apps/Fabrica/

## Nasıl qullanılır

1. **Şablonlar** (yuqarıda) → "İmtihanlı qısqa kurs", "Delil cedvelli rehber", "Adiy viktorina" yaki tam misalni saylañız; yaki doğrudan **Kurs** panelini toldurıñız.
2. **Kurs**: serlevha, tasvir, müellif, mundericeniñ lisenziyası, mundericeniñ tili, versiya, tenbiler (şablonlar: malümat bermek içün, tıbbiy / qanuniy / malî tavsiye degil), añlayışlı saalar, aksent rengi, şehadetname, aralıqlı tekrarlama.
3. **Munderice**: deracalar ve dersler (yuqarı/aşağı kötürmek, kopiyalamaq, silmek); Markdown çubuğı ile ders metni (serlevhalar, qalın/qıyşıq, haricî ve dahilî rabıtalar `[metin](lesson:id)`, cedveller, sitatalar, resimler); her ders içün tecribe suallerı.
4. **Sual çeşitleri**: bir cevaplı saylav, çok cevaplı saylav, doğru/yañlış, toldurma (`[[cevap|variant]]`), sıralama (yuqarı/aşağı tüymeleri ile, klaviatura ile de qullanılır), jüt eşleştirme, qısqa cevap (qabul etilgen variantlar; teñeştirme registrni, diakritikleri ve noqta-işaretlerini sayıp etmey). Er birinde añlatma ve doğru/yañlış cevaplar içün keri bildirim bar.
5. **Luğat** (derslerde `{gl:Terim}`) ve **Delil cedveli**: deracası olğan iddialar (nazaret etilgen tedqiqatlar / közetüv / an'anaviy / delil yoq), metin menbaları, derslerde `{ev:ID}` ile işaretlenir.
6. **Soñki imtihan**: eşik, bankadan çekilgen sual sayısı, tohum (aynı kıymet → aynı çekiliş ve tertip), er denemede başqa çekiliş (tohum + deneme nomerası), istege köre ders suallerı da. "Çekilişni taqlit et" netice kösterir.
7. **Tekşerüv**: boş dersler, doğru cevapsız sualler, bozuq dahilî rabıtalar, pek büyük/haricî/alt metinsiz resimler, añlayışlı saalar içün tenbi yoqluğı (açıq yaki evristik), iddialar içün menba yoqluğı, tekrarlanmalar ve ilh.. "Oña keç" sizni meselenin yerine alıp barır.
8. **Evelden baqış**: ihraç etilgen dosyanıñ aynı kendisi, ayrılğan çerçevede (sandbox), tam enlikte yaki telefon enliginde (360 px).
9. **İhraç**: HTML, ZIP (index.html + README.md + `.course.json` menbası), `.course.json` menbası, `.fff.json` yedek nusxası. **İçeri alma**: `.course.json`, ihraç etilgen HTML yaki ZIP (kurs olardan tiklenir), `.fff.json`; **CSV**'den sualler (sütunlar: `tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; çeşitler `unic, multi, adevarat-fals, completare, scurt, ordonare, potrivire`; birkaç variant `|` ile, jütler `sol=sağ` ile ayrılır; ayırıcı `,` `;` yaki tab, RFC 4180 tırnaqlama).

Keri alma/tekrarlama: başlıqtaki tüymeler, `Ctrl+Z` / `Ctrl+Y` (metin alanlarından tış) ve silmeden soñraki bildirimdeki "Keri al" tüymesi.

## İhraç formatları, sual çeşitleri ve şablonlar: neler bar (2.1.0)

- **Sual çeşitleri (8):** bir cevaplı saylav, çok cevaplı saylav, doğru/yañlış, toldurma, sıralama, jüt eşleştirme, qısqa cevap ve 2.1.0'dan berli **sanlı cevap** (doğru kıymet, ± tolerantlıq ve istege köre birlik; ondalıq ayırıcı olaraq vergül yaki noqta qabul etilir, minlik ayırıcı olaraq boşluq; yalıñız vergül ondalıq ayırıcı olaraq oqulır). CSV'de: çeşit `numeric` (yaki `num`), `corect` = kıymet, `greșit1` = tolerantlıq, `greșit2` = birlik. Sıralama ve eşleştirme evelden bar edi.
- **Şablonlar (6):** "İmtihanlı qısqa kurs", "Delil cedvelli rehber", "Adiy viktorina", tam misal ve 2.1.0'dan berli başlanğıç noqtası olaraq yazılğan romence eki kurs: "Esas onlayn emniyet" (parollar, eki adımlı kirmek, fişing, yedek nusxalar) ve "Tesirli oqup-ögrenüv usulları" (öz-özüni sınav, aralıqlı tekrarlama, oturış planlaması). Bular bibliografik menbasız umumiy tavsiyelerdir: qullanmazdan evel tekşeriñiz ve uyğunlaştırıñız. Olarnıñ mundericesi yalıñız romencedir (interfeys tilinden bağımsız).
- **İhraç:** bir HTML, ZIP, `.course.json`, `.fff.json`, Undava içün viktorina (.json; sanlı sualler endi tolerantlıq ile `num` çeşiti olaraq keçe) ve 2.1.0'dan berli bir **SCORM 1.2 paketi** (`imsmanifest.xml` + `index.html` ihtiva etken `.zip`, kitaphanesiz yazılğan, "store" usulı). Paket LMS'ke bildire (`cmi.core.lesson_status`: incomplete / completed / passed / failed; `cmi.core.score.raw/min/max` soñki imtihannıñ eñ yahşı neticesinden; bitirilgen dersler ile `cmi.suspend_data`; `session_time`; `exit`) ve ağ talebi yapmay; LMS API'si olmasa kurs adet üzre çalışa. İhraçta manifestniñ yapısı tekşerilir (isim fezası, 1.2 şeması, ana teşkilat, `sco` resursı, pakette bar olğan dosyalar). **Real LMS'te (Moodle ve ilh.) SINALMAĞAN**: adapter sadece testlerde taqlit etilgen API ile tekşerildi ve manifest resmiy XSD'lerge köre tasdıqlanmadı (pakette yoq). Ona bel bağlamazdan evel öz LMS'iñizde sınañız. Pakette bir tek SCO (bütün kurs) bar, her sual boyunca bildirim yoq.

## Ne YAPMAY ve onıñ ciddetleri

- **Hiç bir şeyni akreditatsiya etmey.** Şehadetname — akreditatsiya yaki tanıtma kıymeti olmağan yerli malümat vesiqasıdır; metni de bunı aytır.
- Mundericeniñ ilmiy, qanuniy yaki tıbbiy doğrulığını tekşermey: tekşerici resmiy meselelerni ve (evristik olaraq, anahtar sözlerge köre) tenbi yoqluğını tutar; munderice içün mesuliyet müellifte qala. Delil deracasını müellif saylay; Fabrica menbalarnı tekşermey.
- Hesablar yoq, sinkronizatsiya yoq, real vaqıtta işbirliği yoq, serverler yoq. Oqucınıñ ilerleyişi yerli (öz brauzerinde) ve kimse tarafından tasdıqlana bilmez; imtihan közetilmey (doğru cevaplar dosyada bar).
- Markdown bir alt kümedir (serlevhalar, iç-içe cedveller, qalın/qıyşıq, kod, rabıtalar, resimler, cedveller, sitatalar, çizgi); çiy HTML yoq, matematik formulalar yoq, ornatılğan ses/video yoq. Resimler yalıñız `data:` (png/jpeg/gif/webp) olur, ilâve etilgende eñ çok 1000 px'ge küçültilir; haricî rabıtalar oflaynda tekşerilmey.
- Sıralama tüymeler ile yapıla (sürüklep degil). Tesadüfiy tertip tohumlı üretici üzerine qurulğan, kriptografik degil.
- Yaratılğan interfeys 8 tilde, amma kurs **mundericesi** yalıñız müellif yazğan tilde. Başlanğıç şablonlar romence ve inglizce (diger tiller inglizce nusxasını ala); tam misal romencedir.
- ZIP sıqıştırması: ornatılğan yazıcı "stored" (sıqıştırmasız) qullana; oqucı brauzer `DecompressionStream` berse sıqıştırılğan (deflate) ZIP'lerni de qabul ete.
- Taslaq `localStorage`'de saqlanır; eger resimler kvotanı aşsa, tenbi çıqa ve kurs ihraç etilmelidir.

## Mahremiyet

Yerli çalışa ve **hiç bir şey yibermey** (`connect-src 'none'`). Kurs taslağı yalıñız bu brauzerde saqlanır (`fff.fabrica.draft`, ile birge til ve tema); "Er şeyni sil" olarnı çıqara. Yaratılğan dosyada telemetriya yoq; oqucınıñ ilerleyişi `fff.course.<id>.*` içinde ve kursnıñ "Ayarlar ve malümat" saifesinden ihraç/içeri alına/silinebilir.

## Emniyet ve CSP

Redaktor: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src about:; object-src 'none'; worker-src blob:; manifest-src 'none'`. Esaslandırılğan kenarlaşmalar: ayrılğan çerçevede evelden baqış içün `frame-src about:` (`srcdoc`, `sandbox="allow-scripts allow-modals"`).

Yaratılğan dosya: `default-src 'none'; script-src 'sha256-<hash>'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'`. **SHA-256 hash brauzerde hesaplanır** (Web Crypto, JavaScript zapas yolu ile) ihraç vaqtında, ilâve etilgen skriptniñ aynı metninden, ve `<meta http-equiv="Content-Security-Policy">` içine yazıla; ihraçtan soñ Fabrica dosyanı tekrar tahlil ete ve hash'ni, ornatılğan işleyicilerniñ ve haricî resurslarnıñ yoqluğını tekşere. Kurs malümatı icra etilmeycek `application/json` blokında tura (`<`, `>`, `&` qaçırılğan); bütün metinler kösterilgende qaçırıla, rabıtalar `https:`, `mailto:` ve dahilî yollar ile sıñırlı.

## Formatlar

- `.course.json`: `{"format":"fabrica-course","schema":1,"app":"Fabrica","version":"1.0.0","saved":"…","course":{…}}` — şema versiyalıdır; içeri alma normalleştire ve tekşere (çeşitler, benzersiz id'ler, bir cevaplı saylavda bir tek doğru variant, `data:` resimler yalıñız resim çeşitinde), ve yañı şemalı dosyalarnı red ete.
- `.fff.json` (yedek nusxa): `{"format":"fff-bundle","schema":1,"app":"fabrica","version":"1.0.0","updated":"2026-10-14","data":{"draft":{…}}}`.
- Oqucınıñ ilerleyişi (yaratılğan dosyadan): `{"format":"fff-bundle","app":"course:<id>",…,"data":{"progress":{…}}}`.
- İçeri alma: `.course.json`, ihraç etilgen `.html`/`.zip`, `.fff.json`, `.csv` (sualler). İhraç: `.html`, `.zip`, `.course.json`, `.fff.json`.

## Texnik

Bir tek `index.html` (HTML + CSS + JS ornatılğan, haricî kitaphanesiz). Kurs motorı (oynatıcı) saifede ayrı bir skripttir; **aynı metin** ihraç etilgen dosyağa kirsetile ve evelden baqışta çalışa, şuña köre evelden baqış neticeniñ aynısıdır. Aralıqlı tekrarlama sadeleştirilgen SM-2 qullana (eñ az EF 1.3; aralıqlar 1 kün, 6 kün, soñra EF'ke köpeytilir; yañılğanda aralıq 1 künge qayta). İmtihan saylavı: hash(tohum + deneme)'den başlatılğan mulberry32 üreticili Fisher–Yates qarıştırması. Öz ZIP yazıcı/oqucısı ve CRC-32. Erişilebilirlik: çın legendalar ve etiketkalar, `aria-live` mesajları, saife deñişkende idare etilgen odaq, eki temada AA kontrast (aksentler beş tasdıqlanğan paletadan saylanabilir), `prefers-reduced-motion`, odaqlı kaydırılabilir cedveller. Yaratılğan kursta qısqa yollar: `Alt+Shift+→` / `Alt+Shift+←` (soñraki/evelki ders).

Testler (`tests/test.mjs`, Playwright, ağ bloklanğan) redaktornı (keri almalı yapı, sualler, tekşerici, içeri alma/ihraç, CSV, ZIP, resimler, evelden baqış, axe) ve **ağsız yüklengen yaratılğan dosyanı** (0 pageerror/CSP, Node'da qayta hesaplanğan CSP hash'i, derslerni keçüv, er çeşitniñ balllanması, qalıcı ilerleyiş, tekrarlama, çekilişli imtihan, şehadetname, 8 til, eki temada axe, 360 px) qaplay.

## Üçünci taraflar

Üçünci taraf kodu yoq. (Testler Playwright ve axe-core qullana, yalıñız işlep çıqaruv içün.)

## Tercimeler

Redaktorıñ ve yaratılğan kurslarnıñ interfeysi: romence ve inglizce müellif tarafından yazılğan; **fr, it, es, pt, hu, de — ana tilinde söyleşiciler tarafından tekşerilmegen avtomatik tercimelerdir**. Şablon tenbileri (malümat/tıbbiy/qanuniy/malî) de avtomatik tercimelerdir: ommaviy qullanuvdan evel avukat/ana tilinde söyleşici tarafından tekşerilmelidir.

## Lisenziya

Lisenziya: MIT — deposınıñ kökündeki `LICENSE` dosyasına baqıñız.

## Tarih

- 1.0.0 — 2026-10-14: ilk çıqarılış.
- 1.1.0 — 2026-10-19: "Undava içün viktorina (.json)" ihracı ve Undava dosyalarından (.json) CSV içeri alma tüymesi ile içeri alma; yalıñız eşdeğeri olğan sualler keçirile (bir cevaplı saylav, doğru/yañlış, qısqa cevap, bir boşluqlı toldurma).
- 1.1.1 — 2026-10-22: artıq window.confirm / window.prompt yoq: oynatıcıda kurs ilerleyişini sıfırlamaq, taslaqnı silmek ve resim alt-metin soravı 8 tilge tercime etilgen saife içi diyaloglar qullana; işaretleme qutuları ve radio tüymeler içün eñ az 24 px temas maqsatları; texnik etiketka endi about:srcdoc CSP işaretini ağ sahibi olaraq bildirmey.
- 1.1.2 — 2026-10-22: fff-kit 1.1.2: 600 000 iteratsiyalı PBKDF2, clickjacking'ge qarşı qorçalav.
- 1.1.3 — 2026-10-22: fff-kit 1.1.4: ortaq interfeysnde temas maqsatları ve eñ kiçik metin ölçüsi.
- 1.1.5 — 2026-10-23: JavaScript ögdürilgende (noscript) zapas mesajı.
- 2.0.0 — 2026-10-26: adaptiv yol (istege köre "ilâve" dersler ve her ders içün 3 qaidege qadar: dersniñ suallerindeki ball başqa bir dersni tavsiye ete; yalıñız teklif, tertipni asla bloklamay) ve oqucı tarafından ihraç etilebilgen ilerleyiş defteri (`.caiet.json`), SHA-256 barmaq izi ve kurs versiyası hash'i ile; redaktor birkaç defterni birden tekşere. Barmaq izi — bütünlik kontrol sümasıdır, imza degil: er kes onı qayta hesaplay bilir. SCORM 1.2 ihracı 2.1.0'da ilâve etildi (aşağıya baqıñız); tesadüfiy sual bankı soñki imtihanda evelden bar edi (tohum, qarıştırma, sayı).
- 2.1.0 — 2026-10-27: sanlı sual çeşiti (tolerantlıq ile), SCORM 1.2 ihracı (real LMS'te sınalmağan), romence eki kurs şablonı; sanlı sualler içün Undava köprüsi.
