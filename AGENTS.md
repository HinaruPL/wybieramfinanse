# Wybieram Finanse — instrukcje dla Codex / AI agenta

## Cel projektu

Strona https://wybieramfinanse.pl to darmowe narzędzia i karty do druku do domowego budżetu (zmiana kierunku: 22.12.2026).

Afiliacja jest tylko dodatkiem. Linki partnerskie są wyłącznie na `/konta-bankowe/`, do której prowadzi link w stopce.

Nie dodajemy treści, które często się zmieniają albo mogą komuś zaszkodzić, gdy są nieaktualne: zasiłki, komornik i długi, podatki, zakładanie firmy, rankingi i promocje banków, godziny sesji banków.

## Technologia

Projekt jest statyczną stroną HTML/CSS.

Hosting:
- Cloudflare Workers (statyczne pliki)

Repozytorium:
- GitHub: wybieramfinanse

Brak frameworka.
Brak build command.
Cloudflare Workers publikuje stronę po commitach do main.

## Ważne pliki

- index.html — strona główna
- style.css — globalne style
- robots.txt
- sitemap.xml
- ads.txt
- PROJECT_STATUS.md — aktualny status projektu
- assets/js/koperty.js — koperty na stronie głównej
- assets/js/oszczedzanie.js — cel oszczędzania i poduszka finansowa
- do-pobrania/ — karty PDF i ich miniatury
- konta-bankowe/index.html — jedyna strona z linkami afiliacyjnymi
- _redirects — przekierowania po usuniętych działach

## AdSense

W każdym nowym pliku HTML należy w sekcji head dodać skrypt:

<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7645481846348914"
     crossorigin="anonymous"></script>

W każdym pliku HTML należy dodać w <head> meta referrer:

<meta name="referrer" content="strict-origin-when-cross-origin">

Ten tag pomaga uniknąć problemów z Google AdSense Privacy & messaging / CMP message.

ads.txt:

google.com, pub-7645481846348914, DIRECT, f08c47fec0942fa0

W stopce stron HTML powinien znajdować się link „Ustawienia prywatności” z klasą privacy-settings-link.
Link służy do ponownego otwarcia ustawień zgody Google AdSense CMP / Funding Choices.
Nie dodawać drugiego CMP bez świadomej decyzji.
Link „Ustawienia prywatności” w stopce powinien używać Google Funding Choices API.
Do ponownego pokazania ustawień zgody należy używać window.googlefc.showRevocationMessage() po zdarzeniu CONSENT_API_READY.
Nie instalować drugiego CMP bez świadomej decyzji.

## Google Analytics 4

- Projekt Wybieram Finanse używa Google Analytics 4.
- Measurement ID: G-QWY5T45BG6.
- GA4 ładuje wyłącznie /assets/js/cookie-consent.js, dopiero po zgodzie. Nie dodawać tagu GA4 w <head>.
- Nie wolno dodawać więcej niż jednego tagu Google Analytics na stronie.

## Styl treści

Artykuły mają być pisane prostym, naturalnym językiem dla zwykłych ludzi.

Nie pisać tekstów, które brzmią jak z generatora.

Styl:
- jasno,
- po ludzku,
- konkretnie,
- krótkie zdania,
- bez przesadnego żargonu,
- z praktycznymi odpowiedziami.

Struktura artykułów:
- szybka odpowiedź,
- proste wyjaśnienie,
- szczegóły,
- FAQ,
- linki do oficjalnych źródeł,
- linkowanie do pasujących narzędzi i kart do druku.

## Afiliacja

Linki afiliacyjne mają atrybuty rel="sponsored nofollow" i target="_blank" oraz widoczne oznaczenie „Reklama".

Nie podajemy przy nich opłat, premii ani oprocentowania i nie opisujemy naszej prowizji. Banki wymieniamy alfabetycznie, bez rankingu.

## Wygląd

- Fonty Gabarito i Lato są w assets/fonts (licencja OFL), nie ładujemy ich z Google.
- Kolory kopert pochodzą z polskich banknotów, zmienne są na końcu style.css.

## SEO

Każdy nowy artykuł powinien mieć:
- unikalny title,
- meta description,
- canonical,
- Open Graph,
- FAQ jeśli temat pasuje,
- FAQPage JSON-LD jeśli jest FAQ,
- wpis w sitemap.xml,
- linkowanie wewnętrzne z odpowiednich stron,
- aktualizację PROJECT_STATUS.md.

## Ważne

Po każdej większej zmianie zaktualizować PROJECT_STATUS.md.

Nie usuwać:
- skryptu AdSense,
- informacji o afiliacji,
- rel="sponsored nofollow" z linków afiliacyjnych,
- sitemap.xml,
- robots.txt,
- ads.txt.

Nie dodawać trudnego, urzędowego języka do artykułów.
Nie obiecywać użytkownikowi zysków ani gwarancji.
