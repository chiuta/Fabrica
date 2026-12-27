# Jurnal de modificări — Fabrica

## 2.4.2 — 2026-12-27

- Repară: rezultatul testului păstrează întrebările; anularea păstrează imaginile; o filă veche nu mai suprascrie schița
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.0 — 2026-12-26

- Teste: `tests/adaptive.test.mjs` putea citi pagina înainte ca playerul să o redeseneze (`location.hash` se schimbă imediat, redesenarea vine abia la `hashchange`), de unde trei eșecuri intermitente la lecția sugerată; acum așteaptă ruta randată. Aplicația nu s-a schimbat.
- Teste: scriptul JSON-LD (`application/ld+json`) nu se execută, deci nu mai cere hash CSP în verificarea independentă a editorului.
- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- fff-kit 1.8.3 (sursa din hub, reinjectată): modulul bundle — copiile de siguranță salvate sub un slug cu majuscule (18–23 decembrie 2026) sunt recunoscute și aduse la slugul curent, fără suprascriere; modulul history — istoricul (instantaneele) salvat sub un slug cu majuscule (18–23 decembrie 2026) e copiat în baza curentă, fără suprascriere.
- Data afișată lângă versiune (în pagină / în copia de siguranță) rămăsese la o lansare veche: aliniată cu `last-updated`.

## 2.3.5 — 2026-12-13

- Securitate: importul unei arhive ZIP dezarhiva toate intrările deodată, fără limită (o arhivă de 17 KB ocupa 200 MB de memorie; una mai mare putea bloca fila). Acum se dezarhivează doar fișierul de curs, în flux, cu plafon de 128 MB pe intrare și 256 MB pe total
- SEO: `<title>` și descrierea mutate la începutul `<head>`, descriere scurtată la sub 160 de caractere; adăugate `canonical`, Open Graph/Twitter cu imagine, JSON-LD `WebApplication`, `robots.txt` și `sitemap.xml`

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.9 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.2 — 2026-11-03

Destinații «Trimite către…» pentru pașaportul de învățare: adăugate FENARIUM și MENSURA (registrul de aplicații-țintă reinjectat din hub).

## 2.2.1 — 2026-11-03

Pașaport de învățare comun (FFF): „Notează în pașaport”, repetări eșalonate, export/import passport/fff și certificat tipărabil auto-declarat; local, fără server.

## 2.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 2.1.0 — 2026-10-27 (anterior: 2.0.1)

- Nou: tip de întrebare **răspuns numeric** (valoare, toleranță ±, unitate opțională; virgulă sau punct zecimal): editor, player, validare, import CSV (`numeric`), normalizare la import. Ordonarea și potrivirea existau deja (7 tipuri → 8).
- Nou: **export SCORM 1.2** (ZIP „store” scris de mână, `imsmanifest.xml` + `index.html`), cu verificarea structurii manifestului la export și adaptor în player (status, scor, suspend_data, session_time, exit). Testat doar cu un API LMS SIMULAT, NU pe un LMS real.
- Nou: 2 șabloane de curs în română („Siguranță online de bază”, „Tehnici de învățare eficientă”), texte generale fără surse bibliografice.
- Punte Undava: întrebările numerice se exportă ca `num` cu toleranță, iar `num` cu toleranță din Undava se importă ca tip numeric (înainte era respins).
- Texte noi în 8 limbi pentru interfața editorului (traducere automată pentru fr/it/es/pt/hu/de); conținutul șabloanelor este doar în română.
- Teste: `tests/v21.test.mjs` (60 de verificări); `tests/test.mjs` (247) și `adaptive` (57) trec.
- Nu s-a făcut: validarea manifestului cu XSD-urile oficiale (neincluse), raportare SCORM per întrebare (cmi.interactions), test pe LMS real (Moodle etc.), tipuri suplimentare de întrebări.

## 2.0.1 — 2026-10-27 (anterior: 2.0.0)
Doar documentare; logica aplicației nu s-a schimbat (doar numărul versiunii).
- README (EN, RO): secțiune despre formatele de export, tipurile de întrebări și șabloanele existente; SCORM marcat explicit „planificat, neimplementat, netestat pe LMS”.
- „Stare: stabil” și „Offline: complet” în toate cele 8 README.
- Neimplementat: export SCORM, tipuri noi de întrebări, șabloane noi.
