# SLIDE — akademia PowerPoint

Dwujęzyczna (PL/EN), w pełni statyczna platforma do nauki PowerPointa — od pierwszego slajdu po poziom ninja. Projekt nie wymaga budowania, npm ani zewnętrznych obrazów: działa z pliku `index.html`.

> **To platforma wyłącznie tutorialowa.** Nie zawiera quizów, testów ani symulatora programu. Każde ćwiczenie wykonujesz w prawdziwym PowerPointie na własnym pliku. Platforma daje teorię, instrukcje krok po kroku, checklisty, kompendium, ściągawkę, notatki i zapis postępów.

## Jak uruchomić

1. Otwórz `index.html` w przeglądarce (dwuklik lub `file:///.../powerpoint-academy/index.html`).
2. Kliknij **Zacznij za darmo** albo **Wejdź do platformy**.
3. Przełącz język przyciskiem **PL / EN** w nawigacji — wybór zapisuje się w `localStorage` pod kluczem `slide.lang`.
4. Postęp i notatki zapisują się lokalnie pod kluczem `slide.v1`.

Nie jest potrzebny serwer lokalny. Wszystkie ścieżki są względne, a grafiki to SVG/CSS. Jedyny zewnętrzny element to fonty z Google Fonts — bez internetu przeglądarka użyje fontów systemowych.

## Co zawiera platforma

- **10 kursów** i **40 lekcji** w dwóch ścieżkach:
  - **PowerPoint — od podstaw** — Fundamenty, Tekst i typografia, Kształty i obrazy, Slajdy mistrzowskie, Wykresy i dane.
  - **PowerPoint — poziom ninja** — Wideo i audio, Animacje i Morph, Prezentacja na żywo, Współpraca i recenzja, Automatyzacja i projekt ninja.
- **Kompendium** — 51 haseł w 12 kategoriach: co robi dane narzędzie, gdzie je znaleźć, jak użyć i o czym pamiętać. Od interfejsu po zapis i eksport.
- **Ściągawka** — skróty klawiaturowe, nawigacja w pokazie, zasady typografii, dobre praktyki wykresów i lista kontrolna przed prezentacją.
- Lekcje z blokami treści: teoria, listy, kroki, wskazówki, ostrzeżenia i ćwiczenia w PowerPointie z checklistą.
- **Panel nauki**: postęp, seria dni, XP, poziomy, rekomendacje.
- **Katalog kursów** z filtrami ścieżki, poziomu i wyszukiwaniem.
- **Odznaki** (12) i poziomy od Nowicjusza do Legendy.
- **Wyszukiwarka** (`Ctrl+K` lub `/`) po kursach, lekcjach i kompendium.
- **Notatki** do każdej lekcji, zapisywane automatycznie.

## Struktura projektu

```
powerpoint-academy/
├── index.html                  # landing (PL/EN)
├── platform.html               # aplikacja SPA (PL/EN)
├── README.md
└── assets/
    ├── css/
    │   └── style.css           # design system, landing, platforma, nadpisania marki
    └── js/
        ├── data.js             # model danych, ścieżki, odznaki, helpery PL/EN
        ├── api.js              # kompendium (51 haseł PL/EN)
        ├── courses-01-fundamenty.js
        ├── courses-02-typografia.js
        ├── courses-03-obiekty.js
        ├── courses-04-mistrz.js
        ├── courses-05-dane.js
        ├── courses-06-media.js
        ├── courses-07-animacje.js
        ├── courses-08-pokaz.js
        ├── courses-09-wspolpraca.js
        ├── courses-10-automatyzacja.js
        ├── icons.js            # zestaw ikon SVG
        ├── platform.js         # routing, widoki, postęp, wyszukiwarka
        └── landing.js          # renderowanie landingu i przełącznik języka
```

## Mapa kursów

| Ścieżka | Kurs | Lekcje | Poziom |
| --- | --- | --- | --- |
| Od podstaw | Fundamenty PowerPointa | 4 | Podstawy |
| Od podstaw | Tekst, typografia i układ | 4 | Podstawy |
| Od podstaw | Kształty, obrazy i ikony | 4 | Podstawy |
| Od podstaw | Slajdy mistrzowskie i szablony | 4 | Średni |
| Od podstaw | Wykresy, tabele i dane | 4 | Średni |
| Poziom ninja | Wideo, audio i nagrywanie | 4 | Zaawansowany |
| Poziom ninja | Animacje, przejścia i Morph | 4 | Zaawansowany |
| Poziom ninja | Prezentacja na żywo | 4 | Zaawansowany |
| Poziom ninja | Współpraca i recenzja | 4 | Ninja |
| Poziom ninja | Automatyzacja i projekt ninja | 4 | Ninja |

Łącznie: 10 kursów, 40 lekcji, około 30 godzin materiału i 51 haseł w kompendium.

## Dwujęzyczność

Każdy tekst treści jest parą `{ pl, en }`. Pary tworzy helper `b(pl, en)` z `window.WD`; reszta helperów przyjmuje albo gotową parę, albo dwa teksty:

```js
const { b, p, h, lead, list, steps, tip, warn, note, code, exercise, l, c } = window.WD;

lead(b("Wprowadzenie po polsku.", "Introduction in English."));
p(b("Akapit.", "A paragraph."));
```

- UI platformy korzysta z `L(pl, en)` i `window.SLIDE_LANG`.
- Landing używa atrybutów `data-pl` / `data-en` oraz klas `.i18n-pl` / `.i18n-en` (ukrywanych przez `html[data-lang]`).
- Nazwy narzędzi i skróty klawiaturowe pozostają w oryginalnym brzmieniu.
- Język zapisuje się w `localStorage` (`slide.lang`), a `document.documentElement.lang` jest aktualizowany.

## Dodawanie treści

Kursy rejestrują się same przez helpery z `window.WD`:

```js
(function () {
  const { b, p, h, lead, list, steps, tip, warn, note, exercise, l, c } = window.WD;

  c({
    id: "nowy-kurs",
    title: b("Nowy kurs", "New course"),
    subtitle: b("Krótki opis.", "A short description."),
    level: "mid",
    hours: 3,
    palette: ["#b45309", "#f2c14e"],
    motif: "type",
    icon: "type",
    description: b("Opis kursu.", "Course description."),
    outcomes: [
      b("Efekt 1", "Outcome 1"),
      b("Efekt 2", "Outcome 2")
    ],
    modules: [
      {
        title: b("Moduł", "Module"),
        lessons: [
          l("x1-01", b("Tytuł lekcji", "Lesson title"), 40, 60,
            b("Streszczenie.", "Summary."), [
              lead(b("Wprowadzenie.", "Introduction.")),
              h(b("Nagłówek", "Heading")),
              p(b("Akapit.", "Paragraph.")),
              steps(b("Krok 1", "Step 1"), b("Krok 2", "Step 2")),
              tip(b("Tytuł", "Title"), b("Wskazówka.", "A tip.")),
              exercise(b("Ćwiczenie", "Exercise"), b("Zadanie w PowerPointie.", "The task in PowerPoint."),
                b("Kryterium 1", "Criterion 1"),
                b("Kryterium 2", "Criterion 2"))
            ])
        ]
      }
    ],
    project: {
      title: b("Projekt kursu", "Course project"),
      text: b("Opis projektu.", "Project description."),
      checklist: [b("Kryterium", "Criterion")]
    }
  });
})();
```

Po dodaniu pliku dopisz `<script>` w `index.html` i `platform.html`. Identyfikator kursu musi znajdować się na liście `courses` wybranej ścieżki w `data.js`.

## Dodawanie wpisu do kompendium

Wpisy w `api.js` mają stały kształt:

```js
{
  id: "theme-colors",
  cat: "design",
  sig: b("Projekt → Warianty → Kolory", "Design → Variants → Colors"),
  kind: b("motyw", "theme"),
  desc: b("Opis po polsku.", "Description in English."),
  params: [
    { name: "Akcent 1", type: "kolor", desc: b("Kolor główny.", "Primary colour.") }
  ],
  note: b("Uwaga.", "Note."),
  example: b("Przykład użycia.", "Usage example.")
}
```

Kategoria musi istnieć w `SLIDE_API_CATEGORIES`. Pola `sig`, `kind`, `desc`, `params`, `note` i `example` są dwujęzyczne.

## Zasady treści

- Każda instrukcja musi być wykonalna w aktualnym PowerPointie (Microsoft 365, 2021, 2019).
- Ćwiczenia opisują zadanie i kryteria, ale nie są sprawdzane w platformie.
- Zero quizów i zero „testów” w UI — nauka opiera się na czytaniu, pracy w programie i powrocie do kompendium.
- Nazwy narzędzi i skróty zapisujemy tak, jak wyglądają w programie; opis lekcji zawsze w obu językach.

## Skróty

| Skrót | Działanie |
| --- | --- |
| `Ctrl+K` / `Cmd+K` | otwórz wyszukiwarkę |
| `/` | otwórz wyszukiwarkę (poza polami tekstowymi) |
| `↑` / `↓` | wybór wyniku |
| `Enter` | otwórz wynik |
| `Esc` | zamknij wyszukiwarkę lub menu |

## Ograniczenia

- Postęp jest lokalny dla przeglądarki i urządzenia; brak kont i synchronizacji.
- Platforma nie uruchamia PowerPointa ani nie sprawdza Twojego pliku.
- Wersja demonstracyjna: brak certyfikatów PDF.
