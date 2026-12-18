/* SLIDE — kurs 01: Fundamenty PowerPointa / PowerPoint foundations */
(function () {
  const { b, p, h, lead, list, steps, tip, warn, note, code, exercise, l, c } = window.WD;

  c({
    id: "fundamenty",
    title: b("Fundamenty PowerPointa", "PowerPoint foundations"),
    subtitle: b("Jak działa program, jak myśleć o slajdach i jak od pierwszej minuty pracować porządnie.", "How the app works, how to think in slides and how to work cleanly from minute one."),
    level: "basics",
    hours: 3,
    palette: ["#e2582b", "#f2b84b"],
    motif: "slide",
    icon: "presentation",
    description: b(
      "Model pracy z prezentacją, interfejs, układy slajdów, widoki, formaty plików i bezpieczny zapis. To fundament, na którym opierają się wszystkie kolejne kursy — również te na poziomie ninja.",
      "The presentation workflow, interface, slide layouts, views, file formats and safe saving. This is the foundation every later course builds on — including the ninja-level ones."
    ),
    outcomes: [
      b("Rozumiesz, czym jest slajd, układ, wzorzec i pokaz.", "You understand what a slide, a layout, a master and a slide show are."),
      b("Swobodnie dodajesz, duplikujesz i porządkujesz slajdy z placeholdera.", "You confidently add, duplicate and organise slides from placeholders."),
      b("Zapisujesz prezentację w odpowiednim formacie i zabezpieczasz ją przed utratą.", "You save a deck in the right format and protect it against data loss.")
    ],
    modules: [
      {
        title: b("Interfejs i pierwszy slajd", "Interface and first slide"),
        lessons: [
          l("f1-01", b("Jak działa PowerPoint i jak myśleć o slajdach", "How PowerPoint works and how to think in slides"), 45, 60,
            b("Slajd jako scena z warstwami obiektów, a nie kartka dokumentu. Trzy formaty plików i pierwszy zdrowy nawyk.", "A slide as a stage with layered objects, not a document page. Three file formats and the first good habit."), [
              lead(b(
                "PowerPoint nie jest edytorem dokumentów. To środowisko do budowania plansz, które mają coś przekazać w określonym czasie. Slajd jest sceną, a wszystko, co na nim widzisz — tekst, kształt, zdjęcie, wykres, wideo — jest osobnym obiektem ułożonym warstwami.",
                "PowerPoint is not a word processor. It is an environment for building visual boards that must communicate something within a set time. A slide is a stage, and everything you see on it — text, shape, image, chart, video — is a separate object stacked in layers."
              )),
              p(b(
                "Patrząc na prezentację, widzisz tylko wierzch stosu. Klikasz jednak nie „stronę”, lecz konkretny obiekt: pole tytułu, prostokąt, zdjęcie. Dlatego w PowerPointcie tak ważne jest zaznaczanie, kolejność warstw i wiedza, w którym miejscu drzewa obiektów właśnie pracujesz. Zanim ozdobisz slajd, zadbaj o jego szkielet.",
                "Looking at a deck, you only see the top of the stack. But you never click a “page” — you click a specific object: title box, rectangle, picture. That is why selection, layer order and knowing where you are in the object tree matter so much. Before you decorate a slide, get its skeleton right."
              )),
              h(b("Pięć pojęć, które warto rozróżniać", "Five concepts worth telling apart")),
              list(
                b("<strong>Slajd</strong> — pojedyncza plansza w pokazie. Ma kolejność i można go ukryć, ale nie „wyłączyć” z pliku.", "<strong>Slide</strong> — a single board in the deck. It has an order and can be hidden, but it is never “switched off” in the file."),
                b("<strong>Układ (Layout)</strong> — gotowy zestaw placeholderów, np. Tytuł i treść albo Dwa elementy. Wybierasz go przy dodawaniu slajdu.", "<strong>Layout</strong> — a ready-made set of placeholders, such as Title and Content or Two Content. You choose it when adding a slide."),
                b("<strong>Wzorzec slajdów (Slide Master)</strong> — źródło wyglądu wszystkich slajdów: tła, czcionki, pozycje placeholderów.", "<strong>Slide Master</strong> — the source of the deck's look: backgrounds, fonts and placeholder positions."),
                b("<strong>Notatki prelegenta</strong> — osobna strefa pod slajdem. Widzisz ją Ty, nie publiczność.", "<strong>Speaker notes</strong> — a separate area under the slide. You see it; the audience does not."),
                b("<strong>Pokaz (Slide Show)</strong> — tryb odtwarzania na pełnym ekranie. To nie jest miejsce na edycję.", "<strong>Slide Show</strong> — full-screen playback mode. It is not where you edit.")
              ),
              h(b("Trzy formaty, które warto rozróżnić", "Three formats worth knowing")),
              list(
                b("<code>.pptx</code> — edytowalna prezentacja. To domyślny format codziennej pracy.", "<code>.pptx</code> — an editable presentation. The default format for everyday work."),
                b("<code>.ppsx</code> — pokaz uruchamiany od razu po dwukliku. Przydatny na komputerze w sali, gdzie nikt nie ma edytować pliku.", "<code>.ppsx</code> — a show that launches on double-click. Handy on a venue PC where nobody should edit the file."),
                b("<code>.potx</code> — szablon. Zawiera wzorce, motywy i układy, a nie konkretną treść prezentacji.", "<code>.potx</code> — a template. It holds masters, themes and layouts rather than the actual slide content.")
              ),
              steps(
                b("Uruchom PowerPoint i wybierz <strong>Nowa prezentacja > Pusty pokaz</strong>.", "Launch PowerPoint and choose <strong>New > Blank presentation</strong>."),
                b("Zapisz plik od razu pod roboczą nazwą, np. <code>2026-03_prezentacja-klient.pptx</code>.", "Save the file immediately under a working name, e.g. <code>2026-03_client-deck.pptx</code>."),
                b("Dodaj dwa slajdy i sprawdź, jak zmieniają się placeholdery po wybraniu innego układu.", "Add two slides and see how the placeholders change when you pick another layout."),
                b("Uruchom pokaz klawiszem <code>F5</code> i wróć do edycji klawiszem <code>Esc</code>.", "Start the show with <code>F5</code> and return to editing with <code>Esc</code>.")
              ),
              tip(b("Myśl efektem, nie narzędziem", "Think outcome, not tool"), b(
                "Zanim klikniesz „Nowy slajd”, dokończ zdanie: „Po tym slajdzie odbiorca ma wiedzieć / zrobić…”. Jeśli zdanie jest zbyt długie, to znak, że potrzebujesz dwóch slajdów albo mniej treści.",
                "Before you click “New Slide”, finish this sentence: “After this slide the audience should know / do…”. If the sentence is too long, you probably need two slides — or less content."
              )),
              warn(b(
                "Slajd to nie notatnik. Wklejanie akapitów z dokumentu i czytanie ich na głos to najczęstszy powód, dla którego publiczność przestaje słuchać. Szczegóły przenoś do notatek prelegenta, a na slajdzie zostaw myśl, która prowadzi narrację.",
                "A slide is not a notebook. Pasting paragraphs from a document and reading them aloud is the fastest way to lose an audience. Move details into the speaker notes and keep the slide focused on the idea that drives the story."
              )),
              exercise(b("Trzy slajdy, które Cię przedstawiają", "Three slides that introduce you"), b(
                "Utwórz nowy plik i przygotuj trzy slajdy: kim jesteś, co robisz oraz jaki efekt chcesz osiągnąć w tej prezentacji. Na razie użyj tylko domyślnych układów i gołego tekstu — bez ozdób. Zapisz plik w formacie .pptx i uruchom pokaz.",
                "Create a new file and build three slides: who you are, what you do and what outcome you want from this presentation. For now use only default layouts and plain text — no decoration. Save as .pptx and run the show."
              ),
                b("Plik .pptx istnieje i ma poprawną nazwę", "The .pptx file exists and has a sensible name"),
                b("Każdy slajd niesie jedną myśl", "Each slide carries one idea"),
                b("Pokaz uruchamia się klawiszem F5", "The show starts with F5"))
            ]),

          l("f1-02", b("Nowy plik, slajdy, układy i placeholdery", "New file, slides, layouts and placeholders"), 45, 60,
            b("Dodawanie, duplikowanie i porządkowanie slajdów oraz świadomy wybór układu i placeholdera.", "Adding, duplicating and arranging slides, plus choosing layouts and placeholders deliberately."), [
              lead(b(
                "Większość bałaganu w prezentacjach zaczyna się w pierwszych pięciu minutach: ludzie wstawiają puste pole tekstowe, przeciągają je myszą i ręcznie ustawiają czcionkę. Jest prostszy sposób — praca na układach i placeholderach.",
                "Most messy presentations are born in the first five minutes: people insert an empty text box, drag it around and format the font by hand. There is a simpler way — working with layouts and placeholders."
              )),
              p(b(
                "Placeholder to specjalne pole należące do układu. Ma z góry określoną pozycję, rozmiar i styl, a jego zawartość możesz podmienić jednym kliknięciem. Gdy układ się zmieni, placeholder podąży za nim. Zwykłe pole tekstowe jest wolne i elastyczne, ale nie wie nic o szablonie — dlatego używaj go tylko wtedy, gdy naprawdę potrzebujesz swobody.",
                "A placeholder is a special box that belongs to a layout. Its position, size and style are predefined and you can swap its content in one click. When the layout changes, the placeholder follows. A plain text box is free and flexible but knows nothing about the template — so use it only when you genuinely need freedom."
              )),
              h(b("Slajdy: pięć operacji, które musisz mieć w palcach", "Slides: five moves you must know by heart")),
              steps(
                b("<strong>Dodaj slajd</strong> — <code>Ctrl + M</code> albo przycisk <strong>Nowy slajd</strong> na karcie Narzędzia główne. Nowy slajd dziedziczy układ poprzedniego.", "<strong>Add a slide</strong> — <code>Ctrl + M</code> or the <strong>New Slide</strong> button on the Home tab. The new slide inherits the previous layout."),
                b("<strong>Zmień układ</strong> — Narzędzia główne > Układ (Home > Layout). Wybierz układ, zanim zaczniesz pisać.", "<strong>Change the layout</strong> — Home > Layout. Pick the layout before you start typing."),
                b("<strong>Duplikuj slajd</strong> — <code>Ctrl + Shift + D</code> lub prawy przycisk na miniaturze > Duplikuj slajd. Kopia zachowuje obiekty i formatowanie.", "<strong>Duplicate a slide</strong> — <code>Ctrl + Shift + D</code> or right-click the thumbnail > Duplicate Slide. The copy keeps objects and formatting."),
                b("<strong>Zmień kolejność</strong> — przeciągnij miniaturę w lewym panelu albo użyj widoku Sortowanie slajdów (Slide Sorter).", "<strong>Reorder</strong> — drag the thumbnail in the left pane or use Slide Sorter view."),
                b("<strong>Usuń slajd</strong> — zaznacz miniaturę i naciśnij <code>Delete</code>. Nie da się tego cofnąć po zamknięciu pliku, więc najpierw pomyśl o kopii.", "<strong>Delete a slide</strong> — select the thumbnail and press <code>Delete</code>. You cannot undo it after closing the file, so make a copy first if unsure.")
              ),
              note(b("Układ można zmienić w każdej chwili", "You can change the layout at any time"), b(
                "PowerPoint dopasuje istniejące placeholdery do nowego układu. Jeśli na slajdzie masz tylko tytuł i treść, zmiana z „Tytuł i treść” na „Dwa elementy” jest bezpieczna. Obiekty wstawione ręcznie poza placeholderami zostaną tam, gdzie były.",
                "PowerPoint maps existing placeholders onto the new layout. If your slide only has a title and body, switching from “Title and Content” to “Two Content” is safe. Objects you inserted manually outside placeholders stay exactly where they were."
              )),
              tip(b("Zaczynaj od szkieletu", "Start with the skeleton"), b(
                "Zaplanuj 5–7 slajdów na papierze lub w konspekcie, zanim cokolwiek klikniesz. Wybierz układ do każdego z nich i dopiero potem wypełniaj treścią. Zmiana kolejności na etapie szkieletu kosztuje sekundy; przebudowa gotowych slajdów — kwadranse.",
                "Plan 5–7 slides on paper or in an outline before clicking anything. Choose a layout for each and only then fill in the content. Reordering the skeleton takes seconds; rebuilding finished slides takes ages."
              )),
              warn(b(
                "Nowe pole tekstowe wstawione z karty Wstaw nie jest placeholderem. Nie dziedziczy czcionek ani kolorów ze wzorca i nie pojawi się w konspekcie. Jeśli możesz użyć placeholdera, użyj placeholdera.",
                "A new text box from the Insert tab is not a placeholder. It does not inherit fonts or colours from the master and does not show up in Outline View. If you can use a placeholder, use the placeholder."
              )),
              exercise(b("Szkielet sześcioslajdowej prezentacji", "A six-slide presentation skeleton"), b(
                "Zbuduj szkielet prezentacji o wybranym temacie: slajd tytułowy, agenda, trzy slajdy merytoryczne i podsumowanie. Użyj wyłącznie układów i placeholderów. Na tym etapie nie dodawaj żadnych ozdób ani obrazów.",
                "Build the skeleton of a deck on a topic of your choice: title slide, agenda, three content slides and a summary. Use layouts and placeholders only. Do not add any decoration or images yet."
              ),
                b("Każdy slajd korzysta z układu, a nie z ręcznego pola tekstowego", "Every slide uses a layout rather than a manual text box"),
                b("Tytuły slajdów są widoczne w widoku Konspekt", "Slide titles are visible in Outline View"),
                b("Kolejność slajdów została sprawdzona w widoku Sortowanie", "The order has been checked in Slide Sorter view"))
            ])
        ]
      },
      {
        title: b("Nawigacja, widoki i zapis", "Navigation, views and saving"),
        lessons: [
          l("f1-03", b("Widoki pracy: Normalny, Konspekt, Sortowanie i nie tylko", "Working views: Normal, Outline, Slide Sorter and more"), 40, 60,
            b("Który widok do czego służy, jak szybko zmieniać perspektywę i czego nie robić w pokazie.", "Which view is for what, how to switch perspective quickly and what never to do in a show."), [
              lead(b(
                "PowerPoint pokazuje tę samą prezentację na kilka sposobów. Każdy widok odpowiada na inne pytanie: „jak wygląda ten slajd?”, „jaka jest struktura całej opowieści?”, „co powiem pod slajdem?”. Znajomość widoków to najtańsze przyspieszenie pracy.",
                "PowerPoint shows the same deck in several ways. Each view answers a different question: “what does this slide look like?”, “what is the structure of the whole story?”, “what will I say under this slide?”. Knowing the views is the cheapest speed boost you can get."
              )),
              list(
                b("<strong>Normalny (Normal)</strong> — widok codziennej pracy: miniatury po lewej, slajd w środku, notatki pod spodem. Tu budujesz większość treści.", "<strong>Normal</strong> — the everyday view: thumbnails on the left, the slide in the middle, notes underneath. Most building happens here."),
                b("<strong>Konspekt (Outline View)</strong> — tekstowa lista tytułów i treści wszystkich slajdów. Idealny do sprawdzania logiki i przenoszenia akapitów między slajdami.", "<strong>Outline View</strong> — a text list of every slide title and body. Perfect for checking narrative logic and moving paragraphs between slides."),
                b("<strong>Sortowanie slajdów (Slide Sorter)</strong> — wszystkie miniatury obok siebie. Tu oceniasz rytm, powtarzalność i kolejność; można też tworzyć sekcje.", "<strong>Slide Sorter</strong> — all thumbnails side by side. Use it to judge rhythm, repetition and order; you can also create sections here."),
                b("<strong>Strona notatek (Notes Page)</strong> — slajd i notatki na jednej stronie. Przydaje się przed drukiem materiałów dla siebie.", "<strong>Notes Page</strong> — the slide and your notes on one page. Useful before printing a speaker handout."),
                b("<strong>Widok czytania (Reading View)</strong> — podgląd w oknie, z możliwością przechodzenia slajdów, ale bez pełnoekranowego pokazu.", "<strong>Reading View</strong> — an in-window preview with slide navigation, without going full screen."),
                b("<strong>Pokaz slajdów (Slide Show)</strong> — pełny ekran dla publiczności. <code>F5</code> startuje od początku, <code>Shift + F5</code> od bieżącego slajdu, <code>Esc</code> kończy.", "<strong>Slide Show</strong> — full screen for the audience. <code>F5</code> starts from the beginning, <code>Shift + F5</code> from the current slide, <code>Esc</code> exits.")
              ),
              h(b("Skróty, które zmieniają perspektywę", "Shortcuts that change your perspective")),
              steps(
                b("<strong>Konspekt:</strong> Widok > Konspekt (View > Outline View). Kliknij poziom listy, aby zwijać i rozwijać sekcje.", "<strong>Outline:</strong> View > Outline View. Click a list level to collapse and expand sections."),
                b("<strong>Sortowanie:</strong> Widok > Sortowanie slajdów (View > Slide Sorter). Powiększ suwakiem, jeśli miniaturek jest dużo.", "<strong>Slide Sorter:</strong> View > Slide Sorter. Use the zoom slider when there are many thumbnails."),
                b("<strong>Dopasowanie slajdu do okna:</strong> na karcie Widok wybierz Dopasuj slajd do bieżącego okna (Fit Slide to Current Window).", "<strong>Fit the slide to the window:</strong> on the View tab choose Fit Slide to Current Window."),
                b("<strong>Powrót do Normalnego:</strong> Widok > Normalny (View > Normal).", "<strong>Back to Normal:</strong> View > Normal.")
              ),
              note(b("Konspekt czyta tylko placeholdery", "Outline reads placeholders only"), b(
                "Jeśli w widoku Konspekt widzisz puste miejsca tam, gdzie na slajdzie jest tekst, to znak, że tekst siedzi w ręcznie wstawionym polu tekstowym. Warto zamienić je na placeholdery — przynajmniej w tytułach i głównej treści.",
                "If Outline View shows gaps where a slide clearly has text, that text lives in a manually inserted text box. Consider moving it into placeholders — at least for titles and main body content."
              )),
              tip(b("Dwa razy w tygodniu spójrz z lotu ptaka", "Look from above twice a week"), b(
                "W widoku Sortowania slajdów szybko zobaczysz, że pięć slajdów pod rząd ma ten sam układ, a jeden jest przeładowany. Rytm prezentacji to naprzemienność: zdanie, obraz, liczba, pytanie, podsumowanie.",
                "Slide Sorter quickly reveals five slides in a row with the same layout and one overloaded outlier. Presentation rhythm is alternation: statement, image, number, question, summary."
              )),
              warn(b(
                "Nie edytuj treści w trybie pokazu. Kliknięcie prawym przyciskiem w pokazie służy do nawigacji i sterowania, nie do poprawiania literówek. Po zakończeniu pokazu wróć do widoku Normalnego.",
                "Do not edit content in Slide Show mode. Right-clicking during a show is for navigation and control, not fixing typos. Return to Normal view after the show."
              )),
              exercise(b("Objazd po widokach", "A tour of the views"), b(
                "Otwórz swoją prezentację i wykonaj trzydziestosekundowy obchód: Konspekt (sprawdź logikę), Sortowanie (oceń rytm), Normalny (popraw jeden tytuł), Notes Page (dopisz jedno zdanie notatki), Reading View (przejrzyj całość), na końcu F5 i Esc.",
                "Open your deck and take a thirty-second tour: Outline (check logic), Slide Sorter (judge rhythm), Normal (fix one title), Notes Page (add one sentence of notes), Reading View (review the flow), and finally F5 and Esc."
              ),
                b("W Konspekcie widzisz wszystkie tytuły", "All titles are visible in Outline View"),
                b("W Sortowaniu oceniłeś rytm slajdów", "You judged slide rhythm in Slide Sorter"),
                b("Wiesz, czym różni się Reading View od Slide Show", "You can explain how Reading View differs from Slide Show"))
            ]),

          l("f1-04", b("Zapis, formaty i bezpieczna praca", "Saving, formats and safe working"), 40, 65,
            b("AutoSave, historia wersji, formaty wymiany i nawyki, które ratują prezentację w dniu wystąpienia.", "AutoSave, version history, exchange formats and habits that save a presentation on show day."), [
              lead(b(
                "Prezentacja, która istnieje tylko na jednym komputerze i bez kopii, nie jest gotowa. Dobra wiadomość: bezpieczeństwo danych w PowerPointcie to kilka prostych nawyków, a nie skomplikowana infrastruktura.",
                "A presentation that exists on one computer with no backup is not finished. The good news: data safety in PowerPoint comes down to a few simple habits, not complex infrastructure."
              )),
              h(b("Formaty plików: kiedy który", "File formats: when to use which")),
              list(
                b("<code>.pptx</code> — pełna edycja, multimedia, animacje, wzorce. Format roboczy i główny.", "<code>.pptx</code> — full editing, media, animations, masters. The main working format."),
                b("<code>.ppsx</code> — pokaz uruchamiany od razu. Dobre, gdy plik ma być tylko odtworzony.", "<code>.ppsx</code> — a show that starts immediately. Good when the file should only be played."),
                b("<code>.potx</code> — szablon z układami i motywem. Omówimy go w kursie o wzorcach.", "<code>.potx</code> — a template with layouts and a theme. Covered in the masters course."),
                b("<code>.pdf</code> — wersja do czytania i awaryjnego pokazu. Nie zawiera animacji ani edytowalnych obiektów.", "<code>.pdf</code> — a reading and emergency-show version. It has no animations or editable objects."),
                b("<code>.mp4</code> — nagranie pokazu z narracją i przejściami. Omówimy je w kursie o mediach.", "<code>.mp4</code> — a recording of the show with narration and transitions. Covered in the media course.")
              ),
              h(b("Trzy poziomy zabezpieczenia", "Three levels of protection")),
              steps(
                b("<strong>Zapisuj często</strong> — <code>Ctrl + S</code> to odruch, nie czynność. PowerPoint ma też odzyskiwanie po awarii, ale nie po cichym zamknięciu bez zapisu.", "<strong>Save often</strong> — <code>Ctrl + S</code> should be a reflex, not a task. PowerPoint can recover after a crash, but not after closing without saving."),
                b("<strong>Włącz AutoSave</strong>, jeśli plik jest na OneDrive lub SharePoint. Wtedy każda zmiana trafia do chmury i powstaje historia wersji (Plik > Historia wersji).", "<strong>Turn on AutoSave</strong> when the file lives on OneDrive or SharePoint. Every change goes to the cloud and Version History is kept (File > History)."),
                b("<strong>Rób kopie etapowe</strong> — przed dużym przebudowaniem slajdów wybierz Plik > Zapisz jako i dodaj do nazwy datę oraz słowo <code>backup</code>. Albo użyj opcji Zapisz kopię.", "<strong>Make milestone copies</strong> — before a big rebuild, use File > Save As and add a date and the word <code>backup</code> to the name. Or use Save a Copy."),
                b("<strong>Sprawdź zgodność</strong> — Plik > Informacje > Sprawdź, czy nie ma problemów (Inspect Presentation) oraz Sprawdź zgodność (Check Compatibility), jeśli plik trafi do starszego PowerPointa.", "<strong>Check compatibility</strong> — File > Info > Inspect Presentation and Check Compatibility when the file will open in an older PowerPoint.")
              ),
              note(b("Czcionki w pliku", "Fonts in the file"), b(
                "Opcja Plik > Opcje > Zapisywanie > Osadź czcionki w pliku (Embed fonts in the file) pozwala zabrać ze sobą niestandardowe fonty. Działa najlepiej z fontami, które wolno osadzać; niektóre licencje na to nie pozwalają. I tak zawsze miej pod ręką wersję PDF.",
                "File > Options > Save > Embed fonts in the file lets you carry non-standard fonts with the deck. It works best with fonts whose licences allow embedding; some do not. Still, always keep a PDF fallback at hand."
              )),
              tip(b("Nazwa pliku to część porządku", "A file name is part of the workflow"), b(
                "Ustal jeden schemat, np. <code>RRRR-MM_temat_wersja.pptx</code>. Unikniesz plików „final”, „final2” i „final_poprawiony”. Wersjonowanie w nazwie lub w historii chmury oszczędza Ci wstydu w dniu prezentacji.",
                "Pick one scheme, e.g. <code>YYYY-MM_topic_version.pptx</code>. You will avoid “final”, “final2” and “final_fixed”. Versioning in the name or in cloud history saves you embarrassment on show day."
              )),
              warn(b(
                "PDF nie jest kopią zapasową prezentacji. To eksport „na sztywno” — nie odzyskasz z niego animacji, notatek ani edytowalnych wykresów. Trzymaj źródłowy plik .pptx i osobno eksportuj PDF.",
                "A PDF is not a backup of the presentation. It is a flat export — you cannot recover animations, notes or editable charts from it. Keep the source .pptx and export the PDF separately."
              )),
              exercise(b("Kopia ratunkowa", "The emergency kit"), b(
                "Przygotuj dla swojej prezentacji komplet: plik .pptx z nazwą zgodną z konwencją, kopię etapową z datą, eksport PDF oraz plik .ppsx. Wszystkie trzy wersje zapisz w jednym folderze i sprawdź, czy PDF otwiera się na telefonie.",
                "Prepare a complete kit for your deck: a .pptx with a convention-based name, a dated milestone copy, a PDF export and a .ppsx file. Keep all versions in one folder and check that the PDF opens on your phone."
              ),
                b("Masz plik .pptx, kopię, PDF i .ppsx", "You have the .pptx, a backup copy, a PDF and a .ppsx"),
                b("Nazwy plików są spójne i zawierają datę", "File names are consistent and dated"),
                b("PDF otwiera się na innym urządzeniu", "The PDF opens on another device"))
            ])
        ]
      }
    ],
    project: {
      title: b("Projekt kursu: miniprezentacja 6 slajdów", "Course project: a 6-slide mini deck"),
      text: b("Zbuduj od zera szkielet prezentacji na wybrany temat, korzystając wyłącznie z układów, placeholderów i uporządkowanego zapisu.", "Build a deck skeleton from scratch on a topic of your choice using only layouts, placeholders and disciplined saving."),
      checklist: [
        b("6 slajdów zbudowanych na układach, bez ręcznych pól tekstowych", "6 slides built on layouts, with no manual text boxes"),
        b("Tytuły widoczne w widoku Konspekt", "Titles visible in Outline View"),
        b("Kolejność sprawdzona w widoku Sortowania", "Order verified in Slide Sorter"),
        b("Komplet plików: .pptx, kopia, PDF i .ppsx", "File kit: .pptx, backup, PDF and .ppsx")
      ]
    }
  });
})();
