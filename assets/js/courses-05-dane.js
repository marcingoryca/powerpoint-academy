/* SLIDE — kurs 05: Wykresy, tabele i dane / Charts, tables and data */
(function () {
  const { b, p, h, lead, list, steps, tip, warn, note, code, exercise, l, c } = window.WD;

  c({
    id: "dane",
    title: b("Wykresy, tabele i dane", "Charts, tables and data"),
    subtitle: b("Jak pokazać liczby, żeby odbiorca od razu zrozumiał, co z nich wynika — bez czytania komórek.", "How to show numbers so the audience instantly sees what they mean — without reading cells."),
    level: "mid",
    hours: 3,
    palette: ["#0e7490", "#e2582b"],
    motif: "data",
    icon: "chart",
    description: b(
      "Wykresy, tabele i SmartArt to najczęstsze slajdy w prezentacjach biznesowych i najczęstsze miejsce, gdzie dane zamieniają się w nieczytelny szum. Nauczysz się dobierać typ wykresu do historii, formatować osie i etykiety, upraszczać tabele oraz łączyć PowerPointa z Excelem.",
      "Charts, tables and SmartArt are the most common slides in business decks and the most common place where data turns into unreadable noise. You will learn to match chart types to the story, format axes and labels, simplify tables and connect PowerPoint with Excel."
    ),
    outcomes: [
      b("Dobierasz typ wykresu do pytania, na które ma odpowiedzieć.", "You match the chart type to the question it must answer."),
      b("Formatujesz wykresy pod konkretny przekaz: tytuł, etykiety, kolory, oś.", "You format charts for a specific message: title, labels, colours, axis."),
      b("Budujesz czytelne tabele i diagramy oraz aktualizujesz dane z Excela.", "You build readable tables and diagrams and update data from Excel.")
    ],
    modules: [
      {
        title: b("Wykresy", "Charts"),
        lessons: [
          l("d5-01", b("Dobór wykresu do historii", "Choosing the right chart for the story"), 40, 65,
            b("Słupki, linie, koło, wykres punktowy, kaskada, kombi — kiedy każdy z nich pomaga, a kiedy wprowadza w błąd.", "Columns, lines, pie, scatter, waterfall, combo — when each helps and when it misleads."), [
              lead(b(
                "Wykres nie jest ozdobą slajdu ani „obrazkiem danych”. To zdanie wypowiedziane liczbami. Zanim wybierzesz typ wykresu, ustal pytanie: czy chcesz porównać kategorie, pokazać zmianę w czasie, udział w całości, związek między zmiennymi, a może kumulację wpływów?",
                "A chart is not slide decoration or a “picture of data”. It is a sentence spoken in numbers. Before choosing a chart type, fix the question: do you want to compare categories, show change over time, a share of a whole, a relationship between variables, or an accumulation of effects?"
              )),
              h(b("Typ wykresu według pytania", "Chart type by question")),
              list(
                b("<strong>Porównanie kategorii — wykres kolumnowy (Clustered Column)</strong> lub słupkowy (Bar), gdy nazwy kategorii są długie. Sortuj kategorie malejąco, chyba że kolejność ma znaczenie sama w sobie (np. miesiące).", "<strong>Comparing categories — Clustered Column</strong> or Bar when category names are long. Sort categories descending unless order matters by itself (e.g. months)."),
                b("<strong>Zmiana w czasie — wykres liniowy (Line)</strong> lub warstwowy (Area). Linia pokazuje trendy lepiej niż słupki, gdy punktów jest dużo.", "<strong>Change over time — Line</strong> or Area. A line shows trends better than columns when there are many points."),
                b("<strong>Udział w całości — wykres kołowy (Pie) lub pierścieniowy (Doughnut)</strong>, ale tylko dla 2–5 segmentów, które wyraźnie różnią się wielkością. Jeśli segmentów jest więcej, użyj słupkowego.", "<strong>Share of a whole — Pie or Doughnut</strong>, but only for 2–5 segments with clearly different sizes. With more segments, use a bar chart."),
                b("<strong>Związek dwóch zmiennych — wykres punktowy (Scatter)</strong> lub bąbelkowy, gdy chcesz pokazać korelację, skupiska i odstające punkty.", "<strong>Relationship between two variables — Scatter</strong> or Bubble when showing correlation, clusters and outliers."),
                b("<strong>Kumulacja wpływów — wykres kaskadowy (Waterfall)</strong>. Pokazuje, jak z wartości początkowej robi się końcowa — idealny do budżetu, wyniku finansowego i zmian liczby klientów.", "<strong>Accumulating effects — Waterfall</strong>. Shows how a starting value becomes the end value — perfect for budgets, financial results and customer count changes."),
                b("<strong>Dwie skale — wykres kombi (Combo)</strong> ze zmienną osią pomocniczą, np. przychód w słupkach i marża w linii. Ogranicz do dwóch serii, żeby nie zrobić z wykresu plątaniny.", "<strong>Two scales — Combo</strong> with a secondary axis, e.g. revenue in columns and margin as a line. Limit it to two series so the chart does not become a tangle.")
              ),
              h(b("Wykres odpowiedzi na jedno pytanie", "A chart that answers one question")),
              steps(
                b("Zapisz na notatce pytanie, na które wykres ma odpowiedzieć, np. „Który region rósł najszybciej w 2025 roku?”.", "Write down the question the chart must answer, e.g. “Which region grew fastest in 2025?”."),
                b("Wybierz typ wykresu z tabeli powyżej, a potem ogranicz dane do serii, które są potrzebne do odpowiedzi. Reszta idzie do załącznika albo innego slajdu.", "Pick the chart type from the table above, then limit data to the series needed for the answer. The rest goes to an appendix or another slide."),
                b("Nadaj wykresowi <strong>tytuł działaniowy</strong> (Narzędzia wykresu > Dodaj element wykresu > Tytuł wykresu) — np. „Region Północ rósł 2× szybciej niż średnia”.", "Give the chart an <strong>action title</strong> (Chart Design > Add Chart Element > Chart Title) — e.g. “North grew 2× faster than average”."),
                b("Wstaw wykres przez <strong>Wstaw > Wykres</strong> (Insert > Chart) albo przez ikonę wykresu w placeholderze treści; dane wpisz w otwartym arkuszu lub wklej z Excela.", "Insert it via <strong>Insert > Chart</strong> or the chart icon in a content placeholder; enter data in the sheet that opens or paste from Excel."),
                b("Usuń zbędne elementy: legendę, jeśli są dwie serie i etykiety bezpośrednie; linie siatki, jeśli nie pomagają; oś, jeśli wartości są podpisane na słupkach.", "Remove what is not needed: the legend if two series are directly labelled; gridlines if they do not help; the axis if values are labelled on the bars.")
              ),
              note(b("Wykres w stylu marki", "A chart in brand style"), b(
                "Zamiast zmieniać każdy słupek osobno, użyj karty <strong>Projekt wykresu > Zmień kolory</strong> (Chart Design > Change Colors), aby wybrać paletę monochromatyczną lub z motywu. Wtedy kolory pochodzą z Twojego motywu i zmieniają się razem z nim. Jeden słupek możesz wyróżnić ręcznie, jeśli ma nieść główną myśl.",
                "Instead of recolouring each bar separately, use <strong>Chart Design > Change Colors</strong> to pick a monochrome or theme palette. Then colours come from your theme and change with it. You may highlight one bar manually if it carries the main point."
              )),
              tip(b("Pięć sekund test", "The five-second test"), b(
                "Pokaż wykres koledze na pięć sekund i zapytaj, co z niego wynika. Jeśli odpowiedź nie zgadza się z Twoim tytułem, wykres wymaga uproszczenia — mniej serii, mocniejszy kontrast najważniejszej, większe etykiety. Jeśli kolega nic nie zapamiętał, to znak, że wykres mówi zbyt wiele naraz.",
                "Show the chart to a colleague for five seconds and ask what it says. If the answer does not match your title, simplify: fewer series, stronger contrast on the key one, bigger labels. If they remember nothing, the chart is trying to say too much at once."
              )),
              warn(b(
                "Nie oszukuj osi! Ucięta oś Y (np. start od 90 zamiast 0) na wykresie słupkowym wyolbrzymia różnice. Na wykresie liniowym niezerowy start bywa dopuszczalny, ale zaznacz to wyraźnie. Wykres kołowy z sumą poniżej lub powyżej 100%, brak etykiet jednostek i 3D — to najczęstsze grzechy, które podkopują zaufanie do prezentacji.",
                "Do not cheat the axis! A truncated Y-axis (e.g. starting at 90 instead of 0) exaggerates differences in a column chart. On a line chart a non-zero start can be acceptable, but label it clearly. Pie charts that do not sum to 100%, missing units and 3D are the most common sins that erode trust in the deck."
              )),
              exercise(b("Trzy wykresy, jedna historia", "Three charts, one story"), b(
                "Weź zestaw danych z ostatniego kwartału (możesz użyć własnych lub wymyślonych). Zbuduj trzy wykresy: kolumnowy porównujący kategorie (posortowany), liniowy pokazujący trend w czasie i kołowy z maksymalnie czterema segmentami. Każdemu nadaj tytuł działaniowy i opisz w notatkach, jakie pytanie odpowiada.",
                "Take last quarter's data (your own or made-up). Build three charts: a sorted column chart comparing categories, a line chart showing a trend over time and a pie chart with at most four segments. Give each an action title and write in the notes which question it answers."
              ),
                b("Każdy wykres ma tytuł działaniowy", "Every chart has an action title"),
                b("Wykres kołowy ma maksymalnie cztery segmenty", "The pie chart has at most four segments"),
                b("Oś wykresu kolumnowego zaczyna się od zera", "The column chart axis starts at zero"))
            ]),

          l("d5-02", b("Formatowanie wykresu pod przekaz", "Formatting a chart for the message"), 45, 70,
            b("Elementy wykresu, etykiety danych, osie, serie, kolory i typografia. Jak z domyślnego wykresu zrobić wykres z marki.", "Chart elements, data labels, axes, series, colours and typography. Turning a default chart into an on-brand chart."), [
              lead(b(
                "Domyślny wykres PowerPonta wygląda poprawnie i bezbarwnie: szara siatka, legenda w rogu, małe etykiety, siedem kolorów z tęczy. Formatowanie wykresu to nie kosmetyka — to usuwanie szumu i podkreślanie tego, co najważniejsze.",
                "A default PowerPoint chart looks correct and colourless: grey grid, legend in a corner, tiny labels, seven rainbow colours. Formatting a chart is not cosmetics — it is removing noise and amplifying what matters."
              )),
              h(b("Elementy wykresu — co włączyć, co wyłączyć", "Chart elements — what to keep, what to drop")),
              list(
                b("<strong>Tytuł wykresu</strong> — zawsze, jako zdanie z myślą przewodnią. Nie powtarzaj nazwy osi ani nazwy serii.", "<strong>Chart title</strong> — always, as a sentence with the key point. Do not repeat the axis or series name."),
                b("<strong>Etykiety danych</strong> (Data Labels) — włączaj, gdy wartości mają znaczenie. Wykres kolumnowy z dziesięcioma słupkami i etykietami na każdym staje się jednak nieczytelny — wtedy podpisz tylko najważniejsze.", "<strong>Data labels</strong> — turn on when values matter. A column chart with ten bars and a label on each gets noisy — then label only the key ones."),
                b("<strong>Legenda</strong> — potrzebna przy kilku seriach. Przy jednej serii usuń ją i umieść jednostkę w tytule lub podtytule. Przy dwóch seriach rozważ etykiety bezpośrednie zamiast legendy.", "<strong>Legend</strong> — needed with several series. With one series remove it and put the unit in the title or subtitle. With two series consider direct labels instead of a legend."),
                b("<strong>Osie i linie siatki</strong> — oś wartości zwykle wystarcza, a linie siatki możesz rozjaśnić lub wyłączyć. Oś kategorii z długimi nazwami obróć o 45° albo zamień wykres na poziomy (słupkowy).", "<strong>Axes and gridlines</strong> — the value axis is usually enough, and you can lighten or remove gridlines. Rotate a crowded category axis 45° or switch to a horizontal bar chart."),
                b("<strong>Linia trendu i słupki błędów</strong> — dodawaj tylko wtedy, gdy naprawdę coś wniosą. Linia trendu na trzech punktach to pseudonauka.", "<strong>Trendline and error bars</strong> — add only when they genuinely add information. A trendline on three points is pseudo-science.")
              ),
              h(b("Szybki proces formatowania", "A quick formatting workflow")),
              steps(
                b("Kliknij wykres i użyj przycisku <strong>+</strong> obok niego (Elementy wykresu) albo karty <strong>Projekt wykresu > Dodaj element wykresu</strong>, żeby włączyć lub wyłączyć elementy.", "Click the chart and use the <strong>+</strong> button next to it (Chart Elements) or <strong>Chart Design > Add Chart Element</strong> to toggle elements."),
                b("<strong>Zmień kolory</strong> (Change Colors) na paletę monochromatyczną lub z motywu. Jeden słupek wyróżnij kolorem akcentu: kliknij go dwukrotnie, aż zaznaczy się tylko on, i ustaw wypełnienie.", "<strong>Change Colors</strong> to a monochrome or theme palette. Highlight one bar with the accent colour: click it twice until only that bar is selected, then set its fill."),
                b("<strong>Dostosuj czcionkę</strong> całego wykresu: wybierz wykres (nie pojedynczy element) i ustaw czcionkę z motywu oraz minimalny rozmiar 14–16 pt dla etykiet i 12–14 pt dla osi.", "<strong>Set fonts</strong> for the whole chart: select the chart (not one element) and apply the theme font with a minimum of 14–16 pt for labels and 12–14 pt for axes."),
                b("<strong>Etykiety danych:</strong> prawy przycisk na serii > Dodaj etykiety danych, potem formatowanie etykiet: pozycja, separator, format liczb (np. liczba całkowita, procent, waluta) i czcionka.", "<strong>Data labels:</strong> right-click a series > Add Data Labels, then format labels: position, separator, number format (integer, percentage, currency) and font."),
                b("<strong>Oś:</strong> prawy przycisk na osi > Formatuj oś. Ustaw minimalną wartość na 0, maksymalną dopasowaną do danych, a jednostki (tysiące, miliony) pokaż w etykiecie osi jednostki.", "<strong>Axis:</strong> right-click the axis > Format Axis. Set the minimum to 0, the maximum to fit the data, and show units (thousands, millions) in the axis title."),
                b("<strong>Wyrównanie i rozmiar:</strong> przeciągnij wykres do siatki i ustaw proporcje ok. 16:9 lub 4:3. Nie zostawiaj domyślnego rozmiaru wciśniętego w środek slajdu.", "<strong>Position and size:</strong> snap the chart to your grid with roughly 16:9 or 4:3 proportions. Do not leave it at the default size floating in the middle of the slide.")
              ),
              note(b("Formatowanie wykresu z Excela", "Formatting an Excel chart"), b(
                "Jeśli wklejasz wykres z Excela (Wklej > opcje wklejania > Zachowaj formatowanie źródłowe lub Użyj formatowania motywu), wybierz drugą opcję, gdy chcesz, żeby wykres dostosował się do wyglądu prezentacji. Pamiętaj, że wykres wklejony jako obraz przestaje być edytowalny — używaj go tylko wtedy, gdy świadomie chcesz zamrozić wygląd.",
                "If you paste a chart from Excel (Paste > Keep Source Formatting or Use Destination Theme), choose the second option when you want the chart to adopt the deck's look. Remember a chart pasted as a picture is no longer editable — use it only when you deliberately want to freeze the appearance."
              )),
              tip(b("Mniej elementów = mocniejszy przekaz", "Fewer elements = stronger message"), b(
                "Zanim zostawisz siatkę, legendę i wszystkie etykiety, zapytaj o każdy element: „Czy bez tego odbiorca zrozumie mniej?”. Jeśli nie, wyłącz go. Wykres bez zbędnych linii wygląda nowocześniej i czyta się szybciej, zwłaszcza na projektorze.",
                "Before keeping gridlines, legend and every label, ask about each element: “Would the audience understand less without it?”. If not, turn it off. A chart without clutter looks more modern and reads faster, especially on a projector."
              )),
              warn(b(
                "Kolor w wykresie musi mieć znaczenie. Nie używaj czerwieni i zieleni jako jedynych rozróżniaków serii (daltonizm), nie zmieniaj kolorów serii między slajdami tej samej prezentacji i nie ustawiaj siedmiu nasyconych barw obok siebie. Najlepszy schemat: szare tło dla kontekstu, jeden kolor akcentu dla bohatera i drugi, stonowany, dla porównania.",
                "Colour on a chart must mean something. Never use red and green as the only way to tell series apart (colour blindness), do not change series colours between slides of the same deck and do not place seven saturated hues side by side. Best scheme: grey for context, one accent for the hero and a second muted tone for comparison."
              )),
              exercise(b("Wykres z marki", "An on-brand chart"), b(
                "Weź jeden wykres z poprzedniej lekcji i sformatuj go od zera: tytuł działaniowy, paleta z motywu, jeden wyróżniony słupek, etykiety danych tylko na najważniejszych wartościach, czcionki 14 pt i większe, wyłączona legenda i rozjaśniona siatka. Zapisz kopię przed i po i porównaj w widoku Sortowania.",
                "Take one chart from the previous lesson and format it from scratch: action title, theme palette, one highlighted bar, data labels only on key values, fonts 14 pt and up, legend removed and gridlines lightened. Save before and after copies and compare in Slide Sorter."
              ),
                b("Wykres używa tylko kolorów z palety prezentacji", "The chart uses only colours from the deck palette"),
                b("Etykiety i osie są czytelne z drugiego końca sali", "Labels and axes are legible from the back of the room"),
                b("Każdy widoczny element ma uzasadnienie", "Every visible element has a reason to be there"))
            ])
        ]
      },
      {
        title: b("Tabele, diagramy i dane", "Tables, diagrams and data"),
        lessons: [
          l("d5-03", b("Tabele, które się czyta", "Tables that people actually read"), 40, 65,
            b("Kiedy tabela zamiast wykresu, jak ją uprościć, sformatować nagłówki, pasy i kolumny oraz jak wklejać dane z Excela.", "When a table beats a chart, how to simplify it, format headers, bands and columns, and paste data from Excel."), [
              lead(b(
                "Tabela jest najlepsza wtedy, gdy odbiorca musi porównać konkretne wartości parami lub sprawdzić dokładne liczby. Wykres pokazuje kształt i trend; tabela — precyzję. Problem w tym, że wklejony z Excela arkusz na slajdzie zwykle jest za mały, za gęsty i pełen siatek.",
                "A table works best when the audience needs to compare exact values or look up specific numbers. A chart shows shape and trend; a table gives precision. The problem is that a spreadsheet pasted onto a slide is usually too small, too dense and full of gridlines."
              )),
              h(b("Zasady czytelnej tabeli na slajdzie", "Rules for a readable slide table")),
              list(
                b("<strong>Maksymalnie 5–7 kolumn i 6–8 wierszy.</strong> Więcej danych to materiał na załącznik albo kilka slajdów. Jeśli tabela ma 30 wierszy, nikt jej nie przeczyta z ekranu.", "<strong>At most 5–7 columns and 6–8 rows.</strong> More data belongs in an appendix or several slides. Nobody reads a 30-row table from the screen."),
                b("<strong>Jasny nagłówek, bez ciężkich siatek.</strong> Wystarczy delikatna linia pod nagłówkiem i ewentualnie pasy co drugi wiersz (Band Row w stylach tabel).", "<strong>Clean header, no heavy grid.</strong> A thin line under the header and optional alternating bands (Band Row in table styles) are enough."),
                b("<strong>Liczby do prawej, tekst do lewej.</strong> Wyrównaj liczby do prawej strony i po przecinku, żeby dały się porównywać wzrokiem. Nagłówki kolumn liczbowych też do prawej.", "<strong>Numbers right, text left.</strong> Right-align numbers and align decimals so they can be compared at a glance. Numeric column headers go right too."),
                b("<strong>Jednostki i format liczb</strong> — zapisuj raz, w nagłówku (np. „Przychód (mln zł)”) lub w tytule, a nie w każdej komórce. Skracaj liczby: 1,24 mln zamiast 1 240 000.", "<strong>Units and number format</strong> — write them once, in the header (e.g. “Revenue (€m)”) or title, not in every cell. Shorten numbers: 1.24m instead of 1,240,000."),
                b("<strong>Wyróżnij to, co ważne</strong> — jeden wiersz kolorem akcentu, jedna kolumna pogrubieniem, wartości powyżej progu kolorem. Bez tęczy.", "<strong>Highlight what matters</strong> — one row in the accent colour, one column in bold, values above a threshold in colour. No rainbows."),
                b("<strong>Podpis i źródło</strong> — dodaj pod tabelą małą linijkę: skąd dane, za jaki okres, na kiedy.", "<strong>Caption and source</strong> — add a small line under the table: where the data comes from, for which period, as of when.")
              ),
              h(b("Praca z tabelą w PowerPointze", "Working with a table in PowerPoint")),
              steps(
                b("<strong>Wstaw > Tabela</strong> (Insert > Table) albo ikona tabeli w placeholderze treści. Zaznacz liczbę kolumn i wierszy; możesz też narysować tabelę pędzelkiem.", "<strong>Insert > Table</strong> or the table icon in a content placeholder. Pick the number of columns and rows; you can also draw it with the brush."),
                b("<strong>Wklej dane z Excela</strong> (Ctrl + V) i od razu wybierz opcję wklejania „Użyj formatowania docelowego”, jeśli chcesz uniknąć kolorów i obramowań z arkusza. Potem sformatuj tabelę stylami.", "<strong>Paste data from Excel</strong> (Ctrl + V) and immediately pick “Use Destination Styles” to avoid the spreadsheet's colours and borders. Then format the table with styles."),
                b("<strong>Styl tabeli</strong> (Projekt tabeli > Style tabel): wybierz minimalistyczny styl z pasami lub bez, zaznacz/odznacz wiersz nagłówka, wiersz sumy, pierwsza/ostatnia kolumna. Wyłącz pionowe siatki w Narzędzia tabeli > Obramowania.", "<strong>Table style</strong> (Table Design > Table Styles): choose a minimal style with or without bands, tick/untick Header Row, Total Row, First/Last Column. Turn off vertical borders in Table Design > Borders."),
                b("<strong>Rozmiar czcionki</strong> — w tabeli na slajdzie 16–20 pt dla treści, 18–22 pt dla nagłówków (zależnie od liczby wierszy). Zmniejsz liczbę wierszy, zamiast zmniejszać czcionkę poniżej 14 pt.", "<strong>Font size</strong> — 16–20 pt for body cells and 18–22 pt for headers on a slide (depending on rows). Cut rows instead of shrinking fonts below 14 pt."),
                b("<strong>Wiersze i kolumny</strong> — dodawaj i usuwaj przez prawy przycisk lub kartę Układ tabeli. Zmieniaj szerokość kolumn przeciąganiem krawędzi w nagłówku, wysokość wierszy — przez Format kształtu > Rozmiar.", "<strong>Rows and columns</strong> — add and remove via right-click or the Table Layout tab. Change column width by dragging header borders and row height via Format Shape > Size."),
                b("<strong>Merguj i dziel komórki</strong> tylko wtedy, gdy tabela ma wyraźne sekcje. Scalona komórka w środku danych utrudnia kopiowanie i czytanie z czytnikiem ekranu.", "<strong>Merge and split cells</strong> only when the table has clear sections. A merged cell inside data makes copying and screen-reader reading harder.")
              ),
              note(b("Tabela jako wykres słupkowy w komórkach", "A table as a bar chart in cells"), b(
                "Prostą alternatywą dla wykresu jest dodanie do kolumny z liczbami paska danych (Narzędzia główne > Formatowanie warunkowe > Paski danych / Home > Conditional Formatting > Data Bars). Wtedy tabela od razu pokazuje proporcje, a nie tylko liczby — świetne do rankingów i porównań kategorii.",
                "A simple alternative to a chart is adding data bars to a numeric column (Home > Conditional Formatting > Data Bars). The table then shows proportions at a glance, not just numbers — great for rankings and category comparisons."
              )),
              tip(b("Slajd z jedną liczbą", "The single-number slide"), b(
                "Jeśli w tabeli jest jedna liczba, która ma zapadać w pamięć, wyciągnij ją na slajd jako bohatera: ogromna liczba (80–140 pt), krótki opis, kontekst porównawczy i źródło. Tabela zostaje wtedy w notatkach albo w załączniku. Publiczność zapamiętuje jedną liczbę lepiej niż dwanaście.",
                "If one number in a table must stick in memory, pull it out as the slide's hero: a huge number (80–140 pt), a short caption, comparative context and a source. The table then moves to the notes or appendix. Audiences remember one number better than twelve."
              )),
              warn(b(
                "Nie wklejaj tabeli jako obrazka, jeśli ma być edytowalna lub aktualizowana. Obrazek z Excela jest nieczytelny na projektorze, nie da się w nim poprawić literówki i wygląda obco wśród natywnych slajdów. Wyjątek: złożone arkusze analityczne, które świadomie pokazujesz jako „zrzut” i opisujesz w notatkach.",
                "Do not paste a table as a picture if it must stay editable or updatable. An Excel screenshot is blurry on a projector, you cannot fix a typo and it looks foreign among native slides. Exception: complex analytical sheets you deliberately present as a snapshot and explain in the notes."
              )),
              exercise(b("Z arkusza na slajd", "From spreadsheet to slide"), b(
                "Wybierz tabelę z 15–30 wierszami (np. wyniki sprzedaży) i przenieś ją na slajd tak, aby była czytelna: zostaw maksymalnie 6 kolumn i 7 wierszy, posortuj dane, ustaw liczby do prawej, dodaj jednostkę w nagłówku, włącz delikatne pasy i wyróżnij jeden wiersz kolorem akcentu. Dodaj podpis ze źródłem.",
                "Pick a table with 15–30 rows (e.g. sales results) and move it onto a slide so it reads well: keep at most 6 columns and 7 rows, sort the data, right-align numbers, add units in headers, enable subtle bands and highlight one row with the accent colour. Add a source caption."
              ),
                b("Tabela ma maksymalnie 6 kolumn i 7 wierszy", "The table has at most 6 columns and 7 rows"),
                b("Liczby są wyrównane do prawej i mają jednostkę w nagłówku", "Numbers are right-aligned with units in the header"),
                b("Tabela ma podpis ze źródłem", "The table has a source caption"))
            ]),

          l("d5-04", b("SmartArt, diagramy i aktualizacja z Excela", "SmartArt, diagrams and updating from Excel"), 45, 70,
            b("Kiedy diagram zamiast tekstu, jak korzystać ze SmartArt bez schematu z 2010 roku, jak rysować własne schematy i podłączać dane z Excela.", "When a diagram beats text, how to use SmartArt without the 2010 look, how to draw your own diagrams and connect data from Excel."), [
              lead(b(
                "Nie każda treść jest listą. Proces, struktura organizacyjna, cykl, macierz albo piramida domagają się diagramu — bo pokazują relacje, których lista punktowana nie odda. SmartArt daje gotowe szablony, ale prawdziwą wartość mają proste diagramy budowane z kształtów i połączeń.",
                "Not all content is a list. A process, org structure, cycle, matrix or pyramid calls for a diagram because it shows relationships a bullet list cannot. SmartArt offers ready templates, but the real value lies in simple diagrams built from shapes and connectors."
              )),
              h(b("SmartArt: kiedy tak, a kiedy nie", "SmartArt: when yes, when no")),
              list(
                b("<strong>Lista procesów</strong> — wybierz „Proces podstawowy” lub „Proces ze strzałkami” (Proces). Pamiętaj, że kroki powinny być krótkie: 2–5 słów, maksymalnie 5–6 kroków.", "<strong>Process list</strong> — choose “Basic Process” or “Arrow Process” (Process). Keep steps short: 2–5 words, at most 5–6 steps."),
                b("<strong>Hierarchia</strong> — „Hierarchia organizacyjna” sprawdzi się do struktury zespołu lub kategorii. Nie buduj z niego całej prezentacji — jedna hierarchia na slajd.", "<strong>Hierarchy</strong> — “Organization Chart” works for team structure or categories. Do not build the whole deck from it — one hierarchy per slide."),
                b("<strong>Cykl</strong> — „Cykl podstawowy” dla pętli: planuj, rób, sprawdzaj, działaj. Pięć i więcej elementów w cyklu robi się ciasne.", "<strong>Cycle</strong> — “Basic Cycle” for loops: plan, do, check, act. Five or more items in a cycle get cramped."),
                b("<strong>Relacje i macierze</strong> — „Równowaga”, „Macierz”, „Wachlarz”. Uważaj na tekst w małych polach — w SmartArt łatwo o przycięte wyrazy.", "<strong>Relationships and matrices</strong> — “Balance”, “Matrix”, “Divergence”. Watch text in small boxes — SmartArt clips words easily."),
                b("<strong>Kiedy zrezygnować ze SmartArt:</strong> gdy potrzebujesz pełnej kontroli nad wyglądem (własna siatka, ikony, zdjęcia) albo gdy domyślny wygląd jest zbyt „korporacyjny”. Wtedy lepiej zbudować diagram z kształtów i linii.", "<strong>When to skip SmartArt:</strong> when you need full visual control (your own grid, icons, images) or the default look is too “corporate”. Then build the diagram from shapes and lines instead.")
              ),
              h(b("SmartArt bez wstydu: trzy szybkie poprawki", "SmartArt without shame: three quick fixes")),
              steps(
                b("Zaznacz SmartArt i zmień kolory na <strong>Kolorowe 1</strong> lub własną paletę z motywu, zamiast domyślnej tęczy. Jeśli nie ma pasującej palety, rozgrupuj SmartArt (Ctrl + Shift + G) i przemaluj kształty ręcznie.", "Select the SmartArt and switch colours to <strong>Colored 1</strong> or a theme palette instead of the default rainbow. If no palette fits, ungroup the SmartArt (Ctrl + Shift + G) and recolour shapes manually."),
                b("Wyłącz efekt 3D i cienie (Format kształtu > Efekty > brak), zmniejsz zaokrąglenia i ustaw jednolitą czcionkę z motywu. Opcje SmartArt > Zmień kolory i Style SmartArt pozwalają to zrobić hurtowo dla całego diagramu.", "Remove 3D and shadows (Format Shape > Effects > none), reduce corner rounding and set the theme font. SmartArt Design > Change Colors and SmartArt Styles let you do it for the whole diagram."),
                b("Dodaj ikony obok lub w miejsce części tekstu i wyrównaj diagram do siatki slajdu. Pamiętaj, że SmartArt to grupa kształtów — możesz wejść do środka i edytować pojedyncze elementy.", "Add icons next to or instead of some text and align the diagram to the slide grid. Remember SmartArt is a group of shapes — you can step inside and edit individual pieces.")
              ),
              p(b(
                "Własny diagram procesu buduje się prosto: narysuj 3–5 prostokątów lub okręgów o równych rozmiarach, ustaw je w rzędzie i wyrównaj, dodaj strzałki (Wstaw > Kształty > Strzałka) albo <strong>połączenia</strong> (Insert > Shapes > Connector), które przyklejają się do kształtów i podążają za nimi przy przesuwaniu. Podpisz każdy krok krótko, a szczegóły zostaw w notatkach.",
                "A custom process diagram is easy: draw 3–5 equal-sized rectangles or circles, line them up and distribute them, then add arrows (Insert > Shapes > Arrow) or <strong>connectors</strong> that glue to shapes and follow them when you move things. Label each step briefly and keep details in the notes."
              )),
              note(b("Wykres i tabela połączone z Excelem", "Charts and tables linked to Excel"), b(
                "Gdy wklejasz wykres z Excela przez <strong>Wklej > Zachowaj łącze do danych</strong> (Paste > Keep Link to Source Data), w PowerPointie pojawi się połączenie do pliku źródłowego. Po zmianie danych w Excelu wykres można odświeżyć: prawy przycisk > Aktualizuj dane (Refresh Data) albo Narzędzia wykresu > Odśwież dane. Tabelę też można wkleić z łączem (Wklej specjalnie > Łącze). Pamiętaj, że plik źródłowy musi być dostępny — w przeciwnym razie wykres pokaże ostatnie znane dane lub poprosi o lokalizację pliku.",
                "When you paste an Excel chart via <strong>Paste > Keep Link to Source Data</strong>, PowerPoint stores a link to the source file. After changing data in Excel refresh the chart: right-click > Refresh Data, or Chart Design > Refresh Data. Tables can be pasted with a link too (Paste Special > Paste Link). Remember the source file must be reachable — otherwise the chart shows the last known data or asks for the file location."
              )),
              tip(b("Animuj proces krok po kroku", "Reveal a process step by step"), b(
                "Diagram procesu mówi najlepiej, gdy pojawia się wraz z Twoją opowieścią. Zaznacz poszczególne kształty (nie całą grupę) i ustaw animację Wejście > Pojawianie się (Appear) lub Wyłanianie (Fade) z opcją „Po poprzednim” (After Previous) albo „Po kliknięciu” (On Click). Wtedy uwaga publiczności idzie dokładnie za Twoim głosem.",
                "A process diagram speaks best when it appears with your story. Select individual shapes (not the whole group) and apply an Entrance > Appear or Fade animation with After Previous or On Click. The audience's attention then follows your voice exactly."
              )),
              warn(b(
                "Jeśli po wklejeniu z Excela okno „Łącza” pokazuje błąd albo wykres się nie aktualizuje, najczęściej problemem jest przeniesiony plik źródłowy lub brak uprawnień do folderu. W dniu prezentacji miej pod ręką wersję wykresu „na sztywno” (obraz albo wykres bez łącza) — linki danych są świetne w biurze, a ryzykowne na scenie.",
                "If after pasting from Excel the Links dialog shows an error or the chart will not refresh, the usual culprit is a moved source file or missing folder permissions. On show day keep a frozen version of the chart (a picture or an unlinked chart) at hand — data links are great in the office and risky on stage."
              )),
              exercise(b("Diagram procesu z ikonami", "A process diagram with icons"), b(
                "Zaprojektuj slajd z czterokrokowym procesem (np. „Jak przebiega wdrożenie: analiza → konfiguracja → szkolenie → start”). Zbuduj diagram z kształtów, dodaj ikony i połączenia, ustaw paletę z motywu i dodaj animację pojawiania się krok po kroku. Obok przygotuj drugą wersję tego samego procesu w SmartArt i oceń, która czyta się lepiej.",
                "Design a slide with a four-step process (e.g. “How onboarding works: analysis → setup → training → launch”). Build the diagram from shapes, add icons and connectors, apply the theme palette and animate it step by step. Next to it, make the same process in SmartArt and judge which reads better."
              ),
                b("Diagram ma wyrównane kształty i czytelne połączenia", "The diagram has aligned shapes and clear connectors"),
                b("Każdy krok ma krótką etykietę i ikonę", "Each step has a short label and an icon"),
                b("Animacja prowadzi wzrok krok po kroku", "The animation guides the eye step by step"))
            ])
        ]
      }
    ],
    project: {
      title: b("Projekt kursu: slajd danych, który broni się sam", "Course project: a data slide that defends itself"),
      text: b("Zbuduj jeden slajd z danymi (wykres + kluczowa liczba lub tabela) tak, aby odbiorca w pięć sekund wiedział, co z nich wynika, i potrafił wskazać źródło.", "Build one data slide (chart + key number or table) so the audience sees in five seconds what it means and can trace the source."),
      checklist: [
        b("Typ wykresu lub tabeli pasuje do pytania", "The chart or table type fits the question"),
        b("Tytuł slajdu i wykresu mówi, co z danych wynika", "Slide and chart titles state the takeaway"),
        b("Paleta i typografia pochodzą z motywu", "Palette and typography come from the theme"),
        b("Źródło i jednostki są podpisane", "Source and units are labelled")
      ]
    }
  });
})();
