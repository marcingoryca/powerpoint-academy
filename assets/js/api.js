/* ============================================================
   SLIDE — kompendium narzędzi, skrótów i funkcji PowerPointa
   51 pozycji w 12 kategoriach. Każdy tekst jest parą { pl, en }.
   ============================================================ */
(function () {
  const b = (pl, en) => ({ pl, en });
  const P = (nPl, nEn, tPl, tEn, dPl, dEn) => ({
    name: b(nPl, nEn),
    type: b(tPl, tEn),
    desc: b(dPl, dEn)
  });
  const E = (id, cat, sigPl, sigEn, kindPl, kindEn, descPl, descEn, params, notePl, noteEn, exPl, exEn) => ({
    id, cat,
    sig: b(sigPl, sigEn),
    kind: b(kindPl, kindEn),
    desc: b(descPl, descEn),
    params: params || [],
    note: notePl ? b(notePl, noteEn) : null,
    example: exPl ? b(exPl, exEn) : null
  });

  window.SLIDE_API_CATEGORIES = [
    { id: "interface", label: b("Interfejs i widoki", "Interface and views") },
    { id: "slides", label: b("Slajdy i układy", "Slides and layouts") },
    { id: "text", label: b("Tekst i typografia", "Text and typography") },
    { id: "shapes", label: b("Kształty, obrazy, ikony", "Shapes, images, icons") },
    { id: "masters", label: b("Wzorce i motywy", "Masters and themes") },
    { id: "data", label: b("Wykresy, tabele, SmartArt", "Charts, tables, SmartArt") },
    { id: "media", label: b("Wideo, audio, nagrywanie", "Video, audio, recording") },
    { id: "motion", label: b("Animacje i przejścia", "Animations and transitions") },
    { id: "show", label: b("Prezentacja i pokaz", "Presenting and shows") },
    { id: "review", label: b("Recenzja i współpraca", "Review and collaboration") },
    { id: "a11y", label: b("Dostępność i języki", "Accessibility and languages") },
    { id: "files", label: b("Zapis, eksport, automatyzacja", "Saving, export, automation") }
  ];

  window.SLIDE_API = [

    /* ---------- INTERFEJS I WIDOKI ---------- */
    E("quick-access", "interface", "Dostosuj pasek szybkiego dostępu", "Customize the Quick Access Toolbar",
      "pasek", "toolbar",
      "Pasek nad wstęgą mieści najczęściej używane polecenia: Zapisz, Cofnij, Wstaw ponownie, Format Painter. Kliknij strzałkę na końcu paska i dodaj kolejne polecenia lub przenieś go pod wstęgę.",
      "The bar above the ribbon holds your most-used commands: Save, Undo, Duplicate, Format Painter. Click the arrow at its end to add commands or move it below the ribbon.",
      [
        P("Dodanie polecenia", "Add a command", "prawy przycisk", "right-click", "Kliknij polecenie prawym przyciskiem i wybierz „Dodaj do paska szybkiego dostępu” (Add to Quick Access Toolbar).", "Right-click a command and choose “Add to Quick Access Toolbar”."),
        P("Położenie", "Placement", "opcja", "option", "Strzałka paska > „Pokaż pod wstęgą” oszczędza miejsce na wąskich ekranach.", "Toolbar arrow > “Show Below the Ribbon” saves space on narrow screens.")
      ],
      "Do prezentacji warto dodać: Wstaw ponownie, Format Painter, Wzorzec slajdów i Pokaz od bieżącego slajdu.",
      "For presentations add: Duplicate, Format Painter, Slide Master and From Current Slide.",
      "Zapisz, Cofnij, Wstaw ponownie, Format Painter — cztery najczęstsze polecenia zawsze pod ręką.",
      "Save, Undo, Duplicate, Format Painter — the four most frequent commands always at hand."),

    E("selection-pane", "interface", "Okienko zaznaczania", "Selection Pane",
      "okno", "pane",
      "Lista wszystkich obiektów na slajdzie: nazwy, widoczność (ikona oka) i kolejność warstw. Niezastąpione przy ukrywaniu obiektów, ustawianiu kolejności odczytu i przygotowaniu Morph.",
      "A list of every object on the slide: names, visibility (eye icon) and layer order. Essential for hiding objects, setting reading order and preparing Morph.",
      [
        P("Skrót", "Shortcut", "Alt + F10", "Alt + F10", "Otwiera okienko po prawej stronie. Kliknij dwukrotnie nazwę, aby ją zmienić.", "Opens the pane on the right. Double-click a name to rename it."),
        P("Zastosowanie", "Use", "funkcja", "feature", "Przeciągaj pozycje, aby zmieniać kolejność; ikona oka ukrywa obiekt bez usuwania go ze slajdu.", "Drag items to reorder; the eye icon hides an object without deleting it.")
      ],
      "Nazwy z podwójnym wykrzyknikiem (!!) wymuszają dopasowanie obiektów w przejściu Morph.",
      "Names with a double exclamation mark (!!) force object matching in a Morph transition.",
      "Alt + F10 > nazwij obiekty „Tło_tytuł”, „Ikona_1”, „!!bohater” > ustaw kolejność odczytu.",
      "Alt + F10 > name objects “Title_bg”, “Icon_1”, “!!hero” > set the reading order."),

    E("views", "interface", "Widoki prezentacji", "Presentation views",
      "widok", "view",
      "Ten sam plik widziany z różnych perspektyw: Normalny (praca), Konspekt (logika), Sortowanie (rytm), Strony notatek (wydruk), Widok czytania (podgląd w oknie).",
      "The same file from different perspectives: Normal (work), Outline (logic), Slide Sorter (rhythm), Notes Page (print), Reading View (in-window preview).",
      [
        P("Skrót do pokazu", "Show shortcut", "F5 / Shift + F5", "F5 / Shift + F5", "F5 startuje od początku, Shift + F5 od bieżącego slajdu, Esc wraca do edycji.", "F5 starts from the beginning, Shift + F5 from the current slide, Esc returns to editing."),
        P("Konspekt", "Outline", "Widok > Konspekt", "View > Outline View", "Pokazuje tytuły i treść slajdów jako listę — najszybszy sposób sprawdzenia struktury.", "Shows slide titles and body as a list — the fastest way to check structure.")
      ],
      "Konspekt czyta tylko placeholdery. Tekst z ręcznych pól tekstowych nie pojawi się w tym widoku.",
      "Outline reads placeholders only. Text in manual text boxes will not appear there.",
      "Konspekt: sprawdź logikę. Sortowanie: oceń rytm. Normalny: popraw treść. F5: zobacz całość.",
      "Outline: check logic. Slide Sorter: judge rhythm. Normal: fix content. F5: watch the whole thing."),

    E("grid-guides", "interface", "Siatka, prowadnice i linijki", "Grid, guides and rulers",
      "widok", "view",
      "Niewidoczna siatka, która trzyma obiekty w ryzach. Inteligentne linie pomocnicze (Smart Guides) podpowiadają krawędzie i osie innych obiektów podczas przeciągania.",
      "The invisible grid that keeps objects in line. Smart Guides suggest edges and axes of other objects while you drag.",
      [
        P("Włącz", "Enable", "Widok > Pokaż", "View > Show", "Zaznacz Linijka, Linie siatki i Prowadnice. Nowe prowadnice przeciągnij z linijki.", "Tick Ruler, Gridlines and Guides. Drag new guides off the ruler."),
        P("Chwilowe wyłączenie", "Temporary override", "Alt", "Alt", "Przytrzymaj Alt podczas przeciągania, aby wyłączyć przyciąganie do siatki.", "Hold Alt while dragging to disable snapping.")
      ],
      "Ustawienia siatki (Grid Settings) pozwalają zmienić odstęp i włączyć przyciąganie do obiektów.",
      "Grid Settings let you change spacing and enable snapping to objects.",
      "Dwie prowadnice w środku slajdu + siatka 0,25 cm = wszystkie elementy na jednej osi.",
      "Two guides in the slide centre + a 0.1 in grid = all elements on one axis."),

    /* ---------- SLAJDY I UKŁADY ---------- */
    E("new-slide", "slides", "Nowy slajd", "New Slide",
      "skrót", "shortcut",
      "Dodaje slajd na podstawie ostatnio użytego układu. Nowy slajd dziedziczy wygląd z układu i wzorca, więc nie trzeba go formatować od zera.",
      "Adds a slide based on the last used layout. The new slide inherits the look from its layout and master, so no manual formatting is needed.",
      [
        P("Skrót", "Shortcut", "Ctrl + M", "Ctrl + M", "Działa w widoku Normalnym i Sortowania. Slajd pojawia się po bieżącym.", "Works in Normal and Slide Sorter view. The slide appears after the current one."),
        P("Wybór układu", "Choose layout", "Narzędzia główne > Układ", "Home > Layout", "Wybierz układ przed wpisaniem treści — placeholdery ustawią się poprawnie.", "Pick the layout before typing — placeholders will be positioned correctly.")
      ],
      "Ctrl + Shift + D duplikuje slajd razem z obiektami; Ctrl + D duplikuje tylko zaznaczony obiekt.",
      "Ctrl + Shift + D duplicates a slide with its objects; Ctrl + D duplicates only the selected object.",
      "Ctrl + M > wybierz układ „Dwa elementy” > wpisz tytuł i treść.",
      "Ctrl + M > choose the “Two Content” layout > type the title and body."),

    E("slide-order", "slides", "Duplikowanie i kolejność slajdów", "Duplicating and reordering slides",
      "operacja", "operation",
      "Duplikat zachowuje obiekty, animacje i formatowanie — idealny do budowy wariantów i sekwencji Morph. Kolejność zmieniasz przeciąganiem miniatur lub w widoku Sortowania.",
      "A duplicate keeps objects, animations and formatting — ideal for variants and Morph sequences. Reorder by dragging thumbnails or in Slide Sorter.",
      [
        P("Duplikuj slajd", "Duplicate slide", "Ctrl + Shift + D", "Ctrl + Shift + D", "Kopia pojawia się zaraz po oryginale i staje się aktywna.", "The copy appears right after the original and becomes active."),
        P("Zaznacz wiele", "Select many", "Shift / Ctrl + klik", "Shift / Ctrl + click", "Shift zaznacza zakres, Ctrl pojedyncze slajdy — potem przeciągnij całą grupę.", "Shift selects a range, Ctrl single slides — then drag the whole group.")
      ],
      "Duplikując slajd do Morph, nie usuwaj obiektów, które mają zostać — przesuń je lub zmień ich przezroczystość.",
      "When duplicating a slide for Morph, do not delete objects that should stay — move them or change transparency.",
      "Zaznacz slajd > Ctrl + Shift + D > przesuń obiekt na kopii > ustaw Morph.",
      "Select a slide > Ctrl + Shift + D > move the object on the copy > apply Morph."),

    E("sections", "slides", "Sekcje prezentacji", "Presentation sections",
      "organizacja", "organisation",
      "Sekcje dzielą prezentację na rozdziały: „Wstęp”, „Problem”, „Rozwiązanie”, „Wyniki”. Ułatwiają pracę nad dużym plikiem i nawigację w pokazie.",
      "Sections split a deck into chapters: “Intro”, “Problem”, “Solution”, “Results”. They make big files easier to work with and navigate during a show.",
      [
        P("Dodaj sekcję", "Add section", "prawy przycisk na slajdzie", "right-click a slide", "Wybierz „Dodaj sekcję” i nadaj jej nazwę zgodną z agendą.", "Choose “Add Section” and name it after the agenda item."),
        P("Ukryj sekcję", "Hide section", "prawy przycisk", "right-click", "Ukryta sekcja nie pojawia się w pokazie — dobra na wersje docelowe.", "A hidden section is skipped in the show — good for tailored versions.")
      ],
      "Sekcje można zwijać i rozwijać w panelu miniatur, co przyspiesza pracę nad długimi prezentacjami.",
      "Sections can be collapsed and expanded in the thumbnail pane, speeding up work on long decks.",
      "Sortowanie > prawy przycisk > Dodaj sekcję > nazwij rozdziały > ukryj sekcję zapasową.",
      "Slide Sorter > right-click > Add Section > name the chapters > hide the backup section."),

    E("hidden-slides", "slides", "Ukrywanie slajdów", "Hiding slides",
      "funkcja", "feature",
      "Ukryty slajd zostaje w pliku, ale jest pomijany w normalnym przechodzeniu pokazu. Można do niego skoczyć numerem, hiperłączem lub przez widok slajdów.",
      "A hidden slide stays in the file but is skipped in normal show navigation. You can jump to it by number, hyperlink or the slide overview.",
      [
        P("Oznacz", "Mark", "prawy przycisk > Ukryj slajd", "right-click > Hide Slide", "Na miniaturze pojawia się przekreślona ikona. Powtórz, aby pokazać slajd ponownie.", "A crossed-out icon appears on the thumbnail. Repeat to unhide."),
        P("Skok w pokazie", "Jump in a show", "numer + Enter", "number + Enter", "Wpisz numer slajdu i naciśnij Enter, nawet jeśli slajd jest ukryty.", "Type the slide number and press Enter, even if the slide is hidden.")
      ],
      "Ukryte slajdy świetnie sprawdzają się jako załączniki z danymi i źródłami — gotowe na pytania.",
      "Hidden slides work great as data and source appendices — ready for questions.",
      "Prawy przycisk > Ukryj slajd na „Dziękuję” i slajdzie ze źródłami; w pokazie numer + Enter.",
      "Right-click > Hide Slide on “Thank you” and the sources slide; in the show use number + Enter."),

    /* ---------- TEKST I TYPOGRAFIA ---------- */
    E("format-painter", "text", "Malarz formatów", "Format Painter",
      "skrót", "shortcut",
      "Kopiuje formatowanie z jednego obiektu na drugi (czcionka, kolor, rozmiar, efekty) bez kopiowania treści. Dwuklik na pędzelku pozwala malować wiele obiektów pod rząd.",
      "Copies formatting from one object to another (font, colour, size, effects) without the content. Double-click the brush to paint many objects in a row.",
      [
        P("Skrót", "Shortcut", "Ctrl + Shift + C / V", "Ctrl + Shift + C / V", "C kopiuje formatowanie, V wkleja je na zaznaczony obiekt.", "C copies formatting, V applies it to the selected object."),
        P("Tryb ciągły", "Continuous mode", "dwuklik", "double-click", "Dwuklik na pędzelku, potem klikaj kolejne obiekty; Esc kończy.", "Double-click the brush, then click objects; Esc ends the mode.")
      ],
      "Malarz formatów nie kopiuje animacji — do tego służy Malarz animacji.",
      "Format Painter does not copy animations — use Animation Painter for that.",
      "Ctrl + Shift + C na wzorcowym tytule > zaznacz inny tytuł > Ctrl + Shift + V.",
      "Ctrl + Shift + C on the reference title > select another title > Ctrl + Shift + V."),

    E("replace-fonts", "text", "Zamień czcionki", "Replace Fonts",
      "narzędzie", "tool",
      "Podmienia jedną czcionkę na drugą w całej prezentacji. Szybsze i bezpieczniejsze niż ręczne poprawianie slajd po slajdzie, zwłaszcza po wklejeniu treści z zewnątrz.",
      "Swaps one font for another across the whole deck. Faster and safer than fixing slides by hand, especially after pasting external content.",
      [
        P("Ścieżka", "Path", "Narzędzia główne > Zamień", "Home > Replace", "Wybierz „Zamień czcionki”, wskaż czcionkę źródłową i docelową.", "Choose “Replace Fonts”, then pick the source and target font."),
        P("Efekt", "Effect", "cała prezentacja", "whole deck", "Zmiana dotyczy wszystkich slajdów, notatek i wzorców — sprawdź podgląd.", "The change covers all slides, notes and masters — check the result.")
      ],
      "Czcionki ustawione w motywie zmienisz w Projekt > Warianty > Czcionki — to trwalsze rozwiązanie.",
      "Fonts set in the theme are changed in Design > Variants > Fonts — a more durable solution.",
      "Narzędzia główne > Zamień > Zamień czcionki > Calibri na Aptos > OK.",
      "Home > Replace > Replace Fonts > Calibri to Aptos > OK."),

    E("autofit", "text", "Autofit i przepełnienie tekstu", "Autofit and text overflow",
      "ustawienie", "setting",
      "Decyduje, co dzieje się, gdy tekst nie mieści się w polu: czcionka maleje, pole rośnie albo PowerPoint pokazuje nadmiar. Do szablonów wybieraj „Nie dopasowuj automatycznie”.",
      "Decides what happens when text does not fit: the font shrinks, the box grows or PowerPoint shows overflow. For templates choose “Do not Autofit”.",
      [
        P("Gdzie", "Where", "Formatowanie kształtu > Pole tekstowe", "Shape Format > Text Box", "Opcje tekstu > Pole tekstowe > Autodopasowanie.", "Text Options > Text Box > Autofit."),
        P("Zalecenie", "Recommendation", "brak autofit", "no autofit", "Najpierw skróć tekst, potem dziel slajd; nie zmniejszaj czcionki poniżej 18 pt.", "Shorten the text first, then split the slide; never shrink below 18 pt.")
      ],
      "Automatyczne zmniejszanie czcionki ukrywa problem zamiast go rozwiązywać — widz dostaje nieczytelny tekst.",
      "Automatic shrinking hides the problem instead of solving it — the audience gets unreadable text.",
      "Zaznacz pole > Formatowanie kształtu > Pole tekstowe > Nie dopasowuj automatycznie.",
      "Select the box > Shape Format > Text Box > Do not Autofit."),

    E("paragraph-spacing", "text", "Odstępy i interlinia akapitu", "Paragraph spacing and line spacing",
      "formatowanie", "formatting",
      "Zamiast pustych wierszy ustaw odstęp po akapicie i interlinię. To jedyny sposób, żeby tekst zachował układ po zmianie czcionki lub rozmiaru.",
      "Use space after paragraphs and line spacing instead of empty lines. It is the only way text keeps its layout when the font or size changes.",
      [
        P("Okno akapitu", "Paragraph dialog", "mała strzałka w grupie Akapit", "small arrow in the Paragraph group", "Ustaw interlinię 1,0–1,2 i odstęp po akapicie 6–12 pt.", "Set line spacing to 1.0–1.2 and space after to 6–12 pt."),
        P("Poziomy listy", "List levels", "Tab / Shift + Tab", "Tab / Shift + Tab", "Wcięcia rób poziomami listy, nie spacjami.", "Use list levels for indents, not spaces.")
      ],
      "Wyrównuj treść do lewej. Justowanie na slajdach tworzy „rzeki” białych przestrzeni i utrudnia czytanie.",
      "Left-align body copy. Justifying slide text creates white “rivers” and hurts readability.",
      "Zaznacz akapity > okno akapitu > interlinia 1,1 > odstęp po 8 pt > usuń puste wiersze.",
      "Select paragraphs > Paragraph dialog > line spacing 1.1 > space after 8 pt > remove empty lines."),

    /* ---------- KSZTAŁTY, OBRAZY, IKONY ---------- */
    E("shapes", "shapes", "Kształty i ich formatowanie", "Shapes and their formatting",
      "narzędzie", "tool",
      "Kształty to podstawa nowoczesnej grafiki slajdów: ramki, separatory, tła, ikony. Każdy ma wypełnienie, kontur i efekty, a tekst można wpisać bezpośrednio w kształt.",
      "Shapes are the foundation of modern slide graphics: frames, dividers, backgrounds, icons. Each has fill, outline and effects, and text can go directly inside.",
      [
        P("Rysowanie", "Drawing", "Wstaw > Kształty", "Insert > Shapes", "Shift podczas przeciągania daje kwadrat, koło lub linię pod kątem 45°.", "Hold Shift while dragging for a square, circle or 45° line."),
        P("Formatowanie", "Formatting", "Format kształtu", "Shape Format", "Ustaw wypełnienie z motywu, cienki kontur i oszczędne efekty.", "Set a theme fill, a thin outline and restrained effects.")
      ],
      "Domyślny cień i gruby niebieski kontur wyglądają przestarzale. Wyłącz cień lub mocno go złagodź.",
      "The default shadow and thick blue outline look dated. Remove the shadow or soften it heavily.",
      "Wstaw > Kształty > Prostokąt > Shift + przeciągnij > Wypełnienie z motywu, kontur 1 pt.",
      "Insert > Shapes > Rectangle > Shift + drag > theme fill, 1 pt outline."),

    E("merge-shapes", "shapes", "Scalanie kształtów", "Merge Shapes",
      "operacja", "operation",
      "Łączy kilka kształtów w jeden: suma, łączenie, fragment, przecięcie, odejmowanie. Pozwala zbudować własne ikony, litery i nietypowe ramki bez zewnętrznego edytora.",
      "Combines shapes into one: union, combine, fragment, intersect, subtract. Build custom icons, letters and unusual frames without an external editor.",
      [
        P("Gdzie", "Where", "Format kształtu > Scal kształty", "Shape Format > Merge Shapes", "Zaznacz co najmniej dwa kształty; kolejność zaznaczania ma znaczenie.", "Select at least two shapes; selection order matters."),
        P("Wynik", "Result", "jeden kształt", "one shape", "Odejmowanie usuwa z pierwszego kształtu obszar kolejnych. Cofnij, jeśli efekt nie wyszedł.", "Subtract removes later shapes from the first one. Undo if the result is wrong.")
      ],
      "Po scaleniu tracisz możliwość edycji źródłowych kształtów — zachowaj kopię, jeśli będziesz poprawiać ikonę.",
      "After merging you lose the source shapes — keep a copy if you plan to tweak the icon.",
      "Dwa koła + prostokąt > zaznacz > Scal kształty > Suma > zmień kolor.",
      "Two circles + a rectangle > select > Merge Shapes > Union > recolour."),

    E("align-distribute", "shapes", "Wyrównaj i rozłóż", "Align and Distribute",
      "narzędzie", "tool",
      "Ustawia obiekty względem siebie lub slajdu i równomiernie rozkłada odstępy. To najszybszy sposób, żeby slajd przestał „pływać”.",
      "Aligns objects to each other or the slide and evens out gaps. The fastest way to stop a slide from “floating”.",
      [
        P("Ścieżka", "Path", "Narzędzia główne > Rozmieść > Wyrównaj", "Home > Arrange > Align", "Włącz „Wyrównaj do slajdu”, gdy chcesz użyć krawędzi slajdu.", "Tick “Align to Slide” to align to slide edges."),
        P("Rozłóż", "Distribute", "Rozłóż w poziomie", "Distribute Horizontally", "Potrzebne co najmniej trzy obiekty, żeby odstępy były równe.", "Needs at least three objects for equal gaps.")
      ],
      "Grupowanie (Ctrl + G) ułatwia przenoszenie całego zestawu, ale wewnątrz grupy nadal możesz zaznaczyć pojedynczy element.",
      "Grouping (Ctrl + G) moves a whole set, yet you can still select a single element inside a group.",
      "Zaznacz pięć ikon > Wyrównaj do środka > Rozłóż w poziomie > Grupuj.",
      "Select five icons > Align Middle > Distribute Horizontally > Group."),

    E("icons", "shapes", "Ikony SVG", "SVG icons",
      "zawartość", "content",
      "Wektory, które można rozgrupować i przemalować jak kształty. W Microsoft 365 dostępne są w Wstaw > Ikony; po konwersji na kształt można edytować ich punkty.",
      "Vectors you can ungroup and recolour like shapes. Available in Insert > Icons (Microsoft 365); convert to shape to edit their points.",
      [
        P("Wstaw", "Insert", "Wstaw > Ikony", "Insert > Icons", "Wybierz ikonę pasującą znaczeniem, nie tylko wyglądem.", "Pick an icon that fits the meaning, not just the look."),
        P("Edycja", "Edit", "Konwertuj na kształt", "Convert to Shape", "Po konwersji możesz zmieniać wypełnienie, kontur i edytować punkty.", "After conversion you can change fill, outline and edit points.")
      ],
      "Trzymaj jedną rodzinę ikon w całej prezentacji: ten sam styl i podobna grubość linii.",
      "Keep one icon family across the deck: the same style and similar stroke weight.",
      "Wstaw > Ikony > wybierz 3 ikony > rozgrupuj > ustaw kolor akcentu z motywu.",
      "Insert > Icons > pick 3 icons > ungroup > apply the theme accent colour."),

    E("crop-picture", "shapes", "Przytnij i skompresuj obraz", "Crop and compress a picture",
      "obraz", "picture",
      "Przycinanie ukrywa zbędne fragmenty bez zmiany pliku, a kompresja zmniejsza rozmiar prezentacji. Kadr i proporcje mają większy wpływ na wygląd niż filtry.",
      "Cropping hides unwanted parts without altering the file, and compression reduces the deck size. Crop and proportions matter more than filters.",
      [
        P("Zachowaj proporcje", "Keep proportions", "Shift + narożnik", "Shift + corner", "Nigdy nie rozciągaj zdjęcia w jednej osi — twarze i koła się zniekształcą.", "Never stretch a photo on one axis — faces and circles distort."),
        P("Kompresja", "Compression", "Format obrazu > Kompresuj obrazy", "Picture Format > Compress Pictures", "Do ekranu ok. 150 ppi, do druku 220–300 ppi. Zostaw oryginał w wysokiej jakości.", "Around 150 ppi for screen, 220–300 ppi for print. Keep the high-quality original.")
      ],
      "Do przyciemnienia zdjęcia pod biały tekst użyj półprzezroczystego prostokąta 30–50% nad zdjęciem.",
      "To darken a photo behind white text, place a 30–50% transparent rectangle over it.",
      "Zaznacz zdjęcie > Przytnij > Przytnij do proporcji 16:9 > Kompresuj obrazy.",
      "Select the photo > Crop > Aspect Ratio 16:9 > Compress Pictures."),

    E("eyedropper", "shapes", "Kroplomierz koloru", "Eyedropper",
      "kolor", "colour",
      "Pobiera kolor z dowolnego miejsca slajdu lub zdjęcia. Przydaje się, gdy chcesz dopasować kształt do koloru logo albo zdjęcia.",
      "Picks a colour from anywhere on the slide or a picture. Handy for matching a shape to a logo or photo colour.",
      [
        P("Gdzie", "Where", "Wypełnienie kształtu > Kroplomierz", "Shape Fill > Eyedropper", "Najedź kursorem na kolor i kliknij. Działa też dla konturu i tekstu.", "Hover over the colour and click. Works for outlines and text too."),
        P("Zalecenie", "Recommendation", "paleta motywu", "theme palette", "Docelowo używaj próbek motywu, żeby zmiana palety działała w całej prezentacji.", "For the long run use theme swatches so changing the palette updates the deck.")
      ],
      "Kroplomierz pobiera kolor ekranowy, nie wartość z pliku źródłowego — przy druku mogą wyjść różnice.",
      "The eyedropper samples screen colour, not the source file value — print may differ.",
      "Zaznacz kształt > Wypełnienie > Kroplomierz > kliknij kolor w logo.",
      "Select the shape > Fill > Eyedropper > click the colour in the logo."),

    /* ---------- WZORCE I MOTYWY ---------- */
    E("slide-master", "masters", "Wzorzec slajdów", "Slide Master",
      "widok", "view",
      "Nadrzędny slajd, który przechowuje tło, logo, stopkę i style tekstu dla całej prezentacji. Zmiana we wzorcu rozchodzi się na wszystkie slajdy korzystające z jego układów.",
      "The parent slide holding the background, logo, footer and text styles for the whole deck. A change in the master flows to every slide using its layouts.",
      [
        P("Otwórz", "Open", "Widok > Wzorzec slajdów", "View > Slide Master", "Główny wzorzec jest na górze listy, układy są pod nim wcięte.", "The top master is first in the list, layouts are indented below."),
        P("Zamknij", "Close", "Zamknij widok wzorca", "Close Master View", "Esc nie zawsze wystarczy, gdy edytujesz tekst wewnątrz placeholdera.", "Esc does not always work while editing text inside a placeholder.")
      ],
      "Ręczne formatowanie na slajdzie przykrywa wzorzec. Jeśli coś ma być inne, użyj osobnego układu zamiast nadpisywać wszystko lokalnie.",
      "Manual formatting on a slide masks the master. If something must differ, use a separate layout rather than overriding locally.",
      "Widok > Wzorzec slajdów > ustaw tło i logo na głównym > zamknij > dodaj slajd.",
      "View > Slide Master > set background and logo on the top master > close > add a slide."),

    E("layouts", "masters", "Własne układy", "Custom layouts",
      "element", "element",
      "Zestawy placeholderów dla konkretnych typów treści: sekcja, cytat, dwa elementy, porównanie. Własny układ tworzysz raz i używasz jak narzędzia.",
      "Placeholder sets for specific content types: section, quote, two content, comparison. Build a custom layout once and use it like a tool.",
      [
        P("Dodaj", "Add", "Wzorzec slajdów > Wstaw układ", "Slide Master > Insert Layout", "Dodaj placeholdery przyciskiem Wstaw placeholder i nadaj im rozmiar.", "Add placeholders with Insert Placeholder and size them."),
        P("Nazwij", "Name", "prawy przycisk > Zmień nazwę", "right-click > Rename", "Nazwa „Treść + obraz” jest lepsza niż „Układ niestandardowy 3”.", "“Content + image” beats “Custom Layout 3”.")
      ],
      "Układ buduj wyłącznie z placeholderów. Ręczne pole tekstowe w układzie nie pojawi się na nowych slajdach.",
      "Build layouts from placeholders only. A manual text box in a layout will not appear on new slides.",
      "Wstaw układ > Wstaw placeholder > Tytuł + Treść > nazwij „Cytat” > zamknij.",
      "Insert Layout > Insert Placeholder > Title + Content > name it “Quote” > close."),

    E("theme-colors", "masters", "Kolory i czcionki motywu", "Theme colours and fonts",
      "motyw", "theme",
      "Motyw definiuje paletę (Akcenty 1–6, Tekst/Tło) i czcionki (nagłówki, treść). Jeśli obiekty używają próbek motywu, zmiana motywu przemalowuje całą prezentację.",
      "The theme defines the palette (Accents 1–6, Text/Background) and fonts (heading, body). If objects use theme swatches, switching the theme recolours the entire deck.",
      [
        P("Dostosuj kolory", "Customize colours", "Projekt > Warianty > Kolory", "Design > Variants > Colors", "Wybierz „Dostosuj kolory”, ustaw paletę i zapisz pod własną nazwą.", "Choose “Customize Colors”, set the palette and save under your own name."),
        P("Dostosuj czcionki", "Customize fonts", "Projekt > Warianty > Czcionki", "Design > Variants > Fonts", "Ustaw czcionkę nagłówków i treści; unikaj więcej niż dwóch rodzin.", "Set heading and body fonts; avoid more than two families.")
      ],
      "Kolory hiperłączy też są częścią motywu — ustaw je, żeby nie pojawiały się przypadkowe niebieskie linki.",
      "Hyperlink colours are part of the theme too — set them so random blue links do not appear.",
      "Projekt > Warianty > Kolory > Dostosuj > Akcent 1 = terakota > zapisz „SLIDE”.",
      "Design > Variants > Colors > Customize > Accent 1 = terracotta > save as “SLIDE”."),

    E("potx-template", "masters", "Szablon .potx", "A .potx template",
      "plik", "file",
      "Plik szablonu zawiera motyw, wzorce, układy i przykładowe slajdy. Po dwukliku PowerPoint tworzy nową prezentację na jego podstawie, a szablon zostaje nietknięty.",
      "A template file holds the theme, masters, layouts and sample slides. Double-clicking creates a new presentation from it while the template stays untouched.",
      [
        P("Zapisz", "Save", "Plik > Zapisz jako > .potx", "File > Save As > .potx", "Wybierz „Szablon programu PowerPoint (*.potx)”.", "Choose “PowerPoint Template (*.potx)”."),
        P("Użyj", "Use", "Plik > Nowy", "File > New", "Wskaż folder z szablonami i przypnij go do ulubionych.", "Point to your template folder and pin it to favourites.")
      ],
      "Szablon to żywy dokument: po każdym projekcie przenieś do niego to, co zrobiłeś ręcznie po raz kolejny.",
      "A template is a living document: after each project move in whatever you did by hand once again.",
      "Zapisz jako .potx > otwórz > zbuduj trzy slajdy w pięć minut.",
      "Save As .potx > open it > build three slides in five minutes."),

    /* ---------- WYKRESY, TABELE, SMARTART ---------- */
    E("chart", "data", "Wstaw wykres", "Insert a chart",
      "narzędzie", "tool",
      "Wykres zamienia dane w zdanie. Typ wybieraj według pytania: kolumnowy do porównania, liniowy do trendu, kołowy do udziału (2–5 segmentów), kaskadowy do kumulacji.",
      "A chart turns data into a sentence. Pick the type by the question: column to compare, line for trend, pie for share (2–5 segments), waterfall for accumulation.",
      [
        P("Wstaw", "Insert", "Wstaw > Wykres", "Insert > Chart", "Możesz też użyć ikony wykresu w placeholderze treści.", "You can also use the chart icon in a content placeholder."),
        P("Dane", "Data", "Edytuj dane", "Edit Data", "Wpisz dane w arkuszu lub wklej zakres z Excela; zamknij arkusz po edycji.", "Enter data in the sheet or paste an Excel range; close the sheet when done.")
      ],
      "Oś wartości zaczynaj od zera na wykresie kolumnowym. Ucięta oś wyolbrzymia różnice i podkopuje zaufanie.",
      "Start the value axis at zero on a column chart. A truncated axis exaggerates differences and erodes trust.",
      "Wstaw > Wykres > Kolumnowy > wklej dane > tytuł działaniowy > Zmień kolory.",
      "Insert > Chart > Column > paste data > action title > Change Colors."),

    E("data-labels", "data", "Etykiety i osie wykresu", "Chart labels and axes",
      "formatowanie", "formatting",
      "Etykiety danych podają wartości, osie nadają kontekst. Włączaj tylko to, co pomaga odpowiedzieć na pytanie slajdu; resztę wyłącz.",
      "Data labels give values, axes give context. Turn on only what helps answer the slide's question; switch off the rest.",
      [
        P("Elementy", "Elements", "przycisk + obok wykresu", "the + button next to the chart", "Włączaj i wyłączaj tytuł, etykiety, legendę, osie i linie siatki.", "Toggle title, labels, legend, axes and gridlines."),
        P("Format liczb", "Number format", "Formatuj etykiety", "Format Data Labels", "Ustaw separator, walutę, procenty i miejsca dziesiętne.", "Set separator, currency, percentages and decimals.")
      ],
      "Przy jednej serii usuń legendę i umieść jednostkę w tytule. Przy dwóch rozważ etykiety bezpośrednie.",
      "With one series remove the legend and put the unit in the title. With two, consider direct labels.",
      "Prawy przycisk na serii > Dodaj etykiety danych > Formatuj > liczba całkowita.",
      "Right-click the series > Add Data Labels > Format > whole number."),

    E("table", "data", "Tabela na slajdzie", "A table on a slide",
      "narzędzie", "tool",
      "Tabela pokazuje dokładne wartości i pozwala porównywać pary liczb. Na slajdzie trzymaj ją krótką: maksymalnie 5–7 kolumn i 6–8 wierszy.",
      "A table shows exact values and lets people compare pairs of numbers. Keep it short on a slide: at most 5–7 columns and 6–8 rows.",
      [
        P("Wstaw", "Insert", "Wstaw > Tabela", "Insert > Table", "Wybierz liczbę kolumn i wierszy; potem wklej dane z Excela.", "Pick columns and rows; then paste data from Excel."),
        P("Styl", "Style", "Projekt tabeli > Style", "Table Design > Table Styles", "Wybierz minimalistyczny styl, włącz pasy, wyłącz pionowe siatki.", "Pick a minimal style, enable bands, turn off vertical borders.")
      ],
      "Liczby wyrównuj do prawej, tekst do lewej, jednostki podawaj w nagłówku, a nie w każdej komórce.",
      "Right-align numbers, left-align text and put units in the header, not in every cell.",
      "Wstaw > Tabela 6×5 > wklej dane > Użyj formatowania docelowego > pasy.",
      "Insert > Table 6×5 > paste data > Use Destination Styles > bands."),

    E("smartart", "data", "SmartArt", "SmartArt",
      "narzędzie", "tool",
      "Gotowe diagramy procesów, hierarchii i cykli. Szybkie do wstawienia, ale wymagają poprawek, żeby nie wyglądały jak schemat z 2010 roku.",
      "Ready-made process, hierarchy and cycle diagrams. Quick to insert, but they need fixes so they do not look like a 2010 org chart.",
      [
        P("Wstaw", "Insert", "Wstaw > SmartArt", "Insert > SmartArt", "Wybierz kategorię (Proces, Hierarchia, Cykl, Relacja, Macierz) i wariant.", "Pick a category (Process, Hierarchy, Cycle, Relationship, Matrix) and variant."),
        P("Poprawki", "Fixes", "Projekt SmartArt", "SmartArt Design", "Zmień kolory na paletę z motywu, usuń 3D i cienie, ustaw czcionkę z motywu.", "Change colours to the theme palette, remove 3D and shadows, set the theme font.")
      ],
      "Do pełnej kontroli nad wyglądem zbuduj diagram z kształtów i połączeń zamiast SmartArt.",
      "For full visual control, build the diagram from shapes and connectors instead of SmartArt.",
      "Wstaw SmartArt > Proces > usuń cień > Zmień kolory > dodaj ikony obok.",
      "Insert SmartArt > Process > remove shadow > Change Colors > add icons beside."),

    E("excel-link", "data", "Połączenie z Excelem", "Excel link",
      "integracja", "integration",
      "Wykres lub tabela mogą być połączone z plikiem Excela. Po zmianie danych odświeżasz je w PowerPointzie, zachowując aktualność prezentacji.",
      "A chart or table can be linked to an Excel file. After changing data you refresh it in PowerPoint, keeping the deck current.",
      [
        P("Wklej łącze", "Paste link", "Wklej > Zachowaj łącze do danych", "Paste > Keep Link to Source Data", "PowerPoint zapamiętuje ścieżkę do pliku źródłowego.", "PowerPoint remembers the source file path."),
        P("Odśwież", "Refresh", "prawy przycisk > Aktualizuj dane", "right-click > Refresh Data", "Jeśli plik się przeniósł, wskaż nową lokalizację.", "If the file moved, point to its new location.")
      ],
      "W dniu pokazu miej wykres „na sztywno” jako obraz — linki potrafią się zerwać.",
      "On show day keep a frozen picture of the chart — links can break.",
      "Excel > kopiuj wykres > PowerPoint > Wklej > Zachowaj łącze > Aktualizuj dane.",
      "Excel > copy chart > PowerPoint > Paste > Keep Link > Refresh Data."),

    /* ---------- WIDEO, AUDIO, NAGRYWANIE ---------- */
    E("insert-video", "media", "Wstaw wideo", "Insert video",
      "multimedia", "media",
      "Wideo z dysku jest osadzane w prezentacji i działa offline. Wideo online wymaga internetu i bywa zależne od wersji oraz usługi.",
      "Video from disk is embedded in the deck and works offline. Online video needs internet and may depend on the version and service.",
      [
        P("Z dysku", "From disk", "Wstaw > Wideo > To urządzenie", "Insert > Video > This Device", "Najbardziej niezawodna opcja na pokaz na żywo.", "The most reliable option for a live show."),
        P("Odtwarzanie", "Playback", "karta Odtwarzanie", "Playback tab", "Ustaw start, pętlę, przewijanie i kontrolki; rozmiar dopasuj z Shift.", "Set start, loop, rewind and controls; resize with Shift held.")
      ],
      "Najlepiej działa MP4 z kodekiem H.264 i dźwiękiem AAC. Inne formaty zależą od kodeków systemu.",
      "MP4 with H.264 video and AAC audio works best. Other formats depend on system codecs.",
      "Wstaw > Wideo > To urządzenie > Shift + narożnik > Odtwarzanie: Po kliknięciu.",
      "Insert > Video > This Device > Shift + corner > Playback: When Clicked."),

    E("insert-audio", "media", "Wstaw audio i muzykę tła", "Insert audio and background music",
      "multimedia", "media",
      "Dźwięk może być narracją, muzyką tła lub efektem. Ikonę głośnika przenieś w nieszkodliwe miejsce i ukryj ją podczas pokazu.",
      "Audio can be narration, background music or an effect. Move the speaker icon somewhere harmless and hide it during the show.",
      [
        P("Wstaw", "Insert", "Wstaw > Audio", "Insert > Audio", "Wybierz plik, bibliotekę lub nagraj dźwięk bezpośrednio.", "Pick a file, stock audio or record directly."),
        P("Tło", "Background", "Odtwarzanie > Odtwarzaj w tle", "Playback > Play in Background", "Włącz zapętlanie i ukryj ikonę podczas pokazu; ścisz muzykę pod narracją.", "Enable looping, hide the icon in the show and lower music under narration.")
      ],
      "Muzyka w tle utrudnia zrozumienie mowy i może naruszać prawa autorskie — używaj utworów z odpowiednią licencją.",
      "Background music hurts comprehension and may infringe copyright — use properly licensed tracks.",
      "Wstaw > Audio > plik > Odtwarzanie > Automatycznie > Odtwarzaj w tle.",
      "Insert > Audio > file > Playback > Automatically > Play in Background."),

    E("record-show", "media", "Nagrywanie prezentacji", "Record a presentation",
      "nagrywanie", "recording",
      "Tryb nagrywania zapisuje narrację, kamerę, atrament i czasy przejść slajd po slajdzie. Możesz ponagrywać pojedynczy slajd bez zaczynania od nowa.",
      "Recording mode saves narration, camera, ink and slide timings slide by slide. You can re-record a single slide without starting over.",
      [
        P("Start", "Start", "Nagraj > Od początku", "Record > From Beginning", "Panel pokazuje slajd, notatki, kamerę i przyciski Start/Stop.", "The pane shows the slide, notes, camera and Start/Stop buttons."),
        P("Wyczyść", "Clear", "Nagraj > Wyczyść", "Record > Clear", "Usuwa narrację i czasy z wybranych slajdów lub całej prezentacji.", "Removes narration and timings from selected slides or the whole deck.")
      ],
      "Nagrywaj z notatek pełnymi zdaniami i mów o 10–15% wolniej niż w rozmowie. Zrób kopię po nagraniu.",
      "Record from full-sentence notes and speak 10–15% slower than in conversation. Back up after recording.",
      "Nagraj > Od początku > mów do slajdu > Stop > odsłuchaj > popraw tempo.",
      "Record > From Beginning > speak to the slide > Stop > listen back > adjust pace."),

    E("captions", "media", "Napisy do multimediów", "Media captions",
      "dostępność", "accessibility",
      "Napisy pozwalają zrozumieć wideo bez dźwięku i są wymagane w wielu organizacjach. PowerPoint przyjmuje pliki .vtt i .srt oraz potrafi generować napisy automatycznie w Microsoft 365.",
      "Captions make video understandable without sound and are required in many organisations. PowerPoint accepts .vtt and .srt files and can generate captions automatically in Microsoft 365.",
      [
        P("Dodaj plik", "Add a file", "Wstaw > Napisy", "Insert > Captions", "Wybierz język i plik .vtt lub .srt; napisy osadzą się przy wideo.", "Pick the language and a .vtt or .srt file; captions embed with the video."),
        P("Wygląd", "Appearance", "Opcje napisów", "Caption Settings", "Ustaw czcionkę bezszeryfową, kontrast i umiarkowany rozmiar.", "Set a sans-serif font, contrast and a moderate size.")
      ],
      "Automatyczne napisy zawsze przejrzyj — nazwy własne i liczby bywają przekręcone.",
      "Always review automatic captions — proper nouns and numbers get mangled.",
      "Wstaw > Napisy > polski > napisy.srt > sprawdź w pokazie.",
      "Insert > Captions > English > captions.srt > check in the show."),

    /* ---------- ANIMACJE I PRZEJŚCIA ---------- */
    E("animation-pane", "motion", "Okienko animacji", "Animation Pane",
      "widok", "view",
      "Lista animacji slajdu z osią czasu, kolejnością i ustawieniami startu. Tu poprawia się tempo i porządek efektów.",
      "The slide's animation list with a timeline, order and start settings. This is where you fix pacing and sequence.",
      [
        P("Otwórz", "Open", "Animacje > Okienko animacji", "Animations > Animation Pane", "Kliknij animację, żeby zmienić start, czas i opóźnienie.", "Click an animation to change start, duration and delay."),
        P("Kolejność", "Order", "przeciąganie / strzałki", "drag / arrows", "Numerki na slajdzie pokazują sekwencję. Ustaw „Po poprzednim” dla płynności.", "Numbers on the slide show the sequence. Use “After Previous” for flow.")
      ],
      "Większość animacji ustaw jako „Po poprzednim”, a kliknięcia zostaw na momenty, gdy chcesz zatrzymać publiczność.",
      "Set most animations to “After Previous” and save clicks for moments when you want to pause the audience.",
      "Animacje > Okienko animacji > zaznacz > Start: Po poprzednim > Czas 0,4 s.",
      "Animations > Animation Pane > select > Start: After Previous > Duration 0.4 s."),

    E("morph", "motion", "Przejście Morph", "Morph transition",
      "przejście", "transition",
      "Płynnie przekształca wspólne obiekty między dwoma slajdami: pozycję, rozmiar, kolor i kształt. Najlepszy efekt daje na slajdach, które są kopiami z przesuniętymi elementami.",
      "Smoothly transforms shared objects between two slides: position, size, colour and shape. Best on slides that are copies with moved elements.",
      [
        P("Zastosuj", "Apply", "Przejścia > Morph", "Transitions > Morph", "Zaznacz slajd docelowy; czas 0,75–1 s zwykle wystarcza.", "Select the target slide; 0.75–1 s is usually enough."),
        P("Wymuś parę", "Force a match", "nazwa z !!", "!! name", "Nadaj obiektom tę samą nazwę z prefiksem !! w okienku zaznaczania.", "Give objects the same name prefixed with !! in the Selection Pane.")
      ],
      "Morph nie zadziała dobrze, gdy slajdy mają zupełnie inną strukturę — wtedy lepsze jest zwykłe przejście.",
      "Morph will not work well when slides have completely different structures — a plain transition is better then.",
      "Duplikuj slajd > powiększ kartę > Przejścia > Morph > Podgląd.",
      "Duplicate the slide > enlarge the card > Transitions > Morph > Preview."),

    E("transitions", "motion", "Przejścia slajdów", "Slide transitions",
      "przejście", "transition",
      "Efekt zmiany między slajdami. Domyślne „Brak” jest najlepsze dla większości prezentacji; łagodne przejście sprawdza się na sekcjach, a kierunkowe tylko gdy pokazuje ruch.",
      "The effect between slides. The default “None” is best for most decks; a gentle transition suits sections, directional ones only when they show movement.",
      [
        P("Ustaw", "Set", "Przejścia > efekt", "Transitions > effect", "Czas 0,3–1 s; wyłącz dźwięk. „Zastosuj do wszystkich” nadpisze całą prezentację.", "Duration 0.3–1 s; mute sound. “Apply To All” overrides the whole deck."),
        P("Automat", "Automatic", "Zmień slajd po", "Advance Slide After", "Tylko dla kiosku i nagrań; na żywo zostaw „Po kliknięciu”.", "Only for kiosks and recordings; for live talks keep “On Mouse Click”.")
      ],
      "Efekty 3D, kostki i kurtyny męczą po pierwszej sekundzie. Wybierz jeden spokojny styl i nie mieszaj.",
      "3D effects, cubes and curtains tire after one second. Pick one calm style and do not mix.",
      "Przejścia > Łagodne > 0,7 s > Zastosuj do wszystkich > popraw slajd tytułowy.",
      "Transitions > Fade > 0.7 s > Apply To All > adjust the title slide."),

    E("motion-path", "motion", "Ścieżki ruchu", "Motion paths",
      "animacja", "animation",
      "Obiekt porusza się po narysowanej trasie. Przydatne do pokazania przemieszczenia lub procesu, ale wymagają precyzji i często wyglądają sztucznie.",
      "An object travels along a drawn path. Useful for showing movement or a process, but they need precision and often look artificial.",
      [
        P("Dodaj", "Add", "Animacje > Ścieżki ruchu", "Animations > Motion Paths", "Wybierz gotową trasę lub narysuj własną; zielony punkt to start, czerwony koniec.", "Pick a preset path or draw your own; green is start, red is end."),
        P("Dopasuj", "Adjust", "Efekty opcji", "Effect Options", "Włącz „Odwróć kierunek” lub „Automatycznie odwróć”, jeśli obiekt ma wrócić.", "Enable “Reverse Path Direction” or “Auto-reverse” if the object should return.")
      ],
      "Do większości celów wystarczy delikatne wyłanianie z przesunięciem — ścieżki ruchu zostaw na naprawdę przestrzenne historie.",
      "For most purposes a gentle fade with a slight move is enough — save motion paths for genuinely spatial stories.",
      "Animacje > Ścieżki ruchu > Linia > narysuj trasę > Czas 0,6 s.",
      "Animations > Motion Paths > Line > draw the path > Duration 0.6 s."),

    /* ---------- PREZENTACJA I POKAZ ---------- */
    E("presenter-view", "show", "Tryb prezentera", "Presenter View",
      "pokaz", "show",
      "Na Twoim ekranie pokazuje slajd, notatki, następny slajd i zegar; publiczność widzi tylko slajd. Wymaga drugiego monitora lub projektora.",
      "Shows the slide, notes, next slide and a timer on your screen; the audience sees only the slide. Requires a second monitor or projector.",
      [
        P("Włącz", "Enable", "Pokaz slajdów > Użyj widoku prezentera", "Slide Show > Use Presenter View", "Ustaw też, który monitor jest ekranem pokazu.", "Also set which monitor is the show screen."),
        P("Notatki", "Notes", "panel notatek", "notes pane", "Pisz krótkie notatki: teza, 3 punkty, zdanie przejścia. Nie wklejaj akapitów.", "Write short notes: thesis, 3 points, a transition. Do not paste paragraphs.")
      ],
      "Zegar w trybie prezentera pozwala pilnować czasu bez patrzenia na telefon. Zatrzymuje się, gdy pokaz jest wstrzymany.",
      "The Presenter View timer lets you watch time without checking your phone. It pauses when the show is paused.",
      "Podłącz projektor > Ustaw pokaz > Użyj widoku prezentera > sprawdź oba ekrany.",
      "Connect the projector > Set Up Show > Use Presenter View > check both screens."),

    E("custom-show", "show", "Pokaz niestandardowy", "Custom show",
      "pokaz", "show",
      "Podzbiór slajdów uruchamiany jako osobny pokaz: wersja 5-minutowa dla zarządu, 20-minutowa dla zespołu, wersja na targi. Wszystko w jednym pliku.",
      "A subset of slides run as a separate show: a 5-minute board version, a 20-minute team version, a trade-show loop. All in one file.",
      [
        P("Utwórz", "Create", "Pokaz slajdów > Pokazy niestandardowe", "Slide Show > Custom Slide Shows", "Nowy > nazwa > wybierz slajdy w kolejności.", "New > name > pick slides in order."),
        P("Uruchom", "Run", "Pokazy niestandardowe > Pokaż", "Custom Slide Shows > Show", "Możesz też dodać hiperłącze do pokazu na slajdzie.", "You can also hyperlink to the show from a slide.")
      ],
      "Pokazy niestandardowe nie tworzą nowych plików — zmiana slajdu w źródle zmienia wszystkie wersje.",
      "Custom shows do not create new files — changing a slide in the source changes every version.",
      "Pokaz slajdów > Pokazy niestandardowe > Nowy > „5 min” > wybierz 5 slajdów.",
      "Slide Show > Custom Slide Shows > New > “5 min” > pick 5 slides."),

    E("show-shortcuts", "show", "Skróty w pokazie", "Shortcuts during a show",
      "skróty", "shortcuts",
      "Zestaw klawiszy, które pozwalają prowadzić pokaz bez patrzenia na ekran: nawigacja, skoki, czarny ekran, wskaźnik i pisak.",
      "Keys that let you run a show without looking at the screen: navigation, jumps, black screen, pointer and pen.",
      [
        P("Nawigacja", "Navigation", "→ / ← / numer + Enter", "→ / ← / number + Enter", "Space lub → dalej, ← wstecz, numer + Enter skok do slajdu.", "Space or → next, ← back, number + Enter to jump."),
        P("Ekran i wskaźnik", "Screen and pointer", "B / W / Ctrl + L", "B / W / Ctrl + L", "B czarny ekran, W biały, Ctrl + L laser, Ctrl + P pisak, E czyści.", "B black screen, W white, Ctrl + L laser, Ctrl + P pen, E clears.")
      ],
      "G — widok wszystkich slajdów; Esc — powrót do edycji. Naucz się pięciu skrótów na pamięć.",
      "G — slide overview; Esc — back to editing. Memorise five shortcuts.",
      "F5 > → > numer 7 + Enter > B > B > Ctrl + L > Esc.",
      "F5 > → > number 7 + Enter > B > B > Ctrl + L > Esc."),

    E("see-all-slides", "show", "Widok wszystkich slajdów", "See All Slides",
      "nawigacja", "navigation",
      "Siatka miniatur w trakcie pokazu. Pozwala skoczyć do dowolnego slajdu, sekcji lub ukrytego załącznika bez wpisywania numeru.",
      "A thumbnail grid during the show. Jump to any slide, section or hidden appendix without typing a number.",
      [
        P("Otwórz", "Open", "G", "G", "W niektórych wersjach: prawy przycisk > Zobacz wszystkie slajdy.", "In some versions: right-click > See All Slides."),
        P("Wybierz", "Pick", "klik lub strzałki + Enter", "click or arrows + Enter", "Możesz też kliknąć nazwę sekcji, żeby zawęzić listę.", "You can also click a section name to narrow the list.")
      ],
      "Ukryte slajdy są widoczne w siatce — to szybki dostęp do materiałów zapasowych.",
      "Hidden slides appear in the grid — quick access to backup material.",
      "W pokazie: G > kliknij slajd z wykresem > odpowiedz > G > wróć.",
      "In the show: G > click the chart slide > answer > G > return."),

    /* ---------- RECENZJA I WSPÓŁPRACA ---------- */
    E("comments", "review", "Komentarze", "Comments",
      "recenzja", "review",
      "Uwagi przypięte do slajdu lub obiektu, z wątkami i wzmiankami @. Recenzja w kontekście jest skuteczniejsza niż maile z listą poprawek.",
      "Notes anchored to a slide or object, with threads and @mentions. In-context review beats emails with a list of fixes.",
      [
        P("Dodaj", "Add", "Recenzja > Nowy komentarz", "Review > New Comment", "Zaznacz tekst lub obiekt, żeby komentarz dotyczył właściwego miejsca.", "Select text or an object so the comment targets the right spot."),
        P("Zamknij", "Resolve", "Odpowiedz / Rozwiąż", "Reply / Resolve", "Odpowiadaj w wątku i oznaczaj jako rozwiązane, żeby nie zostawiać bałaganu.", "Reply in the thread and mark resolved to avoid clutter.")
      ],
      "Pisz konkretnie: „etykiety osi 14 pt” zamiast „słabo widać”. Podaj działanie, nie tylko ocenę.",
      "Be specific: “axis labels 14 pt” instead of “hard to see”. Offer an action, not just a judgement.",
      "Zaznacz wykres > Recenzja > Nowy komentarz > @Anna: proponuję 14 pt.",
      "Select the chart > Review > New Comment > @Anna: suggest 14 pt."),

    E("track-changes", "review", "Śledzenie zmian", "Track Changes",
      "recenzja", "review",
      "Zapisuje, kto dodał, usunął lub sformatował dany fragment. Autor może zaakceptować lub odrzucić każdą zmianę osobno.",
      "Records who added, deleted or formatted each part. The author can accept or reject each change individually.",
      [
        P("Włącz", "Enable", "Recenzja > Śledź zmiany", "Review > Track Changes", "Ustaw swoje imię i inicjały w opcjach recenzenta.", "Set your name and initials in reviewer options."),
        P("Przejrzyj", "Review", "Zaakceptuj / Odrzuć", "Accept / Reject", "Użyj „Wszystkie zaznaczenia” / „Bez zaznaczeń”, żeby zobaczyć stan końcowy.", "Use “All Markup” / “No Markup” to see the final state.")
      ],
      "Wyłącz śledzenie zmian przed publikacją, żeby w pliku nie zostały znaczniki recenzji.",
      "Turn Track Changes off before publishing so no review markup remains in the file.",
      "Recenzja > Śledź zmiany > wprowadź poprawkę > Zaakceptuj / Odrzuć.",
      "Review > Track Changes > make the edit > Accept / Reject."),

    E("compare-decks", "review", "Porównaj prezentacje", "Compare presentations",
      "narzędzie", "tool",
      "Porównuje dwie wersje pliku i pokazuje różnice w treści, formatowaniu i komentarzach. Ratunek, gdy dostajesz prezentację mailem i nie wiesz, co zmieniono.",
      "Compares two file versions and shows differences in content, formatting and comments. A lifesaver when a deck arrives by email and you do not know what changed.",
      [
        P("Ścieżka", "Path", "Recenzja > Porównaj", "Review > Compare", "Wskaż prezentację oryginalną i zmodyfikowaną; PowerPoint zbuduje widok różnic.", "Point to the original and the modified deck; PowerPoint builds a comparison view."),
        P("Przejrzyj", "Review", "panel zmian", "revisions pane", "Akceptuj lub odrzucaj zmiany pojedynczo albo wszystkie po przejrzeniu.", "Accept or reject changes one by one or all after reviewing.")
      ],
      "Porównywanie działa najlepiej na plikach o podobnej strukturze — po dużym przestawieniu slajdów różnice mogą być mylące.",
      "Comparison works best on files with a similar structure — after heavy reordering the differences can be misleading.",
      "Recenzja > Porównaj > wersja_a.pptx + wersja_b.pptx > przejrzyj panel.",
      "Review > Compare > version_a.pptx + version_b.pptx > review the pane."),

    E("coauthoring", "review", "Współautorstwo w chmurze", "Cloud co-authoring",
      "współpraca", "collaboration",
      "Kilka osób pracuje nad jednym plikiem w OneDrive lub SharePoint, widzi zmiany na bieżąco i może wracać do historii wersji.",
      "Several people work on one file in OneDrive or SharePoint, see changes live and can return to version history.",
      [
        P("Warunek", "Requirement", "AutoSave + chmura", "AutoSave + cloud", "Plik musi być zapisany w OneDrive lub SharePoint i mieć włączony automatyczny zapis.", "The file must be saved in OneDrive or SharePoint with AutoSave on."),
        P("Udostępnij", "Share", "Udostępnij > uprawnienia", "Share > permissions", "Wybierz „Może edytować” lub „Może wyświetlać”; wyślij łącze, nie załącznik.", "Choose “Can edit” or “Can view”; send a link, not an attachment.")
      ],
      "Załącznik .pptx tworzy kopię, która natychmiast się rozjeżdża. Do współpracy wysyłaj łącze.",
      "An emailed .pptx creates a copy that immediately diverges. Send a link for collaboration.",
      "OneDrive > Udostępnij > może edytować > wyślij łącze > pracujcie równocześnie.",
      "OneDrive > Share > can edit > send the link > work simultaneously."),

    /* ---------- DOSTĘPNOŚĆ I JĘZYKI ---------- */
    E("accessibility-checker", "a11y", "Sprawdź ułatwienia dostępu", "Accessibility Checker",
      "audyt", "audit",
      "Skanuje prezentację pod kątem brakujących tytułów, tekstu alternatywnego, niskiego kontrastu i problemów z kolejnością odczytu. Uruchamiaj przed każdą publikacją.",
      "Scans the deck for missing titles, alt text, low contrast and reading-order issues. Run it before every release.",
      [
        P("Otwórz", "Open", "Recenzja > Sprawdź ułatwienia dostępu", "Review > Check Accessibility", "Kliknij pozycję, żeby przejść do problematycznego obiektu i przeczytać wyjaśnienie.", "Click an item to jump to the problem object and read the explanation."),
        P("Naprawiaj", "Fix", "panel po prawej", "pane on the right", "Zaczynaj od błędów krytycznych: tytuły, alt text, kontrast, kolejność.", "Start with critical errors: titles, alt text, contrast, order.")
      ],
      "Sam checker nie wystarczy — test z czytnikiem ekranu (NVDA, Narrator) pokazuje, jak prezentacja naprawdę brzmi.",
      "The checker alone is not enough — a screen reader test (NVDA, Narrator) shows how the deck really sounds.",
      "Recenzja > Sprawdź ułatwienia dostępu > napraw tytuły > alt text > uruchom ponownie.",
      "Review > Check Accessibility > fix titles > alt text > run again."),

    E("alt-text", "a11y", "Tekst alternatywny", "Alt text",
      "dostępność", "accessibility",
      "Opis obiektu dla osób, które go nie widzą. Dobre alt text mówi, co obiekt pokazuje i dlaczego jest na slajdzie — nie „zdjęcie” ani nazwa pliku.",
      "A description of an object for people who cannot see it. Good alt text says what it shows and why it is on the slide — not “image” or a file name.",
      [
        P("Dodaj", "Add", "prawy przycisk > Edytuj tekst alternatywny", "right-click > Edit Alt Text", "Opisz treść i sens, nie wygląd. Dla wykresu podaj główny wniosek.", "Describe content and meaning, not appearance. For a chart give the key takeaway."),
        P("Dekoracja", "Decorative", "Oznacz jako dekoracyjny", "Mark as decorative", "Linie, tła i powtarzalne ikony oznacz jako dekoracyjne, żeby czytnik je pominął.", "Mark lines, backgrounds and repeated icons as decorative so screen readers skip them.")
      ],
      "Alt text „Wykres” nic nie wnosi. „Wykres: przychód wzrósł o 18% w Q3, największy wzrost na północy” — wnosi wszystko.",
      "Alt text “Chart” adds nothing. “Chart: revenue grew 18% in Q3, biggest increase in the north” adds everything.",
      "Prawy przycisk na zdjęciu > Edytuj tekst alternatywny > opisz, co widać i po co.",
      "Right-click the photo > Edit Alt Text > describe what is shown and why."),

    E("reading-order", "a11y", "Kolejność odczytu", "Reading order",
      "dostępność", "accessibility",
      "Czytnik ekranu czyta obiekty w kolejności z okienka zaznaczania, od góry listy. Ustaw ją tak, jak powinna brzmieć prezentacja: tytuł, treść, szczegóły, źródło.",
      "A screen reader reads objects in Selection Pane order, from the top of the list. Set it the way the slide should be heard: title, content, details, source.",
      [
        P("Otwórz", "Open", "Alt + F10", "Alt + F10", "Przeciągaj pozycje lub użyj strzałek, żeby zmienić kolejność.", "Drag items or use the arrows to change the order."),
        P("Sprawdź", "Verify", "Sprawdź ułatwienia dostępu", "Check Accessibility", "Ostrzeżenia o kolejności odczytu pokażą, co poprawić.", "Reading-order warnings show what to fix.")
      ],
      "Kolejność na liście to nie to samo co kolejność wizualna. Ułóż listę zgodnie z narracją, nie z wyglądem.",
      "List order is not the same as visual order. Arrange the list to match the narrative, not the look.",
      "Alt + F10 > przeciągnij tytuł na górę > treść > wykres > źródło.",
      "Alt + F10 > drag the title to the top > body > chart > source."),

    E("language", "a11y", "Język prezentacji i fragmentów", "Deck and passage language",
      "ustawienie", "setting",
      "Język wpływa na wymowę czytnika ekranu i sprawdzanie pisowni. Ustaw go dla całej prezentacji oraz dla fragmentów w innym języku.",
      "Language affects screen reader pronunciation and spell-check. Set it for the whole deck and for passages in another language.",
      [
        P("Cały plik", "Whole file", "Recenzja > Język", "Review > Language", "Wybierz język prezentacji; w nowych wersjach ustawia się też język domyślny.", "Pick the deck language; newer versions also set a default language."),
        P("Fragment", "Passage", "zaznacz tekst > Język", "select text > Language", "Ustaw język tylko dla zaznaczenia, np. dla cytatu w języku obcym.", "Set the language for the selection only, e.g. a foreign-language quote.")
      ],
      "Mieszanie języków bez ustawienia ich w pliku kończy się zabawną wymową i fałszywymi błędami pisowni.",
      "Mixing languages without setting them in the file leads to funny pronunciation and false spelling errors.",
      "Recenzja > Język > polski > zaznacz cytat po angielsku > Język > angielski.",
      "Review > Language > English > select the Polish quote > Language > Polish."),

    /* ---------- ZAPIS, EKSPORT, AUTOMATYZACJA ---------- */
    E("save-formats", "files", "Zapisywanie i formaty plików", "Saving and file formats",
      "plik", "file",
      "PowerPoint zapisuje w .pptx (prezentacja), .potx (szablon), .ppsx (pokaz) i .pptm (z makrami). Wybór formatu decyduje o tym, co można zrobić z plikiem dalej.",
      "PowerPoint saves as .pptx (presentation), .potx (template), .ppsx (slide show) and .pptm (with macros). The format decides what can be done with the file next.",
      [
        P("Formaty", "Formats", "Plik > Zapisz jako", "File > Save As", ".pptx do edycji, .ppsx uruchamia pokaz po dwukliku, .potx tworzy nowe pliki na bazie szablonu.", ".pptx to edit, .ppsx opens straight into a show, .potx creates new files from a template."),
        P("Zgodność", "Compatibility", "Sprawdź ułatwienia dostępu", "Check Accessibility", "Starsze wersje mogą nie mieć nowych efektów (Morph, Designer, ikony) — sprawdź plik u odbiorcy.", "Older versions may lack new effects (Morph, Designer, icons) — check the file on the recipient's machine.")
      ],
      "Zapisuj wersje robocze z datą w nazwie (prezentacja_2026-05-12_v3.pptx). Historia w chmurze nie zawsze obejmuje pliki lokalne.",
      "Save working versions with a date in the name (deck_2026-05-12_v3.pptx). Cloud history does not always cover local files.",
      "Plik > Zapisz jako > .pptx > nazwa z datą > Zapisz.",
      "File > Save As > .pptx > date in the name > Save."),

    E("export-pdf", "files", "Eksport do PDF", "Export to PDF",
      "eksport", "export",
      "PDF zachowuje wygląd na każdym urządzeniu i jest bezpieczniejszy do wysyłki. Ustaw jakość, zakres slajdów i opcje ukrytych slajdów.",
      "PDF keeps the look on any device and is safer to send. Set quality, slide range and hidden-slide options.",
      [
        P("Ścieżka", "Path", "Plik > Eksportuj > Utwórz PDF", "File > Export > Create PDF", "Wybierz standard (np. PDF/A dla archiwum) i zakres slajdów.", "Choose a standard (e.g. PDF/A for archives) and the slide range."),
        P("Opcje", "Options", "Opcje", "Options", "Zdecyduj, czy publikować ukryte slajdy i czy dołączyć notatki.", "Decide whether to publish hidden slides and whether to include notes.")
      ],
      "PDF nie nadaje się do edycji — zawsze zachowaj źródłowy .pptx razem z wersją PDF.",
      "A PDF is not editable — always keep the source .pptx alongside the PDF.",
      "Plik > Eksportuj > Utwórz PDF > zakres: wszystkie slajdy > Publikuj.",
      "File > Export > Create PDF > range: all slides > Publish."),

    E("handouts", "files", "Materiały i drukowanie", "Handouts and printing",
      "wydruk", "print",
      "Widok materiałów pozwala wydrukować slajdy z liniami do notatek: 2, 3, 4 lub 6 na stronę. To często lepszy materiał niż same miniatury.",
      "Handout view prints slides with note lines: 2, 3, 4 or 6 per page. Often a better handout than thumbnails alone.",
      [
        P("Układ", "Layout", "Plik > Drukuj > Ustawienia", "File > Print > Settings", "Wybierz „Materiały” i liczbę slajdów na stronę; 3 na stronę zostawia miejsce na notatki.", "Choose “Handouts” and slides per page; 3 per page leaves room for notes."),
        P("Notatki", "Notes", "Drukuj notatki", "Print notes", "Wersja z notatkami dla prowadzącego to osobny wydruk — nie rozdawaj jej publiczności.", "A notes version is for the speaker — do not hand it to the audience.")
      ],
      "Wydruk próbny jednej strony pokaże, czy tekst jest czytelny i czy marginesy nie obcinają treści.",
      "A one-page test print shows whether text is readable and margins do not clip content.",
      "Plik > Drukuj > Materiały > 3 slajdy > Drukuj próbny.",
      "File > Print > Handouts > 3 slides > Print a test page."),

    E("package", "files", "Pakowanie prezentacji", "Packaging a presentation",
      "przenoszenie", "transfer",
      "Pakowanie zbiera prezentację, osadzone czcionki, wideo i pliki połączone w jeden folder lub na nośnik. Ratunek, gdy prezentacja ma działać na obcym komputerze bez internetu.",
      "Packaging collects the deck, embedded fonts, video and linked files into one folder or drive. A lifesaver when a deck must run on a foreign computer without internet.",
      [
        P("Ścieżka", "Path", "Plik > Eksportuj > Pakuj prezentację", "File > Export > Package Presentation", "Wybierz folder lub nośnik; PowerPoint skopiuje wszystkie zależne pliki.", "Pick a folder or drive; PowerPoint copies every dependent file."),
        P("Czcionki", "Fonts", "Osadź czcionki", "Embed fonts", "W Plik > Opcje > Zapisywanie włącz osadzanie czcionek, jeśli używasz niestandardowego kroju.", "In File > Options > Save enable font embedding if you use a custom typeface.")
      ],
      "Po spakowaniu otwórz folder na docelowym komputerze i uruchom pokaz — dopiero wtedy wiesz, że wszystko działa.",
      "After packaging, open the folder on the target machine and run the show — only then do you know it works.",
      "Plik > Eksportuj > Pakuj prezentację > folder > skopiuj na pendrive > test.",
      "File > Export > Package Presentation > folder > copy to USB > test.")
  ].filter(Boolean);

})();
