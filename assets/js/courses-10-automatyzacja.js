/* SLIDE — kurs 10: Automatyzacja i projekt ninja / Automation and the ninja project */
(function () {
  const { b, p, h, lead, list, steps, tip, warn, note, code, exercise, l, c } = window.WD;

  c({
    id: "automatyzacja",
    title: b("Automatyzacja i projekt ninja", "Automation and the ninja project"),
    subtitle: b("Własny system pracy: skróty, biblioteka slajdów, dane z Excela, Designer i Copilot oraz projekt od briefu do premiery.", "Your own workflow: shortcuts, a slide library, Excel data, Designer and Copilot, plus a project from brief to premiere."),
    level: "ninja",
    hours: 3,
    palette: ["#7f1d1d", "#e2582b"],
    motif: "ninja",
    icon: "rocket",
    description: b(
      "Ostatni kurs to złożenie wszystkich umiejętności w jeden system. Nauczysz się pracować szybciej: skróty i szybkie slajdy, biblioteka gotowych elementów, dane z Excela, narzędzia wspomagane AI i świadome korzystanie z gotowych rozwiązań. Zakończysz projektem: prezentacją od briefu do premiery, z recenzją i planem awaryjnym.",
      "The final course assembles every skill into one system. You will work faster: shortcuts and quick slides, a library of ready-made elements, Excel data, AI-assisted tools and deliberate use of ready solutions. You will finish with a project: a deck from brief to premiere, with review and a fallback plan."
    ),
    outcomes: [
      b("Masz własny zestaw skrótów, szablonów i bibliotekę slajdów do szybkiej pracy.", "You have your own set of shortcuts, templates and a slide library for fast work."),
      b("Wykorzystujesz dane z Excela, Designer i Copilot świadomie, z kontrolą jakości.", "You use Excel data, Designer and Copilot deliberately, with quality control."),
      b("Prowadzisz projekt prezentacji od briefu przez recenzję do premiery.", "You run a presentation project from brief through review to premiere.")
    ],
    modules: [
      {
        title: b("Szybkość i system", "Speed and system"),
        lessons: [
          l("n10-01", b("Skróty, szybkie slajdy i własny system pracy", "Shortcuts, quick slides and your own workflow"), 45, 80,
            b("Najważniejsze skróty, Wstaw ponownie, Format Painter, szybkie style i porządek w plikach. Jak pracować dwa razy szybciej bez utraty jakości.", "The key shortcuts, Duplicate, Format Painter, quick styles and file order. How to work twice as fast without losing quality."), [
              lead(b(
                "Po czterdziestu lekcjach znasz narzędzia. Teraz chodzi o tempo: mniej klikania, mniej szukania, mniej powtarzania tych samych czynności. Profesjonaliści nie są szybsi, bo klikają szybciej — są szybsi, bo mają system i nie robią rzeczy drugi raz.",
                "After forty lessons you know the tools. Now it is about pace: less clicking, less searching, less repeating the same actions. Professionals are not faster because they click faster — they are faster because they have a system and never do things twice."
              )),
              h(b("Dwadzieścia skrótów, które warto znać na pamięć", "Twenty shortcuts worth knowing by heart")),
              list(
                b("<code>Ctrl + M</code> — nowy slajd. <code>Ctrl + Shift + D</code> — duplikuj slajd. <code>Ctrl + D</code> — duplikuj obiekt.", "<code>Ctrl + M</code> — new slide. <code>Ctrl + Shift + D</code> — duplicate slide. <code>Ctrl + D</code> — duplicate object."),
                b("<code>Ctrl + Shift + C / V</code> — kopiuj/wklej formatowanie. <code>Ctrl + Shift + G</code> — rozgrupuj. <code>Ctrl + G</code> — grupuj.", "<code>Ctrl + Shift + C / V</code> — copy/paste formatting. <code>Ctrl + Shift + G</code> — ungroup. <code>Ctrl + G</code> — group."),
                b("<code>Alt + F10</code> — okienko zaznaczania. <code>Ctrl + Shift + Tab</code> — przełączanie okienek (w niektórych wersjach).", "<code>Alt + F10</code> — Selection Pane. <code>Ctrl + Shift + Tab</code> — switch panes (in some versions)."),
                b("<code>F5</code> — pokaz od początku. <code>Shift + F5</code> — pokaz od bieżącego slajdu. <code>Esc</code> — powrót.", "<code>F5</code> — show from start. <code>Shift + F5</code> — show from current slide. <code>Esc</code> — back."),
                b("W pokazie: <code>B</code> — czarny ekran, <code>W</code> — biały, <code>G</code> — widok slajdów, numer + <code>Enter</code> — skok, <code>Ctrl + L</code> — laser, <code>Ctrl + P</code> — pisak.", "In a show: <code>B</code> — black screen, <code>W</code> — white, <code>G</code> — slide overview, number + <code>Enter</code> — jump, <code>Ctrl + L</code> — laser, <code>Ctrl + P</code> — pen."),
                b("<code>Ctrl + K</code> — hiperłącze. <code>Ctrl + S</code> — zapis. <code>Ctrl + Z / Y</code> — cofnij / ponów. <code>Ctrl + Shift + S</code> — Zapisz jako.", "<code>Ctrl + K</code> — hyperlink. <code>Ctrl + S</code> — save. <code>Ctrl + Z / Y</code> — undo / redo. <code>Ctrl + Shift + S</code> — Save As."),
                b("<code>Ctrl + E</code> — wyrównaj do środka (w pokazie czyści atrament). <code>Ctrl + L / R</code> — do lewej / prawej. <code>Ctrl + J</code> — justowanie.", "<code>Ctrl + E</code> — centre (in a show it clears ink). <code>Ctrl + L / R</code> — left / right. <code>Ctrl + J</code> — justify."),
                b("<code>Ctrl + Shift + &gt;</code> / <code>&lt;</code> — zwiększ/zmniejsz czcionkę. <code>Ctrl + B / I / U</code> — pogrubienie, kursywa, podkreślenie.", "<code>Ctrl + Shift + &gt;</code> / <code>&lt;</code> — increase/decrease font size. <code>Ctrl + B / I / U</code> — bold, italic, underline.")
              ),
              h(b("Szybkie techniki, które oszczędzają godziny", "Quick techniques that save hours")),
              steps(
                b("<strong>Wstaw ponownie (Duplicate)</strong> — zamiast kopiować i wklejać, użyj <code>Ctrl + D</code> na obiekcie lub <code>Ctrl + Shift + D</code> na slajdzie. Kopia pojawia się z niewielkim przesunięciem, gotowa do edycji.", "<strong>Duplicate</strong> — instead of copy-paste, use <code>Ctrl + D</code> on an object or <code>Ctrl + Shift + D</code> on a slide. The copy appears slightly offset, ready to edit."),
                b("<strong>Format Painter</strong> — kliknij dwukrotnie pędzelek, żeby kopiować formatowanie na wiele obiektów; <code>Esc</code> kończy tryb.", "<strong>Format Painter</strong> — double-click the brush to copy formatting onto many objects; <code>Esc</code> ends the mode."),
                b("<strong>Szybkie style</strong> (Narzędzia główne > Style kształtów / Style tekstu) — jednym kliknięciem nadaj obiektowi wygląd z motywu. Zamiast ręcznie ustawiać wypełnienie, obrys i czcionkę, wybierz styl i ewentualnie dopasuj jeden detal.", "<strong>Quick Styles</strong> (Home > Shape Styles / Text Styles) — apply a theme look in one click. Instead of setting fill, outline and font by hand, pick a style and tweak one detail."),
                b("<strong>Kopiowanie slajdu między prezentacjami</strong> — w widoku Sortowania zaznacz slajd, <code>Ctrl + C</code>, przełącz plik i <code>Ctrl + V</code>. Wybierz opcję wklejania „Zachowaj formatowanie źródłowe” lub „Użyj formatowania docelowego” — w zależności od tego, czy chcesz zachować wygląd, czy dopasować do nowego szablonu.", "<strong>Copying slides between decks</strong> — in Slide Sorter select the slide, <code>Ctrl + C</code>, switch files and <code>Ctrl + V</code>. Choose “Keep Source Formatting” or “Use Destination Theme” depending on whether you want the original look or to adapt to the new template."),
                b("<strong>Biblioteka slajdów</strong> — trzymaj osobny plik .pptx z gotowymi slajdami: agendą, sekcjami, wykresami, cytatami, podziękowaniem. Kopiuj z niego całe slajdy do nowych prezentacji. To Twoja prywatna wypożyczalnia gotowych rozwiązań.", "<strong>Slide library</strong> — keep a separate .pptx with ready slides: agenda, sections, charts, quotes, thank-you. Copy whole slides from it into new decks. It is your private library of ready solutions."),
                b("<strong>Ulubione i szybki dostęp</strong> — dodaj najczęściej używane polecenia do paska szybkiego dostępu (prawy przycisk > Dodaj do paska szybkiego dostępu) i naucz się 3–5 skrótów, których używasz codziennie.", "<strong>Favourites and quick access</strong> — add frequently used commands to the Quick Access Toolbar (right-click > Add to Quick Access Toolbar) and learn the 3–5 shortcuts you use daily.")
              ),
              note(b("Jeden plik, jedna odpowiedzialność", "One file, one responsibility"), b(
                "W folderze projektu trzymaj: szablon (.potx), prezentację roboczą (.pptx), bibliotekę slajdów (library.pptx), materiały źródłowe (dane, zdjęcia, wykresy) i wersje wyjściowe (PDF, MP4). Taki układ pozwala wrócić do projektu po miesiącu i od razu wiedzieć, co jest czym.",
                "In a project folder keep: the template (.potx), the working deck (.pptx), the slide library (library.pptx), source materials (data, images, charts) and output versions (PDF, MP4). This structure lets you return after a month and immediately know what is what."
              )),
              tip(b("Zasada dwóch minut", "The two-minute rule"), b(
                "Jeśli jakaś czynność zajmuje Ci mniej niż dwie minuty i będziesz ją powtarzać w każdym projekcie, zautomatyzuj ją teraz: zapisz szablon, stwórz styl, dodaj skrót, przygotuj bibliotekę. Inwestycja dwóch minut zwraca się przy trzeciej prezentacji.",
                "If a task takes less than two minutes and you will repeat it in every project, automate it now: save a template, create a style, add a shortcut, build a library. A two-minute investment pays off by the third deck."
              )),
              warn(b(
                "Szybkość nie może odbywać się kosztem jakości. Najczęstszy błąd „doświadczonych” użytkowników to kopiowanie slajdów z poprzednich prezentacji bez sprawdzenia danych, nazw klientów i źródłem. Zawsze przejrzyj skopiowany slajd: czy liczby są aktualne, czy nie ma starego logo i czy nie został fragment poprzedniej historii.",
                "Speed must never come at the cost of quality. The most common mistake of “experienced” users is copying slides from previous decks without checking data, client names and sources. Always review a copied slide: are the numbers current, is the old logo gone, is there a leftover fragment of the previous story?"
              )),
              exercise(b("Twoja biblioteka slajdów", "Your slide library"), b(
                "Zbuduj plik library.pptx z pięcioma gotowymi slajdami: agenda, slajd sekcji, slajd z cytatem, slajd z kluczową liczbą i slajd końcowy z kontaktem. Wszystkie na Twoim szablonie. Skopiuj jeden z nich do nowej prezentacji i sprawdź, czy wygląda poprawnie.",
                "Build a library.pptx with five ready slides: agenda, section, quote, key number and a closing slide with contact. All on your template. Copy one into a new deck and check that it looks right."
              ),
                b("Biblioteka ma pięć slajdów na Twoim szablonie", "The library has five slides on your template"),
                b("Slajdy dają się kopiować bez psucia formatowania", "Slides copy over without breaking formatting"),
                b("Masz zapisany szablon .potx i folder projektu", "You have a .potx template and a project folder"))
            ]),

          l("n10-02", b("Dane z Excela, Designer i Copilot bez magii", "Excel data, Designer and Copilot without magic"), 50, 85,
            b("Wykresy i tabele połączone z Excelem, szybkie formatowanie przez Designer, wspomaganie AI i kontrola jakości tego, co generuje narzędzie.", "Charts and tables linked to Excel, quick formatting with Designer, AI assistance and quality control of what the tool generates."), [
              lead(b(
                "Narzędzia wspomagane AI i gotowe układy potrafią przyspieszyć pracę, ale nie zastąpią decyzji: co ma być na slajdzie, jaka jest teza i do kogo mówisz. Traktuj je jak stażystę z dobrym okiem do designu, któremu trzeba dać brief i sprawdzić efekt.",
                "AI-assisted tools and ready layouts can speed up work, but they do not replace decisions: what belongs on the slide, what the point is and who you are talking to. Treat them like an intern with a good eye for design — brief them and check the result."
              )),
              h(b("Dane z Excela: aktualizacja bez kopiowania", "Excel data: update without copying")),
              steps(
                b("<strong>Wykres połączony:</strong> w Excelu skopiuj wykres i w PowerPointzie użyj Wklej > <strong>Zachowaj łącze do danych</strong>. Po zmianie danych w Excelu kliknij wykres prawym przyciskiem > <strong>Aktualizuj dane</strong>.", "<strong>Linked chart:</strong> in Excel copy the chart and in PowerPoint use Paste > <strong>Keep Link to Source Data</strong>. After changing data in Excel, right-click the chart > <strong>Refresh Data</strong>."),
                b("<strong>Tabela połączona:</strong> wklej przez Wklej specjalnie > Wklej łącze, jeśli chcesz, żeby tabela aktualizowała się z arkusza. Pamiętaj, że formatowanie może się zmienić przy odświeżeniu.", "<strong>Linked table:</strong> paste via Paste Special > Paste Link if the table should update from the sheet. Note that formatting may change on refresh."),
                b("<strong>Wykres natywny z danymi z Excela:</strong> wstaw wykres w PowerPointzie, a w arkuszu danych (otwieranym przez Edytuj dane) wklej zakres z Excela. Wykres pozostaje natywny i edytowalny, a dane nie są połączone — trzeba je odświeżać ręcznie.", "<strong>Native chart with Excel data:</strong> insert a chart in PowerPoint and in the data sheet (Edit Data) paste the range from Excel. The chart stays native and editable, but data is not linked — refresh it manually."),
                b("<strong>Bezpieczeństwo:</strong> trzymaj plik źródłowy w tym samym folderze co prezentacja lub w chmurze. W dniu pokazu miej wykres „na sztywno” jako obraz — na wypadek, gdyby link się zerwał.", "<strong>Safety:</strong> keep the source file in the same folder as the deck or in the cloud. On show day keep a frozen picture of the chart — in case the link breaks.")
              ),
              h(b("Designer i Pomysły na projekt", "Designer and Design Ideas")),
              list(
                b("<strong>Designer</strong> (Projekt > Designer) proponuje układy na podstawie treści slajdu: zdjęcia, ikony, wykresy, listy. Działa najlepiej, gdy slajd ma już sensowny tytuł i treść — nie wymyśli historii za Ciebie.", "<strong>Designer</strong> (Design > Designer) suggests layouts based on slide content: photos, icons, charts, lists. It works best when the slide already has a meaningful title and content — it will not invent the story for you."),
                b("<strong>Pomysły na projekt</strong> (Design Ideas) — kliknij, gdy chcesz zobaczyć warianty. Wybierz ten, który pasuje do szablonu, a potem dopracuj ręcznie: wyrównanie, kolory, typografia.", "<strong>Design Ideas</strong> — click when you want to see variants. Pick one that fits the template, then refine by hand: alignment, colours, typography."),
                b("<strong>Ograniczenia:</strong> Designer może proponować elementy spoza Twojej palety, ozdobniki niezgodne z marką albo zdjęcia z biblioteki, których nie chcesz używać. Zawsze sprawdź, czy propozycja jest zgodna z szablonem i czy nie wprowadza przypadkowych treści.", "<strong>Limits:</strong> Designer may suggest elements outside your palette, ornaments off-brand or stock photos you would rather not use. Always check whether the suggestion fits the template and does not introduce accidental content."),
                b("<strong>Kiedy wyłączyć:</strong> przy pracy z restrykcyjnym szablonem korporacyjnym Designer bywa bardziej przeszkodą niż pomocą. Możesz go wyłączyć w Plik > Opcje > Ogólne.", "<strong>When to turn it off:</strong> with a strict corporate template Designer can be more of an obstacle than a help. You can disable it in File > Options > General.")
              ),
              h(b("Copilot i generowanie treści: zasady", "Copilot and content generation: rules")),
              list(
                b("<strong>Brief zamiast ogólnego polecenia.</strong> „Zrób prezentację o sprzedaży” da slajdy o niczym. „Przygotuj 6 slajdów dla zarządu: wyniki Q3, trzy przyczyny wzrostu, ryzyko na Q4, jedna rekomendacja” da materiał do pracy.", "<strong>A brief instead of a generic prompt.</strong> “Make a presentation about sales” produces slides about nothing. “Prepare 6 slides for the board: Q3 results, three growth drivers, Q4 risk, one recommendation” gives you something to work with."),
                b("<strong>Dane wchodzą, jakość wychodzi.</strong> Copilot opiera się na plikach, do których ma dostęp. Jeśli wskażesz mu właściwy arkusz i dokumenty, dostaniesz konkret; jeśli nie — dostaniesz ogólniki. Nigdy nie wklejaj danych poufnych do narzędzi, których organizacja nie zatwierdziła.", "<strong>Data in, quality out.</strong> Copilot relies on the files it can access. Point it at the right spreadsheet and documents and you get specifics; otherwise you get generalities. Never paste confidential data into tools your organisation has not approved."),
                b("<strong>Zawsze weryfikuj.</strong> Sprawdź liczby, nazwy, cytaty i źródła. Narzędzie potrafi „dopowiedzieć” szczegół, którego nie ma w danych. Twoja reputacja zależy od tego, co powiesz na scenie, nie od tego, co wygeneruje model.", "<strong>Always verify.</strong> Check numbers, names, quotes and sources. The tool can “fill in” a detail that is not in the data. Your reputation depends on what you say on stage, not on what the model generates."),
                b("<strong>Styl zostaje Twój.</strong> Poproś o strukturę, szkic, warianty tytułów, podsumowanie — a potem przepisz to swoim językiem. Prezentacja brzmi wiarygodnie tylko wtedy, gdy brzmi jak Ty.", "<strong>The style stays yours.</strong> Ask for structure, an outline, title variants, a summary — then rewrite it in your own voice. A deck sounds credible only when it sounds like you.")
              ),
              note(b("AI nie zastępuje myślenia o odbiorcy", "AI does not replace thinking about the audience"), b(
                "Największą wartość w prezentacji tworzy decyzja: co pominąć. Narzędzie tego nie zrobi, bo nie zna Twojego rozmówcy, historii firmy ani napięć w zespole. Używaj AI do porządkowania i szkicowania, a decyzje o treści zostaw sobie.",
                "The greatest value in a presentation comes from deciding what to leave out. A tool cannot do that because it does not know your audience, company history or team tensions. Use AI for structuring and sketching, and keep content decisions to yourself."
              )),
              tip(b("Porównaj dwie wersje", "Compare two versions"), b(
                "Gdy masz już slajd, poproś narzędzie o alternatywną wersję tytułu lub układu, a potem porównaj obie w widoku Sortowania. Często wygrywa wersja prostsza — mniej elementów, mocniejszy tytuł, jedna myśl. AI bywa dobrym lustrem, ale decyzję podejmujesz Ty.",
                "When a slide exists, ask the tool for an alternative title or layout and compare both in Slide Sorter. The simpler version often wins — fewer elements, stronger title, one idea. AI is a good mirror, but the decision is yours."
              )),
              warn(b(
                "Nie publikuj wygenerowanych obrazów, wykresów ani tekstów bez sprawdzenia praw i faktów. Modele potrafią tworzyć nieistniejące dane, błędne cytaty i obrazy z artefaktami. W materiałach zewnętrznych zawsze podawaj źródła i sprawdź, czy masz prawo użyć danego obrazu lub fragmentu.",
                "Do not publish generated images, charts or text without checking rights and facts. Models can produce non-existent data, wrong quotes and images with artefacts. In external materials always cite sources and confirm you have the right to use each image or excerpt."
              )),
              exercise(b("Slajd z danymi połączonymi z Excelem", "A slide with Excel-linked data"), b(
                "Przygotuj w Excelu prostą tabelę z pięcioma kategoriami i wartościami. Wstaw w PowerPointzie wykres połączony z danymi (Zachowaj łącze do danych), sformatuj go zgodnie z motywem, a potem zmień jedną wartość w Excelu i odśwież wykres. Na koniec poproś Designer o propozycję układu i oceń, czy jest lepsza od Twojej.",
                "Prepare a simple Excel table with five categories and values. Insert a chart in PowerPoint linked to the data (Keep Link to Source Data), format it to match the theme, then change one value in Excel and refresh the chart. Finally ask Designer for a layout suggestion and judge whether it is better than yours."
              ),
                b("Wykres aktualizuje się po zmianie danych w Excelu", "The chart updates after changing data in Excel"),
                b("Formatowanie wykresu jest zgodne z motywem", "Chart formatting matches the theme"),
                b("Odrzuciłeś lub przyjąłeś propozycję Designera świadomie", "You accepted or rejected Designer's suggestion deliberately"))
            ])
        ]
      },
      {
        title: b("Projekt końcowy", "Final project"),
        lessons: [
          l("n10-03", b("Od briefu do konspektu prezentacji", "From brief to presentation outline"), 45, 80,
            b("Jak czytać brief, zadawać pytania, budować konspekt i historię, wybierać slajdy oraz planować czas i materiały.", "How to read a brief, ask questions, build an outline and a story, choose slides and plan time and materials."), [
              lead(b(
                "Najlepsze prezentacje nie zaczynają się w PowerPoncie, tylko na kartce. Zanim otworzysz program, musisz wiedzieć: do kogo mówisz, co mają zapamiętać, co mają zrobić po prezentacji i ile masz czasu. Brief to nie formalność — to mapa, bez której slajdy są tylko ładnymi obrazkami.",
                "The best presentations do not start in PowerPoint, they start on paper. Before you open the app you must know: who you are talking to, what they should remember, what they should do afterwards and how much time you have. A brief is not paperwork — it is the map without which slides are just pretty pictures."
              )),
              h(b("Pytania, które zadaj przed pierwszym slajdem", "Questions to ask before the first slide")),
              list(
                b("<strong>Kto słucha?</strong> Jaką wiedzę ma publiczność, jakie ma obawy, co ją przekonuje: dane, historia, autorytet, koszt?", "<strong>Who is listening?</strong> What does the audience know, what are their concerns, what convinces them: data, story, authority, cost?"),
                b("<strong>Jaki jest cel?</strong> Poinformować, przekonać, sprzedać, przeszkolić, podjąć decyzję? Cel wpływa na strukturę i na to, co zostawiasz w załączniku.", "<strong>What is the goal?</strong> Inform, persuade, sell, train, decide? The goal shapes the structure and what goes into the appendix."),
                b("<strong>Jaki jest czas?</strong> 5, 15 czy 45 minut? Przy 5 minutach budujesz jedną myśl i trzy dowody; przy 45 możesz opowiedzieć historię z rozdziałami.", "<strong>How much time?</strong> 5, 15 or 45 minutes? At 5 minutes build one idea and three proofs; at 45 you can tell a story with chapters."),
                b("<strong>Jak wygląda sala?</strong> Duży ekran czy mały monitor? Czy publiczność będzie czytać slajdy, czy słuchać? Czy prezentacja będzie wysłana po spotkaniu?", "<strong>What is the room like?</strong> Large screen or small monitor? Will the audience read the slides or listen? Will the deck be sent afterwards?"),
                b("<strong>Co ma się stać po?</strong> Decyzja, kontakt, wdrożenie, przeczytanie materiałów? Ostatni slajd powinien prowadzić do tego działania.", "<strong>What should happen next?</strong> A decision, a contact, implementation, reading materials? The last slide should lead to that action.")
              ),
              h(b("Konspekt: od myśli do slajdów", "Outline: from idea to slides")),
              steps(
                b("Zapisz <strong>jedno zdanie tezy</strong>: „Chcemy, żeby zarząd zatwierdził budżet na nowy produkt, bo dane z pilotażu pokazują 30% wzrost konwersji”." , "Write <strong>one thesis sentence</strong>: “We want the board to approve the budget for the new product because pilot data shows a 30% conversion lift.”"),
                b("Zbuduj <strong>konspekt w punktach</strong> — 5 do 12 myśli, każda w jednym zdaniu. To jeszcze nie slajdy, tylko szkielet opowieści.", "Build a <strong>bullet outline</strong> — 5 to 12 ideas, each in one sentence. These are not slides yet, just the story skeleton."),
                b("Sprawdź <strong>logikę</strong>: czy każdy punkt prowadzi do następnego? Czy teza wynika z dowodów? Czy nie ma punktu, który można pominąć bez szkody?", "Check the <strong>logic</strong>: does each point lead to the next? Does the thesis follow from the evidence? Is there a point that could be cut without harm?"),
                b("Przypisz każdemu punktowi <strong>typ slajdu</strong>: tytułowy, sekcja, zdanie, liczba, wykres, tabela, cytat, porównanie, proces, podsumowanie. Wybierz układ z szablonu.", "Assign each point a <strong>slide type</strong>: title, section, statement, number, chart, table, quote, comparison, process, summary. Pick a layout from the template."),
                b("Dodaj <strong>czas</strong> do każdej sekcji. Jeśli suma przekracza limit, tnij — nie skracaj slajdów, tylko usuwaj całe fragmenty.", "Add <strong>time</strong> to each section. If the total exceeds the limit, cut — do not shorten slides, remove whole chunks."),
                b("Zapisz <strong>materiały</strong>, które będą potrzebne: dane, zdjęcia, logotypy, cytaty, źródła. Braki zamów wcześniej — nie w dniu prezentacji.", "List the <strong>materials</strong> you will need: data, photos, logos, quotes, sources. Order missing items early — not on show day.")
              ),
              note(b("Trzy historie, jedna struktura", "Three stories, one structure"), b(
                "Większość dobrych prezentacji biznesowych opiera się na jednym z trzech schematów: <strong>problem → rozwiązanie → dowód → działanie</strong>, <strong>sytuacja → komplikacja → pytanie → odpowiedź</strong> (klasyczne SCQA) albo <strong>wizja → kroki → zasoby → ryzyko</strong>. Nie musisz wymyślać nowej struktury za każdym razem — wybierz schemat i wypełnij go treścią.",
                "Most good business decks follow one of three patterns: <strong>problem → solution → proof → action</strong>, <strong>situation → complication → question → answer</strong> (classic SCQA) or <strong>vision → steps → resources → risk</strong>. You do not have to invent a new structure every time — pick a pattern and fill it with content."
              )),
              tip(b("Konspekt na jednej stronie", "A one-page outline"), b(
                "Jeśli nie potrafisz zmieścić konspektu na jednej stronie, prezentacja będzie rozproszona. Jedna strona to zwykle 7–10 punktów. Wszystko, co się nie mieści, trafia do załączników albo do rozmowy po prezentacji.",
                "If your outline does not fit on one page, the deck will be scattered. One page usually holds 7–10 points. Anything that does not fit goes into the appendix or into the conversation after the talk."
              )),
              warn(b(
                "Nie zaczynaj od szukania ładnych szablonów, zdjęć i ikon. To najczęstsza pułapka: dwie godziny na dekoracje, a potem brak czasu na przemyślenie treści. Najpierw konspekt i teza, potem struktura slajdów, na końcu wizualia. Kolejność ma znaczenie.",
                "Do not start by hunting for pretty templates, photos and icons. That is the most common trap: two hours on decoration, then no time to think about content. First outline and thesis, then slide structure, visuals last. Order matters."
              )),
              exercise(b("Brief i konspekt na jednej stronie", "A brief and a one-page outline"), b(
                "Wybierz prawdziwy temat (np. prezentacja wyników kwartalnych, oferta dla klienta, szkolenie dla zespołu). Napisz brief: odbiorca, cel, czas, sala, oczekiwane działanie. Następnie zbuduj konspekt: teza w jednym zdaniu, 7–10 punktów, typ slajdu i czas dla każdej sekcji.",
                "Pick a real topic (e.g. quarterly results, a client proposal, team training). Write the brief: audience, goal, time, room, expected action. Then build the outline: a one-sentence thesis, 7–10 points, slide type and time per section."
              ),
                b("Brief odpowiada na pięć pytań", "The brief answers the five questions"),
                b("Konspekt ma tezę i 7–10 punktów", "The outline has a thesis and 7–10 points"),
                b("Każda sekcja ma przypisany czas", "Every section has an assigned time"))
            ]),

          l("n10-04", b("Projekt ninja: premiera prezentacji", "The ninja project: premiering the deck"), 60, 90,
            b("Pełny cykl produkcyjny: budowa na szablonie, recenzja, dostępność, próba, wersje wyjściowe i premiera. Lista kontrolna mistrza.", "The full production cycle: building on the template, review, accessibility, rehearsal, output versions and premiere. A master's checklist."), [
              lead(b(
                "Masz wszystkie narzędzia: fundamenty, typografię, obiekty, wzorce, dane, media, animacje, pokaz, współpracę i automatyzację. Ostatnia lekcja to egzamin w prawdziwym życiu — zbudowanie prezentacji od briefu do premiery w jednym, uporządkowanym procesie.",
                "You have all the tools: foundations, typography, objects, masters, data, media, animations, delivery, collaboration and automation. The last lesson is the real-life exam — building a deck from brief to premiere in one ordered process."
              )),
              h(b("Proces produkcji w siedmiu krokach", "The seven-step production process")),
              steps(
                b("<strong>Brief i konspekt</strong> (lekcja n10-03). Teza, odbiorca, czas, struktura. Zatwierdź konspekt, zanim zbudujesz slajdy.", "<strong>Brief and outline</strong> (lesson n10-03). Thesis, audience, time, structure. Approve the outline before building slides."),
                b("<strong>Szablon i szkielet</strong> — otwórz swój .potx, zbuduj szkielet slajdów na układach, wpisz tytuły i treść bez ozdób. Sprawdź logikę w widoku Konspekt.", "<strong>Template and skeleton</strong> — open your .potx, build the slide skeleton on layouts, enter titles and content without decoration. Check the logic in Outline View."),
                b("<strong>Treść i dane</strong> — uzupełnij teksty, wykresy, tabele, źródła. Każdy slajd ma jedną myśl i tytuł działaniowy. Dane sprawdź dwukrotnie.", "<strong>Content and data</strong> — fill in copy, charts, tables, sources. Every slide has one idea and an action title. Double-check the data."),
                b("<strong>Wizualia i media</strong> — dodaj obrazy, ikony, tła, wideo. Wszystko z palety i w jednym stylu. Sprawdź kontrast i proporcje.", "<strong>Visuals and media</strong> — add images, icons, backgrounds, video. Everything from the palette and in one style. Check contrast and aspect ratios."),
                b("<strong>Recenzja i dostępność</strong> — poproś o uwagi, rozwiąż komentarze, uruchom Sprawdź ułatwienia dostępu, popraw alt text i kolejność odczytu.", "<strong>Review and accessibility</strong> — ask for feedback, resolve comments, run Check Accessibility, fix alt text and reading order."),
                b("<strong>Próba i poprawki</strong> — przejdź całość na głos z czasem, sprawdź przejścia, media i tryb prezentera. Wprowadź poprawki, ale nie przebudowuj struktury na ostatnią chwilę.", "<strong>Rehearsal and fixes</strong> — run the whole deck aloud with a timer, check transitions, media and Presenter View. Make fixes, but do not restructure at the last minute."),
                b("<strong>Wersje wyjściowe i premiera</strong> — .pptx, PDF, ewentualnie MP4 i materiały. Kopia na pendrive, w chmurze i w mailu. Plan awaryjny. Oddech. Prezentujesz.", "<strong>Output versions and premiere</strong> — .pptx, PDF, optionally MP4 and handouts. Copies on USB, in the cloud and in email. Fallback plan. Breathe. Present.")
              ),
              h(b("Lista kontrolna mistrza", "The master's checklist")),
              list(
                b("<strong>Struktura:</strong> teza jest jasna, sekcje mają nazwy, każdy slajd ma jedną myśl, zakończenie zawiera wezwanie do działania.", "<strong>Structure:</strong> the thesis is clear, sections are named, every slide has one idea, the ending has a call to action."),
                b("<strong>Typografia:</strong> dwa kroje, cztery rozmiary, tytuły działaniowe, treść od 18–20 pt, brak ścian tekstu.", "<strong>Typography:</strong> two typefaces, four sizes, action titles, body 18–20 pt and up, no walls of text."),
                b("<strong>Wizualia:</strong> paleta z motywu, wyrównanie do siatki, ikony z jednej rodziny, zdjęcia w proporcjach, brak clipartów.", "<strong>Visuals:</strong> theme palette, grid alignment, one icon family, photos in proportion, no clip art."),
                b("<strong>Dane:</strong> wykresy mają tytuły działaniowe, jednostki i źródła; osie nie są ucięte; tabele mają maksymalnie 6–7 kolumn.", "<strong>Data:</strong> charts have action titles, units and sources; axes are not truncated; tables have at most 6–7 columns."),
                b("<strong>Dostępność:</strong> unikalne tytuły slajdów, opisowy alt text, kontrast, kolejność odczytu, napisy do multimediów.", "<strong>Accessibility:</strong> unique slide titles, descriptive alt text, contrast, reading order, media captions."),
                b("<strong>Pokaz:</strong> tryb prezentera, sekcje, ukryte slajdy zapasowe, przetestowane media, plan awaryjny i kopia PDF.", "<strong>Delivery:</strong> Presenter View, sections, hidden backup slides, tested media, fallback plan and a PDF copy."),
                b("<strong>Pliki:</strong> źródło .pptx z notatkami, PDF do wysyłki, nazwy z datą i wersją, paczka w jednym folderze.", "<strong>Files:</strong> source .pptx with notes, PDF for sharing, date-and-version names, a pack in one folder.")
              ),
              note(b("Po premierze: retrospektywa", "After the premiere: a retrospective"), b(
                "Po każdej ważnej prezentacji zapisz trzy rzeczy: co zadziałało, co zrobiłbyś inaczej i co przeniesiesz do szablonu lub biblioteki. Pięć minut refleksji po spotkaniu jest warte więcej niż kolejny kurs — bo dotyczy Twojej rzeczywistej pracy. Wracaj do tego pliku przed następnym projektem.",
                "After every important presentation note three things: what worked, what you would do differently and what you will move into the template or library. Five minutes of reflection after the meeting is worth more than another course — because it concerns your real work. Revisit that file before the next project."
              )),
              tip(b("Ninja to spokój, nie fajerwerki", "A ninja is calm, not fireworks"), b(
                "Poziom ninja nie polega na tym, że umiesz zrobić każdy efekt. Polega na tym, że wiesz, czego nie robić: nie przeładowujesz slajdów, nie walczysz z programem na scenie, nie improwizujesz z danymi. Dobra prezentacja wygląda na łatwą — bo cała trudna praca została wykonana wcześniej.",
                "Ninja level is not about being able to do every effect. It is about knowing what not to do: not overloading slides, not fighting the app on stage, not improvising with data. A good presentation looks easy — because all the hard work happened earlier."
              )),
              warn(b(
                "Nie odkładaj recenzji, dostępności i próby na ostatni dzień. To trzy rzeczy, które zawsze ujawniają problemy: niespójny slajd, brak alt text, przejście, które nie działa, albo fragment, który brzmi świetnie w głowie, a na głos jest niezrozumiały. Zaplanuj je w kalendarzu jak spotkanie z klientem.",
                "Do not postpone review, accessibility and rehearsal to the last day. These three always reveal problems: an inconsistent slide, missing alt text, a transition that does not work or a passage that sounds great in your head and confusing out loud. Put them in the calendar like a client meeting."
              )),
              exercise(b("Projekt ninja: prezentacja od A do Z", "Ninja project: a presentation from A to Z"), b(
                "Zbuduj kompletną prezentację (8–12 slajdów) na prawdziwy temat, korzystając z własnego szablonu. Przejdź przez wszystkie siedem kroków procesu, łącznie z recenzją, audytem dostępności i próbą na czas. Przygotuj paczkę wyjściową i zapisz retrospektywę: co było łatwe, co trudne, co zmienisz w swoim systemie pracy.",
                "Build a complete presentation (8–12 slides) on a real topic using your own template. Go through all seven production steps, including review, accessibility audit and a timed rehearsal. Prepare the output pack and write a retrospective: what was easy, what was hard, what you will change in your workflow."
              ),
                b("Prezentacja ma 8–12 slajdów i własny szablon", "The deck has 8–12 slides and your own template"),
                b("Recenzja, dostępność i próba na czas są wykonane", "Review, accessibility and timed rehearsal are done"),
                b("Paczka wyjściowa zawiera .pptx, PDF i kopię zapasową", "The output pack contains .pptx, PDF and a backup"),
                b("Retrospektywa jest zapisana", "The retrospective is written down"))
            ])
        ]
      }
    ],
    project: {
      title: b("Projekt finałowy: prezentacja ninja", "Final project: the ninja presentation"),
      text: b("Zbuduj i doprowadź do premiery kompletną prezentację na prawdziwy temat — z własnym szablonem, recenzją, audytem dostępności, próbą i paczką wyjściową.", "Build and take to premiere a complete presentation on a real topic — with your own template, review, accessibility audit, rehearsal and output pack."),
      checklist: [
        b("Brief, konspekt i teza na jednej stronie", "A brief, outline and thesis on one page"),
        b("8–12 slajdów zbudowanych na własnym szablonie", "8–12 slides built on your own template"),
        b("Recenzja, komentarze rozwiązane i audyt dostępności", "Review, resolved comments and an accessibility audit"),
        b("Próba na czas, plan awaryjny i paczka .pptx + PDF", "A timed rehearsal, fallback plan and .pptx + PDF pack")
      ]
    }
  });
})();
