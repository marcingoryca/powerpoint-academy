/* SLIDE — kurs 04: Slajdy mistrzowskie i szablony / Slide masters and templates */
(function () {
  const { b, p, h, lead, list, steps, tip, warn, note, code, exercise, l, c } = window.WD;

  c({
    id: "mistrz",
    title: b("Slajdy mistrzowskie i szablony", "Slide masters and templates"),
    subtitle: b("Wzorzec slajdów, własne układy, motywy i szablon .potx, który zamienia pracę ręczną w system.", "Slide Master, custom layouts, themes and a .potx template that turns manual work into a system."),
    level: "mid",
    hours: 3,
    palette: ["#7c2d12", "#e2582b"],
    motif: "master",
    icon: "layers",
    description: b(
      "Największy skok w produktywności w PowerPointzie to przestanie formatować slajdy pojedynczo. Nauczysz się budować wzorzec slajdów, własne układy, zestawy kolorów i czcionek oraz zapisywać całość jako szablon wielokrotnego użytku.",
      "The biggest productivity leap in PowerPoint is to stop formatting slides one by one. You will learn to build a Slide Master, custom layouts, colour and font sets, and save the whole thing as a reusable template."
    ),
    outcomes: [
      b("Rozumiesz hierarchię: motyw, wzorzec, układ, slajd.", "You understand the hierarchy: theme, master, layout, slide."),
      b("Budujesz własne układy i placeholdery we wzorcu slajdów.", "You build custom layouts and placeholders in the Slide Master."),
      b("Zapisujesz szablon .potx i używasz go w kolejnych prezentacjach.", "You save a .potx template and reuse it in future presentations.")
    ],
    modules: [
      {
        title: b("Wzorzec i układy", "Master and layouts"),
        lessons: [
          l("m4-01", b("Po co jest wzorzec slajdów i jak działa hierarchia", "Why the Slide Master exists and how the hierarchy works"), 40, 65,
            b("Motyw, wzorzec, układ i slajd — cztery poziomy, które decydują o wyglądzie prezentacji i o tym, ile pracy wykonasz ręcznie.", "Theme, master, layout and slide — four levels that decide how the deck looks and how much manual work you do."), [
              lead(b(
                "Gdy zmieniasz kolor lub czcionkę na pojedynczym slajdzie, nadpisujesz coś, co wcześniej zostało ustawione wyżej. Zrozumienie tej piramidy to klucz do szybkiej i spójnej prezentacji: poprawiasz jedno miejsce, a zmiana rozchodzi się na wszystkie slajdy.",
                "When you change a colour or font on a single slide, you override something that was set higher up. Understanding this pyramid is the key to fast, consistent decks: you fix one place and the change flows to every slide."
              )),
              h(b("Cztery poziomy od góry do dołu", "Four levels from top to bottom")),
              list(
                b("<strong>Motyw (Theme)</strong> — paleta kolorów, zestaw czcionek i efekty. To on trzyma w ryzach kolorystykę i typografię całej prezentacji.", "<strong>Theme</strong> — colour palette, font set and effects. It keeps the deck's colours and typography in check."),
                b("<strong>Wzorzec slajdów (Slide Master)</strong> — nadrzędny slajd ze wspólnymi elementami: tłem, logo, stopką, stylami tekstu. Jest zwykle jeden główny wzorzec i kilku jego „pomocników”.", "<strong>Slide Master</strong> — the parent slide with shared elements: background, logo, footer, text styles. There is usually one top master and a few child masters."),
                b("<strong>Układ (Layout)</strong> — podrzędny do wzorca zestaw placeholderów. Każdy wzorzec ma własną rodzinę układów: tytułowy, tytuł i treść, dwa elementy, tylko tytuł, pusty.", "<strong>Layout</strong> — a set of placeholders that belongs to a master. Each master has its own layout family: title slide, title and content, two content, title only, blank."),
                b("<strong>Slajd (Slide)</strong> — miejsce pracy. Dziedziczy wszystko z układu i wzorca, dopóki sam czegoś nie nadpiszesz.", "<strong>Slide</strong> — where you work. It inherits everything from its layout and master until you override something locally.")
              ),
              h(b("Jak otworzyć i rozpoznać widok wzorca", "How to open and recognise the master view")),
              steps(
                b("Wybierz <strong>Widok > Wzorzec slajdów</strong> (View > Slide Master). Lewy panel pokaże miniatury: na górze większy wzorzec główny, pod nim wcięte układy.", "Choose <strong>View > Slide Master</strong>. The left pane shows thumbnails: the larger top master first, then indented layouts underneath."),
                b("Kliknij wzorzec główny, aby zmienić elementy wspólne dla całej prezentacji. Kliknij układ, aby zmienić tylko slajdy korzystające z tego układu.", "Click the top master to change elements shared by the whole deck. Click a layout to change only slides that use that layout."),
                b("Na wstędze pojawia się karta <strong>Wzorzec slajdów</strong> z przyciskami: Wstaw układ, Zmień nazwę, Duplikuj układ, a na końcu <strong>Zamknij widok wzorca</strong>.", "The ribbon shows the <strong>Slide Master</strong> tab with Insert Layout, Rename, Duplicate Layout and, at the end, <strong>Close Master View</strong>."),
                b("Wróć do zwykłego widoku przyciskiem <strong>Zamknij widok wzorca</strong> (Esc nie zawsze wystarczy, jeśli akurat edytujesz tekst).", "Return to normal view with <strong>Close Master View</strong> (Esc does not always work if you are editing text).")
              ),
              note(b("Czcionki i kolory motywu to Twoi sojusznicy", "Theme fonts and colours are your allies"), b(
                "Wzorzec korzysta z kolorów motywu (Akcent 1, Akcent 2, Tekst 1/2, Tło 1/2) i czcionek motywu (Czcionka nagłówków, Czcionka treści). Jeśli w kształtach i tekstach na slajdach wybierasz próbki motywu, a nie przypadkowe kolory z palety RGB, zmiana motywu przemaluje całą prezentację.",
                "The master uses theme colours (Accent 1, Accent 2, Text 1/2, Background 1/2) and theme fonts (Heading font, Body font). If shapes and text on slides use theme swatches rather than random RGB colours, switching the theme recolours the entire deck."
              )),
              tip(b("Mniej znaczy więcej", "Less is more"), b(
                "Dobry wzorzec jest niewidoczny: nie krzyczy ozdobami, tylko pilnuje marginesów, hierarchii i spójności. Pięć elementów wspólnych (tło, logo, stopka, styl tytułu, styl treści) to zwykle wszystko, czego potrzebujesz. Każdy dodatkowy prostokąt na wzorcu trafi na wszystkie slajdy — także te, na których będzie przeszkadzał.",
                "A good master is invisible: it does not shout with ornaments, it guards margins, hierarchy and consistency. Five shared elements (background, logo, footer, title style, body style) are usually all you need. Every extra rectangle on the master lands on every slide — including the ones where it gets in the way."
              )),
              warn(b(
                "Ręczne formatowanie slajdu (np. przesunięcie tytułu o centymetr albo zmiana koloru czcionki na sztywno) przykrywa wzorzec. Później zmieniasz coś we wzorcu i „nie działa” — bo na slajdzie siedzi nadpisanie. Jeśli coś ma być inne na jednym slajdzie, użyj osobnego układu albo slajdu bez dziedziczenia, zamiast nadpisywać wszystko ręcznie.",
                "Manual formatting on a slide (e.g. nudging a title one centimetre or hard-coding a font colour) masks the master. Later you change something in the master and it “does not work” — because an override sits on the slide. If one slide must differ, use a separate layout or a non-inheriting slide instead of overriding everything by hand."
              )),
              exercise(b("Audyt wzorca", "Master audit"), b(
                "Otwórz swoją prezentację i wejdź w widok wzorca slajdów. Policz, ile jest wzorców głównych i ile układów. Znajdź jeden element, który powtarza się ręcznie na kilku slajdach (np. logo albo stopka), i przenieś go na wzorzec. Usuń ręczne odpowiedniki ze slajdów.",
                "Open your deck and enter Slide Master view. Count the top masters and the layouts. Find one element repeated manually across several slides (e.g. logo or footer) and move it to the master. Remove the manual copies from the slides."
              ),
                b("Wiesz, ile wzorców i układów jest w pliku", "You know how many masters and layouts the file contains"),
                b("Jeden powtarzalny element jest teraz na wzorcu", "One repeated element now lives on the master"),
                b("Slajdy nie mają już ręcznych duplikatów tego elementu", "Slides no longer carry manual duplicates of that element"))
            ]),

          l("m4-02", b("Budowa wzorca: tło, czcionki, logo i stopka", "Building the master: background, fonts, logo and footer"), 50, 75,
            b("Krok po kroku: tło, pasek akcentu, logo, style tekstu i stopka z numeracją slajdów we wzorcu głównym.", "Step by step: background, accent bar, logo, text styles and a footer with slide numbers on the top master."), [
              lead(b(
                "Wzorzec główny to miejsce na wszystko, co ma być widoczne na każdym slajdzie. Pracujesz na nim raz, a potem już tylko korzystasz z gotowego szablonu. Zanim cokolwiek dodasz, zaplanuj układ na kartce: gdzie jest miejsce na tytuł, gdzie treść, a gdzie strefa spokoju.",
                "The top master is the place for everything visible on every slide. You work on it once and then simply use the template. Before adding anything, sketch the layout on paper: where the title goes, where content goes and where the quiet zone is."
              )),
              h(b("Kolejność budowy wzorca", "The order of building a master")),
              steps(
                b("<strong>Tło.</strong> Kliknij wzorzec główny prawym przyciskiem > Formatuj tło (Format Background). Ustaw jednolite jasne tło lub delikatny gradient; dla wariantu ciemnego — grafit zamiast czerni.", "<strong>Background.</strong> Right-click the top master > Format Background. Set a solid light background or a subtle gradient; for a dark variant use charcoal rather than pure black."),
                b("<strong>Elementy wspólne.</strong> Dodaj cienki pasek akcentu przy krawędzi, logo w narożniku (Wstaw > Obraz) i ewentualnie numer strony. Wszystko w obszarze, który nie koliduje z placeholderami.", "<strong>Shared elements.</strong> Add a thin accent bar at the edge, a logo in the corner (Insert > Picture) and optionally a page number. Keep everything out of the placeholders' way."),
                b("<strong>Style tekstu.</strong> Ustaw czcionkę i rozmiar w placeholderach wzorca: tytuł (np. 36–40 pt, pogrubiony, kolor Tekst 1 lub Akcent 1), treść (20–24 pt), podtytuł. Zmiana na wzorcu zadziała we wszystkich układach i slajdach.", "<strong>Text styles.</strong> Set font and size in the master placeholders: title (e.g. 36–40 pt bold, Text 1 or Accent 1 colour), body (20–24 pt), subtitle. A change on the master applies to all layouts and slides."),
                b("<strong>Stopka i numery slajdów.</strong> Wstaw > Nagłówek i stopka (Insert > Header & Footer) albo przycisk Numer slajdu na karcie Wstaw. We wzorcu pojawią się placeholdery daty, stopki i numeru — zaznacz je i ustaw czcionkę oraz pozycję.", "<strong>Footer and slide numbers.</strong> Insert > Header & Footer, or the Slide Number button on the Insert tab. Date, footer and number placeholders appear on the master — select them and set font and position."),
                b("<strong>Kontrola.</strong> Zamknij widok wzorca i przejrzyj prezentację w widoku Sortowania. Sprawdź, czy nic nie zasłania treści i czy wszystkie slajdy korzystają z właściwych układów.", "<strong>Check.</strong> Close Master View and scan the deck in Slide Sorter. Make sure nothing covers content and every slide uses the right layout.")
              ),
              h(b("Logo, które nie przeszkadza", "A logo that does not get in the way")),
              p(b(
                "Logo na wzorcu powinno być małe, umieszczone w stałym narożniku i mieć wersję monochromatyczną lub jasną, jeśli używasz ciemnych teł. Nie powiększaj go „na zapas” — na slajdach z wykresami i tabelami każdy centymetr ma znaczenie. Jeśli logo ma być tylko na slajdach tytułowych i końcowych, dodaj je nie do wzorca głównego, lecz do wybranych układów.",
                "A logo on the master should be small, pinned to a consistent corner and available in a monochrome or light version if you use dark backgrounds. Do not enlarge it “just in case” — on chart and table slides every centimetre counts. If the logo belongs only on title and closing slides, add it to selected layouts rather than the top master."
              )),
              note(b("Placeholdery stopki działają jak przełączniki", "Footer placeholders act like switches"), b(
                "Na karcie Wstaw > Nagłówek i stopka włączasz datę, stopkę i numer slajdu dla całej prezentacji lub wybranych slajdów. Na slajdzie możesz je potem nadpisać treścią stopki. Pamiętaj, że numer slajdu to pole, a nie wpisany ręcznie tekst — dzięki temu zawsze będzie aktualny.",
                "On Insert > Header & Footer you enable date, footer and slide number for the whole deck or selected slides. On a slide you can later override the footer text. Remember the slide number is a field, not typed text — so it always stays current."
              )),
              tip(b("Dwa warianty zamiast jednego", "Two variants instead of one"), b(
                "W nowoczesnych szablonach sprawdza się para wzorców: jasny (treść) i ciemny (slajd tytułowy, sekcje, zakończenie). Oba korzystają z tej samej palety i tych samych czcionek, więc przełączanie między nimi nie psuje spójności.",
                "Modern templates often use a pair of masters: light (content) and dark (title slide, sections, closing). Both share the same palette and fonts, so switching between them never breaks consistency."
              )),
              warn(b(
                "Nie wstawiaj na wzorzec wielkiego tła-zdjęcia, jeśli prezentacja ma być drukowana albo wyświetlana na słabym projektorze. Zdjęcie pod tekstem obniża kontrast, zwiększa rozmiar pliku i potrafi „zjadać” atrament. Tło ma wspierać czytanie, nie konkurować z treścią.",
                "Do not put a huge background photo on the master if the deck will be printed or shown on a weak projector. A photo under text lowers contrast, bloats the file and eats ink. Backgrounds should support reading, not compete with content."
              )),
              exercise(b("Wzorzec w 20 minut", "A master in 20 minutes"), b(
                "Zbuduj od zera wzorzec główny: tło, cienki pasek akcentu, małe logo w prawym górnym narożniku, ustawione style tytułu i treści oraz numery slajdów. Dodaj drugi wzorzec ciemny dla slajdu tytułowego. Zamknij widok wzorca i dodaj trzy slajdy, sprawdzając, co dziedziczą.",
                "Build a top master from scratch: background, thin accent bar, small logo in the top-right corner, title and body styles, and slide numbers. Add a second dark master for the title slide. Close Master View and add three slides to check what they inherit."
              ),
                b("Wzorzec ma tło i spójne elementy wspólne", "The master has a background and consistent shared elements"),
                b("Style tytułu i treści są ustawione na wzorcu, nie ręcznie", "Title and body styles are set on the master, not by hand"),
                b("Nowe slajdy automatycznie dziedziczą wygląd", "New slides inherit the look automatically"))
            ])
        ]
      },
      {
        title: b("Układy, motywy i szablon", "Layouts, themes and templates"),
        lessons: [
          l("m4-03", b("Własne układy i inteligentne placeholdery", "Custom layouts and smart placeholders"), 45, 75,
            b("Projektowanie układów pod konkretne typy treści: dwa elementy, cytat, sekcja, porównanie. Placeholdery treści i wstawianie z jednego miejsca.", "Designing layouts for specific content types: two content, quote, section, comparison. Content placeholders and inserting from one place."), [
              lead(b(
                "Gotowe układy PowerPonta są ogólne, bo mają pasować do wszystkiego. Twoje slajdy mają konkretne zadania: pokazać porównanie, wyróżnić cytat, otworzyć sekcję, zestawić liczbę z opisem. Własny układ tworzysz raz, a potem używasz go jak narzędzia.",
                "PowerPoint's built-in layouts are generic because they must fit anything. Your slides have specific jobs: show a comparison, highlight a quote, open a section, pair a number with a caption. You build a custom layout once and then use it like a tool."
              )),
              h(b("Dobre układy do zbudowania w pierwszej kolejności", "Good layouts to build first")),
              list(
                b("<strong>Slajd tytułowy</strong> — tytuł, podtytuł, data lub autor. Zwykle na ciemnym wariancie wzorca.", "<strong>Title slide</strong> — title, subtitle, date or author. Usually on the dark master variant."),
                b("<strong>Slajd sekcji</strong> — duży numer lub nazwa rozdziału oraz jedno zdanie zapowiedzi. Pomaga publiczności orientować się w strukturze.", "<strong>Section slide</strong> — a big number or chapter name plus one framing sentence. Helps the audience track structure."),
                b("<strong>Dwa elementy</strong> — dwa placeholdery treści obok siebie albo tekst po lewej i miejsce na obraz po prawej.", "<strong>Two content</strong> — two content placeholders side by side, or text on the left and a picture slot on the right."),
                b("<strong>Cytat lub liczba</strong> — jeden duży placeholder centralny na zdanie albo statystykę z małym podpisem źródła.", "<strong>Quote or number</strong> — one large central placeholder for a sentence or stat, with a small source caption."),
                b("<strong>Pusty z paskiem</strong> — slajd do własnej kompozycji, ale z zachowanym tłem, logo i marginesami ze wzorca.", "<strong>Blank with a bar</strong> — a slide for free composition that still keeps the master's background, logo and margins.")
              ),
              h(b("Tworzenie i porządkowanie układów", "Creating and tidying layouts")),
              steps(
                b("W widoku wzorca wybierz wzorzec, na podstawie którego chcesz pracować, i kliknij <strong>Wstaw układ</strong> (Insert Layout).", "In Master View select the master you want to base it on and click <strong>Insert Layout</strong>."),
                b("Na karcie Wzorzec slajdów włącz lub wyłącz <strong>Wstawianie zawartości z placeholdera</strong> oraz <strong>Typ placeholdera</strong> (tytuł, tekst, obraz, wykres, tabela, multimedia).", "On the Slide Master tab toggle <strong>Insert Placeholder</strong> types: content, text, picture, chart, table, media."),
                b("Przeciągnij placeholdery na siatce. Ustaw ich rozmiar, czcionkę i wyrównanie. Nazwij układ jednoznacznie: „Treść + obraz”, „Cytat”, „Sekcja”.", "Drag placeholders on the grid. Set size, font and alignment. Give the layout a clear name: “Content + image”, “Quote”, “Section”."),
                b("Ustaw <strong>kolejność odczytu</strong> przez okienko zaznaczania, żeby czytniki ekranu czytały najpierw tytuł, potem treść.", "Set <strong>reading order</strong> via the Selection Pane so screen readers announce the title first, then the body."),
                b("Usuń nieużywane układy (prawy przycisk > Usuń układ), żeby lista Układ na karcie Narzędzia główne była krótka i czytelna.", "Delete unused layouts (right-click > Delete Layout) so the Layout menu on the Home tab stays short and clear.")
              ),
              note(b("Placeholder treści to siedem przycisków w jednym", "A content placeholder is seven buttons in one"), b(
                "Kliknięcie ikony w placeholderze treści wstawia tabelę, wykres, SmartArt, obraz, zdjęcie z biblioteki, wideo lub ikonę. Dzięki temu nowe obiekty od razu trafiają w zdefiniowaną ramkę i dziedziczą styl. To wygodniejsze niż wstawianie z karty Wstaw i ręczne ukrywanie pustego placeholdera.",
                "Clicking an icon in a content placeholder inserts a table, chart, SmartArt, picture, stock image, video or icon. New objects land inside the defined frame and inherit its style. That is easier than inserting from the Insert tab and manually hiding the empty placeholder."
              )),
              tip(b("Slajd z obrazem: zostaw miejsce", "Picture slide: leave room"), b(
                "W układzie „Treść + obraz” nie rób placeholdera obrazu na cały slajd. Zostaw marginesy i strefę na podpis, żeby zdjęcia w różnych proporcjach nie wymuszały ręcznego przesuwania tekstu. Jeśli zdjęcie ma być pełnoekranowe, zrób dla niego osobny układ.",
                "In a “Content + image” layout do not make the picture placeholder full-bleed. Keep margins and a caption zone so photos of different ratios do not force you to move text by hand. For full-bleed photos, create a separate layout."
              )),
              warn(b(
                "Nie buduj układów z ręcznych pól tekstowych. Pole tekstowe w układzie nie zachowuje się jak placeholder — nie pojawia się w nowym slajdzie i nie jest rozpoznawane przez widok Konspekt. Zawsze używaj przycisku Wstaw placeholder, a potem dopiero formatuj.",
                "Do not build layouts from manual text boxes. A text box in a layout does not behave like a placeholder — it does not appear on new slides and is ignored by Outline View. Always use Insert Placeholder and format afterwards."
              )),
              exercise(b("Trzy własne układy", "Three custom layouts"), b(
                "W swoim szablonie dodaj trzy układy: „Sekcja” (duży numer + tytuł), „Dwa elementy” (dwie równe kolumny treści) oraz „Cytat” (jeden duży centralny placeholder + podpis). Nadaj im nazwy i przetestuj, dodając po jednym slajdzie z każdego układu.",
                "Add three layouts to your template: “Section” (big number + title), “Two content” (two equal columns) and “Quote” (one large centred placeholder + caption). Name them and test by adding one slide from each."
              ),
                b("Trzy nowe układy mają czytelne nazwy", "Three new layouts have clear names"),
                b("Każdy układ używa prawdziwych placeholderów", "Every layout uses real placeholders"),
                b("Nowe slajdy z tych układów od razu wyglądają poprawnie", "New slides from these layouts look right out of the box"))
            ]),

          l("m4-04", b("Motywy, warianty kolorów i zapis szablonu .potx", "Themes, colour variants and saving a .potx template"), 45, 80,
            b("Własny zestaw kolorów i czcionek motywu, warianty kolorystyczne, zapis szablonu i świadome korzystanie z gotowych motywów.", "A custom theme colour and font set, colour variants, saving a template and using built-in themes deliberately."), [
              lead(b(
                "Wzorzec mówi, gdzie co leży. Motyw mówi, jak to wygląda: jakie są kolory, czcionki i efekty. Gdy oba są dopięte, możesz zmienić całą prezentację z „energicznej terakoty” na „spokojny granat” jednym kliknięciem — bez poprawiania pojedynczych obiektów.",
                "The master decides where things sit. The theme decides how they look: colours, fonts and effects. When both are in place, you can switch a whole deck from “energetic terracotta” to “calm navy” in one click — without touching individual objects."
              )),
              h(b("Cztery grupy kolorów motywu", "Four groups of theme colours")),
              list(
                b("<strong>Kolory tekstu i tła</strong> (Text/Background 1–2) — ciemny i jasny tekst, jasne i ciemne tło. Dzięki nim zmiana jasnego motywu na ciemny jest możliwa bez psucia kontrastu.", "<strong>Text and background colours</strong> (Text/Background 1–2) — dark and light text, light and dark backgrounds. They make switching from a light to a dark theme possible without breaking contrast."),
                b("<strong>Akcenty 1–6</strong> (Accent 1–6) — kolory do wykresów, kształtów i wyróżnień. Ustaw je w kolejności ważności: Akcent 1 to kolor główny marki, Akcent 2 — uzupełniający.", "<strong>Accents 1–6</strong> — colours for charts, shapes and highlights. Order them by importance: Accent 1 is the primary brand colour, Accent 2 the secondary."),
                b("<strong>Kolory hiperłączy i odwiedzonych hiperłączy</strong> — rzadko pamiętane, a potrafią zaskoczyć niebieskim linkiem w środku spójnej palety. Ustaw je świadomie.", "<strong>Hyperlink and followed hyperlink colours</strong> — often forgotten, yet they can surprise you with a blue link inside a coherent palette. Set them deliberately."),
                b("<strong>Efekty motywu</strong> — domyślne cienie, odbicia i obramowania kształtów. Wybierz zestaw powściągliwy, np. bez cieni lub z delikatnym cieniem.", "<strong>Theme effects</strong> — default shadows, reflections and shape outlines. Pick a restrained set, e.g. no shadows or a subtle shadow.")
              ),
              h(b("Definiowanie własnego motywu", "Defining a custom theme")),
              steps(
                b("<strong>Projekt > Warianty > Kolory > Dostosuj kolory</strong> (Design > Variants > Colors > Customize Colors). Ustaw kolory i zapisz je pod nazwą, np. „SLIDE — terakota”.", "<strong>Design > Variants > Colors > Customize Colors</strong>. Set the colours and save them under a name, e.g. “SLIDE — terracotta”."),
                b("<strong>Projekt > Warianty > Czcionki > Dostosuj czcionki</strong> (Design > Variants > Fonts > Customize Fonts). Wybierz czcionkę nagłówków i treści, np. jedną rodzinę bezszeryfową albo parę nagłówek + treść.", "<strong>Design > Variants > Fonts > Customize Fonts</strong>. Pick heading and body fonts, e.g. one sans-serif family or a heading + body pair."),
                b("<strong>Projekt > Warianty > Efekty</strong> (Design > Variants > Effects). Wybierz najspokojniejszy zestaw efektów.", "<strong>Design > Variants > Effects</strong>. Choose the calmest effect set."),
                b("<strong>Zapisz motyw</strong> (Design > Themes > Save Current Theme) jako plik <code>.thmx</code>, żeby użyć go w innych prezentacjach. Nazwa pliku trafia na listę motywów.", "<strong>Save the theme</strong> (Design > Themes > Save Current Theme) as a <code>.thmx</code> file to reuse it in other decks. The file name appears in the themes list."),
                b("<strong>Warianty</strong> (Design > Variants): PowerPoint może wygenerować jaśniejsze i ciemniejsze wersje motywu. Możesz też ręcznie zduplikować wzorzec ciemny i przypisać mu inne kolory tła.", "<strong>Variants</strong> (Design > Variants): PowerPoint can generate lighter and darker versions of the theme. You can also duplicate the dark master and give it a different background colour.")
              ),
              note(b("Szablon .potx a prezentacja .pptx", "A .potx template versus a .pptx deck"), b(
                "Plik .potx to szkielet: motyw, wzorce, układy, przykładowe slajdy i teksty podpowiedzi. Po dwukliku PowerPoint tworzy nową prezentację na jego podstawie (zwykle jako „Prezentacja1”), a plik szablonu zostaje nietknięty. Zapisuj szablon przez Plik > Zapisz jako > Szablon PowerPointa (*.potx). Trzymaj szablony w jednym folderze, np. w chmurze, i dodaj go do ulubionych szablonów w Plik > Nowy.", 
                "A .potx file is a skeleton: theme, masters, layouts, sample slides and prompt text. Double-clicking it makes PowerPoint create a new presentation from it (usually “Presentation1”) while the template file stays untouched. Save via File > Save As > PowerPoint Template (*.potx). Keep templates in one folder, e.g. in the cloud, and pin it under File > New."
              )),
              tip(b("Szablon to żywy dokument", "A template is a living document"), b(
                "Po każdym projekcie zadaj sobie pytanie: „Co zrobiłem ręcznie po raz kolejny?”. Jeśli odpowiedź brzmi „to samo tło”, „ten sam układ wykresu” albo „ta sama stopka” — przenieś to do szablonu. Po trzech projektach będziesz mieć narzędzie, które oszczędza godziny.",
                "After every project ask yourself: “What did I do by hand once again?”. If the answer is “the same background”, “the same chart layout” or “the same footer” — move it into the template. After three projects you will have a tool that saves hours."
              )),
              warn(b(
                "Nie używaj w szablonie czcionek, do których nie masz prawa osadzania, i nie zostawiaj slajdów-przykładów z prawdziwymi danymi klienta. Szablon będzie krążył po firmie — zadbaj o licencje, neutralne przykłady i usunięcie metadanych autora, jeśli to potrzebne.",
                "Do not use fonts in a template whose embedding rights you lack, and never leave sample slides with real client data. Templates travel across a company — mind licences, use neutral samples and strip author metadata if needed."
              )),
              exercise(b("Zapisz swój pierwszy szablon .potx", "Save your first .potx template"), b(
                "Skompletuj swój szablon: motyw z własną paletą i czcionkami, wzorzec jasny i ciemny, co najmniej cztery układy, przykładowe slajdy z tekstami podpowiedzi. Zapisz jako .potx, otwórz go (powinna powstać nowa prezentacja) i zbuduj na jego podstawie trzy slajdy w mniej niż pięć minut.",
                "Complete your template: a theme with your palette and fonts, light and dark masters, at least four layouts, sample slides with prompt text. Save as .potx, open it (a new presentation should appear) and build three slides from it in under five minutes."
              ),
                b("Plik .potx zapisuje się i otwiera jako nowa prezentacja", "The .potx file saves and opens as a new presentation"),
                b("Motyw ma własną paletę i czcionki", "The theme has a custom palette and fonts"),
                b("Nowe slajdy budujesz w minutach, bez ręcznego formatowania", "New slides take minutes, with no manual formatting"))
            ])
        ]
      }
    ],
    project: {
      title: b("Projekt kursu: własny szablon prezentacji", "Course project: your own presentation template"),
      text: b("Zbuduj kompletny szablon .potx: motyw, wzorce, układy i przykładowe slajdy, z którego będziesz korzystać w kolejnych projektach.", "Build a complete .potx template: theme, masters, layouts and sample slides that you will reuse in future projects."),
      checklist: [
        b("Motyw z własną paletą kolorów i czcionkami", "A theme with a custom colour palette and fonts"),
        b("Wzorzec jasny i ciemny z elementami wspólnymi", "Light and dark masters with shared elements"),
        b("Co najmniej cztery nazwane układy z prawdziwymi placeholderami", "At least four named layouts with real placeholders"),
        b("Plik zapisany jako .potx i przetestowany", "The file saved as .potx and tested")
      ]
    }
  });
})();
