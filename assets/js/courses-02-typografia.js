/* SLIDE — kurs 02: Tekst, typografia i układ / Text, typography and layout */
(function () {
  const { b, p, h, lead, list, steps, tip, warn, note, code, exercise, l, c } = window.WD;

  c({
    id: "typografia",
    title: b("Tekst, typografia i układ", "Text, typography and layout"),
    subtitle: b("Hierarchia, czcionki, akapity i panowanie nad nadmiarem tekstu — czyli slajdy, które czyta się bez wysiłku.", "Hierarchy, fonts, paragraphs and controlling overflow — slides that read without effort."),
    level: "basics",
    hours: 3,
    palette: ["#b45309", "#f2c14e"],
    motif: "type",
    icon: "type",
    description: b(
      "Tekst to najczęstszy i najgorzej traktowany element slajdów. Nauczysz się budować hierarchię, dobierać czcionki i rozmiary pod projekcję, porządkować akapity oraz radzić sobie z nadmiarem treści bez ściskania liter.",
      "Text is the most common and most mistreated slide element. You will learn to build hierarchy, choose fonts and sizes for projection, tidy paragraphs and handle content overload without squeezing letters."
    ),
    outcomes: [
      b("Budujesz czytelną hierarchię: tytuł działaniowy, śródtytuł i treść.", "You build a readable hierarchy: action title, subtitle and body."),
      b("Dobierasz czcionki i rozmiary świadomie, z myślą o sali i ekranie.", "You choose fonts and sizes deliberately for the room and the screen."),
      b("Formatujesz akapity, listy i polskie znaki bez walki z programem.", "You format paragraphs, lists and diacritics without fighting the app.")
    ],
    modules: [
      {
        title: b("Tekst, który się czyta", "Text that reads well"),
        lessons: [
          l("t2-01", b("Hierarchia tekstu: tytuł, śródtytuł, treść", "Text hierarchy: title, subtitle, body"), 45, 60,
            b("Jak ułożyć tekst od najważniejszej myśli do szczegółu i dlaczego tytuły powinny mówić coś więcej niż „Wstęp”.", "How to arrange text from the key idea down to detail, and why titles should say more than “Introduction”."), [
              lead(b(
                "Odbiorca nie czyta slajdu — skanuje go. W pierwszej kolejności łapie największy i najbardziej kontrastowy element, potem szuka reszty. Twoim zadaniem jest tak ustawić hierarchię, aby wzrok szedł dokładnie tam, gdzie ma iść.",
                "The audience does not read a slide — it scans it. First they catch the largest, highest-contrast element, then look for the rest. Your job is to set the hierarchy so the eye travels exactly where you intend."
              )),
              p(b(
                "Dobra hierarchia ma trzy poziomy: <strong>tytuł</strong> (o czym jest slajd), <strong>podtytuł lub lead</strong> (jaka jest główna myśl) i <strong>treść</strong> (dowód, szczegół, przykład). Jeśli wszystkie trzy mają ten sam rozmiar i wagę, widz dostaje ścianę tekstu i musi sam szukać początku.",
                "A good hierarchy has three levels: <strong>title</strong> (what the slide is about), <strong>subtitle or lead</strong> (the main point) and <strong>body</strong> (evidence, detail, example). If all three share the same size and weight, the viewer faces a wall of text and has to hunt for the beginning."
              )),
              h(b("Tytuł, który pracuje", "A title that works")),
              list(
                b("<strong>Tytuł tematyczny</strong> mówi, o czym jest slajd: „Wyniki kwartału”. Jest poprawny, ale nic nie wnosi.", "<strong>A topic title</strong> says what the slide is about: “Quarterly results”. It is correct but adds nothing."),
                b("<strong>Tytuł działaniowy</strong> mówi, co z tym zrobić: „Trzeci kwartał zamknął się 18% wzrostem”. Prowadzi narrację nawet wtedy, gdy ktoś przegląda slajdy bez Ciebie.", "<strong>An action title</strong> says what to take from it: “Q3 closed at 18% growth”. It drives the story even when someone browses the deck without you."),
                b("Jeśli nie umiesz napisać tytułu działaniowego, to znak, że slajd nie ma jeszcze jednej myśli. Najpierw ją znajdź, potem pisz.", "If you cannot write an action title, the slide does not yet have a single point. Find the point first, then write.")
              ),
              h(b("Ile tekstu na slajdzie?", "How much text per slide?")),
              p(b(
                "Reguła 6×6 (sześć punktów, sześć słów każdy) bywa traktowana jak prawo, a jest tylko wskazówką. W praktyce liczy się nie liczba słów, lecz liczba decyzji, które widz musi podjąć. Jeśli slajd ma trzy równorzędne wnioski, każdy powinien być krótki i mieć własny akapit. Jeśli ma być tylko tłem dla Twojej opowieści, może mieć jedno zdanie i duży oddech.",
                "The 6×6 rule (six bullets, six words each) is often treated as law, but it is only a guideline. What matters is not the word count but the number of decisions the viewer must make. If a slide has three equal-weight takeaways, each should be short and get its own paragraph. If it is only a backdrop for your story, one sentence and plenty of breathing room will do."
              )),
              tip(b("Tytuł czytaj na głos", "Read the title aloud"), b(
                "Dobre tytuły brzmią jak zdania z rozmowy z szefem: „Dlaczego tracimy klientów po drugim miesiącu”, „Co zmieniamy w onboardingu od maja”. Jeśli tytuł brzmi jak rozdział podręcznika, przepisz go.",
                "Good titles sound like sentences from a conversation with your boss: “Why we lose customers after month two”, “What changes in onboarding from May”. If a title sounds like a textbook chapter, rewrite it."
              )),
              warn(b(
                "Nie wyrównuj wszystkiego do środka. Wyśrodkowany tytuł jest w porządku na slajdzie tytułowym, ale wyśrodkowane akapity treści utrudniają czytanie, bo każde zdanie zaczyna się w innym miejscu. Treść wyrównuj do lewej.",
                "Do not centre everything. A centred title is fine on a title slide, but centred body paragraphs are hard to read because every line starts in a different place. Align body copy to the left."
              )),
              exercise(b("Przepisz trzy tytuły", "Rewrite three titles"), b(
                "Weź trzy slajdy ze swojej prezentacji i zamień ich tytuły tematyczne na działaniowe. Przy każdym zapisz w notatkach jedno zdanie: co odbiorca ma zrobić lub pomyśleć po tym slajdzie. Następnie zmniejsz treść każdego slajdu o połowę.",
                "Take three slides from your deck and turn their topic titles into action titles. In the notes, write one sentence per slide: what the audience should do or think after it. Then cut each slide's body copy by half."
              ),
                b("Trzy tytuły są pełnymi zdaniami z myślą przewodnią", "Three titles are full sentences carrying a key point"),
                b("Każdy slajd ma jeden dominujący poziom hierarchii", "Each slide has one dominant hierarchy level"),
                b("Treść została skrócona o co najmniej połowę", "Body copy has been cut by at least half"))
            ]),

          l("t2-02", b("Czcionki, rozmiary i formatowanie", "Fonts, sizes and formatting"), 45, 65,
            b("Dwa kroje pisma to zwykle dość. Rozmiary pod projekcję, narzędzia do szybkiej zmiany i pułapki formatowania ręcznego.", "Two typefaces are usually enough. Projection-ready sizes, tools for quick changes and manual formatting traps."), [
              lead(b(
                "Typografia na slajdzie nie jest kwestią gustu — jest kwestią odległości i czasu. Tekst ma być czytelny z ostatniego rzędu w kilka sekund. Osiągniesz to ograniczonym zestawem czcionek, konsekwentnymi rozmiarami i powściągliwym formatowaniem.",
                "Typography on a slide is not a matter of taste — it is a matter of distance and time. Text must be readable from the back row within seconds. You get there with a limited set of fonts, consistent sizes and restrained formatting."
              )),
              h(b("Dwa kroje, nie siedem", "Two typefaces, not seven")),
              p(b(
                "Najbezpieczniejszy układ to jedna rodzina bezszeryfowa (np. Segoe UI, Aptos, Calibri, Open Sans, Inter) i maksymalnie druga do akcentów. Tytuły mogą być w tym samym kroju, tylko większe i cięższe. Jeśli chcesz dodać charakter, wybierz jeden krój ozdobny do tytułów i nie mieszaj go z trzecim. Konsekwencja jest ważniejsza niż oryginalność pojedynczej czcionki.",
                "The safest setup is one sans-serif family (e.g. Segoe UI, Aptos, Calibri, Open Sans, Inter) and at most a second one for accents. Titles can use the same family, just larger and heavier. If you want character, pick one display face for titles and do not add a third. Consistency beats the originality of any single font."
              )),
              list(
                b("<strong>Tytuły slajdów:</strong> zwykle 32–44 pt. Na dużych salach i przy skróconych tytułach nawet 48–54 pt.", "<strong>Slide titles:</strong> usually 32–44 pt. On large stages with short titles, even 48–54 pt."),
                b("<strong>Treść:</strong> 20–28 pt w prezentacji na żywo. 18 pt to praktyczne minimum, a 16 pt traktuj jak wyjątek od reguły, nie standard.", "<strong>Body:</strong> 20–28 pt for a live talk. 18 pt is a practical minimum; treat 16 pt as an exception, not a standard."),
                b("<strong>Podpisy, źródła, etykiety osi:</strong> mogą być mniejsze (12–16 pt), jeśli nie są kluczowe dla zrozumienia. Na wykresie i tak powiększ to, co najważniejsze.", "<strong>Captions, sources, axis labels:</strong> can go smaller (12–16 pt) if they are not critical. On a chart, enlarge whatever matters most anyway."),
                b("<strong>Notatki prelegenta:</strong> to inny kontekst — tam możesz pisać 12–14 pt, bo czytasz je z bliska.", "<strong>Speaker notes:</strong> a different context — 12–14 pt is fine because you read them up close.")
              ),
              h(b("Narzędzia, które oszczędzają czas", "Tools that save time")),
              steps(
                b("<strong>Format Painter</strong> (<code>Ctrl + Shift + C</code>, potem <code>Ctrl + Shift + V</code>) kopiuje formatowanie jednego obiektu na drugi bez kopiowania treści.", "<strong>Format Painter</strong> (<code>Ctrl + Shift + C</code>, then <code>Ctrl + Shift + V</code>) copies formatting from one object to another without copying content."),
                b("<strong>Zamień czcionki</strong> (Narzędzia główne > Zamień > Zamień czcionki) podmienia krój w całej prezentacji jednym ruchem. To szybsze i bezpieczniejsze niż ręczne poprawianie slajd po slajdzie.", "<strong>Replace Fonts</strong> (Home > Replace > Replace Fonts) swaps a typeface across the whole deck in one go. Faster and safer than fixing slides by hand."),
                b("<strong>Wyczyść formatowanie</strong> (Clear All Formatting) zdejmuje ręczne nadpisania i przywraca styl z motywu. Przydaje się po wklejeniu tekstu ze strony lub innego pliku.", "<strong>Clear All Formatting</strong> strips manual overrides and restores the theme style. Handy after pasting text from a website or another file."),
                b("<strong>Odstępy między znakami</strong> (Character Spacing) reguluj oszczędnie — głównie w krótkich nagłówkach pisanych wielkimi literami. W dłuższym tekście rozstrzelone litery szkodzą czytaniu.", "<strong>Character Spacing</strong> — use sparingly, mainly in short uppercase headings. In longer copy, tracked-out letters hurt readability.")
              ),
              note(b("Fonty z motywu", "Theme fonts"), b(
                "Gdy budujesz szablon, ustaw czcionki w Projekt > Czcionki motywu (Design > Theme Fonts) i zapisz własny zestaw. Dzięki temu zmiana „czcionki tytułów” w jednym miejscu zmienia całą prezentację. Ręczne nadpisania na slajdach unieważniają tę zaletę.",
                "When building a template, set fonts in Design > Theme Fonts and save a custom set. Then changing the “heading font” in one place updates the entire deck. Manual overrides on slides throw that advantage away."
              )),
              tip(b("Kontrast ważniejszy niż kolor", "Contrast beats colour"), b(
                "Tekst na slajdzie musi mieć wystarczający kontrast względem tła — dla zwykłego tekstu co najmniej 4,5:1, dla dużego (od 18 pt bold lub 24 pt regularnie) co najmniej 3:1. Jasnoszary tekst na białym tle wygląda elegancko na monitorze i znika na projektorze.",
                "Text must have enough contrast against its background — at least 4.5:1 for normal text and 3:1 for large text (18 pt bold or 24 pt regular and up). Light grey on white looks elegant on a monitor and vanishes on a projector."
              )),
              warn(b(
                "Nie rób z formatowania ringu cyrkowego: podkreślenie + kursywa + cień + tęcza w jednym zdaniu to sygnał, że nie wiesz, co jest najważniejsze. Wybierz jeden sposób wyróżnienia — pogrubienie albo kolor akcentu — i trzymaj się go w całej prezentacji.",
                "Do not turn formatting into a circus: underline + italics + shadow + rainbow in one sentence signals you do not know what matters. Pick one emphasis method — bold or an accent colour — and stick to it throughout."
              )),
              exercise(b("Audyt typografii", "Typography audit"), b(
                "Otwórz dowolną prezentację (swoją lub przykładową) i policz, ile różnych czcionek i rozmiarów tekstu w niej jest. Sprowadź zestaw do dwóch krojów i czterech rozmiarów: tytuł, podtytuł, treść, podpis. Użyj Zamień czcionki i Format Painter.",
                "Open any deck (yours or a sample) and count how many different fonts and text sizes it uses. Reduce the set to two typefaces and four sizes: title, subtitle, body, caption. Use Replace Fonts and Format Painter."
              ),
                b("Prezentacja używa maksymalnie dwóch rodzin czcionek", "The deck uses at most two font families"),
                b("Rozmiary tworzą czytelną drabinkę", "Sizes form a clear ladder"),
                b("Treść ma co najmniej 18–20 pt", "Body text is at least 18–20 pt"))
            ])
        ]
      },
      {
        title: b("Układ i porządek", "Layout and order"),
        lessons: [
          l("t2-03", b("Akapity, listy, odstępy i wyrównanie", "Paragraphs, lists, spacing and alignment"), 45, 65,
            b("Listy punktowane bez bałaganu, wcięcia, interlinia, odstępy przed i po akapicie oraz świadome wyrównanie.", "Clean bullet lists, indents, line spacing, space before and after, and deliberate alignment."), [
              lead(b(
                "Nawet najlepsza treść rozpada się, gdy akapity są sklejone, listy mają przypadkowe wcięcia, a wszystko jest wyśrodkowane. Formatowanie akapitu to niewidoczna siatka, która prowadzi wzrok po slajdzie.",
                "Even the best copy falls apart when paragraphs are glued together, lists have random indents and everything is centred. Paragraph formatting is the invisible grid that guides the eye across the slide."
              )),
              h(b("Listy: mniej znaczków, więcej sensu", "Lists: fewer bullets, more meaning")),
              list(
                b("Używaj list tylko tam, gdzie elementy są naprawdę równorzędne. Jeśli mają różną wagę, rozbij je na osobne akapity albo na osobne slajdy.", "Use lists only where items are truly parallel. If they differ in weight, split them into separate paragraphs or slides."),
                b("Punktowany (Bullets) versus numerowany (Numbering): numeracja sugeruje kolejność lub kroki. Nie numeruj listy, która nie jest sekwencją.", "Bullets versus numbering: numbering implies order or steps. Do not number a list that is not a sequence."),
                b("Zmiana poziomu: <code>Tab</code> obniża poziom, <code>Shift + Tab</code> podnosi. Zamiast wciskać spacje, użyj poziomów listy.", "Change level: <code>Tab</code> demotes, <code>Shift + Tab</code> promotes. Never use spaces; use list levels."),
                b("Nowy wiersz w tym samym akapicie to <code>Shift + Enter</code>. Dzięki temu oba wiersze należą do jednego punktu i razem się przenoszą.", "<code>Shift + Enter</code> inserts a line break inside the same paragraph. Both lines belong to one bullet and move together.")
              ),
              h(b("Odstępy zamiast pustych wierszy", "Spacing instead of empty lines")),
              steps(
                b("Zaznacz akapity i otwórz okno akapitu (mała strzałka w rogu grupy Akapit na karcie Narzędzia główne).", "Select the paragraphs and open the Paragraph dialog (the small arrow in the corner of the Paragraph group on the Home tab)."),
                b("Ustaw <strong>interlinię</strong> (Line spacing) zwykle na 1,0–1,2. Więcej powietrza dodawaj odstępem po akapicie, nie rozciąganiem wierszy.", "Set <strong>line spacing</strong> to around 1.0–1.2. Add air with space after paragraphs rather than stretching lines."),
                b("Ustaw <strong>odstęp po akapicie</strong> (After) na 6–12 pt. To czytelniejszy separator niż pusty wiersz, który potrafi rozepchnąć cały tekst.", "Set <strong>space after</strong> to 6–12 pt. It separates ideas more cleanly than an empty line that can push the whole block out of shape."),
                b("Wyrównanie: treść do lewej, nagłówki według uznania. Justowanie (Justify) na slajdach zwykle tworzy brzydkie „rzeki” białych przestrzeni — unikaj go.", "Alignment: left-align body copy; headings as you like. Justifying slide text usually creates ugly white “rivers” — avoid it."),
                b("Włącz <strong>kontrolę wdów i sierot</strong> oraz dzielenie wyrazów tylko wtedy, gdy masz ku temu powód. W krótkich blokach na slajdach zwykle nie są potrzebne.", "Enable <strong>widow/orphan control</strong>; use hyphenation only when justified. Short slide blocks rarely need it.")
              ),
              note(b("Dwie kolumny tekstu", "Two text columns"), b(
                "Kolumny (Columns) w polu tekstowym potrafią pomieścić więcej treści, ale na slajdzie zwykle lepiej podzielić materiał na dwie osobne ramki lub dwa slajdy. Wtedy każdą częścią sterujesz niezależnie i możesz układać je w siatce.",
                "Text box columns can hold more copy, but on a slide it is usually better to split content into two separate boxes or two slides. You control each part independently and can align them to the grid."
              )),
              tip(b("Wyrównuj do siatki, nie „na oko”", "Align to a grid, not by eye"), b(
                "Przyciąganie do siatki i inteligentne linie pomocnicze (Smart Guides) włączysz w Widok > Pokaż. Gdy obiekty „łapią” krawędzie i osie innych obiektów, slajd zaczyna wyglądać profesjonalnie nawet bez ozdób.",
                "Turn on grid snapping and Smart Guides in View > Show. When objects snap to edges and centers, a slide starts looking professional even without decoration."
              )),
              warn(b(
                "Nie wstawiaj pustych wierszy ani spacji, żeby „docisnąć” tekst do dołu pola. Przy zmianie czcionki lub rozmiaru wszystko się rozjedzie. Od pozycjonowania są pola tekstowe, a od odstępów — ustawienia akapitu.",
                "Never add empty lines or spaces to “push” text to the bottom of a box. Change the font or size and everything falls apart. Text boxes handle position; paragraph settings handle spacing."
              )),
              exercise(b("Porządek w jednym polu tekstowym", "Tidy up one text box"), b(
                "Weź slajd z listą punktowaną i uporządkuj ją: usuń puste wiersze, ustaw odstęp po akapicie 8 pt, interlinię 1,1, wcięcia poziomów Tab/Shift+Tab, a winietę zmień na kwadrat lub krótką linię w kolorze akcentu.",
                "Take a slide with a bulleted list and clean it up: remove empty lines, set space after to 8 pt, line spacing to 1.1, fix indents with Tab/Shift+Tab and switch the bullet glyph to a square or a short accent-coloured dash."
              ),
                b("Brak pustych wierszy i spacji na początku linii", "No empty lines or leading spaces"),
                b("Lista ma spójne wcięcia i odstępy", "The list has consistent indents and spacing"),
                b("Wyrównanie treści jest zgodne z siatką slajdu", "Body alignment follows the slide grid"))
            ]),

          l("t2-04", b("Panowanie nad tekstem: Autofit, notatki i tekst alternatywny", "Controlling text: Autofit, notes and alt text"), 40, 65,
            b("Co robić, gdy tekst nie mieści się w polu, jak przenieść szczegóły do notatek i dlaczego tekst też potrzebuje dostępności.", "What to do when text overflows, how to move detail into notes and why text needs accessibility too."), [
              lead(b(
                "Prędzej czy później tekst przestaje się mieścić. PowerPoint oferuje wtedy automatyczne zmniejszanie czcionki — i to jest pułapka, nie rozwiązanie. Zamiast ściskać tekst, wytnij zbędne zdania albo przenieś je do notatek.",
                "Sooner or later text stops fitting. PowerPoint offers to shrink the font automatically — and that is a trap, not a solution. Instead of squeezing text, cut what is not needed or move it into the notes."
              )),
              h(b("Trzy opcje Autofit", "The three Autofit options")),
              list(
                b("<strong>Zmniejsz tekst przy przepełnieniu (Shrink text on overflow)</strong> — czcionka maleje, gdy tekst nie mieści się w polu. Wygodne, ale potrafi zrobić z 24 pt nieczytelne 14 pt.", "<strong>Shrink text on overflow</strong> — the font gets smaller when text no longer fits. Convenient, but it can turn 24 pt into unreadable 14 pt."),
                b("<strong>Zmień rozmiar kształtu, aby dopasować tekst (Resize shape to fit text)</strong> — rośnie pole, nie czcionka. Ryzykujesz, że ramka wyjdzie poza slajd albo zasłoni inne obiekty.", "<strong>Resize shape to fit text</strong> — the box grows, the font stays. You risk the frame spilling off the slide or covering other objects."),
                b("<strong>Nie dopasowuj automatycznie (Do not Autofit)</strong> — program pokazuje nadmiar tekstu, a Ty decydujesz, co z nim zrobić. To najlepszy wybór przy pracy z szablonem.", "<strong>Do not Autofit</strong> — the app shows overflow and you decide what to do. This is the best choice when working with a template.")
              ),
              steps(
                b("Zaznacz pole tekstowe i otwórz Formatowanie kształtu > Opcje tekstu > Pole tekstowe (Shape Format > Text Options > Text Box).", "Select the text box and open Shape Format > Text Options > Text Box."),
                b("Wybierz <strong>Nie dopasowuj automatycznie</strong> i ewentualnie włącz zawijanie tekstu (Wrap text in shape).", "Choose <strong>Do not Autofit</strong> and optionally enable Wrap text in shape."),
                b("Gdy tekst wychodzi poza ramkę, najpierw skróć zdania. Dopiero potem zmniejszaj czcionkę lub dziel slajd na dwa.", "When text overflows, shorten sentences first. Only then reduce the font size or split the slide."),
                b("Szczegóły, które nie mieszczą się na slajdzie, przenieś do <strong>notatek prelegenta</strong> (Notes). Publiczność ich nie widzi, a Ty masz pełną treść pod ręką.", "Move details that do not fit on the slide into the <strong>speaker notes</strong>. The audience does not see them and you keep the full story at hand.")
              ),
              h(b("Tekst też musi być dostępny", "Text must be accessible too")),
              p(b(
                "Czytniki ekranu i wyszukiwarki korzystają z tytułów slajdów oraz kolejności obiektów. Każdy slajd powinien mieć unikalny, opisowy tytuł — nawet jeśli wizualnie jest ukryty lub zastąpiony grafiką. Kolejność odczytu ustawisz w okienku zaznaczania (Alt + F10), przeciągając elementy lub korzystając z opcji kolejności odczytu. Dla obiektów dekoracyjnych oznaczonych jako dekoracyjne czytnik pominie opis.",
                "Screen readers and search tools rely on slide titles and object order. Every slide should have a unique, descriptive title — even if it is visually hidden or replaced by artwork. Set the reading order in the Selection Pane (Alt + F10) by rearranging items or using reading-order controls. Objects marked as decorative are skipped by screen readers."
              )),
              note(b("Notatki to nie kosz na śmieci", "Notes are not a dumpster"), b(
                "Dobre notatki prelegenta mają strukturę: pierwsze zdanie to teza slajdu, potem 2–4 punkty z tym, co chcesz powiedzieć, na końcu ewentualne przejście do następnego slajdu. Nie wklejaj tam całego dokumentu — będziesz się w nim gubić.",
                "Good speaker notes have structure: the first sentence is the slide's thesis, then 2–4 talking points, and finally a transition to the next slide. Do not paste a whole document there — you will get lost in it."
              )),
              tip(b("Zasada jednego slajdu, jednej myśli", "One slide, one idea"), b(
                "Jeśli tekst nie chce się zmieścić, zapytaj: „Czy ten slajd nie próbuje powiedzieć dwóch rzeczy naraz?”. Rozdzielenie go na dwa slajdy z osobnymi tytułami prawie zawsze poprawia i czytelność, i tempo wystąpienia.",
                "When text refuses to fit, ask: “Is this slide trying to say two things at once?”. Splitting it into two slides with separate titles almost always improves both readability and pacing."
              )),
              warn(b(
                "Kolor nie może być jedynym nośnikiem informacji. Jeśli zaznaczasz ważny fragment tylko czerwienią, dodaj pogrubienie, podkreślenie, ikonę lub słowo. Odbiorcy z zaburzeniami widzenia barw mogą nie zobaczyć różnicy.",
                "Colour must never be the only carrier of meaning. If you highlight something only in red, add bold, an underline, an icon or a word. Viewers with colour vision deficiency may miss the difference."
              )),
              exercise(b("Operacja: nadmiar tekstu", "Operation: text overflow"), b(
                "Znajdź slajd, na którym tekst jest ściśnięty lub wychodzi poza ramkę. Ustaw Autofit na „Nie dopasowuj automatycznie”, wynieś szczegóły do notatek, zostaw na slajdzie maksymalnie trzy krótkie punkty i nadaj slajdowi tytuł działaniowy. Sprawdź kolejność odczytu w okienku zaznaczania.",
                "Find a slide where text is squeezed or overflowing. Set Autofit to “Do not Autofit”, move details to the notes, leave at most three short bullets on the slide and give it an action title. Verify reading order in the Selection Pane."
              ),
                b("Slajd nie używa automatycznego zmniejszania czcionki", "The slide does not rely on automatic font shrinking"),
                b("Szczegóły są w notatkach, nie na slajdzie", "Details live in the notes, not on the slide"),
                b("Tytuł slajdu jest unikalny i opisowy", "The slide title is unique and descriptive"))
            ])
        ]
      }
    ],
    project: {
      title: b("Projekt kursu: przebudowa slajdu z tekstem", "Course project: rebuilding a text-heavy slide"),
      text: b("Weź jeden przeładowany tekstem slajd i przebuduj go tak, aby miał hierarchię, oddech i czytelne formatowanie — bez utraty sensu.", "Take one text-heavy slide and rebuild it with hierarchy, breathing room and clean formatting — without losing the meaning."),
      checklist: [
        b("Tytuł działaniowy zamiast tematycznego", "An action title instead of a topic title"),
        b("Maksymalnie dwa kroje i cztery poziomy rozmiaru", "At most two typefaces and four size levels"),
        b("Brak pustych wierszy; odstępy ustawione w akapicie", "No empty lines; spacing set in the Paragraph dialog"),
        b("Nadmiar treści przeniesiony do notatek prelegenta", "Overflow content moved into the speaker notes")
      ]
    }
  });
})();
