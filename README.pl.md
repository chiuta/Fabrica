# Fabrica

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fabrica to fabryka kursów i quizów: piszesz kurs (dane, ostrzeżenia, poziomy i lekcje w prostym Markdownie, pytania ośmiu typów, słowniczek, tabela dowodów, test końcowy z bankiem pytań i losowaniem określonym ziarnem), sprawdzasz go i eksportujesz jako **jeden samodzielny plik HTML** (opcjonalnie ZIP z README). Wygenerowany plik działa offline i ma nawigację, lokalnie zapisywany postęp, powtórki rozłożone w czasie dla błędnych odpowiedzi, test końcowy, drukowalny certyfikat ukończenia (bez wartości akredytacyjnej), tryb jasny/ciemny oraz interfejs w 8 językach. Zawiera kompletny przykład („Jak czytać etykietę żywieniową”) i trzy szablony startowe.

![zrzut ekranu](screenshot.en.png)

**Aplikacja online:** https://chiuta.github.io/apps/Fabrica/

## Jak używać

1. **Szablony** (u góry) → wybierz „Krótki kurs z testem”, „Poradnik z tabelą dowodów”, „Prosty quiz” lub kompletny przykład; albo wypełnij bezpośrednio panel **Kurs**.
2. **Kurs**: tytuł, opis, autor, licencja treści, język treści, wersja, ostrzeżenia (szablony: informacyjne, nie jest to porada medyczna / prawna / finansowa), obszary wrażliwe, kolor akcentu, certyfikat, powtórki rozłożone w czasie.
3. **Treść**: poziomy i lekcje (przesuwanie w górę/w dół, duplikowanie, usuwanie); tekst lekcji z paskiem Markdown (nagłówki, listy, pogrubienie/kursywa, linki zewnętrzne i wewnętrzne `[tekst](lesson:id)`, tabele, cytaty, obrazy); pytania ćwiczeniowe do każdej lekcji.
4. **Typy pytań**: jednokrotny wybór, wielokrotny wybór, prawda/fałsz, uzupełnianie (`[[answer|variant]]`), porządkowanie (przyciskami w górę/w dół, dostępne z klawiatury), łączenie w pary, krótka odpowiedź (akceptowane warianty; porównanie ignoruje wielkość liter, znaki diakrytyczne i interpunkcję). Każde ma wyjaśnienie oraz informację zwrotną dla odpowiedzi poprawnej/błędnej.
5. **Słowniczek** (`{gl:Term}` w lekcjach) i **Tabela dowodów**: twierdzenia z poziomem (badania kontrolowane / obserwacyjne / tradycyjne / brak dowodów), źródła tekstowe, oznaczane w lekcjach przez `{ev:ID}`.
6. **Test końcowy**: próg zaliczenia, liczba pytań losowanych z banku, ziarno (ta sama wartość → to samo losowanie i kolejność), inne losowanie przy każdej próbie (ziarno + numer próby), opcjonalnie także pytania z lekcji. „Symuluj losowanie” pokazuje wynik.
7. **Walidacja**: puste lekcje, pytania bez poprawnej odpowiedzi, uszkodzone linki wewnętrzne, obrazy zbyt duże/zewnętrzne/bez tekstu alternatywnego, brakujące ostrzeżenia dla obszarów wrażliwych (jawne lub heurystyczne), brakujące źródła twierdzeń, duplikaty itd. „Przejdź do” prowadzi do miejsca problemu.
8. **Podgląd**: dokładnie taki plik, jaki zostanie wyeksportowany, w izolowanej ramce (sandbox), w pełnej szerokości lub w szerokości telefonu (360 px).
9. **Eksport**: HTML, ZIP (index.html + README.md + źródło `.course.json`), źródło `.course.json`, kopia zapasowa `.fff.json`. **Import**: `.course.json`, wyeksportowany HTML lub ZIP (kurs jest z nich odtwarzany), `.fff.json`; pytania z **CSV** (kolumny: `tip;întrebare;corect;greșit1;greșit2;greșit3;explicație`; typy `unic, multi, adevarat-fals, completare, scurt, ordonare, potrivire`; wiele wariantów oddziela się znakiem `|`, pary zapisem `left=right`; separator `,` `;` lub tabulator, cytowanie wg RFC 4180).

Cofnij/ponów: przyciski w nagłówku, `Ctrl+Z` / `Ctrl+Y` (poza polami tekstowymi) oraz przycisk „Cofnij” w powiadomieniu po usunięciu.

## Formaty eksportu, typy pytań i szablony: co istnieje (2.1.0)

- **Typy pytań (8):** jednokrotny wybór, wielokrotny wybór, prawda/fałsz, uzupełnianie, porządkowanie, łączenie w pary, krótka odpowiedź oraz, od wersji 2.1.0, **odpowiedź liczbowa** (poprawna wartość, ± tolerancja i opcjonalna jednostka; jako separator dziesiętny akceptowany jest przecinek lub kropka, spacje jako separator tysięcy; pojedynczy przecinek jest odczytywany jako separator dziesiętny). W CSV: typ `numeric` (lub `num`), `corect` = wartość, `greșit1` = tolerancja, `greșit2` = jednostka. Porządkowanie i łączenie w pary istniały już wcześniej.
- **Szablony (6):** „Krótki kurs z testem”, „Poradnik z tabelą dowodów”, „Prosty quiz”, kompletny przykład oraz, od wersji 2.1.0, dwa kursy po rumuńsku napisane jako punkty wyjścia: „Podstawy bezpieczeństwa w sieci” (hasła, logowanie dwuetapowe, phishing, kopie zapasowe) i „Skuteczne techniki uczenia się” (samosprawdzanie, powtórki rozłożone w czasie, planowanie sesji nauki). Są to ogólne porady bez źródeł bibliograficznych: sprawdź je i dostosuj przed użyciem. Ich treść jest wyłącznie po rumuńsku (niezależnie od języka interfejsu).
- **Eksport:** pojedynczy HTML, ZIP, `.course.json`, `.fff.json`, quiz dla Undava (.json; pytania liczbowe są teraz przekazywane jako typ `num` z tolerancją) oraz, od wersji 2.1.0, **pakiet SCORM 1.2** (`.zip` z `imsmanifest.xml` + `index.html`, zapisany bez biblioteki, metodą „store”). Pakiet raportuje do LMS (`cmi.core.lesson_status`: incomplete / completed / passed / failed; `cmi.core.score.raw/min/max` z najlepszego wyniku testu końcowego; `cmi.suspend_data` z ukończonymi lekcjami; `session_time`; `exit`) i nie wykonuje żadnych żądań sieciowych; bez API LMS kurs działa jak zwykle. Przy eksporcie sprawdzana jest struktura manifestu (przestrzeń nazw, schemat 1.2, domyślna organizacja, zasób `sco`, pliki obecne w pakiecie). **NIE został przetestowany na prawdziwym LMS** (Moodle itp.): adapter sprawdzono w testach tylko na symulowanym API, a manifest nie został zwalidowany względem oficjalnych XSD (nie ma ich w pakiecie). Wypróbuj go na własnym LMS, zanim na nim polegasz. Pakiet zawiera jedno SCO (cały kurs), bez raportowania per pytanie.

## Czego NIE robi i jakie ma ograniczenia

- **Niczego nie akredytuje.** Certyfikat jest lokalnym dokumentem informacyjnym, bez wartości akredytacyjnej ani uznawalności; jego tekst to zaznacza.
- Nie weryfikuje naukowej, prawnej ani medycznej poprawności treści: walidator wychwytuje problemy formalne oraz (heurystycznie, po słowach kluczowych) brak ostrzeżenia; odpowiedzialność za treść pozostaje po stronie autora. Poziom dowodów wybiera autor; Fabrica nie weryfikuje źródeł.
- Brak kont, synchronizacji, współpracy w czasie rzeczywistym, serwerów. Postęp uczącego się jest lokalny (w jego przeglądarce) i nikt nie może go zweryfikować; test nie jest nadzorowany (poprawne odpowiedzi znajdują się w pliku).
- Markdown to podzbiór (nagłówki, listy zagnieżdżone, pogrubienie/kursywa, kod, linki, obrazy, tabele, cytaty, linia pozioma); brak surowego HTML, wzorów matematycznych i osadzonego audio/wideo. Obrazy są tylko typu `data:` (png/jpeg/gif/webp), przy wstawianiu zmniejszane do maksymalnie 1000 px; linki zewnętrzne nie są sprawdzane offline.
- Porządkowanie odbywa się przyciskami (nie przeciąganiem). Losowa kolejność opiera się na generatorze z ziarnem, nie kryptograficznym.
- Wygenerowany interfejs ma 8 języków, ale **treść** kursu jest wyłącznie w języku, w którym napisał ją autor. Szablony startowe są po rumuńsku i angielsku (pozostałe języki otrzymują wersję angielską); kompletny przykład jest po rumuńsku.
- Kompresja ZIP: wbudowany zapis używa „stored” (bez kompresji); odczyt akceptuje także skompresowane (deflate) pliki ZIP, jeśli przeglądarka udostępnia `DecompressionStream`.
- Wersja robocza jest zapisywana w `localStorage`; jeśli obrazy przekroczą limit, pojawia się ostrzeżenie i kurs trzeba wyeksportować.

## Prywatność

Działa lokalnie i **niczego nie wysyła** (`connect-src 'none'`). Wersja robocza kursu jest przechowywana tylko w tej przeglądarce (`fff.fabrica.draft`, plus język i motyw); „Usuń wszystko” je usuwa. Wygenerowany plik nie zawiera telemetrii; postęp uczącego się znajduje się w `fff.course.<id>.*` i można go eksportować/importować/usuwać ze strony kursu „Ustawienia i dane”.

## Bezpieczeństwo i CSP

Edytor: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src about:; object-src 'none'; worker-src blob:; manifest-src 'none'`. Uzasadnione odstępstwa: `frame-src about:` dla podglądu w izolowanej ramce (`srcdoc`, `sandbox="allow-scripts allow-modals"`).

Wygenerowany plik: `default-src 'none'; script-src 'sha256-<hash>'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; media-src 'none'; worker-src 'none'; manifest-src 'none'`. **Skrót SHA-256 jest obliczany w przeglądarce** (Web Crypto, z awaryjną implementacją w JavaScripcie) w momencie eksportu, z dokładnego tekstu wstawionego skryptu, i zapisywany w `<meta http-equiv="Content-Security-Policy">`; po eksporcie Fabrica ponownie analizuje plik i sprawdza skrót oraz brak inline handlerów i zasobów zewnętrznych. Dane kursu znajdują się w niewykonywalnym bloku `application/json` (ze znakami `<`, `>`, `&` poddanymi escapowaniu); wszystkie teksty są escapowane przy wyświetlaniu, linki są ograniczone do `https:`, `mailto:` i tras wewnętrznych.

## Formaty

- `.course.json`: `{"format":"fabrica-course","schema":1,"app":"Fabrica","version":"1.0.0","saved":"…","course":{…}}` — schemat jest wersjonowany; import normalizuje i waliduje (typy, unikalne id, jedna poprawna opcja w pytaniu jednokrotnego wyboru, obrazy `data:` dozwolone tylko typu obrazowego) i odrzuca pliki z nowszym schematem.
- `.fff.json` (kopia zapasowa): `{"format":"fff-bundle","schema":1,"app":"fabrica","version":"1.0.0","updated":"2026-10-14","data":{"draft":{…}}}`.
- Postęp uczącego się (z wygenerowanego pliku): `{"format":"fff-bundle","app":"course:<id>",…,"data":{"progress":{…}}}`.
- Import: `.course.json`, wyeksportowane `.html`/`.zip`, `.fff.json`, `.csv` (pytania). Eksport: `.html`, `.zip`, `.course.json`, `.fff.json`.

## Informacje techniczne

Jeden `index.html` (HTML + CSS + JS wbudowane, bez zewnętrznych bibliotek). Silnik kursu (odtwarzacz) to osobny skrypt na stronie; **ten sam tekst** jest wstawiany do wyeksportowanego pliku i działa w podglądzie, więc podgląd jest identyczny z wynikiem. Powtórki rozłożone w czasie używają uproszczonego SM-2 (minimalny EF 1.3; interwały 1 dzień, 6 dni, potem mnożone przez EF; po błędzie interwał wraca do 1 dnia). Wybór pytań do testu: tasowanie Fisher–Yates z generatorem mulberry32 inicjowanym z hash(ziarno + próba). Własny zapis/odczyt ZIP i CRC-32. Dostępność: prawdziwe legendy i etykiety, komunikaty `aria-live`, zarządzany fokus przy zmianie strony, kontrast AA w obu motywach (akcenty można wybrać z pięciu zweryfikowanych palet), `prefers-reduced-motion`, przewijane tabele z fokusem. Skróty w wygenerowanym kursie: `Alt+Shift+→` / `Alt+Shift+←` (następna/poprzednia lekcja).

Testy (`tests/test.mjs`, Playwright, sieć zablokowana) obejmują edytor (struktura z cofaniem, pytania, walidator, import/eksport, CSV, ZIP, obrazy, podgląd, axe) oraz **wygenerowany plik załadowany bez sieci** (0 pageerror/CSP, skrót CSP przeliczony ponownie w Node, przejście przez lekcje, punktacja każdego typu, trwały postęp, powtórki, test z losowaniem, certyfikat, 8 języków, axe w obu motywach, 360 px).

## Podmioty trzecie

Brak kodu podmiotów trzecich. (Testy używają Playwright i axe-core, tylko w fazie rozwoju.)

## Tłumaczenia

Interfejs edytora i wygenerowanych kursów: rumuński i angielski napisane przez autora; **fr, it, es, pt, hu, de to tłumaczenia automatyczne, niezweryfikowane przez native speakerów**. Ostrzeżenia w szablonach (informacyjne/medyczne/prawne/finansowe) również są tłumaczeniami automatycznymi: przed publicznym użyciem powinien je sprawdzić prawnik/native speaker.

## Licencja

Licencja: MIT — zob. plik `LICENSE` w katalogu głównym repozytorium.

## Historia

- 1.0.0 — 2026-10-14: pierwsze wydanie.
- 1.1.0 — 2026-10-19: eksport „Quiz dla Undava (.json)” i import z plików Undava (.json) przyciskiem importu CSV; przenoszone są tylko pytania mające odpowiednik (jednokrotny wybór, prawda/fałsz, krótka odpowiedź, uzupełnianie z jedną luką).
- 1.1.1 — 2026-10-22: koniec z window.confirm / window.prompt: resetowanie postępu kursu w odtwarzaczu, czyszczenie wersji roboczej i prośba o tekst alternatywny obrazu używają okien dialogowych na stronie, przetłumaczonych na 8 języków; cele dotykowe o rozmiarze co najmniej 24 px dla pól wyboru i przycisków opcji; etykieta techniczna nie zgłasza już tokenu CSP about:srcdoc jako hosta sieciowego.
- 1.1.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.
- 1.1.3 — 2026-10-22: fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu we wspólnym interfejsie.
- 1.1.5 — 2026-10-23: komunikat zastępczy przy wyłączonym JavaScripcie (noscript).
- 2.0.0 — 2026-10-26: ścieżka adaptacyjna (opcjonalne lekcje „dodatkowe” i do 3 reguł na lekcję: wynik z pytań lekcji zaleca inną lekcję; tylko sugestia, nigdy nie blokuje kolejności) oraz zeszyt postępu eksportowany przez uczącego się (`.caiet.json`) z odciskiem SHA-256 i skrótem wersji kursu; edytor sprawdza kilka zeszytów naraz. Odcisk jest sumą kontrolną integralności, a nie podpisem: każdy może go ponownie obliczyć. Eksport SCORM 1.2 dodano w 2.1.0 (patrz niżej); losowany bank pytań istniał już w teście końcowym (ziarno, tasowanie, liczba).
- 2.1.0 — 2026-10-27: typ pytania liczbowego (z tolerancją), eksport SCORM 1.2 (nieprzetestowany na prawdziwym LMS), dwa szablony kursów po rumuńsku; most do Undava dla pytań liczbowych.
