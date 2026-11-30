# Jurnal de modificări — Fabrica

## 2.4.0 — 2026-11-29

- Nou: **cod de verificare pe certificatul de parcurgere** (în cursul exportat și în previzualizare): primele 64 de biți din SHA-256 peste titlu, nume, dată și scor, calculat local; secțiunea „Verifică un certificat” recalculează codul din datele introduse și spune dacă se potrivește. Detectează modificarea textului certificatului; **nu dovedește identitatea**, oricine poate calcula un cod pentru orice nume, iar certificatul rămâne informativ, fără valoare de acreditare (textul o spune).
- Nou: export Anki (.anki.txt, separator tab, antet Anki) pentru întrebările din lecții și din banca testului (alegere, adevărat/fals, răspuns scurt, numeric, completare, ordonare, potrivire); etichete pe lecție; local, fără rețea. Textele noi sunt în 8 limbi (variantele neromâne asistate de AI). Test: tests/anki.test.mjs. Neverificat cu un Anki real, doar structura fișierului.
- Teste: 8 verificări noi în `tests/test.mjs` (cod comparat cu un calcul SHA-256 independent din Node, trei cazuri de nepotrivire, 8 limbi, axe). Textele noi din fr/it/es/pt/de/hu sunt asistate de AI.
- Existau deja (nu s-au dublat): export ZIP al cursului (index.html + README.md + `.course.json`) și pachet SCORM 1.2. SCORM 2004 NU s-a adăugat: nu am un LMS/validator la îndemână, iar SCORM 1.2 e și el testat doar pe un API simulat.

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
