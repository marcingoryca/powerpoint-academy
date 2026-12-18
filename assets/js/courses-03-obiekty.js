/* SLIDE — kurs 03: Kształty, obrazy i ikony / Shapes, images and icons */
(function () {
  const { b, p, h, lead, list, steps, tip, warn, note, code, exercise, l, c } = window.WD;

  c({
    id: "obiekty",
    title: b("Kształty, obrazy i ikony", "Shapes, images and icons"),
    subtitle: b("Budowanie slajdów z obiektów: kształty, precyzyjne wyrównanie, zdjęcia, ikony SVG i tła.", "Building slides from objects: shapes, precise alignment, photos, SVG icons and backgrounds."),
    level: "basics",
    hours: 3,
    palette: ["#0f766e", "#f2b84b"],
    motif: "shapes",
    icon: "brush",
    description: b(
      "Większość nowoczesnych slajdów powstaje z prostych elementów: kilku kształtów, jednego zdjęcia i ikony. Nauczysz się wstawiać je świadomie, formatować, wyrównywać co do piksela i układać w warstwy, aby wyglądały jak zaprojektowane, a nie przypadkowo porozrzucane.",
      "Most modern slides are built from simple parts: a few shapes, one photo and an icon. You will learn to insert them deliberately, format, align them to the pixel and stack layers so they look designed rather than scattered."
    ),
    outcomes: [
      b("Rysujesz i formatujesz kształty, łączysz je i edytujesz punkty.", "You draw and format shapes, merge them and edit their points."),
      b("Wyrównujesz i rozkładasz obiekty oraz porządkujesz warstwy w okienku zaznaczania.", "You align and distribute objects and manage layers in the Selection Pane."),
      b("Przycinasz zdjęcia, kompresujesz je i dobierasz ikony oraz tło do całej prezentacji.", "You crop and compress photos and choose icons and backgrounds for the whole deck.")
    ],
    modules: [
      {
        title: b("Kształty i porządek", "Shapes and order"),
        lessons: [
          l("o3-01", b("Wstawianie i formatowanie kształtów", "Inserting and formatting shapes"), 45, 60,
            b("Od prostokąta do własnej ikony: wypełnienie, obrys, efekty, punkty edycji i scalanie kształtów.", "From a rectangle to your own icon: fill, outline, effects, edit points and merging shapes."), [
              lead(b(
                "Kształty w PowerPointcie to nie dodatek do tekstu — to podstawa nowoczesnej grafiki slajdów. Prosty prostokąt potrafi zastąpić ramkę, separator, tło cytatu albo element ikony. Klucz tkwi w tym, żeby każdy kształt miał konkretną rolę i spójny styl.",
                "Shapes in PowerPoint are not decoration for text — they are the foundation of modern slide graphics. A simple rectangle can be a frame, a divider, a quote background or part of an icon. The key is giving every shape a clear role and a consistent style."
              )),
              h(b("Kształt, pole tekstowe, ikona", "Shape, text box, icon")),
              list(
                b("<strong>Kształt</strong> (Wstaw > Kształty / Insert > Shapes) rysujesz przeciągnięciem. Z klawiszem <code>Shift</code> uzyskasz kwadrat, koło lub linię pod kątem 45°.", "<strong>Shape</strong> (Insert > Shapes) is drawn by dragging. Hold <code>Shift</code> for a square, circle or a 45° line."),
                b("<strong>Pole tekstowe</strong> to kształt z włączonym tekstem. Każdy kształt może pomieścić tekst — kliknij go dwukrotnie lub po prostu zacznij pisać po zaznaczeniu.", "<strong>A text box</strong> is a shape with text enabled. Any shape can hold text — double-click it or simply start typing when selected."),
                b("<strong>Ikona</strong> (Wstaw > Ikony / Insert > Icons, Microsoft 365) to wektor SVG. Możesz ją rozgrupować i przemalować jak kształt. Ikony z jednego zestawu mają spójną grubość linii.", "<strong>An icon</strong> (Insert > Icons in Microsoft 365) is an SVG vector. You can ungroup and recolour it like a shape. Icons from one set share a consistent stroke weight.")
              ),
              h(b("Trzy zakładki formatowania", "Three formatting controls")),
              steps(
                b("<strong>Wypełnienie kształtu (Shape Fill)</strong> — kolor, gradient, obraz lub brak. Domyślnie kształty dostają kolor akcentu z motywu; trzymaj się palety prezentacji.", "<strong>Shape Fill</strong> — solid colour, gradient, picture or none. Shapes default to a theme accent; stay within the deck palette."),
                b("<strong>Kontur kształtu (Shape Outline)</strong> — kolor, grubość, styl linii. Cienki kontur (0,75–1,5 pt) zwykle wygląda lepiej niż domyślny gruby.", "<strong>Shape Outline</strong> — colour, weight, dash style. A thin outline (0.75–1.5 pt) usually looks better than the default heavy one."),
                b("<strong>Efekty kształtu (Shape Effects)</strong> — cień, odbicie, poświata, miękka krawędź, bryła. Wybierz jeden efekt i używaj go oszczędnie; cień z domyślnymi ustawieniami bywa zbyt mocny.", "<strong>Shape Effects</strong> — shadow, reflection, glow, soft edges, bevel. Pick one effect and use it sparingly; the default shadow is often too heavy."),
                b("<strong>Kopiowanie formatu</strong> — <code>Ctrl + Shift + C</code> na wzorcu, potem <code>Ctrl + Shift + V</code> na kolejnych kształtach. Albo dwuklik na pędzelku (Format Painter).", "<strong>Copy formatting</strong> — <code>Ctrl + Shift + C</code> on the source, then <code>Ctrl + Shift + V</code> on the next shapes. Or double-click the Format Painter brush.")
              ),
              h(b("Kształty złożone: edycja punktów i scalanie", "Compound shapes: edit points and merge")),
              p(b(
                "Kształt niestandardowy możesz narysować od zrębu: prawy przycisk > <strong>Edytuj punkty</strong> (Edit Points) pozwala przesuwać wierzchołki i regulować krzywe. Gdy potrzebujesz litery, ramki lub własnej ikony, połącz kilka kształtów: zaznacz je wszystkie, a potem w Formatowaniu kształtu wybierz <strong>Scal kształty</strong> (Merge Shapes): suma, łączenie, fragment, przecięcie lub odejmowanie. Kolejność zaznaczania ma znaczenie — kształt zaznaczony jako pierwszy jest odejmowany lub przycinany.",
                "A custom shape can be drawn from scratch: right-click > <strong>Edit Points</strong> lets you move vertices and bend curves. When you need a letter, frame or custom icon, combine several shapes: select them all, then use <strong>Merge Shapes</strong> in Shape Format: Union, Combine, Fragment, Intersect or Subtract. Selection order matters — the first shape selected is subtracted from or intersected with the others."
              )),
              tip(b("Kształt zamiast ozdoby", "A shape with a job"), b(
                "Zanim dodasz kształt, dokończ zdanie: „Ten prostokąt służy do…”. Jeśli nie potrafisz go dokończyć, prawdopodobnie to zbędna ozdoba. Jeden dobrze użyty kształt — np. delikatne tło pod liczbą — działa lepiej niż pięć przypadkowych.",
                "Before adding a shape, finish the sentence: “This rectangle is there to…”. If you cannot, it is probably unnecessary decoration. One well-used shape — e.g. a subtle background behind a number — beats five random ones."
              )),
              note(b("Kolory z palety, nie z domysłu", "Colours from the palette, not guesswork"), b(
                "Kroplomierz (Eyedropper) pobiera kolor z dowolnego miejsca slajdu lub zdjęcia. Używaj go, aby dopasować kształt do koloru z logo albo zdjęcia. Jeszcze lepiej: wcześniej zdefiniuj kolory motywu i korzystaj z próbek motywu, żeby zmiana palety w całej prezentacji była jednym kliknięciem.",
                "The Eyedropper picks a colour from anywhere on the slide or a picture. Use it to match a shape to a logo or photo colour. Better still: define theme colours first and use theme swatches so recolouring the whole deck is one click."
              )),
              warn(b(
                "Domyślne kształty z efektem 3D, cieniem i grubym niebieskim obrysem wyglądają jak z 2007 roku. Wyłącz efekt cienia lub ustaw go bardzo subtelnie, zmień kolor na ten z motywu, a kontur albo usuń, albo pocień. Trzy różne style kształtów na jednym slajdzie to prawie zawsze błąd.",
                "Default shapes with 3D bevel, drop shadow and a thick blue outline look like 2007. Remove the shadow or make it very subtle, switch to a theme colour and either remove the outline or make it thin. Three different shape styles on one slide is almost always a mistake."
              )),
              exercise(b("Własna ikona z kształtów", "Your own icon from shapes"), b(
                "Zbuduj prostą ikonę (np. kopertę, ekran, wykres, dom) z trzech–pięciu kształtów. Użyj Shift przy rysowaniu, połącz kształty operacją Suma lub Odejmowanie, ustaw jeden kolor wypełnienia i brak konturu lub cienki kontur w kontrastowym kolorze. Zapisz kopię ikony w osobnym pliku .pptx jako bibliotekę.",
                "Build a simple icon (e.g. envelope, screen, chart, house) from three to five shapes. Hold Shift while drawing, combine shapes with Union or Subtract, set one fill colour and either no outline or a thin contrasting outline. Save a copy of the icon in a separate .pptx as your library."
              ),
                b("Ikona jest zbudowana z co najmniej trzech kształtów", "The icon is built from at least three shapes"),
                b("Kształty zostały scalone lub starannie pogrupowane", "Shapes are merged or carefully grouped"),
                b("Kolory pochodzą z palety prezentacji", "Colours come from the presentation palette"))
            ]),

          l("o3-02", b("Wyrównanie, rozkładanie i porządek warstw", "Aligning, distributing and layer order"), 45, 65,
            b("Siatka, inteligentne linie, wyrównanie do slajdu, grupowanie oraz okienko zaznaczania zamiast walki z myszą.", "Grid, Smart Guides, align to slide, grouping and the Selection Pane instead of fighting the mouse."), [
              lead(b(
                "Profesjonalny slajd poznasz po tym, że nic na nim nie „pływa”. Krawędzie i osie są do siebie dopasowane, odstępy podobne, a obiekty leżą na sobie w zaplanowanej kolejności. To nie kwestia wprawnego oka — to kwestia korzystania z narzędzi wyrównania.",
                "You can spot a professional slide because nothing “floats”. Edges and axes line up, gaps are consistent and objects sit in a planned stacking order. It is not a matter of a trained eye — it is a matter of using alignment tools."
              )),
              h(b("Najpierw siatka i prowadnice", "Grid and guides first")),
              list(
                b("Widok > Pokaż (View > Show): włącz <strong>linijki</strong>, <strong>linie siatki</strong> (Gridlines) i <strong>prowadnice</strong> (Guides). Domyślnie prowadnice przecinają środek slajdu; możesz je przeciągać z linijek.", "View > Show: enable <strong>Ruler</strong>, <strong>Gridlines</strong> and <strong>Guides</strong>. By default, guides cross the slide centre; drag more from the rulers."),
                b("<strong>Inteligentne linie pomocnicze</strong> (Smart Guides) pokazują się podczas przeciągania i podpowiadają krawędzie oraz środki innych obiektów. Trzymaj <code>Alt</code>, aby chwilowo wyłączyć przyciąganie, gdy potrzebujesz mikroruchu.", "<strong>Smart Guides</strong> appear while dragging and suggest edges and centres of other objects. Hold <code>Alt</code> to temporarily disable snapping when you need a micro-move."),
                b("<strong>Ustawienia siatki</strong> (Grid Settings) pozwalają ustawić odstęp i „Przyciągaj obiekty do siatki”. Wybierz gęstość dopasowaną do skali: np. 0,25 cm dla precyzji lub większy krok dla szybkości.", "<strong>Grid Settings</strong> let you set spacing and “Snap objects to grid”. Pick a density for your scale: e.g. 0.1 in for precision or a larger step for speed.")
              ),
              h(b("Wyrównaj i rozłóż — cztery przyciski, które robią różnicę", "Align and distribute — four buttons that make the difference")),
              steps(
                b("Zaznacz obiekty (Shift + klik lub ramka). Aby wyrównać do slajdu, w opcjach <strong>Wyrównaj</strong> (Arrange > Align) zaznacz <strong>Wyrównaj do slajdu</strong> (Align to Slide).", "Select objects (Shift+click or drag a marquee). To align to the slide, in <strong>Arrange > Align</strong> tick <strong>Align to Slide</strong>."),
                b("<strong>Wyrównaj do lewej / środka / prawej / góry / dołu</strong> — ustawia krawędź lub oś wszystkich zaznaczonych obiektów względem siebie lub slajdu.", "<strong>Align Left / Center / Right / Top / Bottom</strong> — snaps the edge or axis of all selected objects to each other or to the slide."),
                b("<strong>Rozłóż w poziomie / pionie</strong> (Distribute Horizontally / Vertically) — wyrównuje odstępy między co najmniej trzema obiektami. Dwa obiekty najpierw wyrównaj, potem użyj rozłożenia na trzech.", "<strong>Distribute Horizontally / Vertically</strong> — evens the gaps between at least three objects. With two objects, align first, then distribute with a third."),
                b("<strong>Grupuj</strong> (<code>Ctrl + G</code>) i <strong>rozgrupuj</strong> (<code>Ctrl + Shift + G</code>), aby przenosić zestaw obiektów jako całość. Grupa może być też zaznaczana wewnątrz — kliknij ponownie, aby edytować pojedynczy element.", "<strong>Group</strong> (<code>Ctrl + G</code>) and <strong>ungroup</strong> (<code>Ctrl + Shift + G</code>) to move a set of objects as one. You can also edit inside a group — click again to select a single element.")
              ),
              h(b("Kolejność warstw i okienko zaznaczania", "Layer order and the Selection Pane")),
              p(b(
                "Gdy obiekty nachodzą na siebie, górny zasłania dolny. Kolejność zmienisz przez Narzędzia główne > Rozmieść (Home > Arrange): <strong>Przenieś do przodu</strong>, <strong>Przenieś do tyłu</strong>, <strong>Przenieś na wierzch</strong>, <strong>Przenieś na spód</strong>. Największą kontrolę daje <strong>Okienko zaznaczania</strong> (<code>Alt + F10</code>): pokazuje listę wszystkich obiektów na slajdzie, pozwala zmieniać nazwy, ukrywać (ikona oka) i zmieniać kolejność przeciąganiem. To samo narzędzie jest niezastąpione przy animacjach Morph i dostępności.",
                "When objects overlap, the upper one hides the lower one. Change order in Home > Arrange: <strong>Bring Forward</strong>, <strong>Send Backward</strong>, <strong>Bring to Front</strong>, <strong>Send to Back</strong>. The most control comes from the <strong>Selection Pane</strong> (<code>Alt + F10</code>): it lists every object on the slide, lets you rename them, hide them (eye icon) and reorder by dragging. The same pane is indispensable for Morph animations and accessibility."
              )),
              tip(b("Nazwij obiekty, zanim będzie ich dwadzieścia", "Name objects before there are twenty of them"), b(
                "W okienku zaznaczania nadawaj obiektom nazwy typu „Tło_tytuł”, „Ikona_krok_1”, „Strzałka_A”. Gdy wrócisz do slajdu po tygodniu albo zbudujesz Morph, od razu będziesz wiedzieć, co jest czym. Nazwy z podwójnym wykrzyknikiem (<code>!!</code>) mają specjalne znaczenie dla Morph — wrócimy do tego w kursie o animacjach.",
                "In the Selection Pane, use names like “Title_bg”, “Icon_step_1”, “Arrow_A”. When you return to the slide a week later or build a Morph, you will immediately know what is what. Names with a double exclamation mark (<code>!!</code>) have special meaning for Morph — we will revisit that in the animation course."
              )),
              warn(b(
                "Skrót <code>Ctrl + D</code> duplikuje zaznaczony obiekt (nie slajd!) i od razu przesuwa kopię. Jeśli chcesz zduplikować slajd, użyj <code>Ctrl + Shift + D</code>. Pomylenie tych skrótów to klasyk, który kończy się stosem przypadkowych prostokątów.",
                "<code>Ctrl + D</code> duplicates the selected object (not the slide!) and offsets the copy immediately. To duplicate a slide, use <code>Ctrl + Shift + D</code>. Mixing these up is a classic way to end up with a pile of accidental rectangles."
              )),
              exercise(b("Siatka pięciu ikon", "A grid of five icons"), b(
                "Przygotuj slajd z pięcioma ikonami lub kształtami w jednym rzędzie. Wyrównaj je względem środka w pionie i rozłóż równomiernie w poziomie, ustawiając równe odstępy. Zgrupuj cały rząd, a następnie użyj okienka zaznaczania, aby zmienić nazwy obiektów i sprawdzić ich kolejność.",
                "Prepare a slide with five icons or shapes in one row. Centre them vertically, distribute them evenly and set equal gaps. Group the row, then use the Selection Pane to rename the objects and inspect their order."
              ),
                b("Wszystkie obiekty mają wspólną oś poziomą", "All objects share one horizontal axis"),
                b("Odstępy między obiektami są równe", "The gaps between objects are equal"),
                b("Obiekty mają czytelne nazwy w okienku zaznaczania", "Objects have meaningful names in the Selection Pane"))
            ])
        ]
      },
      {
        title: b("Obrazy, ikony i tła", "Images, icons and backgrounds"),
        lessons: [
          l("o3-03", b("Obrazy: przycinanie, proporcje i kompresja", "Images: cropping, aspect ratio and compression"), 50, 70,
            b("Wstawianie zdjęć z dysku i biblioteki, kadrowanie bez zniekształceń, usuwanie tła i rozsądna kompresja.", "Inserting photos from disk and stock libraries, distortion-free cropping, background removal and sensible compression."), [
              lead(b(
                "Zdjęcie na slajdzie ma jedno zadanie: wzmocnić przekaz. Źle wstawione — rozciągnięte, za ciężkie albo przypadkowo przycięte — rozprasza i psuje wrażenie całej prezentacji. Na szczęście PowerPoint ma narzędzia, które pozwalają to opanować w kilka sekund.",
                "A photo on a slide has one job: strengthen the message. Poorly inserted — stretched, oversized or accidentally cropped — it distracts and undermines the whole deck. Fortunately, PowerPoint has tools to get it right in seconds."
              )),
              h(b("Skąd brać obrazy", "Where to get images")),
              list(
                b("<strong>Wstaw > Zdjęcia > To urządzenie</strong> (Insert > Pictures > This Device) — pliki z dysku. Największa kontrola nad jakością i prawami.", "<strong>Insert > Pictures > This Device</strong> — files from your disk. Most control over quality and rights."),
                b("<strong>Wstaw > Zdjęcia > Obrazy z biblioteki</strong> (Stock Images, Microsoft 365) — zdjęcia, ikony, ilustracje i naklejki na licencji pozwalającej na użycie w prezentacjach. Sprawdź warunki licencji.", "<strong>Insert > Pictures > Stock Images</strong> (Microsoft 365) — photos, icons, illustrations and stickers licensed for use in presentations. Check the licence terms."),
                b("<strong>Wstaw > Zdjęcia > Zdjęcia online</strong> (Online Pictures) — wyszukiwanie w sieci z filtrem licencji Creative Commons. Zawsze podawaj źródło, jeśli licencja tego wymaga.", "<strong>Insert > Pictures > Online Pictures</strong> — web search with a Creative Commons filter. Always credit the source when the licence requires it."),
                b("Jeśli masz własne zdjęcia, wybierz takie, które mają <strong>wolne miejsce</strong> na tekst lub mieszczą się w kadrze 16:9 bez agresywnego cięcia.", "With your own photos, choose ones that leave <strong>empty space</strong> for text or fit a 16:9 frame without aggressive cropping.")
              ),
              h(b("Proporcje i kadrowanie", "Aspect ratio and cropping")),
              steps(
                b("Zaznacz zdjęcie i przeciągnij narożniki, trzymając <code>Shift</code>, aby zachować proporcje. Nigdy nie rozciągaj zdjęcia tylko w jednej osi — twarze i koła natychmiast się zniekształcą.", "Select the image and drag a corner while holding <code>Shift</code> to keep proportions. Never stretch an image along one axis only — faces and circles distort immediately."),
                b("<strong>Przytnij</strong> (Crop) pozwala ukryć zbędne fragmenty bez zmiany pliku. Użyj czarnych uchwytów lub przycisku Przytnij > Przytnij do proporcji, np. 16:9 albo 1:1.", "<strong>Crop</strong> hides unwanted parts without altering the file. Use the black handles or Crop > Aspect Ratio, e.g. 16:9 or 1:1."),
                b("<strong>Przytnij do kształtu</strong> (Crop to Shape) wstawia zdjęcie w koło, zaokrąglony prostokąt lub własny kształt. Kadr możesz potem przesuwać wewnątrz ramki.", "<strong>Crop to Shape</strong> places a photo inside a circle, rounded rectangle or custom shape. You can then reposition the picture inside the frame."),
                b("<strong>Resetuj obraz</strong> (Reset Picture) cofa wszystkie kadrowania, korekty kolorów i efekty. Przydaje się, gdy eksperymenty poszły za daleko.", "<strong>Reset Picture</strong> undoes all cropping, colour corrections and effects. Handy when experiments went too far.")
              ),
              h(b("Obróbka bez Photoshopa", "Editing without Photoshop")),
              p(b(
                "Karta <strong>Format obrazu</strong> (Picture Format) daje kilka narzędzi, które często wystarczają: <strong>Usuń tło</strong> (Remove Background) — najpierw automatycznie, potem popraw pędzelkiem Zaznacz do zachowania / Zaznacz do usunięcia; <strong>Korekty</strong> (Corrections) — jasność, kontrast, ostrość; <strong>Kolor</strong> (Color) — nasycenie, odcień, przezroczysty kolor; <strong>Przezroczystość</strong> (Transparency) — zdjęcie jako delikatne tło pod tekstem; <strong>Efekty artystyczne</strong> (Artistic Effects) — z umiarem. Do przyciemnienia zdjęcia pod biały tekst użyj nakładki: ciemny prostokąt z przezroczystością 30–50% nad zdjęciem.",
                "The <strong>Picture Format</strong> tab offers tools that are often enough: <strong>Remove Background</strong> — automatic first, then refine with the Mark Areas to Keep / Mark Areas to Remove brush; <strong>Corrections</strong> — brightness, contrast, sharpness; <strong>Color</strong> — saturation, tone, set transparent colour; <strong>Transparency</strong> — use a photo as a subtle backdrop under text; <strong>Artistic Effects</strong> — with restraint. To darken a photo behind white text, add an overlay: a dark rectangle at 30–50% transparency above the picture."
              )),
              note(b("Kompresja obrazów", "Picture compression"), b(
                "Plik > Informacje > Kompresuj obrazy (lub Format obrazu > Kompresuj obrazy) pozwala wybrać rozdzielczość docelową. Do prezentacji wyświetlanej na ekranie zwykle wystarczy ok. 150 ppi; do druku potrzebujesz więcej (ok. 220–300 ppi). Opcja „Zastosuj tylko do tego obrazu” pozwala nie degradować zdjęć, które mają trafić na okładkę. Nazwy progów i dostępne wartości różnią się nieco między wersjami PowerPointa.",
                "File > Info > Compress Pictures (or Picture Format > Compress Pictures) lets you choose a target resolution. For on-screen decks around 150 ppi is usually enough; print needs more (roughly 220–300 ppi). “Apply only to this picture” lets you keep key hero images sharp. Threshold names and available values vary slightly between PowerPoint versions."
              )),
              tip(b("Tekst na zdjęciu? Najpierw kontrast", "Text over a photo? Contrast first"), b(
                "Nigdy nie kładź jasnego tekstu bezpośrednio na jasnym, bogatym w szczegóły zdjęciu. Najpierw sprawdź kontrast, potem użyj jednej z technik: przyciemnij zdjęcie, dodaj półprzezroczystą nakładkę, umieść tekst w osobnym polu z tłem lub przenieś go obok zdjęcia. Estetyka bez czytelności nie istnieje.",
                "Never put light text straight onto a bright, detailed photo. Check contrast first, then use one technique: darken the image, add a semi-transparent overlay, place the text on its own filled panel or move it beside the photo. Aesthetics without readability do not exist."
              )),
              warn(b(
                "Nie wklejaj zrzutów ekranu zamiast oryginalnych plików, jeśli nie musisz. Zrzut ma ograniczoną rozdzielczość, waży więcej niż się wydaje i nie da się go wyostrzyć. Poproś o plik źródłowy albo użyj eksportu z programu, w którym powstał obraz.",
                "Do not paste screenshots instead of original files unless you have to. A screenshot has limited resolution, weighs more than it looks and cannot be sharpened back. Ask for the source file or export from the app that created the graphic."
              )),
              exercise(b("Zdjęcie pod tekstem", "A photo behind text"), b(
                "Przygotuj slajd ze zdjęciem w proporcji 16:9, przyciętym do pełnego obszaru slajdu. Dodaj na nim duży tytuł i jeden krótki podtytuł. Zadbaj o kontrast: użyj nakładki lub przyciemnij zdjęcie. Na koniec skompresuj obraz do rozdzielczości ekranowej i porównaj rozmiar pliku przed i po.",
                "Prepare a slide with a 16:9 photo cropped to fill the slide. Add a large title and one short subtitle on top. Ensure contrast with an overlay or a darkened photo. Finally compress the image to screen resolution and compare the file size before and after."
              ),
                b("Zdjęcie nie jest rozciągnięte", "The photo is not stretched"),
                b("Tytuł ma kontrast co najmniej 4,5:1 względem tła", "The title has at least 4.5:1 contrast against its background"),
                b("Rozmiar pliku zmalał po kompresji", "The file size dropped after compression"))
            ]),

          l("o3-04", b("Ikony, tła i spójny język wizualny", "Icons, backgrounds and a consistent visual language"), 45, 70,
            b("Jak dobierać ikony SVG, budować tła z motywu i utrzymać jeden styl wizualny w całej prezentacji.", "How to choose SVG icons, build backgrounds from the theme and keep one visual style across the deck."), [
              lead(b(
                "Slajd wygląda dobrze nie wtedy, gdy ma dużo elementów, lecz gdy wszystkie elementy mówią tym samym językiem: mają podobną grubość linii, tę samą paletę i podobny poziom szczegółowości. Ikony i tła to najlepsze miejsce, żeby ten język zbudować.",
                "A slide looks good not when it has many elements, but when all elements speak the same language: similar stroke weight, the same palette and a similar level of detail. Icons and backgrounds are the best place to build that language."
              )),
              h(b("Ikony, które wyglądają jak z jednego zestawu", "Icons that look like one set")),
              steps(
                b("Wstaw > Ikony (Insert > Icons) w Microsoft 365. Wybierz ikonę pasującą znaczeniem, nie wyłącznie ładną.", "Insert > Icons in Microsoft 365. Pick an icon that fits the meaning, not just one that looks nice."),
                b("Ikona wstawia się jako SVG. Możesz ją rozgrupować (Ctrl + Shift + G), a potem zmienić kolor wypełnienia lub konturu. Jeśli chcesz zmienić kształt, użyj opcji <strong>Konwertuj na kształt</strong> (Convert to Shape).", "The icon is inserted as SVG. You can ungroup it (Ctrl + Shift + G) and recolour the fill or outline. To edit its geometry, use <strong>Convert to Shape</strong>."),
                b("Trzymaj jedną rodzinę ikon w całej prezentacji: ten sam styl (kontur lub wypełnienie), podobna grubość linii, ta sama paleta. Nie mieszaj ikon konturowych z kolorowymi emoji i clipartami.", "Stick to one icon family across the deck: the same style (outline or filled), similar stroke weight, the same palette. Do not mix outline icons with colour emoji and clip art."),
                b("Ikona dekoracyjna nie potrzebuje tekstu alternatywnego, jeśli jest oznaczona jako dekoracyjna. Ikona niosąca znaczenie powinna mieć alt text lub etykietę obok.", "A decorative icon needs no alt text if marked as decorative. An icon that carries meaning should have alt text or a visible label.")
              ),
              h(b("Tło slajdu: trzy czyste przepisy", "Slide background: three clean recipes")),
              list(
                b("<strong>Jednolite, z palety</strong> — Formatowanie tła (Format Background) > Wypełnienie jednolite. Wybierz kolor z motywu: jasny piaskowy, kremowy lub ciemny grafitowy do slajdów z mocnym przekazem.", "<strong>Solid, from the palette</strong> — Format Background > Solid fill. Choose a theme colour: soft sand, cream or deep charcoal for high-impact slides."),
                b("<strong>Delikatny gradient</strong> — dwa zbliżone kolory, kąt ok. 45–90° lub promieniście. Gradient ma być tłem, nie bohaterem slajdu; unikaj tęczy i mocnych przejść.", "<strong>A subtle gradient</strong> — two nearby colours at around 45–90° or radial. The gradient is scenery, not the hero; avoid rainbows and harsh transitions."),
                b("<strong>Zdjęcie z nakładką</strong> — pełnoekranowe zdjęcie + półprzezroczysty prostokąt w kolorze marki. Pamiętaj o opcji <strong>Ukryj grafiki tła</strong> (Hide Background Graphics), jeśli wzorzec ma ozdobniki, które przeszkadzają.", "<strong>A photo with an overlay</strong> — a full-bleed image plus a semi-transparent rectangle in the brand colour. Use <strong>Hide Background Graphics</strong> when the master has ornaments that get in the way.")
              ),
              note(b("Tło z motywu zamiast ręcznego", "Theme background instead of manual fills"), b(
                "Jeśli ustawiasz to samo tło na dziesięciu slajdach ręcznie, rób to we wzorcu slajdów. Zmiana w jednym miejscu zadziała wszędzie, a prezentacja pozostanie spójna także wtedy, gdy ktoś doda nowy slajd. Więcej o wzorcach znajdziesz w kursie „Slajdy mistrzowskie i szablony”.",
                "If you set the same background on ten slides by hand, move it into the Slide Master. One change updates everything, and the deck stays consistent when someone adds a new slide. More on masters in the “Slide masters and templates” course."
              )),
              tip(b("Limit kolorów: trzy plus neutralne", "Colour limit: three plus neutrals"), b(
                "W jednej prezentacji wystarczą trzy kolory akcentu (np. terakota, amber, grafit) i neutralne tła. Jeśli ikony i wykresy używają ośmiu kolorów, widz nie wie, co jest ważne. Kolor ma znaczenie: niech jeden kolor zawsze oznacza to samo — np. terakota = Twój produkt, amber = wynik, szary = tło.",
                "Three accent colours (e.g. terracotta, amber, charcoal) plus neutral backgrounds are enough for one deck. If icons and charts use eight colours, the viewer cannot tell what matters. Colour should mean something: let one colour always stand for the same thing — e.g. terracotta = your product, amber = result, grey = background."
              )),
              warn(b(
                "Nie używaj clipartów i emoji jako ikon w prezentacji biznesowej, chyba że świadomie budujesz luźny, humorystyczny ton. Emoji mają różny wygląd na różnych systemach, a cliparty z różnych źródeł nie tworzą spójnego zestawu. Wybierz prosty zestaw SVG i trzymaj się go.",
                "Avoid clip art and emoji as icons in a business deck unless you deliberately want a casual, humorous tone. Emoji render differently across systems, and clip art from different sources never forms a coherent set. Pick a simple SVG set and stick to it."
              )),
              exercise(b("Zestaw ikon i tło", "An icon set and a background"), b(
                "Zbuduj trzy slajdy w jednym stylu: slajd tytułowy z ciemnym tłem i jasnym tekstem, slajd z trzema ikonami w rzędzie oraz slajd z cytatem na delikatnym tle. Użyj maksymalnie trzech kolorów akcentu i jednej rodziny ikon. Wszystkie tła ustaw w sposób, który później przeniesiesz do wzorca.",
                "Build three slides in one style: a title slide with a dark background and light text, a slide with three icons in a row and a quote slide on a subtle background. Use at most three accent colours and one icon family. Set up every background so it can later move into the master."
              ),
                b("Trzy slajdy mają spójną paletę i typografię", "All three slides share a palette and typography"),
                b("Ikony pochodzą z jednej rodziny i mają podobną grubość linii", "Icons come from one family with similar stroke weight"),
                b("Tła nie konkurują z treścią", "Backgrounds do not compete with content"))
            ])
        ]
      }
    ],
    project: {
      title: b("Projekt kursu: slajd-infografika", "Course project: an infographic slide"),
      text: b("Zaprojektuj jeden slajd, który łączy kształty, zdjęcie i ikony w czytelną infografikę z trzema faktami.", "Design one slide that combines shapes, a photo and icons into a readable infographic with three facts."),
      checklist: [
        b("Wszystkie obiekty są wyrównane do wspólnej siatki", "All objects align to a shared grid"),
        b("Zdjęcie zachowuje proporcje i ma świadomy kadr", "The photo keeps its aspect ratio and has a deliberate crop"),
        b("Ikony i kształty używają kolorów z jednej palety", "Icons and shapes use colours from one palette"),
        b("Okienko zaznaczania ma czytelne nazwy obiektów", "The Selection Pane lists meaningful object names")
      ]
    }
  });
})();
