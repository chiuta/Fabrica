# Fabrica

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fabrica, kurs ve sınav fabrikasıdır: bir kurs yazarsınız (veriler, uyarılar, basit Markdown ile seviyeler ve dersler, sekiz türde sorular, sözlük, kanıt tablosu, soru bankalı ve tohumla belirlenen çekilişli final sınavı), doğrularsınız ve **kendi içinde eksiksiz tek bir HTML dosyası** olarak dışa aktarırsınız (isteğe bağlı olarak README içeren bir ZIP). Oluşturulan dosya çevrimdışı çalışır; gezinme, yerel olarak kaydedilen ilerleme, yanlış cevaplar için aralıklı tekrar, final sınavı, yazdırılabilir bir tamamlama sertifikası (akreditasyon değeri taşımaz), açık/koyu mod ve 8 dilde arayüz içerir. Eksiksiz bir örnek (“Bir besin etiketi nasıl okunur”) ve üç başlangıç şablonu ile gelir.

![screenshot](screenshot.en.png)

**Canlı uygulama:** https://chiuta.github.io/apps/Fabrica/

## Nasıl kullanılır

1. **Şablonlar** (üstte) → “Sınavlı kısa kurs”, “Kanıt tablolu rehber”, “Basit sınav” veya eksiksiz örneği seçin; ya da doğrudan **Kurs** panelini doldurun.
2. **Kurs**: başlık, açıklama, yazar, içerik lisansı, içerik dili, sürüm, uyarılar (şablonlar: bilgilendirme amaçlıdır, tıbbi / hukuki / mali tavsiye değildir), hassas alanlar, vurgu rengi, sertifika, aralıklı tekrar.
3. **İçerik**: seviyeler ve dersler (yukarı/aşağı taşıma, çoğaltma, silme); Markdown çubuklu ders metni (başlıklar, listeler, kalın/italik, dış ve iç bağlantılar `[text](lesson:id)`, tablolar, alıntılar, görseller); her ders için alıştırma soruları.
4. **Soru türleri**: tek seçmeli, çok seçmeli, doğru/yanlış, boşluk doldurma (`[[answer|variant]]`), sıralama (yukarı/aşağı düğmeleriyle, klavyeyle erişilebilir), eşleştirme, kısa cevap (kabul edilen varyantlar; karşılaştırma büyük/küçük harfi, aksan işaretlerini ve noktalamayı yok sayar). Her birinin bir açıklaması ve doğru/yanlış cevaplar için geri bildirimi vardır.
5. **Sözlük** (derslerde `{gl:Term}`) ve **Kanıt tablosu**: bir düzeye sahip iddialar (kontrollü çalışmalar / gözlemsel / geleneksel / kanıt yok), metin kaynakları, derslerde `{ev:ID}` ile işaretlenir.
6. **Final sınavı**: eşik, bankadan çekilen soru sayısı, tohum (aynı değer → aynı çekiliş ve sıra), her denemede farklı bir çekiliş (tohum + deneme numarası), isteğe bağlı olarak ders soruları da. “Çekilişi simüle et” sonucu gösterir.
7. **Doğrulama**: boş dersler, doğru cevabı olmayan sorular, kırık iç bağlantılar, fazla büyük/harici/alternatif metni olmayan görseller, hassas alanlar için eksik uyarılar (açık veya sezgisel), iddialar için eksik kaynaklar, yinelenenler vb. “Git” sizi sorunun olduğu yere götürür.
8. **Önizleme**: dışa aktarıldığı haliyle tam dosya, yalıtılmış bir çerçevede (kum havuzu), tam genişlikte veya telefon genişliğinde (360 px).
9. **Dışa aktarma**: HTML, ZIP (index.html + README.md + `.course.json` kaynağı), `.course.json` kaynağı, `.fff.json` yedeği. **İçe aktarma**: `.course.json`, dışa aktarılan HTML veya ZIP (kurs bunlardan geri alınır), `.fff.json`; **CSV**'den sorular (sütunlar: `tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; türler `unic, multi, adevarat-fals, completare, scurt, ordonare, potrivire`; birden çok varyant `|` ile, çiftler `left=right` ile ayrılır; ayırıcı `,` `;` veya sekme, RFC 4180 tırnaklama).

Geri al/yinele: başlıktaki düğmeler, `Ctrl+Z` / `Ctrl+Y` (metin alanları dışında) ve silmeden sonraki bildirimdeki “Geri al” düğmesi.

## Dışa aktarma biçimleri, soru türleri ve şablonlar: neler var (2.1.0)

- **Soru türleri (8):** tek seçmeli, çok seçmeli, doğru/yanlış, boşluk doldurma, sıralama, eşleştirme, kısa cevap ve 2.1.0'dan itibaren **sayısal cevap** (doğru değer, ± tolerans ve isteğe bağlı bir birim; ondalık ayırıcı olarak virgül veya nokta, binlik ayırıcı olarak boşluk kabul edilir; tek başına bir virgül ondalık ayırıcı olarak okunur). CSV'de: tür `numeric` (veya `num`), `corect` = değer, `greșit1` = tolerans, `greșit2` = birim. Sıralama ve eşleştirme zaten vardı.
- **Şablonlar (6):** “Sınavlı kısa kurs”, “Kanıt tablolu rehber”, “Basit sınav”, eksiksiz örnek ve 2.1.0'dan itibaren başlangıç noktası olarak yazılmış Rumence iki kurs: “Temel çevrimiçi güvenlik” (parolalar, iki adımlı oturum açma, kimlik avı, yedekler) ve “Etkili öğrenme teknikleri” (kendini sınama, aralıklı tekrar, çalışma oturumu planlama). Bunlar kaynakçasız genel tavsiyelerdir: kullanmadan önce kontrol edin ve uyarlayın. İçerikleri (arayüz dili ne olursa olsun) yalnızca Rumencedir.
- **Dışa aktarma:** tek HTML, ZIP, `.course.json`, `.fff.json`, Undava için sınav (.json; sayısal sorular artık tolerans ile `num` türü olarak aktarılır) ve 2.1.0'dan itibaren bir **SCORM 1.2 paketi** (`imsmanifest.xml` + `index.html` içeren `.zip`, kütüphanesiz yazılmış, “store” yöntemi). Paket, LMS'ye raporlar (`cmi.core.lesson_status`: incomplete / completed / passed / failed; en iyi final sınavı puanından `cmi.core.score.raw/min/max`; tamamlanan derslerle `cmi.suspend_data`; `session_time`; `exit`) ve hiçbir ağ isteği yapmaz; LMS API'si yoksa kurs her zamanki gibi çalışır. Dışa aktarma sırasında manifest yapısı kontrol edilir (ad alanı, şema 1.2, varsayılan organizasyon, `sco` kaynağı, pakette bulunan dosyalar). **Gerçek bir LMS'de (Moodle vb.) TEST EDİLMEMİŞTİR**: bağdaştırıcı yalnızca testlerde simüle edilmiş bir API'ye karşı denetlendi ve manifest resmî XSD'lere göre doğrulanmadı (pakete dahil değildir). Güvenmeden önce kendi LMS'nizde deneyin. Paket tek bir SCO içerir (tüm kurs), soru bazında raporlama yoktur.

## Neler YAPMAZ ve sınırları

- **Hiçbir şeyi akredite etmez.** Sertifika, akreditasyon veya tanınma değeri olmayan yerel bir bilgilendirme belgesidir; metni de bunu söyler.
- İçeriğin bilimsel, hukuki veya tıbbi doğruluğunu doğrulamaz: doğrulayıcı biçimsel sorunları ve (sezgisel olarak, anahtar sözcüklerle) uyarı eksikliğini yakalar; içeriğin sorumluluğu yazarda kalır. Kanıt düzeyini yazar seçer; Fabrica kaynakları doğrulamaz.
- Hesap, eşitleme, gerçek zamanlı iş birliği, sunucu yoktur. Öğrencinin ilerlemesi yereldir (tarayıcısındadır) ve kimse tarafından doğrulanamaz; sınav gözetimsizdir (doğru cevaplar dosyadadır).
- Markdown bir alt kümedir (başlıklar, iç içe listeler, kalın/italik, kod, bağlantılar, görseller, tablolar, alıntılar, yatay çizgi); ham HTML, matematiksel formül, gömülü ses/video yoktur. Görseller yalnızca `data:` (png/jpeg/gif/webp) olabilir, eklenirken en fazla 1000 px'e küçültülür; harici bağlantılar çevrimdışı kontrol edilmez.
- Sıralama düğmelerle yapılır (sürükleyerek değil). Rastgele sıra, kriptografik değil, tohumlu bir üreteci temel alır.
- Oluşturulan arayüz 8 dillidir, ancak kursun **içeriği** yalnızca yazarın yazdığı dildedir. Başlangıç şablonları Rumence ve İngilizcedir (diğer diller İngilizce sürümü alır); eksiksiz örnek Rumencedir.
- ZIP sıkıştırması: yerleşik yazıcı “stored” (sıkıştırmasız) kullanır; okuyucu, tarayıcı `DecompressionStream` sağlıyorsa sıkıştırılmış (deflate) ZIP'leri de kabul eder.
- Taslak `localStorage` içinde saklanır; görseller kotayı aşarsa bir uyarı görünür ve kursun dışa aktarılması gerekir.

## Gizlilik

Yerel çalışır ve **hiçbir şey göndermez** (`connect-src 'none'`). Kurs taslağı yalnızca bu tarayıcıda tutulur (`fff.fabrica.draft`, ayrıca dil ve tema); “Her şeyi sil” bunları kaldırır. Oluşturulan dosya telemetri içermez; öğrencinin ilerlemesi `fff.course.<id>.*` içindedir ve kursun “Ayarlar ve veriler” sayfasından dışa aktarılabilir/içe aktarılabilir/silinebilir.

## Güvenlik ve CSP

Düzenleyici: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src about:; object-src 'none'; worker-src blob:; manifest-src 'none'`. Gerekçeli sapmalar: yalıtılmış çerçeve önizlemesi için `frame-src about:` (`srcdoc`, `sandbox="allow-scripts allow-modals"`).

Oluşturulan dosya: `default-src 'none'; script-src 'sha256-<hash>'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'`. **SHA-256 özeti tarayıcıda hesaplanır** (Web Crypto, JavaScript yedeğiyle), dışa aktarma sırasında, eklenen betiğin tam metninden, ve `<meta http-equiv="Content-Security-Policy">` içine yazılır; dışa aktarmadan sonra Fabrica dosyayı yeniden ayrıştırır ve özeti, satır içi işleyicilerin ve harici kaynakların yokluğunu denetler. Kurs verisi, yürütülemez bir `application/json` bloğunda durur (`<`, `>`, `&` kaçışlıdır); tüm metinler görüntülenirken kaçışlanır, bağlantılar `https:`, `mailto:` ve iç rotalarla sınırlıdır.

## Biçimler

- `.course.json`: `{"format":"fabrica-course","schema":1,"app":"Fabrica","version":"1.0.0","saved":"…","course":{…}}` — şema sürümlüdür; içe aktarma normalleştirir ve doğrular (türler, benzersiz kimlikler, tek seçmelide tek doğru seçenek, `data:` görsellere yalnızca görsel türünde izin verilir) ve daha yeni şemalı dosyaları reddeder.
- `.fff.json` (yedek): `{"format":"fff-bundle","schema":1,"app":"fabrica","version":"1.0.0","updated":"2026-10-14","data":{"draft":{…}}}`.
- Öğrenci ilerlemesi (oluşturulan dosyadan): `{"format":"fff-bundle","app":"course:<id>",…,"data":{"progress":{…}}}`.
- İçe aktarma: `.course.json`, dışa aktarılmış `.html`/`.zip`, `.fff.json`, `.csv` (sorular). Dışa aktarma: `.html`, `.zip`, `.course.json`, `.fff.json`.

## Teknik

Tek bir `index.html` (HTML + CSS + JS satır içi, harici kütüphane yok). Kurs motoru (oynatıcı) sayfada ayrı bir betiktir; **aynı metin** dışa aktarılan dosyaya eklenir ve önizlemede çalışır, dolayısıyla önizleme sonucun aynısıdır. Aralıklı tekrar, basitleştirilmiş bir SM-2 kullanır (en az EF 1,3; aralıklar 1 gün, 6 gün, sonra EF ile çarpılır; başarısızlıkta aralık 1 güne döner). Sınav seçimi: hash(seed + attempt) ile başlatılan bir mulberry32 üreteciyle Fisher–Yates karıştırması. Kendi ZIP yazıcısı/okuyucusu ve CRC-32. Erişilebilirlik: gerçek açıklamalar ve etiketler, `aria-live` mesajları, sayfa değişiminde yönetilen odak, her iki temada AA kontrastı (vurgular beş doğrulanmış paletten seçilebilir), `prefers-reduced-motion`, odaklanabilir kaydırılabilir tablolar. Oluşturulan kurstaki kısayollar: `Alt+Shift+→` / `Alt+Shift+←` (sonraki/önceki ders).

Testler (`tests/test.mjs`, Playwright, ağ engelli) düzenleyiciyi (geri alma ile yapı, sorular, doğrulayıcı, içe/dışa aktarma, CSV, ZIP, görseller, önizleme, axe) ve **ağsız yüklenen oluşturulmuş dosyayı** kapsar (0 pageerror/CSP, CSP özeti Node'da yeniden hesaplanır, derslerde gezinme, her türün puanlanması, kalıcı ilerleme, tekrar, çekilişli sınav, sertifika, 8 dil, her iki temada axe, 360 px).

## Üçüncü taraflar

Üçüncü taraf kodu yoktur. (Testler yalnızca geliştirmede Playwright ve axe-core kullanır.)

## Çeviriler

Düzenleyicinin ve oluşturulan kursların arayüzü: Rumence ve İngilizce yazar tarafından yazılmıştır; **fr, it, es, pt, hu, de otomatik çevirilerdir, anadili konuşanlarca doğrulanmamıştır**. Şablon uyarıları (bilgilendirme/tıbbi/hukuki/mali) da otomatik çevirilerdir: kamuya açık kullanımdan önce bir avukat/anadili konuşan tarafından kontrol edilmelidir.

## Lisans

Lisans: MIT — deponun kök dizinindeki `LICENSE` dosyasına bakın.

## Geçmiş

- 1.0.0 — 2026-10-14: ilk sürüm.
- 1.1.0 — 2026-10-19: “Undava için sınav (.json)” dışa aktarımı ve CSV içe aktarma düğmesi aracılığıyla Undava dosyalarından (.json) içe aktarma; yalnızca karşılığı olan sorular aktarılır (tek seçmeli, doğru/yanlış, kısa cevap, tek boşluklu boşluk doldurma).
- 1.1.1 — 2026-10-22: artık window.confirm / window.prompt yok: oynatıcıda kurs ilerlemesini sıfırlama, taslağı silme ve görsel alternatif metin istemi, 8 dile çevrilmiş sayfa içi iletişim kutuları kullanır; onay kutuları ve radyo düğmeleri için en az 24 px dokunma hedefleri; teknik etiket artık CSP belirteci about:srcdoc'u bir ağ ana makinesi olarak bildirmez.
- 1.1.2 — 2026-10-22: fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama gaspına karşı koruma.
- 1.1.3 — 2026-10-22: fff-kit 1.1.4: ortak arayüzde dokunma hedefleri ve en küçük metin boyutu.
- 1.1.5 — 2026-10-23: JavaScript devre dışıyken yedek mesaj (noscript).
- 2.0.0 — 2026-10-26: uyarlanabilir yol (isteğe bağlı “ek” dersler ve ders başına en fazla 3 kural: dersin sorularındaki puan başka bir dersi önerir; yalnızca bir öneridir, sırayı asla engellemez) ve öğrencinin dışa aktarabileceği, SHA-256 parmak izli ve kurs sürümü özetli bir ilerleme defteri (`.caiet.json`); düzenleyici birkaç defteri aynı anda denetler. Parmak izi bir bütünlük sağlama toplamıdır, imza değildir: herkes yeniden hesaplayabilir. SCORM 1.2 dışa aktarımı 2.1.0'da eklendi (aşağıya bakın); rastgele soru bankası final sınavında zaten vardı (tohum, karıştırma, sayı).
- 2.1.0 — 2026-10-27: sayısal soru türü (toleranslı), SCORM 1.2 dışa aktarımı (gerçek bir LMS'de test edilmedi), Rumence iki kurs şablonu; sayısal sorular için Undava köprüsü.
