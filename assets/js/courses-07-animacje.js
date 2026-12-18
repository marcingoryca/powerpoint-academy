/* SLIDE — kurs 07: Animacje, przejścia i Morph / Animations, transitions and Morph */
(function () {
  const { b, p, h, lead, list, steps, tip, warn, note, code, exercise, l, c } = window.WD;

  c({
    id: "animacje",
    title: b("Animacje, przejścia i Morph", "Animations, transitions and Morph"),
    subtitle: b("Ruch, który prowadzi wzrok i opowiada historię: panel animacji, czasy, przejścia i płynne przekształcenia Morph.", "Motion that guides the eye and tells a story: the Animation Pane, timing, transitions and smooth Morph transformations."),
    level: "advanced",
    hours: 3,
    palette: ["#b91c1c", "#f59e0b"],
    motif: "motion",
    icon: "wand",
    description: b(
      "Animacje w PowerPointcie mają złą reputację, bo większość ludzi używa ich jak fajerwerków. Nauczysz się używać ich jak reżyser: pojawiaj treść we właściwym momencie, prowadź wzrok, buduj płynne przejścia Morph i wiesz, kiedy ruch jest zbędny. Wszystko z myślą o czytelności i dostępności.",
      "Animations in PowerPoint have a bad reputation because most people use them like fireworks. You will learn to use them like a director: reveal content at the right moment, guide the eye, build smooth Morph transitions and know when motion is unnecessary. All with readability and accessibility in mind."
    ),
    outcomes: [
      b("Ustawiasz animacje wejścia, wyróżnienia i wyjścia oraz czasy w panelu animacji.", "You set entrance, emphasis and exit animations and timing in the Animation Pane."),
      b("Budujesz przejścia slajdów, w tym płynne przekształcenia Morph z nazwanymi obiektami.", "You build slide transitions, including smooth Morph transformations with named objects."),
      b("Używasz ruchu świadomie: prowadzi wzrok, nie rozprasza i respektuje ustawienia dostępności.", "You use motion deliberately: it guides the eye, does not distract and respects accessibility settings.")
    ],
    modules: [
      {
        title: b("Animacje i przejścia", "Animations and transitions"),
        lessons: [
          l("a7-01", b("Animacje: rodzaje, panel i czasy", "Animations: types, pane and timing"), 50, 75,
            b("Wejście, wyróżnienie, wyjście i ścieżki ruchu. Jak używać panelu animacji, opcji startu i opóźnień oraz jak nie zamienić slajdu w cyrk.", "Entrance, emphasis, exit and motion paths. How to use the Animation Pane, start options and delays — and how not to turn a slide into a circus."), [
              lead(b(
                "Animacja to zmiana w czasie: coś pojawia się, podkreśla się, porusza albo znika. W prezentacji służy trzem celom: buduje kolejność odbioru, ukrywa to, co jeszcze nie jest potrzebne, i pokazuje zmianę lub relację. Jeśli animacja nie robi żadnej z tych rzeczy, najprawdopodobniej tylko hałasuje.",
                "An animation is a change over time: something appears, gets emphasised, moves or disappears. In a presentation it serves three purposes: it sequences what the audience sees, hides what is not needed yet, and shows change or relationship. If an animation does none of these, it is probably just noise."
              )),
              h(b("Cztery rodziny efektów", "Four families of effects")),
              list(
                b("<strong>Wejście (Entrance)</strong> — obiekt pojawia się. Najczęściej używane i najbardziej przydatne: Pojawianie się (Appear), Wyłanianie (Fade), Przesunięcie (Fly In), Rozwijanie (Wipe), Powiększenie (Zoom). Domyślnie obiekt jest ukryty do czasu animacji.", "<strong>Entrance</strong> — the object appears. Most used and most useful: Appear, Fade, Fly In, Wipe, Zoom. By default the object is hidden until its animation runs."),
                b("<strong>Wyróżnienie (Emphasis)</strong> — obiekt już jest, ale zmienia wygląd: pulsowanie, zmiana koloru, obrót. Używaj oszczędnie; jedno pulsowanie na slajd to zwykle maksimum.", "<strong>Emphasis</strong> — the object is already there but changes: pulse, colour change, spin. Use sparingly; one pulse per slide is usually the max."),
                b("<strong>Wyjście (Exit)</strong> — obiekt znika. Przydatne, gdy na tym samym obszarze slajdu pokazujesz kolejne warianty (np. „przed” znika, „po” się pojawia).", "<strong>Exit</strong> — the object disappears. Useful when you show successive variants in the same area (e.g. “before” disappears, “after” appears)."),
                b("<strong>Ścieżki ruchu (Motion Paths)</strong> — obiekt przesuwa się po narysowanej trasie. Świetne do pokazania procesu lub przemieszczenia, ale wymagają precyzji i często wyglądają sztucznie.", "<strong>Motion Paths</strong> — the object travels along a drawn path. Great for showing a process or movement, but they need precision and often look artificial.")
              ),
              h(b("Panel animacji i ustawienia", "The Animation Pane and settings")),
              steps(
                b("Zaznacz obiekt, otwórz kartę <strong>Animacje</strong> (Animations) i z galerii wybierz efekt. Kliknij <strong>Okienko animacji</strong> (Animation Pane) na wstędze, żeby zobaczyć wszystkie animacje slajdu na osi czasu.", "Select the object, open the <strong>Animations</strong> tab and pick an effect. Click <strong>Animation Pane</strong> to see every animation on the slide on a timeline."),
                b("<strong>Start</strong> (Start): „Po kliknięciu” (On Click) czeka na Twoje kliknięcie; „Z poprzednim” (With Previous) startuje razem z poprzednią; „Po poprzednim” (After Previous) startuje automatycznie po jej zakończeniu.", "<strong>Start</strong>: On Click waits for your click; With Previous starts together with the previous effect; After Previous starts automatically when the previous one ends."),
                b("<strong>Czas trwania</strong> (Duration) — 0,25–0,5 s dla większości wejść. Dłuższe czasy tylko dla dużych przekształceń. <strong>Opóźnienie</strong> (Delay) dodaje pauzę, np. żeby zdążyć coś powiedzieć.", "<strong>Duration</strong> — 0.25–0.5 s for most entrances. Longer only for big transformations. <strong>Delay</strong> adds a pause, e.g. to let you say something first."),
                b("<strong>Efekty opcji</strong> (Effect Options) — kierunek (z dołu, z lewej), płynność, dźwięk. Wyłącz dźwięki; domyślne odgłosy „whoosh” brzmią jak z prezentacji z 2003 roku.", "<strong>Effect Options</strong> — direction (from bottom, from left), smoothness, sound. Turn sounds off; default “whoosh” noises sound like a 2003 slideshow."),
                b("<strong>Kolejność</strong> — w okienku animacji przeciągaj pozycje na liście lub użyj przycisków zmiany kolejności. Numerki na slajdzie pokazują, co dzieje się po kolei.", "<strong>Order</strong> — drag items in the Animation Pane or use the reorder buttons. Numbers on the slide show the sequence."),
                b("<strong>Kopiowanie animacji</strong> — przycisk <strong>Malarz animacji</strong> (Animation Painter) przenosi cały zestaw animacji z jednego obiektu na drugi.", "<strong>Copying animations</strong> — the <strong>Animation Painter</strong> copies the whole animation setup from one object to another.")
              ),
              note(b("„Po poprzednim” to Twoje ulubione ustawienie", "“After Previous” is your favourite setting"), b(
                "Większość animacji na slajdzie powinna dziać się sama, jedna po drugiej, bez zmuszania prelegenta do klikania co pół sekundy. Ustaw sekwencję jako „Po poprzednim” z niewielkim opóźnieniem, a kliknięcie zostaw tylko na momenty, w których naprawdę chcesz zatrzymać publiczność. Dzięki temu nie musisz liczyć kliknięć w głowie podczas mówienia.",
                "Most animations on a slide should play by themselves, one after another, without forcing the presenter to click every half second. Set the sequence to “After Previous” with a small delay and keep clicks only for moments where you really want to pause the audience. That way you do not have to count clicks in your head while speaking."
              )),
              tip(b("Animuj wnioski, nie dekoracje", "Animate the takeaways, not the decorations"), b(
                "Dobry rytm slajdu z listą: najpierw pojawia się tytuł i kontekst, potem kolejne punkty (po jednym, gdy o nich mówisz), na końcu wyróżnienie najważniejszego. Zamiast animować tło, ramki i ikony, animuj to, co ma być przeczytane w danej chwili. Publiczność nie powinna gonić wzrokiem za obiektami, które tańczą bez powodu.",
                "A good rhythm for a list slide: title and context first, then the points one by one as you talk about them, finally a highlight on the most important one. Instead of animating backgrounds, frames and icons, animate what should be read at that moment. The audience should not chase objects that dance for no reason."
              )),
              warn(b(
                "Unikaj kurtyny: „obrót + odbicie + sprężyna + dźwięk” na jednym obiekcie to wierzchołek złego gustu i częsty powód zawrotów głowy. Zasada jednego efektu: wybierz jeden typ wejścia (np. delikatne wyłanianie z niewielkim przesunięciem) i stosuj go w całej prezentacji. Ruch ma być niewidoczny — ma się wydarzać, a nie być pokazem.",
                "Avoid the circus: “spin + bounce + spring + sound” on one object is the pinnacle of bad taste and a common cause of dizziness. The one-effect rule: pick one entrance style (e.g. a gentle fade with a slight rise) and use it throughout the deck. Motion should be invisible — it happens, it is not a show."
              )),
              exercise(b("Slajd z trzema punktami", "A three-point slide"), b(
                "Przygotuj slajd z tytułem i trzema krótkimi punktami. Ustaw animację wejścia: tytuł od razu po wejściu slajdu, punkty kolejno „Po poprzednim” (każdy z opóźnieniem 0,3 s), a najważniejsze słowo w trzecim punkcie wyróżnij krótkim pogrubieniem lub zmianą koloru po pojawieniu. Obejrzyj slajd w pokazie i oceń, czy tempo jest spokojne.",
                "Prepare a slide with a title and three short points. Set entrance animations: the title straight away, the points one by one “After Previous” (each with a 0.3 s delay), and emphasise the key word in the third point with a quick bold or colour emphasis after it appears. Watch the slide in the show and judge whether the pace feels calm."
              ),
                b("Animacje mają różne, logiczne czasy startu", "Animations have sensible, varied start settings"),
                b("Nie ma dźwięków ani efektów 3D", "No sounds or 3D effects"),
                b("Slajd da się przeczytać bez pośpiechu", "The slide can be read without rushing"))
            ]),

          l("a7-02", b("Przejścia slajdów i płynne Morph", "Slide transitions and smooth Morph"), 45, 75,
            b("Przejścia między slajdami: które wybrać, jak ustawić czas i kiedy Morph bije wszystkie inne efekty.", "Transitions between slides: which to choose, how to set timing and when Morph beats every other effect."), [
              lead(b(
                "Przejście to zmiana między slajdami. Domyślnie PowerPoint pokazuje „Brak” i to zwykle najlepszy wybór dla większości prezentacji. Jeśli jednak chcesz zbudować wrażenie ciągłości — np. gdy kolejny slajd jest rozwinięciem poprzedniego — jednym z najlepszych narzędzi jest przejście Morph.",
                "A transition is the change between slides. By default PowerPoint shows “None”, and that is usually the best choice for most decks. But when you want continuity — e.g. the next slide expands on the previous one — one of the best tools is the Morph transition."
              )),
              h(b("Rodzaje przejść i ich zastosowanie", "Transition types and when to use them")),
              list(
                b("<strong>Brak (None)</strong> — domyślne i najlepsze do 90% slajdów. Publiczność skupia się na treści, nie na efekcie.", "<strong>None</strong> — the default and best for 90% of slides. The audience focuses on content, not the effect."),
                b("<strong>Morph (Przekształcenie)</strong> — PowerPoint dopasowuje wspólne obiekty na sąsiednich slajdach i płynnie je przekształca (pozycja, rozmiar, kolor, kształt). Szczegóły w następnej lekcji.", "<strong>Morph</strong> — PowerPoint matches shared objects on adjacent slides and smoothly transforms them (position, size, colour, shape). Details in the next lesson."),
                b("<strong>Łagodne (Fade / Through Black)</strong> — uniwersalne, spokojne przejście. Dobre na sekcje i slajdy tytułowe, gdy nie chcesz Morph.", "<strong>Fade / Through Black</strong> — universal, calm transitions. Good for sections and title slides when you do not want Morph."),
                b("<strong>Push / Wipe / Cover</strong> — kierunkowe. Mają sens, gdy pokazujesz ruch w określonym kierunku (np. przejście do kolejnego etapu osi czasu). Wybieraj jeden kierunek i nie zmieniaj go bez powodu.", "<strong>Push / Wipe / Cover</strong> — directional. They make sense when showing movement in a direction (e.g. moving to the next stage of a timeline). Pick one direction and do not change it without reason."),
                b("<strong>Unikaj</strong> efektów 3D, wirujących kostek, kurtyn, rozbłysków i „Fracture”. Wyglądają efektownie w pierwszej sekundzie, a potem męczą i ośmieszają poważną treść.", "<strong>Avoid</strong> 3D effects, spinning cubes, curtains, flashes and “Fracture”. They look impressive for one second, then tire the audience and undermine serious content.")
              ),
              h(b("Ustawianie przejścia", "Setting a transition")),
              steps(
                b("Zaznacz slajd (lub kilka slajdów w widoku Sortowania) i otwórz kartę <strong>Przejścia</strong> (Transitions).", "Select a slide (or several in Slide Sorter) and open the <strong>Transitions</strong> tab."),
                b("Wybierz efekt z galerii. Kliknij <strong>Opcje efektu</strong> (Effect Options), aby wybrać kierunek lub wariant.", "Pick an effect from the gallery. Click <strong>Effect Options</strong> to choose direction or variant."),
                b("<strong>Czas trwania</strong> (Duration) ustaw krótko: 0,5–1 s dla Morph i łagodnych, 0,3–0,5 s dla kierunkowych. Długie przejścia spowalniają prezentację.", "<strong>Duration</strong> — keep it short: 0.5–1 s for Morph and Fade, 0.3–0.5 s for directional. Long transitions slow the talk."),
                b("<strong>Zaawansowane ustawienia > Zmień slajd po</strong> (Advance Slide > After) — tylko wtedy, gdy chcesz automatyczne przejścia (np. w kiosku lub w nagraniu). Na żywo zostaw „Po kliknięciu myszy”.", "<strong>Advance Slide > After</strong> — only when you want automatic transitions (e.g. kiosk or recording). For live talks leave “On Mouse Click”."),
                b("<strong>Zastosuj do wszystkich</strong> (Apply To All) — gdy chcesz, żeby to samo przejście obowiązywało w całej prezentacji. Pamiętaj, że nadpisze też slajd tytułowy i sekcje — potem możesz je poprawić.", "<strong>Apply To All</strong> — when you want the same transition everywhere. Remember it overrides the title slide and sections too — adjust them afterwards."),
                b("<strong>Dźwięk</strong> — wyłącz. Przejścia bez dźwięku wyglądają nowocześniej i nie zakłócają mowy.", "<strong>Sound</strong> — turn it off. Silent transitions look more modern and never clash with speech.")
              ),
              note(b("Czas trwania a odległość", "Duration versus distance"), b(
                "Morph wygląda dobrze, gdy obiekty pokonują rozsądną odległość. Przeniesienie małej ikony z lewego dolnego rogu do prawego górnego w 0,75 s będzie wyglądać jak przelot; lepszy efekt to 0,75–1 s lub podzielenie ruchu na dwa slajdy. Krótkie przejścia (0,5 s) są bezpieczne dla większości zastosowań.",
                "Morph looks good when objects travel a reasonable distance. Moving a small icon from the bottom-left corner to the top-right in 0.75 s looks like a fly-by; better to use 0.75–1 s or split the move across two slides. Short transitions (0.5 s) are safe for most cases."
              )),
              tip(b("Przejście pomaga, gdy ukrywa cięcie", "A transition helps when it hides the cut"), b(
                "Najlepsze przejście to takie, którego nikt nie zauważa. Wyobraź sobie, że slajd A i slajd B to dwie sceny tego samego kadru. Jeśli element z A pojawia się w B w tym samym miejscu i tylko się zmienia, Morph sprawia wrażenie jednej płynnej sceny. Jeśli slajdy są zupełnie różne, „Brak” będzie równie dobry, a mniej ryzykowny.",
                "The best transition is one nobody notices. Imagine slide A and slide B as two shots of the same frame. If an element from A appears in B in the same place and just changes, Morph feels like one continuous scene. If the slides are completely different, “None” is just as good and less risky."
              )),
              warn(b(
                "Przejścia i animacje mogą być wyłączone w ustawieniach systemu (Opcje > Ułatwienia dostępu > Pokaż animacje / Reduce motion) albo w samym pokazie. Jeśli prezentacja opiera się wyłącznie na ruchu, w takim środowisku straci sens. Zawsze projektuj tak, żeby każdy slajd był zrozumiały także statycznie — w tym w eksporcie PDF.",
                "Transitions and animations can be disabled in system settings (Options > Ease of Access > Show animations / Reduce motion) or in the show itself. If a deck relies on motion alone, it loses its meaning in such an environment. Always design so every slide makes sense statically too — including in a PDF export."
              )),
              exercise(b("Dwa przejścia, jeden cel", "Two transitions, one goal"), b(
                "Wybierz dwa sąsiadujące slajdy, które pokazują tę samą rzecz w dwóch stanach (np. „przed” i „po” zmianie). Ustaw między nimi przejście Morph, a na pozostałych slajdach „Brak”. Dodaj jedno łagodne przejście tylko na wejściu do nowej sekcji. Obejrzyj całość w pokazie i zapisz, które przejścia są niezauważalne.",
                "Pick two adjacent slides showing the same thing in two states (e.g. “before” and “after” a change). Set Morph between them and “None” everywhere else. Add one gentle transition only at the start of a new section. Watch the whole thing in the show and note which transitions go unnoticed."
              ),
                b("Morph łączy dwa slajdy o wspólnym elemencie", "Morph connects two slides with a shared element"),
                b("Pozostałe slajdy nie mają zbędnych przejść", "Other slides have no unnecessary transitions"),
                b("Czas trwania przejść nie przekracza 1 sekundy", "All transition durations are under 1 second"))
            ])
        ]
      },
      {
        title: b("Morph w praktyce", "Morph in practice"),
        lessons: [
          l("a7-03", b("Morph w praktyce: nazwy, !!, sekwencje", "Morph in practice: names, !!, sequences"), 50, 80,
            b("Jak PowerPoint dopasowuje obiekty, jak wymusić dopasowanie przez nazwy z „!!” i jak budować płynne sekwencje kilku slajdów.", "How PowerPoint matches objects, how to force a match with “!!” names and how to build smooth multi-slide sequences."), [
              lead(b(
                "Morph działa na zasadzie „znajdź podobne i przekształć”. PowerPoint analizuje obiekty na slajdzie poprzednim i bieżącym, dopasowuje je według typu, nazwy i położenia, a potem animuje różnice. Im lepiej mu pomożesz, tym płynniejszy efekt uzyskasz.",
                "Morph works on a “find similar and transform” principle. PowerPoint analyses objects on the previous and current slide, matches them by type, name and position, then animates the differences. The more you help it, the smoother the result."
              )),
              h(b("Jak PowerPoint dopasowuje obiekty", "How PowerPoint matches objects")),
              list(
                b("<strong>Ten sam obiekt skopiowany na kolejny slajd</strong> jest dopasowany automatycznie. Najprostsza metoda: zduplikuj slajd (Ctrl + Shift + D), a potem przesuń, przeskaluj lub przemaluj obiekty na kopii.", "<strong>The same object copied to the next slide</strong> is matched automatically. The simplest method: duplicate the slide (Ctrl + Shift + D), then move, rescale or recolour objects on the copy."),
                b("<strong>Różne obiekty o tej samej nazwie</strong> — jeśli w okienku zaznaczania (Alt + F10) nadasz im tę samą nazwę z prefiksem <code>!!</code>, np. <code>!!bohater</code>, PowerPoint potraktuje je jako ten sam obiekt i przekształci jeden w drugi, nawet jeśli mają różne kształty.", "<strong>Different objects with the same name</strong> — if you give them the same name prefixed with <code>!!</code> in the Selection Pane (Alt + F10), e.g. <code>!!hero</code>, PowerPoint treats them as one object and morphs one into the other even if their shapes differ."),
                b("<strong>Obiekty bez pary</strong> — pojawiają się lub znikają z delikatnym wyłanianiem. To też efekt, ale mniej kontrolowany. Jeśli chcesz, żeby coś zostało na slajdzie, skopiuj to na oba slajdy.", "<strong>Unmatched objects</strong> — appear or disappear with a gentle fade. That is an effect too, but less controlled. If something should stay, copy it onto both slides."),
                b("<strong>Tekst</strong> — Morph potrafi płynnie przenosić i skalować pola tekstowe. Jeśli zmieniasz samą treść, tekst zwykle przechodzi przez wyłanianie; dla płynnego „przepisania” użyj tego samego obiektu z różną treścią lub podziel zmianę na dwa etapy.", "<strong>Text</strong> — Morph can smoothly move and scale text boxes. If you change the content itself, text usually cross-fades; for a smooth “rewrite” use the same object with different text or split the change into two steps."),
                b("<strong>Ograniczenia</strong> — Morph nie zadziała na fragmenty tekstu wewnątrz akapitu ani na niektóre obiekty (np. wykresy z różnymi danymi). Zmiany kształtu (np. z koła w gwiazdę) wymagają wersji Microsoft 365 lub nowszej; w starszych wersjach dostępne jest tylko przejście Morph dla obiektów tego samego typu.", "<strong>Limits</strong> — Morph does not animate parts of a paragraph or some objects (e.g. charts with different data). Shape-change morphing (e.g. circle to star) needs Microsoft 365 or newer; older versions only morph objects of the same type.")
              ),
              h(b("Budowa sekwencji Morph krok po kroku", "Building a Morph sequence step by step")),
              steps(
                b("Zbuduj slajd wyjściowy (np. trzy karty z ikonami). Zduplikuj go (<code>Ctrl + Shift + D</code>), żeby powstał slajd docelowy z tymi samymi obiektami.", "Build the start slide (e.g. three cards with icons). Duplicate it (<code>Ctrl + Shift + D</code>) to create the target slide with the same objects."),
                b("Na kopii zmień jedną rzecz: powiększ jedną kartę do pełnego ekranu, zmniejsz pozostałe lub przenieś ikonę. Nie usuwaj obiektów, jeśli mają zostać — przesuń je poza obszar slajdu albo ustaw przezroczystość.", "On the copy change one thing: enlarge one card to full screen, shrink the others or move an icon. Do not delete objects that should stay — move them off-slide or set transparency."),
                b("Otwórz okienko zaznaczania (Alt + F10). Nadaj obiektom czytelne nazwy. Jeśli chcesz wymusić dopasowanie między różnymi kształtami, poprzedź nazwę podwójnym wykrzyknikiem: <code>!!ikona</code>, <code>!!tytul</code>.", "Open the Selection Pane (Alt + F10). Give objects clear names. To force a match between different shapes, prefix the name with a double exclamation mark: <code>!!icon</code>, <code>!!title</code>."),
                b("Zaznacz slajd docelowy i ustaw <strong>Przejścia > Morph</strong>. Czas: 0,75–1 s. Kliknij <strong>Podgląd</strong> (Preview), żeby zobaczyć efekt.", "Select the target slide and set <strong>Transitions > Morph</strong>. Duration: 0.75–1 s. Click <strong>Preview</strong> to see the effect."),
                b("Powtórz dla kolejnych kroków: duplikuj ostatni slajd i zmieniaj układ dalej. Każdy slajd w sekwencji ma Morph, więc całość działa jak jedno płynne przejście.", "Repeat for further steps: duplicate the last slide and keep changing the layout. Every slide in the sequence uses Morph, so the whole thing plays like one smooth transition."),
                b("Sprawdź w pokazie (<code>Shift + F5</code> od bieżącego slajdu). Jeśli coś „skacze”, najczęściej dwa różne obiekty zostały dopasowane przez przypadek — zmień ich nazwy lub usuń zduplikowane kształty.", "Check in the show (<code>Shift + F5</code> from the current slide). If something jumps, two different objects were probably matched by accident — rename them or remove duplicate shapes.")
              ),
              note(b("Okienko zaznaczania to Twój reżyser", "The Selection Pane is your director"), b(
                "Nazwy <code>!!</code> są szczególnie przydatne, gdy chcesz, żeby np. duża liczba „42” na slajdzie A zmieniła się w małą etykietę „42%” na slajdzie B, albo żeby zdjęcie w ramce przekształciło się w tło całego slajdu. Wystarczy, że oba obiekty będą miały tę samą nazwę z prefiksem <code>!!</code>. Nazwę ustawisz, klikając dwukrotnie na obiekt na liście okienka zaznaczania.",
                "The <code>!!</code> names are especially handy when you want a big number “42” on slide A to become a small “42%” caption on slide B, or a framed photo to expand into the full-slide background. Just give both objects the same name prefixed with <code>!!</code>. Set the name by double-clicking the item in the Selection Pane list."
              )),
              tip(b("Zasada trzech slajdów", "The rule of three slides"), b(
                "Jeśli sekwencja Morph ma więcej niż trzy–cztery kroki, publiczność zaczyna się zastanawiać, „kiedy to się skończy”. Zaplanuj sekwencję na papierze: slajd 1 — stan wyjściowy, slajd 2 — główna zmiana, slajd 3 — wynik. Krótsze sekwencje są łatwiejsze do utrzymania i mniej ryzykowne, jeśli PowerPoint nieznacznie inaczej dopasuje obiekty.",
                "If a Morph sequence has more than three or four steps, the audience starts wondering “when will it end”. Plan the sequence on paper: slide 1 — start state, slide 2 — main change, slide 3 — result. Shorter sequences are easier to maintain and less risky if PowerPoint matches objects slightly differently."
              )),
              warn(b(
                "Morph nie jest magiczny: jeśli slajdy mają zupełnie inną strukturę (np. slajd z tabelą przechodzi w slajd z cytatem), efekt może wyglądać jak chaos — obiekty latają po ekranie. Zawsze oglądaj przejście w pokazie, nie tylko w podglądzie. I nie używaj Morph jako zamiennika dobrze zaprojektowanego slajdu: jeśli dwa stany różnią się zbytnio, lepiej rozdzielić je zwykłym przejściem.",
                "Morph is not magic: if the slides have completely different structures (e.g. a table slide becomes a quote slide), the effect can look chaotic — objects flying across the screen. Always watch the transition in the show, not just in preview. And do not use Morph as a substitute for good slide design: if the two states differ too much, separate them with a plain transition."
              )),
              exercise(b("Sekwencja Morph: karta → szczegóły", "Morph sequence: card → details"), b(
                "Zbuduj trzy slajdy: (1) trzy karty z ikonami i tytułami, (2) pierwsza karta powiększona do głównego obszaru z dodatkowym opisem, (3) ta sama karta z wyróżnioną liczbą. Wszystkie slajdy połącz przejściem Morph. Użyj nazw z <code>!!</code> dla co najmniej jednego obiektu i sprawdź, czy przejścia są płynne.",
                "Build three slides: (1) three cards with icons and titles, (2) the first card enlarged into the main area with extra description, (3) the same card with a highlighted number. Connect all slides with Morph. Use <code>!!</code> names for at least one object and check that the transitions feel smooth."
              ),
                b("Slajdy są kopiami, więc wspólne obiekty są dopasowane", "Slides are duplicates, so shared objects are matched"),
                b("Co najmniej jeden obiekt ma nazwę z „!!”", "At least one object has a “!!” name"),
                b("Przejście trwa 0,75–1 s i wygląda płynnie", "The transition lasts 0.75–1 s and looks smooth"))
            ]),

          l("a7-04", b("Ruch, który wspiera historię", "Motion that supports the story"), 40, 75,
            b("Zasady dobrej animacji: cel, kierunek, czas, spójność i dostępność. Lista kontrolna przed publikacją oraz współpraca z ustawieniami „ogranicz ruch”.", "Rules for good motion: purpose, direction, timing, consistency and accessibility. A pre-publish checklist and working with “reduce motion” settings."), [
              lead(b(
                "Dobra animacja jest jak dobry montaż w filmie: widz nie myśli „o, animacja”, tylko rozumie treść. Każdy ruch powinien mieć powód: coś się pojawia, bo teraz o tym mówisz; coś się przesuwa, bo pokazuje zmianę; coś znika, bo robi miejsce dla kolejnego kroku.",
                "Good animation is like good film editing: the viewer does not think “oh, animation”, they just understand the content. Every movement needs a reason: something appears because you are talking about it now; something moves because it shows a change; something disappears to make room for the next step."
              )),
              h(b("Pięć zasad ruchu", "Five rules of motion")),
              list(
                b("<strong>Cel.</strong> Jeśli nie umiesz powiedzieć, po co jest dana animacja, usuń ją. Dekoracyjne animacje rozpraszają i spowalniają odbiór.", "<strong>Purpose.</strong> If you cannot say why an animation exists, remove it. Decorative motion distracts and slows comprehension."),
                b("<strong>Kierunek zgodny z czytaniem.</strong> Wzrok idzie od lewej do prawej i z góry na dół. Elementy pojawiające się „z dziwnego kąta” wyglądają przypadkowo; proste wyłanianie z lekkim przesunięciem w górę jest bezpieczne.", "<strong>Direction that follows reading.</strong> Eyes move left to right and top to bottom. Elements entering “from a weird angle” look accidental; a simple fade with a slight upward move is safe."),
                b("<strong>Jedno tempo.</strong> Wszystkie animacje wejścia w prezentacji mają podobny czas trwania (0,3–0,5 s) i ten sam charakter. Nagłe zmiany stylu tylko na jednym slajdzie wyglądają jak błąd.", "<strong>One tempo.</strong> All entrance animations in the deck share a similar duration (0.3–0.5 s) and character. Sudden style changes on one slide look like a mistake."),
                b("<strong>Jedna rzecz naraz.</strong> Nie animuj pięciu elementów jednocześnie, jeśli mają być czytane po kolei. Sekwencja jest lepsza niż fajerwerk.", "<strong>One thing at a time.</strong> Do not animate five elements at once if they are meant to be read in order. Sequence beats fireworks."),
                b("<strong>Dostępność.</strong> Zapewnij statyczny odpowiednik (PDF, wersja bez animacji) i nie uzależniaj zrozumienia od ruchu. W systemie operacyjnym użytkownik może mieć włączone „Ogranicz ruch” — uszanuj to.", "<strong>Accessibility.</strong> Provide a static equivalent (PDF, motion-free version) and never make comprehension depend on movement. A user's operating system may have “Reduce motion” turned on — respect it.")
              ),
              h(b("Lista kontrolna przed publikacją", "Pre-publish checklist")),
              steps(
                b("Odtwórz całą prezentację od początku (<code>F5</code>) i policz, ile razy musisz kliknąć, zanim przejdziesz do następnego slajdu. Jeśli więcej niż 2–3 razy na slajd, uprość sekwencję.", "Play the whole deck from the start (<code>F5</code>) and count how many times you must click before moving to the next slide. More than 2–3 clicks per slide means simplify the sequence."),
                b("Sprawdź w widoku Sortowania, czy slajdy z Morph tworzą logiczną parę (wspólny element w tym samym miejscu).", "In Slide Sorter check that Morph slides form a logical pair (shared element in the same place)."),
                b("Wyłącz animacje w opcjach pokazu (Pokaz slajdów > Ustaw pokaz > wyłącz animacje) i przejrzyj prezentację. Czy każdy slajd nadal jest zrozumiały? To test dostępności i awaryjny scenariusz.", "Turn off animations in show options (Slide Show > Set Up Show > disable animations) and review the deck. Is every slide still clear? That is both an accessibility test and a fallback scenario."),
                b("Eksportuj PDF i sprawdź, czy wszystkie elementy są widoczne (ukryte obiekty do animacji wejścia mogą zniknąć lub być widoczne — zależnie od ustawień). W razie potrzeby zrób osobną wersję statyczną.", "Export a PDF and check all elements are visible (objects hidden for entrance animations may vanish or show, depending on settings). If needed, prepare a separate static version."),
                b("Sprawdź, czy nie ma dźwięków ani efektów 3D, a czas animacji nie przekracza 0,5 s dla wejść.", "Check there are no sounds or 3D effects and entrance timings do not exceed 0.5 s.")
              ),
              note(b("Animacje a nagrania i eksport", "Animations versus recordings and export"), b(
                "Animacje są w pełni odtwarzane w eksporcie wideo i w nagraniach pokazu. W widoku Sortowania i w druku widzisz slajd w stanie końcowym (po animacjach). Pamiętaj, że eksport PDF również pokazuje stan końcowy — jeśli chcesz mieć „klatki pośrednie”, trzeba je zapisać na osobnych slajdach.",
                "Animations play fully in video export and show recordings. Slide Sorter and print show the final state (after animations). Note that PDF export also shows the final state — if you need “in-between frames”, save them as separate slides."
              )),
              tip(b("Czasami najlepszą animacją jest brak animacji", "Sometimes the best animation is no animation"), b(
                "Prezentacja bez animacji, z dobrze zaprojektowanymi slajdami, wygląda profesjonalnie i działa wszędzie. Animacje dodawaj dopiero wtedy, gdy pomagają w konkretnym miejscu: kolejno odsłaniana lista, podświetlenie wyniku na wykresie, płynne przejście między dwoma stanami produktu. Reszta może zostać statyczna.",
                "A deck with no animations and well-designed slides looks professional and works everywhere. Add animations only when they help in a specific place: a list revealed step by step, a result highlighted on a chart, a smooth transition between two product states. The rest can stay static."
              )),
              warn(b(
                "Jeśli w Twojej organizacji prezentacje są udostępniane w intranecie, pamiętaj, że niektóre platformy (np. podgląd w przeglądarce) mogą nie odtwarzać animacji PowerPointa lub odtwarzać je inaczej. Kluczowe informacje zawsze umieszczaj w widocznym stanie końcowym slajdu, a animacje traktuj jako dodatek, nie warunek zrozumienia.",
                "If your organisation shares decks on an intranet, remember some platforms (e.g. browser previews) may not play PowerPoint animations or play them differently. Always put key information in the slide's visible final state and treat animations as an enhancement, not a condition for understanding."
              )),
              exercise(b("Przegląd animacji w Twojej prezentacji", "Auditing animations in your deck"), b(
                "Przejrzyj swoją prezentację pod kątem ruchu: wypisz wszystkie animacje i przejścia, usuń te bez celu, ujednolić czasy wejść, ustaw Morph tylko tam, gdzie łączy wspólny element. Na koniec wyłącz animacje w ustawieniach pokazu i sprawdź, czy wszystkie slajdy są zrozumiałe. Zapisz w notatkach, co zmieniłeś i dlaczego.",
                "Review your deck for motion: list every animation and transition, remove the purposeless ones, unify entrance timings and keep Morph only where it links a shared element. Finally disable animations in show settings and check every slide still makes sense. Write in the notes what you changed and why."
              ),
                b("Każda animacja ma uzasadnienie", "Every animation has a reason"),
                b("Czasy wejść są spójne w całej prezentacji", "Entrance timings are consistent across the deck"),
                b("Prezentacja jest zrozumiała przy wyłączonych animacjach", "The deck is understandable with animations turned off"))
            ])
        ]
      }
    ],
    project: {
      title: b("Projekt kursu: sekwencja Morph i animacje prowadzące", "Course project: a Morph sequence and guiding animations"),
      text: b("Przygotuj trzy powiązane slajdy z płynnym przejściem Morph oraz jeden slajd z animowaną listą, w której ruch prowadzi wzrok krok po kroku. Wszystko z umiarem i sprawdzone przy wyłączonych animacjach.", "Prepare three related slides with a smooth Morph transition and one slide with an animated list where motion guides the eye step by step. Everything restrained and verified with animations turned off."),
      checklist: [
        b("Trzy slajdy Morph mają wspólne obiekty i płynne przejście 0,75–1 s", "The three Morph slides share objects and use a smooth 0.75–1 s transition"),
        b("Co najmniej jeden obiekt ma nazwę z „!!”", "At least one object has a “!!” name"),
        b("Slajd z listą ma animacje wejścia o spójnym czasie 0,3–0,5 s", "The list slide has entrance animations with consistent 0.3–0.5 s timing"),
        b("Prezentacja jest zrozumiała przy wyłączonych animacjach", "The deck is clear with animations disabled")
      ]
    }
  });
})();
