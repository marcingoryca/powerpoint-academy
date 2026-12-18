/* SLIDE — kurs 06: Wideo, audio i nagrywanie / Video, audio and recording */
(function () {
  const { b, p, h, lead, list, steps, tip, warn, note, code, exercise, l, c } = window.WD;

  c({
    id: "media",
    title: b("Wideo, audio i nagrywanie", "Video, audio and recording"),
    subtitle: b("Multimedia, które działają: osadzanie wideo, przycinanie, napisy, nagrywanie narracji i eksport do wideo.", "Media that actually work: embedding video, trimming, captions, recording narration and exporting to video."),
    level: "advanced",
    hours: 3,
    palette: ["#9f1239", "#f59e0b"],
    motif: "media",
    icon: "video",
    description: b(
      "Wideo i dźwięk potrafią zrobić z prezentacji pokaz multimedialny albo ją zatrzymać w połowie zdania. Nauczysz się świadomie wstawiać media, kontrolować odtwarzanie, dodawać napisy i nagrywać własne wystąpienie wraz z narracją, a potem eksportować je do wideo lub materiałów do nauki.",
      "Video and sound can turn a deck into a multimedia show or stop it mid-sentence. You will learn to insert media deliberately, control playback, add captions, record your own talk with narration and export it to video or study materials."
    ),
    outcomes: [
      b("Wstawiasz wideo i audio z dysku lub sieci oraz znasz formaty, które działają.", "You insert local and online video and audio and know formats that work."),
      b("Przycinasz media, ustawiasz odtwarzanie, plakat i napisy.", "You trim media, configure playback, posters and captions."),
      b("Nagrywasz prezentację z narracją i eksportujesz ją do MP4 lub PDF z notatkami.", "You record a deck with narration and export it to MP4 or a notes handout PDF.")
    ],
    modules: [
      {
        title: b("Wideo i audio na slajdzie", "Video and audio on a slide"),
        lessons: [
          l("md6-01", b("Wstawianie wideo i audio: formaty i odtwarzanie", "Inserting video and audio: formats and playback"), 45, 70,
            b("Wideo z dysku i z sieci, dźwięk jako tło lub narracja, osadzanie w pliku i kontrolki odtwarzania.", "Local and online video, sound as background or narration, embedding in the file and playback controls."), [
              lead(b(
                "Media na slajdzie mają sens tylko wtedy, gdy są częścią przekazu: pokazują coś, czego nie da się opisać słowami, albo budują nastrój. Najczęstszy błąd to wrzucenie wideo „bo tak nowocześnie” — a potem walka z odtwarzaczem na oczach publiczności.",
                "Media on a slide only makes sense when it carries the message: it shows something words cannot or sets the mood. The most common mistake is dropping in a video “because it looks modern” — and then wrestling with a player in front of the audience."
              )),
              h(b("Wideo: trzy źródła", "Video: three sources")),
              list(
                b("<strong>To urządzenie (This Device)</strong> — Wstaw > Wideo > To urządzenie. Plik jest <strong>osadzany</strong> w prezentacji i podróżuje razem z nią. Najlepsza opcja na pewne pokazy.", "<strong>This Device</strong> — Insert > Video > This Device. The file is <strong>embedded</strong> in the presentation and travels with it. Best for reliable live shows."),
                b("<strong>Wideo online (Online / Stock Video)</strong> — Wstaw > Wideo > Wideo online lub Wideo z biblioteki (Microsoft 365). Film streamingowy wymaga internetu i czasem logowania; na sali bez sieci nie zadziała.", "<strong>Online / Stock Video</strong> — Insert > Video > Online Video or Stock Videos (Microsoft 365). Streaming requires internet and sometimes sign-in; it will fail in a venue without network."),
                b("<strong>Wideo ze ścieżki (Link)</strong> — wstawiasz łącze do pliku na dysku. Plik nie jest osadzany, więc prezentacja i wideo muszą pojechać razem. Wybierz to tylko, gdy plik jest ogromny albo masz pewność co do ścieżki.", "<strong>Link to file</strong> — inserts a link to a file on disk. The file is not embedded, so deck and video must travel together. Choose this only for huge files or when you are sure of the path.")
              ),
              h(b("Audio: kiedy dźwięk pomaga", "Audio: when sound helps")),
              p(b(
                "Dźwięk w prezentacji występuje w dwóch rolach. Pierwsza to <strong>narracja</strong> — Twój głos lub lektora towarzyszący slajdom (świetna do materiałów do nauki i wersji asynchronicznej). Druga to <strong>muzyka tła</strong> lub efekty dźwiękowe. Wstawiasz przez Wstaw > Audio (dźwięk z dysku, z biblioteki lub nagranie). Na slajdzie pojawi się ikona głośnika, którą możesz przenieść w nieszkodliwe miejsce, a w Narzędziach odtwarzania audio ustawić: początek „Automatycznie”, zapętlanie „Zapętlaj, aż zatrzymasz”, odtwarzanie w tle i ukrycie ikony podczas pokazu.",
                "Sound appears in two roles. <strong>Narration</strong> — your voice or a voice-over accompanying the slides (great for study materials and asynchronous versions). And <strong>background music</strong> or sound effects. Insert via Insert > Audio (file, stock or record). A speaker icon appears on the slide; move it somewhere harmless and, in Audio Playback controls, set Start “Automatically”, “Loop until Stopped”, “Play in Background” and hide the icon during the show."
              )),
              h(b("Kontrolki odtwarzania wideo", "Video playback controls")),
              steps(
                b("Zaznacz wideo i otwórz kartę <strong>Odtwarzanie</strong> (Playback). Ustaw <strong>Początek</strong> (Start): „Po kliknięciu” (In Click Sequence / When Clicked), „Automatycznie” lub „Po komendzie z sekwencji”.", "Select the video and open the <strong>Playback</strong> tab. Set <strong>Start</strong>: In Click Sequence, Automatically or When Clicked On."),
                b("Włącz lub wyłącz <strong>Odtwarzaj w pętli</strong> (Loop until Stopped), <strong>Przewiń do początku po odtworzeniu</strong> (Rewind after Playing) i <strong>Wyświetlaj kontrolki multimediów</strong> (Show Media Controls). Kontrolki są przydatne, gdy chcesz sterować ręcznie.", "Toggle <strong>Loop until Stopped</strong>, <strong>Rewind after Playing</strong> and <strong>Show Media Controls</strong>. Controls help when you want manual control."),
                b("Włącz <strong>Maksymalizuj w pokazie</strong> (Play Full Screen), jeśli film ma wypełnić ekran w trakcie pokazu. Pamiętaj, że wtedy slajd jest chwilowo niewidoczny.", "Use <strong>Play Full Screen</strong> if the film should fill the screen during the show. Remember the slide is temporarily hidden."),
                b("<strong>Rozmiar i pozycja:</strong> przeciągnij narożniki wideo, trzymając Shift (proporcje 16:9), i ustaw ramkę na siatce. Wideo w proporcji innej niż ramka zostanie zniekształcone lub przycięte.", "<strong>Size and position:</strong> drag the video corners with Shift held (16:9), align the frame to the grid. Video in a different ratio than the frame gets distorted or cropped.")
              ),
              note(b("Formaty i zgodność", "Formats and compatibility"), b(
                "PowerPoint najlepiej radzi sobie z wideo <strong>MP4 z kodekiem H.264</strong> i dźwiękiem AAC. W formatach MOV, AVI, WMV lub nowszych kodekach (HEVC/H.265) odtwarzanie zależy od systemu i zainstalowanych kodeków. Jeśli wideo ma się wyświetlać wszędzie, przekonwertuj je wcześniej do MP4/H.264 — nawet wtedy, gdy Twój komputer radzi sobie z oryginałem.",
                "PowerPoint is happiest with <strong>MP4 using H.264 video and AAC audio</strong>. MOV, AVI, WMV or newer codecs (HEVC/H.265) depend on the system and installed codecs. If the video must play everywhere, convert it to MP4/H.264 beforehand — even if your machine handles the original."
              )),
              tip(b("Zawsze testuj na sali", "Always test in the room"), b(
                "Przed ważnym wystąpieniem odtwórz wideo na komputerze, z którego będziesz prezentować, z dala od internetu (jeśli to plik lokalny) i sprawdź głośność. Skopiuj prezentację wraz z mediani na pendrive i odtwórz z niego — jeśli wideo było wstawione z dysku sieciowego lub chmury, lokalna kopia bywa jedyną, która działa.",
                "Before an important talk, play the video on the actual presentation computer, offline if it is a local file, and check volume. Copy the deck with its media to a USB stick and play from it — if the video came from a network drive or cloud, the local copy may be the only one that works."
              )),
              warn(b(
                "Nie wstawiaj wideo z YouTube jako zwykłego linku obok slajdu i nie licz na to, że „jakoś się otworzy”. Wbudowane wstawianie wideo online zależy od wersji PowerPonta i dostępności usługi; YouTube wymaga czasem logowania i blokuje osadzanie. Najbezpieczniejsza różnica: pobierz materiał (z poszanowaniem licencji), przygotuj własny krótki klip lub użyj wideo z biblioteki.",
                "Do not place a YouTube link next to the slide and hope it “will open somehow”. Built-in online video depends on the PowerPoint version and service availability; YouTube sometimes requires sign-in and blocks embedding. The safest route: download the material (respecting the licence), prepare your own short clip or use stock video."
              )),
              exercise(b("Slajd z wideo w 16:9", "A 16:9 video slide"), b(
                "Przygotuj slajd z krótkim wideo (do 30 sekund) wstawionym z dysku, w proporcji 16:9, wyrównanym do siatki. Ustaw odtwarzanie „Po kliknięciu”, wyłącz automatyczne przewijanie, ukryj kontrolki na czas pokazu albo zostaw je świadomie. Dodaj pod filmem jeden wers podsumowujący i sprawdź działanie w trybie prezentera.",
                "Prepare a slide with a short video (under 30 seconds) inserted from disk in 16:9, aligned to the grid. Set playback to When Clicked, turn off automatic rewind, hide controls for the show or keep them deliberately. Add a caption summarising the clip and test it in Presenter View."
              ),
                b("Wideo jest osadzone w pliku i działa bez internetu", "The video is embedded and works offline"),
                b("Proporcje filmu nie są zniekształcone", "The video's aspect ratio is not distorted"),
                b("Odtwarzanie i podpis pod filmem działają w pokazie", "Playback and the caption work in the show"))
            ]),

          l("md6-02", b("Obróbka wideo: przycinanie, plakat, napisy", "Video editing: trimming, poster, captions"), 45, 75,
            b("Przytnij materiał do sedna, ustaw plakat, dodaj napisy i alt text, zadbaj o dostępność oraz o to, by film nie zdominował prezentacji.", "Trim the clip to the point, set a poster frame, add captions and alt text, ensure accessibility, and keep the video from hijacking the deck."), [
              lead(b(
                "Dobre wideo w prezentacji jest krótkie i celowe. Jeśli film trwa trzy minuty, a pokazujesz z niego dziesięć sekund, wytnij te dziesięć sekund i osadź tylko tyle. Publiczność nie musi oglądać czołówki ani logo producenta — chyba że to właśnie one są treścią.",
                "Good video in a presentation is short and purposeful. If the clip lasts three minutes and you only show ten seconds, cut those ten seconds and embed only that. The audience does not need an intro or a production logo — unless those are the point."
              )),
              h(b("Przycinanie i kadrowanie", "Trimming and cropping")),
              steps(
                b("Zaznacz wideo i na karcie <strong>Odtwarzanie</strong> kliknij <strong>Przytnij wideo</strong> (Trim Video).", "Select the video and on the <strong>Playback</strong> tab click <strong>Trim Video</strong>."),
                b("Przesuń zielony znacznik początku (Start) i czerwony znacznik końca (End) albo wpisz dokładne czasy w polach. Podgląd pokaże klatkę w miejscu znacznika.", "Drag the green Start marker and red End marker or type exact times. The preview shows the frame at the marker."),
                b("Kliknij OK. PowerPoint nie zmienia oryginalnego pliku — zapisuje informację o zakresie odtwarzania. Dzięki temu możesz w każdej chwili rozszerzyć przycięcie.", "Click OK. PowerPoint keeps the original file and stores the playback range. You can widen the trim at any time."),
                b("Kadrowanie (Crop) działa jak w zdjęciach: użyj <strong>Format wideo > Przytnij</strong>, jeśli chcesz usunąć czarne pasy lub zmienić kompozycję. Nie kadruj „na oślep” — sprawdź, co dzieje się w każdym momencie klipu.", "Cropping works like with pictures: use <strong>Video Format > Crop</strong> to remove black bars or recompose. Do not crop blindly — check what happens throughout the clip.")
              ),
              h(b("Plakat, czyli pierwsza klatka", "The poster frame")),
              p(b(
                "Zanim film ruszy, widzowie widzą nieruchomą klatkę — plakat. Domyślnie jest to pierwsza klatka, często czarna lub nieciekawa. Na karcie <strong>Format wideo</strong> > <strong>Klatka plakatu</strong> (Poster Frame) możesz wybrać „Bieżąca klatka” (Current Frame) po ustawieniu suwaka na reprezentatywnym momencie albo „Obraz z pliku” (Image from File). Dodaj też <strong>tekst alternatywny</strong> (Alt Text) — opis, co widać i słychać w filmie.",
                "Before the film starts, viewers see a still frame — the poster. By default it is the first frame, often black or dull. On <strong>Video Format > Poster Frame</strong> choose “Current Frame” after scrubbing to a representative moment or “Image from File”. Also add <strong>alt text</strong>: a description of what is seen and heard in the clip."
              )),
              h(b("Napisy i dostępność", "Captions and accessibility")),
              list(
                b("<strong>Napisy (Captions)</strong> — dodaj plik napisów w formacie <strong>WebVTT (.vtt)</strong> lub <strong>SRT (.srt)</strong> przez Wstaw > Napisy (Insert > Captions), wybierając język. PowerPoint osadzi napisy przy wideo i będzie je wyświetlać w pokazie.", "<strong>Captions</strong> — add a caption file in <strong>WebVTT (.vtt)</strong> or <strong>SRT (.srt)</strong> via Insert > Captions, picking the language. PowerPoint embeds the captions with the video and shows them during the show."),
        b("<strong>Automatyczne napisy (Microsoft 365)</strong> — w wersjach z usługą w chmurze PowerPoint potrafi wygenerować napisy z mowy (Narzędzia wideo > Wstaw napisy > Generuj automatycznie). Zawsze je przejrzyj: nazwy własne i liczby bywają przekręcone.", "<strong>Automatic captions (Microsoft 365)</strong> — cloud versions can generate captions from speech (Video Tools > Insert Captions > Generate automatically). Always review them: proper nouns and numbers get mangled."),
                b("<strong>Dźwięk nie może być jedynym nośnikiem informacji.</strong> Jeśli w filmie ktoś mówi, dodaj napisy; jeśli coś się dzieje, opisz to w alt text lub krótkim podpisie pod filmem. Osoby niesłyszące i osoby oglądające bez dźwięku muszą zrozumieć przekaz.", "<strong>Sound must not be the only carrier of information.</strong> If someone speaks in the clip, add captions; if something happens visually, describe it in alt text or a caption under the video. Deaf viewers and people watching muted must get the message."),
                b("<strong>Uwaga na muzykę w tle</strong> — jeśli pod narracją leci muzyka, ścisz ją lub usuń. Nie tylko utrudnia zrozumienie, ale też bywa przedmiotem praw autorskich. Do prezentacji firmowych wybieraj utwory z licencją obejmującą użycie publiczne.", "<strong>Watch background music</strong> — if music plays under narration, lower it or remove it. It hurts comprehension and may be a copyright issue. For business decks use music licensed for public use.")
              ),
              note(b("Kompresja wideo w prezentacji", "Compressing video in the deck"), b(
                "Plik > Informacje > Kompresuj multimedia (Compress Media) oferuje gotowe poziomy jakości (np. Full HD, HD, Standard). Funkcja kompresuje wideo i audio osadzone w prezentacji, zmniejszając rozmiar pliku kosztem jakości. Używaj jej do wersji wysyłanych mailem, ale zachowaj oryginał z najlepszą jakością — zwłaszcza gdy film ma być odtwarzany na dużym ekranie.",
                "File > Info > Compress Media offers preset quality levels (e.g. Full HD, HD, Standard). It compresses video and audio embedded in the deck, reducing file size at the cost of quality. Use it for versions sent by email, but keep an original with the best quality — especially if the video will play on a big screen."
              )),
              tip(b("Napisy jako część marki", "Captions as part of the brand"), b(
                "Napisy nie muszą wyglądać jak z telewizji informacyjnej. W ustawieniach odtwarzania wideo (Opcje napisów / Caption Settings) możesz ustawić krój pisma, rozmiar, kolor i tło. Wybierz czcionkę bezszeryfową, wysoki kontrast i umiarkowany rozmiar, żeby nie zasłaniały obrazu.",
                "Captions do not have to look like the evening news. In the video playback options (Caption Settings) you can set font, size, colour and background. Pick a sans-serif face, high contrast and a moderate size so they do not cover the picture."
              )),
              warn(b(
                "Nie osadzaj w prezentacji długich filmów (np. 20-minutowego szkolenia) tylko po to, żeby „było”. Plik stanie się ciężki, a publiczność straci uwagę. Długie materiały rozdawaj jako osobne pliki lub linki, a w slajdzie zostaw krótki fragment „zajawkę” i informację, gdzie znaleźć całość.",
                "Do not embed long films (e.g. a 20-minute training) just to “have them”. The file becomes heavy and the audience loses attention. Share long content as separate files or links and keep a short teaser clip on the slide with a pointer to the full version."
              )),
              exercise(b("Wideo gotowe do pokazu", "A video ready for the show"), b(
                "Weź wideo z poprzedniej lekcji i przygotuj je do publicznej prezentacji: przytnij do najciekawszego fragmentu (10–20 sekund), ustaw reprezentatywną klatkę plakatu, dodaj napisy w języku prezentacji (choćby ręcznie w pliku .srt/.vtt) i uzupełnij tekst alternatywny. Sprawdź odtwarzanie z napisami w pokazie.",
                "Take the video from the previous lesson and prepare it for a public show: trim it to the most interesting fragment (10–20 seconds), set a representative poster frame, add captions in the deck's language (even a hand-made .srt/.vtt file) and complete the alt text. Test playback with captions in the show."
              ),
                b("Klip trwa krócej niż 30 sekund i ma sens bez kontekstu", "The clip is under 30 seconds and makes sense on its own"),
                b("Plakat nie jest czarną klatką", "The poster is not a black frame"),
                b("Napisy i tekst alternatywny są uzupełnione", "Captions and alt text are complete"))
            ])
        ]
      },
      {
        title: b("Nagrywanie i eksport", "Recording and export"),
        lessons: [
          l("md6-03", b("Nagrywanie prezentacji: narracja, kamera, wskaźnik", "Recording a presentation: narration, camera, pointer"), 50, 80,
            b("Tryb nagrywania w PowerPointzie: slajd po slajdzie, z narracją, kamerą, odtwarzaniem atramentu i zapisem czasów. Dobre nawyki przed mikrofonem.", "PowerPoint's recording mode: slide by slide, with narration, camera, ink replay and saved timings. Good habits before the microphone."), [
              lead(b(
                "Nagrana prezentacja to nie „pokaz dla nikogo”. To osobny gatunek: widz ogląda ją w swoim tempie, może zatrzymać, wrócić i przeczytać. Dlatego nagrywanie wymaga innego rytmu niż wystąpienie na żywo — zwykle spokojniejszego, z krótszymi zdaniami i wyraźnymi przejściami.",
                "A recorded presentation is not “a show for nobody”. It is its own genre: viewers watch at their own pace, can pause, go back and read. Recording therefore needs a different rhythm than a live talk — usually calmer, with shorter sentences and clear transitions."
              )),
              h(b("Co daje nagrywanie w PowerPointzie", "What recording in PowerPoint gives you")),
              list(
                b("<strong>Nagraj</strong> (Record > From Beginning / From Current Slide) uruchamia widok nagrywania: slajd, panel notatek, podgląd kamery i przyciski Start/Stop.", "<strong>Record</strong> (Record > From Beginning / From Current Slide) opens the recording view: the slide, notes pane, camera preview and Start/Stop buttons."),
                b("<strong>Narracja</strong> — głos nagrywany z mikrofonu jest przypisany do każdego slajdu. Czasy przejść również są zapisywane, dzięki czemu pokaz może odtwarzać się automatycznie.", "<strong>Narration</strong> — voice recorded from the microphone is attached to each slide. Transition timings are saved too, so the show can replay automatically."),
                b("<strong>Kamera</strong> — jeśli chcesz pokazać twarz, włącz kamerę i wybierz jej położenie oraz rozmiar na slajdzie (np. małe koło w rogu). Nie zasłaniaj treści.", "<strong>Camera</strong> — if you want to show your face, enable the camera and pick its position and size on the slide (e.g. a small circle in a corner). Do not cover the content."),
                b("<strong>Atrament</strong> — w trakcie nagrywania możesz rysować po slajdzie (Wskaźnik / Ink). Ruch jest zapisywany i odtwarzany razem z narracją. Używaj go oszczędnie, do podkreślenia jednego elementu.", "<strong>Ink</strong> — you can draw on the slide while recording (Pointer / Ink). The strokes are saved and replayed with the narration. Use them sparingly, to emphasise one element."),
                b("<strong>Ponowne nagranie slajdu</strong> — w widoku nagrywania możesz nagrać od nowa tylko bieżący slajd (Redo / Clear), zamiast zaczynać całość od zera.", "<strong>Re-recording a slide</strong> — in recording view you can re-record just the current slide (Redo / Clear) instead of starting over."),
                b("<strong>Czyszczenie narracji</strong> — Narzędzia slajdu > Nagrywanie > Wyczyść (Clear) usuwa narrację i czasy z wybranych slajdów lub z całej prezentacji.", "<strong>Clearing narration</strong> — Slide Show > Record > Clear removes narration and timings from selected slides or the whole deck.")
              ),
              h(b("Przygotowanie do nagrania", "Preparing to record")),
              steps(
                b("<strong>Skrypt zamiast czytania slajdu.</strong> Notatki prelegenta powinny zawierać to, co chcesz powiedzieć, a nie powtórkę tekstu ze slajdu. Napisz notatki pełnymi, krótkimi zdaniami — łatwiej je przeczytać z ekspresją.", "<strong>A script, not slide reading.</strong> Speaker notes should contain what you want to say, not a repeat of the slide text. Write notes in short full sentences — easier to read with expression."),
                b("<strong>Mikrofon i cisza.</strong> Użyj mikrofonu słuchawkowego lub pojemnościowego z dala od komputera, testuj 15 sekund nagrania i odsłuchaj. Wyłącz powiadomienia i wentylator, zamknij okna.", "<strong>Microphone and silence.</strong> Use a headset or condenser mic away from the computer, test a 15-second recording and listen back. Mute notifications, quiet the fan, close the windows."),
                b("<strong>Próba na jednym slajdzie.</strong> Nagraj pierwszy lub najtrudniejszy slajd, odsłuchaj i popraw tempo. Mów o ok. 10–15% wolniej niż w rozmowie i rób krótkie pauzy między zdaniami.", "<strong>Rehearse on one slide.</strong> Record the first or hardest slide, listen back and adjust pace. Speak about 10–15% slower than in conversation and pause briefly between sentences."),
                b("<strong>Nagraj całość</strong> w jednym podejściu lub blokami. Jeśli popełnisz błąd w środku slajdu, zatrzymaj, wyczyść ten slajd i nagraj go ponownie — nie musisz zaczynać od początku.", "<strong>Record the whole</strong> in one take or in blocks. If you stumble mid-slide, stop, clear that slide and re-record it — no need to start over."),
                b("<strong>Odtwórz i sprawdź</strong> całość w trybie pokazu (z włączonym odtwarzaniem narracji). Sprawdź synchronizację, głośność i to, czy przyciski nawigacji nie zasłaniają treści.", "<strong>Play back and check</strong> the whole thing in Slide Show mode (with narration enabled). Verify sync, volume and that navigation controls do not cover content.")
              ),
              note(b("Wskazówka na slajdzie zamiast na palcu", "Pointer on the slide instead of your finger"), b(
                "Podczas nagrania zamiast improwizowanego „tutaj, jak państwo widzą” użyj kursora laserowego lub atramentu, żeby pokazać dokładnie ten fragment, o którym mówisz. Krótkie, precyzyjne wskazanie („ten słupek”) działa lepiej niż opis „po prawej stronie, drugi od góry”.",
                "While recording, instead of improvising “here, as you can see”, use the laser pointer or ink to point exactly at what you are talking about. A short, precise pointer (“this bar”) works better than “on the right, second from the top”."
              )),
              tip(b("Nagraj wersję „audio only”", "Record an “audio only” version"), b(
                "Jeśli nie chcesz pokazywać twarzy, wyłącz kamerę — nagranie będzie lżejsze i bardziej uniwersalne. Możesz też nagrać samą narrację i pokazać statyczne slajdy z animacjami sterowanymi czasem. Wiele wersji „wideo” świetnie działa jako podkład do czytania.",
                "If you do not want to show your face, turn the camera off — the recording will be lighter and more universal. You can also record narration only and show static slides with timed animations. Many “video” versions work great as guided reading."
              )),
              warn(b(
                "Nagrywanie narracji nie zapisuje się, jeśli plik jest otwarty w trybie tylko do odczytu albo chroniony. Sprawdź, czy masz uprawnienia do zapisu i czy prezentacja nie jest oznaczona jako ostateczna. Po nagraniu zapisz plik i zrób kopię — nagrania bywają bezcenne, a łatwo je nadpisać.",
                "Narration does not get saved if the file is open read-only or protected. Make sure you can write to the file and the deck is not marked final. Save and back up the file after recording — recordings are precious and easy to overwrite."
              )),
              exercise(b("Nagraj trzeci slajd", "Record the third slide"), b(
                "Wybierz jeden slajd ze swojej prezentacji i nagraj do niego 30–45 sekund narracji. Napisz najpierw notatki pełnymi zdaniami, sprawdź mikrofon, nagraj, odsłuchaj i popraw tempo. Dodaj krótkie wskazanie atramentem na jednym elemencie slajdu.",
                "Pick one slide from your deck and record 30–45 seconds of narration for it. First write the notes in full sentences, check the microphone, record, listen back and adjust pace. Add a short ink pointer to one element on the slide."
              ),
                b("Notatki są pełnymi zdaniami, nie kopią tekstu ze slajdu", "Notes are full sentences, not a copy of the slide text"),
                b("Nagranie jest zrozumiałe i nie ma w nim ciszy ani szumów", "The recording is clear with no dead air or noise"),
                b("Wskazanie atramentem jest widoczne tylko na jednym elemencie", "The ink pointer highlights a single element"))
            ]),

          l("md6-04", b("Eksport do wideo, PDF i materiałów do nauki", "Exporting to video, PDF and study handouts"), 45, 75,
            b("Plik > Eksport: wideo MP4, PDF, notatki i materiały dla słuchaczy. Ustawienia jakości, czas trwania, dostępność i archiwizacja.", "File > Export: MP4 video, PDF, notes and attendee handouts. Quality settings, timing, accessibility and archiving."), [
              lead(b(
                "Prezentacja rzadko kończy życie na jednym komputerze. Wysyłasz ją mailem, publikujesz na stronie firmowej, wykorzystujesz jako materiał szkoleniowy albo archiwizujesz. Dobór formatu zależy od tego, kto i jak ma z niej korzystać.",
                "A deck rarely lives on one computer. You email it, publish it on a company site, reuse it as training material or archive it. The right format depends on who will use it and how."
              )),
              h(b("Trzy główne formaty wyjściowe", "Three main output formats")),
              list(
                b("<strong>Wideo MP4 (Plik > Eksport > Utwórz wideo / File > Export > Create a Video)</strong> — nagranie pokazu z narracją, animacjami i przejściami. Wybierz jakość (np. Full HD 1080p), a potem: „Użyj nagranych narracji i czasów” albo „Nie używaj nagranych narracji” i ustaw czas trwania każdego slajdu. Dobre do publikacji i materiałów asynchronicznych.", "<strong>MP4 video (File > Export > Create a Video)</strong> — a recording of the show with narration, animations and transitions. Pick quality (e.g. Full HD 1080p) and then “Use Recorded Timings and Narrations” or “Don't Use Recorded Timings and Narrations” and set seconds per slide. Great for publishing and asynchronous learning."),
                b("<strong>PDF (Plik > Eksport > Utwórz dokument PDF/XPS)</strong> — statyczny podgląd slajdów. Opcje publikowania pozwalają wybrać jakość, a Narzędzia główne > PDF pokazują też zakres slajdów, notatki i strukturę dokumentu. Idealny do wysyłki i do awaryjnego pokazu na obcym komputerze.", "<strong>PDF (File > Export > Create PDF/XPS)</strong> — a static preview of the slides. Publish options control quality, and File > Print or the PDF options let you include slide range, notes and document structure. Ideal for email and as an emergency show on a foreign computer."),
                b("<strong>Prezentacja programu PowerPoint (.pptx)</strong> — plik źródłowy. Wysyłaj go, gdy odbiorca ma edytować albo gdy potrzebne są animacje i multimedia. Do wersji „do przeglądu” rozważ .ppsx albo PDF w parze z plikiem źródłowym.", "<strong>PowerPoint presentation (.pptx)</strong> — the source file. Send it when the recipient must edit or when animations and media matter. For a “review” copy consider .ppsx or PDF alongside the source."),
        b("<strong>Notatki i materiały (File > Print > Notes Pages / Handouts)</strong> — wydruk z notatkami lub kilkoma slajdami na stronie. Przydaje się jako materiał dla uczestników albo do własnej próby. W Plik > Drukuj wybierz układ „Notatki” (2–3 slajdy z liniami) albo „Materiały informacyjne” (2–6 slajdów na stronę).", "<strong>Notes and handouts (File > Print > Notes Pages / Handouts)</strong> — printouts with notes or several slides per page. Useful as attendee material or for your own rehearsal. In File > Print choose “Notes Pages” (2–3 slides with lines) or “Handouts” (2–6 slides per page).")
              ),
              h(b("Eksport wideo krok po kroku", "Video export step by step")),
              steps(
                b("Ukończ nagranie (najlepiej ze wszystkimi slajdami) i zapisz plik źródłowy.", "Finish recording (ideally all slides) and save the source file."),
                b("<strong>Plik > Eksport > Utwórz wideo > Utwórz wideo</strong> (File > Export > Create a Video). Wybierz z listy jakość: np. <strong>Pełna jakość HD (1080p)</strong>.", "<strong>File > Export > Create a Video</strong>. Choose quality from the list: e.g. <strong>Full HD (1080p)</strong>."),
                b("Wybierz, czy używać nagranych narracji i czasów. Jeśli nie nagrywałeś, ustaw czas trwania każdego slajdu (np. 5–8 sekund) i pamiętaj, że animacje też się wtedy odtwarzają.", "Choose whether to use recorded narrations and timings. If you did not record, set seconds per slide (e.g. 5–8 seconds) and remember animations still play."),
                b("Kliknij <strong>Utwórz wideo</strong>, wskaż nazwę i folder, poczekaj na zakończenie. Przy dużych plikach eksport może potrwać dłużej niż samo nagranie — nie zamykaj PowerPonta.", "Click <strong>Create Video</strong>, pick a name and folder, wait for completion. Large decks can take longer to export than to record — do not close PowerPoint."),
                b("Odtwórz gotowy plik MP4 w zwykłym odtwarzaczu i sprawdź: dźwięk, synchronizację, napisy, pierwsze i ostatnie sekundy.", "Play the finished MP4 in a normal player and check: sound, sync, captions, first and last seconds.")
              ),
              note(b("Kiedy wideo, a kiedy PDF", "When video, when PDF"), b(
                "Wideo jest lepsze, gdy chcesz opowiedzieć historię głosem i pokazać ruch lub animacje. PDF jest lepszy, gdy odbiorca ma sam czytać, wyszukiwać, drukować i robić notatki. Jeśli nie wiesz, co wybrać — zrób oba i opublikuj obok siebie: „obejrzyj” i „pobierz”. Dla strony firmowej to zwykle najlepszy duet.",
                "Video is better when you want to tell the story with your voice and show motion or animation. PDF is better when the recipient will read, search, print and annotate on their own. If unsure, make both and publish them side by side: “watch” and “download”. For a company website that is usually the best duo."
              )),
              tip(b("Wersja lekka i wersja źródłowa", "A light version and a source version"), b(
                "Trzymaj dwa pliki: źródłowy .pptx (pełna jakość, multimedia, notatki) i wersję do wysyłki (skompresowane media, może PDF lub MP4). Wysyłanie 200-megabajtowego pliku mailem to proszenie się o kłopoty — a odbiorca często potrzebuje tylko przeczytania treści.",
                "Keep two files: the source .pptx (full quality, media, notes) and a share version (compressed media, maybe PDF or MP4). Emailing a 200 MB file is asking for trouble — and the recipient often only needs to read the content."
              )),
              warn(b(
                "Eksport wideo wymaga, żeby animacje i przejścia były zgodne z wersją PowerPonta (funkcje z Microsoft 365 mogą nie być w pełni obsługiwane w starszych wersjach). Po eksporcie zawsze obejrzyj końcówkę: jeśli ostatni slajd jest ucięty albo brakuje napisów, popraw ustawienia i wyeksportuj ponownie. Nie zakładaj, że „samo się zrobiło dobrze”.",
                "Video export requires animations and transitions to be supported by the PowerPoint version (Microsoft 365 features may not fully work in older versions). Always watch the end of the exported file: if the last slide is cut or captions are missing, fix the settings and export again. Never assume “it came out fine”."
              )),
              exercise(b("Paczka publikacyjna", "A publishing pack"), b(
                "Przygotuj kompletną paczkę dla swojej prezentacji: plik .pptx ze źródłem, eksport MP4 (z narracją lub z ustawionym czasem slajdów), PDF do czytania oraz jednostronicowe materiały informacyjne z trzema slajdami na stronie. Zapisz wszystko w jednym folderze z czytelnymi nazwami i sprawdź każdy plik na innym urządzeniu.",
                "Prepare a complete pack for your deck: the .pptx source, an MP4 export (with narration or slide timings), a PDF for reading and a one-page handout with three slides per page. Keep everything in one folder with clear names and test each file on another device."
              ),
                b("MP4 odtwarza się z dźwiękiem i poprawnie się kończy", "The MP4 plays with sound and ends correctly"),
                b("PDF otwiera się na telefonie i ma czytelny tekst", "The PDF opens on a phone and text is legible"),
                b("Materiały informacyjne mieszczą się na jednej stronie i da się je przeczytać", "The handout fits on one page and is readable"))
            ])
        ]
      }
    ],
    project: {
      title: b("Projekt kursu: prezentacja z narracją", "Course project: a narrated presentation"),
      text: b("Przygotuj 4–5 slajdów z krótkim materiałem wideo, nagraną narracją i napisami, a następnie wyeksportuj całość do MP4 oraz PDF.", "Prepare 4–5 slides with a short video, recorded narration and captions, then export the whole thing to MP4 and PDF."),
      checklist: [
        b("Wideo jest przycięte, ma plakat, napisy i tekst alternatywny", "The video is trimmed and has a poster, captions and alt text"),
        b("Narracja jest nagrana do każdego slajdu i zapisana w pliku", "Narration is recorded for every slide and saved in the file"),
        b("MP4 eksportuje się z narracją i otwiera na innym urządzeniu", "The MP4 exports with narration and opens on another device"),
        b("PDF i materiały informacyjne są gotowe do wysyłki", "PDF and handouts are ready to share")
      ]
    }
  });
})();
