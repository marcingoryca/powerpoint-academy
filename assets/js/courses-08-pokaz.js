/* SLIDE — kurs 08: Prezentacja na żywo / Live presenting */
(function () {
  const { b, p, h, lead, list, steps, tip, warn, note, code, exercise, l, c } = window.WD;

  c({
    id: "pokaz",
    title: b("Prezentacja na żywo", "Live presenting"),
    subtitle: b("Pokaz od kulis: konfiguracja monitorów, tryb prezentera, narzędzia prowadzenia, pokazy niestandardowe i sytuacje awaryjne.", "Backstage of a live show: monitor setup, Presenter View, delivery tools, custom shows and emergency situations."),
    level: "advanced",
    hours: 3,
    palette: ["#991b1b", "#c43e1c"],
    motif: "stage",
    icon: "presentation",
    description: b(
      "Dobry slajd to połowa sukcesu. Druga połowa dzieje się, gdy wstajesz przed publicznością. Ten kurs przygotowuje technicznie i mentalnie: jak skonfigurować pokaz, jak korzystać z trybu prezentera, jak używać sekcji, pokazów niestandardowych i hiperłączy, jak reagować na pytania, tremę i awarie.",
      "A good slide is half the battle. The other half happens when you stand in front of an audience. This course prepares you technically and mentally: how to set up a show, use Presenter View, work with sections, custom shows and hyperlinks, and how to handle questions, nerves and breakdowns."
    ),
    outcomes: [
      b("Konfigurujesz pokaz na dwóch monitorach i swobodnie korzystasz z trybu prezentera.", "You configure a two-monitor show and use Presenter View confidently."),
      b("Prowadzisz narrację z pomocą notatek, sekcji, zoomu i ukrytych slajdów.", "You deliver with the help of notes, sections, zoom and hidden slides."),
      b("Przygotowujesz plan awaryjny i radzisz sobie z trudnymi sytuacjami na scenie.", "You prepare a fallback plan and handle difficult on-stage situations.")
    ],
    modules: [
      {
        title: b("Przygotowanie i prowadzenie pokazu", "Show setup and delivery"),
        lessons: [
          l("p8-01", b("Przygotowanie pokazu: monitory, notatki, pilot", "Show setup: monitors, notes, remote"), 45, 70,
            b("Ustawienia pokazu, rozdzielczość i monitor prezentera, notatki prelegenta, próba generalna i lista kontrolna sprzętu.", "Show settings, resolution and presenter monitor, speaker notes, dress rehearsal and a gear checklist."), [
              lead(b(
                "Większość „awarii” podczas prezentacji to nie problemy z PowerPointem, lecz brak przygotowania: zły monitor, wygaszacz ekranu, powiadomienia, nieprzetestowany pilot albo plik, który nie otwiera się na cudzym komputerze. Wszystko to można wyeliminować wcześniej.",
                "Most “failures” during a presentation are not PowerPoint problems but lack of preparation: wrong monitor, screensaver, notifications, an untested remote or a file that will not open on someone else's computer. All of it can be eliminated in advance."
              )),
              h(b("Pokaz slajdów: najważniejsze ustawienia", "Slide Show: key settings")),
              list(
                b("<strong>Pokaz slajdów > Ustaw pokaz</strong> (Slide Show > Set Up Show): tryb „Prezentowany przez prelegenta (pełny ekran)”, slajdy „Wszystkie” albo wybrany zakres, opcje „Z pętli, aż do naciśnięcia Esc” (tylko kiosk/targi) i „Użyj czasów, jeśli są dostępne” (tylko dla nagrań i kiosku).", "<strong>Slide Show > Set Up Show</strong>: mode “Presented by a speaker (full screen)”, slides “All” or a range, options “Loop continuously until Esc” (kiosk/fairs only) and “Use Timings, if present” (only for recordings and kiosks)."),
                b("<strong>Monitory:</strong> w sekcji „Pokaz slajdów na monitorze” wybierz ekran projektora lub telewizora. Zaznacz <strong>Użyj widoku prezentera</strong> (Use Presenter View), żeby na Twoim laptopie widzieć notatki, a na ekranie publiczności tylko slajd.", "<strong>Monitors:</strong> under “Slide Show Monitor” pick the projector or TV screen. Tick <strong>Use Presenter View</strong> so your laptop shows notes while the audience screen shows only the slide."),
                b("<strong>Rozdzielczość:</strong> ustaw w systemie taką, jaką obsługuje projektor (często 1920×1080 lub 1280×720). Prezentacja 16:9 na ekranie 4:3 zostanie zniekształcona lub z pasami — sprawdź to, zanim zaczniesz.", "<strong>Resolution:</strong> set the system to one the projector supports (often 1920×1080 or 1280×720). A 16:9 deck on a 4:3 screen gets distorted or letterboxed — check before you start."),
                b("<strong>Ukryj widok prezentera</strong> (Hide Presenter View) przydaje się, gdy nie masz drugiego monitora, a chcesz tylko odtworzyć pokaz. Wtedy tracisz notatki, więc wydrukuj je albo miej w telefonie.", "<strong>Hide Presenter View</strong> is useful when there is no second monitor and you just want playback. You lose notes then, so print them or keep them on your phone."),
                b("<strong>Odtwarzanie narracji:</strong> jeśli w pliku są nagrania, w Ustaw pokaz wyłącz „Odtwórz narrację” (Play Narrations), chyba że świadomie używasz nagranego głosu. Inaczej Twój głos i nagranie będą mówić jednocześnie.", "<strong>Narration playback:</strong> if the file contains recordings, turn off “Play Narrations” in Set Up Show unless you deliberately use recorded voice. Otherwise your live voice and the recording will talk over each other.")
              ),
              h(b("Lista kontrolna dzień przed i w dniu pokazu", "Checklist the day before and on show day")),
              steps(
                b("<strong>Plik:</strong> zapisz w .pptx i zrób kopie: na pendrive, w chmurze i w mailu do siebie. Sprawdź, czy otwiera się na komputerze z sali (jeśli możesz).", "<strong>File:</strong> save as .pptx and make copies: on a USB stick, in the cloud and in an email to yourself. If possible, check it opens on the venue computer."),
                b("<strong>Media:</strong> jeśli są wideo lub audio, odtwórz je na komputerze z sali z dala od internetu. Osadzone pliki działają lepiej niż linkowane.", "<strong>Media:</strong> if you use video or audio, play them on the venue computer offline. Embedded files work better than linked ones."),
                b("<strong>Tryb prezentera:</strong> podłącz projektor, sprawdź, który ekran jest głównym, włącz Pokaz slajdów i upewnij się, że publiczność widzi slajd, a Ty notatki i zegar.", "<strong>Presenter View:</strong> connect the projector, check which screen is primary, start the show and make sure the audience sees the slide while you see notes and the timer."),
                b("<strong>System:</strong> wyłącz powiadomienia (Tryb skupienia / Nie przeszkadzać), wygaszacz ekranu, aktualizacje systemu i usypianie dysku. Ustaw jasność i głośność.", "<strong>System:</strong> turn off notifications (Focus assist / Do Not Disturb), screensaver, system updates and sleep. Set brightness and volume."),
                b("<strong>Sprzęt:</strong> sprawdź pilot (baterie, zasięg, tryb), kabel HDMI (zapasowy), przejściówki, głośniki i mikrofon. Zapasowe baterie do pilota mają sens tylko wtedy, gdy je masz.", "<strong>Gear:</strong> test the remote (batteries, range, mode), HDMI cable (spare), adapters, speakers and microphone. Spare remote batteries only help if you actually have them."),
                b("<strong>Woda i głos:</strong> szklanka wody przy mównicy, rozgrzanie głosu, kilka głębokich oddechów. Trawienie tekstu na głos skraca czas „eee”.", "<strong>Water and voice:</strong> a glass of water at the lectern, warm up your voice, a few deep breaths. Reading the text aloud reduces filler words.")
              ),
              note(b("Notatki prelegenta to Twoja ściąga", "Speaker notes are your crib sheet"), b(
                "W trybie prezentera widzisz notatki pod slajdem. Pisz je krótko i strukturalnie: 1–2 zdania tezy, potem 3 punkty, a na końcu zdanie przejścia do następnego slajdu („To prowadzi nas do…”). Nie wklejaj całych akapitów — w stresie i tak ich nie przeczytasz. Na wydruku wybierz Plik > Drukuj > Notatki, jeśli chcesz mieć papierową wersję awaryjną.",
                "Presenter View shows notes below the slide. Keep them short and structured: a 1–2 sentence thesis, then 3 points, and finally a transition sentence to the next slide (“This brings us to…”). Do not paste whole paragraphs — under stress you will not read them anyway. For a paper fallback print File > Print > Notes Pages."
              )),
              tip(b("Przygotuj „slajd awaryjny”", "Prepare an “emergency slide”"), b(
                "Na końcu prezentacji (po slajdzie „Dziękuję”, ukrytym przed publicznością) umieść slajd z najważniejszymi liczbami, źródłami i linkami. Gdy ktoś zada pytanie o dane, możesz szybko przeskoczyć do tego slajdu — bez szukania w plikach. Ukryty slajd nie pojawia się w normalnej nawigacji, ale możesz do niego przejść numerem lub hiperłączem.",
                "At the end of the deck (after a hidden “Thank you” slide) put a slide with the key numbers, sources and links. When someone asks about data, you can jump to it quickly — no digging through files. A hidden slide does not appear in normal navigation, but you can reach it by number or a hyperlink."
              )),
              warn(b(
                "Nigdy nie prezentuj z pliku, którego nie masz na dysku lokalnym i nie sprawdziłeś na docelowym komputerze. Chmura bywa niedostępna, pendrive bywa „nieczytelny”, a inna wersja PowerPonta potrafi przesunąć czcionki. Zawsze miej przy sobie drugą kopię i eksport PDF jako ostateczną deskę ratunku.",
                "Never present from a file you do not have locally and have not tested on the target machine. The cloud can be unreachable, the USB stick can be “unreadable” and another PowerPoint version can shift fonts. Always carry a second copy and a PDF export as the last resort."
              )),
              exercise(b("Próba generalna na dwóch ekranach", "A technical rehearsal on two screens"), b(
                "Podłącz swój laptop do drugiego ekranu lub telewizora i uruchom pokaz w trybie prezentera. Sprawdź: podgląd slajdu, notatki, timer, przyciski czołowe/tylne, powiększenie slajdu, wskaźnik laserowy i przejście do slajdu numerem. Wyłącz powiadomienia i sprawdź, czy nie pojawiają się w pokazie.",
                "Connect your laptop to a second screen or TV and start the show in Presenter View. Verify: slide preview, notes, timer, next/previous slide buttons, zoom, laser pointer and jumping to a slide by number. Mute notifications and make sure none appear during the show."
              ),
                b("Publiczność widzi tylko slajd, a Ty notatki i timer", "The audience sees only the slide while you see notes and the timer"),
                b("Powiadomienia i wygaszacz są wyłączone", "Notifications and screensaver are off"),
                b("Pilot lub klawiatura działają bez patrzenia na klawisze", "The remote or keyboard works without looking at the keys"))
            ]),

          l("p8-02", b("Prowadzenie pokazu: sekcje, zoom, wskaźnik, ukryte slajdy", "Delivering the show: sections, zoom, pointer, hidden slides"), 45, 75,
            b("Nawigacja po prezentacji bez błądzenia: sekcje, widok slajdów, Zoom w pokazie, ukrywanie slajdów, wskaźnik i skróty klawiszowe.", "Navigating the deck without getting lost: sections, slide overview, Zoom, hidden slides, pointer and keyboard shortcuts."), [
              lead(b(
                "Podczas pokazu nie chodzi o to, żeby „przeklikać” slajdy, ale żeby swobodnie poruszać się po opowieści: wrócić do wykresu, pokazać szczegół, pominąć slajd, odpowiedzieć na pytanie. PowerPoint daje do tego zestaw narzędzi, które warto mieć w palcach.",
                "A show is not about clicking through slides — it is about moving freely through the story: going back to a chart, showing a detail, skipping a slide, answering a question. PowerPoint gives you tools for that, and they are worth knowing by heart."
              )),
              h(b("Sekcje: struktura prezentacji", "Sections: the deck's structure")),
              steps(
                b("W widoku Normalnym lub Sortowania kliknij prawym przyciskiem na miniaturze slajdu > <strong>Dodaj sekcję</strong> (Add Section). Sekcja zaczyna się od wybranego slajdu.", "In Normal or Slide Sorter view, right-click a thumbnail > <strong>Add Section</strong>. The section starts at the chosen slide."),
                b("Nazwij sekcje tak, jak brzmią w agendzie: „Wstęp”, „Problem”, „Rozwiązanie”, „Wyniki”, „Pytania”. W panelu miniatur możesz zwijać i rozwijać sekcje, co ułatwia pracę nad dużymi prezentacjami.", "Name sections as they appear in the agenda: “Intro”, “Problem”, “Solution”, “Results”, “Q&A”. In the thumbnail pane you can collapse and expand sections, which makes big decks easier to work with."),
                b("W pokazie sekcje pomagają nawigować: prawy przycisk > <strong>Zobacz wszystkie slajdy</strong> (See All Slides) albo klawisz <code>G</code> lub <code>-</code> w zależności od wersji, a potem wybór sekcji i slajdu.", "In the show, sections help navigation: right-click > <strong>See All Slides</strong> (or the <code>G</code> key depending on version), then pick a section and slide."),
                b("Gdy prezentacja jest gotowa, możesz ukryć całe sekcje (prawy przycisk > Ukryj sekcję), żeby nie pojawiały się w pokazie — idealne dla wersji docelowej i materiałów na różne okazje.", "When the deck is ready you can hide whole sections (right-click > Hide Section) so they do not appear in the show — ideal for tailored versions and different occasions.")
              ),
              h(b("Narzędzia w trakcie pokazu", "In-show tools")),
              list(
                b("<strong>Widok slajdów (See All Slides)</strong> — <code>G</code> w Windows lub przycisk „Zobacz wszystkie slajdy” w menu kontekstowym. Siatka miniatur pozwala skoczyć w dowolne miejsce.", "<strong>See All Slides</strong> — <code>G</code> on Windows or the button in the context menu. A thumbnail grid lets you jump anywhere."),
                b("<strong>Zoom (powiększenie)</strong> — w Microsoft 365 dostępny jako osobny slajd Zoom (Wstaw > Zoom > Zoom slajdów), który działa jak interaktywny spis treści: klikasz kartę i przechodzisz do sekcji. W trakcie pokazu możesz też powiększać fragment slajdu (lupa).", "<strong>Zoom</strong> — in Microsoft 365 available as a Zoom slide (Insert > Zoom > Slide Zoom), which acts as an interactive table of contents: click a card and jump to a section. During the show you can also zoom into parts of a slide (magnifier)."),
                b("<strong>Wskaźnik laserowy</strong> — <code>Ctrl + L</code> (lub <code>Ctrl + P</code> dla pisaka). Kliknięcie i przytrzymanie lewego przycisku myszy pokazuje czerwoną kropkę. W nowszych wersjach dostępny jest też wskaźnik z efektem świetlnym.", "<strong>Laser pointer</strong> — <code>Ctrl + L</code> (or <code>Ctrl + P</code> for the pen). Click and hold to show a red dot. Newer versions add a spotlight-style pointer."),
                b("<strong>Pisak i tablica</strong> — <code>Ctrl + P</code> (pen), <code>Ctrl + I</code> (highlighter), <code>Ctrl + E</code> (eraser), <code>E</code> czyści rysunki. Rysowanie po slajdzie jest świetne do wyjaśniania, ale nie zostawia śladu w pliku, jeśli go nie zapiszesz.", "<strong>Pen and whiteboard</strong> — <code>Ctrl + P</code> (pen), <code>Ctrl + I</code> (highlighter), <code>Ctrl + E</code> (eraser), <code>E</code> clears ink. Drawing on slides is great for explaining and leaves no trace unless you save it."),
                b("<strong>Ukrywanie slajdów</strong> — prawy przycisk na slajdzie > Ukryj slajd (Hide Slide). Ukryty slajd jest pomijany w normalnym przechodzeniu, ale dostępny przez numer lub hiperłącze. Idealny na zapasowe materiały.", "<strong>Hiding slides</strong> — right-click a slide > Hide Slide. A hidden slide is skipped in normal navigation but reachable by number or hyperlink. Perfect for backup material."),
                b("<strong>Czarne lub białe tło</strong> — klawisz <code>B</code> (black screen) lub <code>W</code> (white screen) w trakcie pokazu. Przydatne, gdy chcesz, żeby uwaga przeniosła się na Ciebie, albo gdy musisz zrobić przerwę. Powrót tym samym klawiszem.", "<strong>Black or white screen</strong> — press <code>B</code> or <code>W</code> during the show. Useful when you want attention on yourself or need a pause. Press again to return.")
              ),
              note(b("Notatki i prompter bez drugiego ekranu", "Notes and a prompter without a second screen"), b(
                "Jeśli prezentujesz z jednego laptopa bez projektora zewnętrznego (np. przez wideokonferencję), możesz wydzielić okno pokazu i okno prezentera na dwa monitory wirtualne albo użyć wydrukowanych notatek. W Microsoft Teams i Zoomie udział w oknie pozwala pokazać tylko okno pokazu, a nie cały pulpit — publiczność nie zobaczy Twoich notatek.",
                "If you present from a single laptop without an external projector (e.g. over a video call), you can split the show window and Presenter View onto two virtual monitors or use printed notes. In Microsoft Teams and Zoom sharing a window lets you show only the show window, not the whole desktop — the audience will not see your notes."
              )),
              tip(b("Nawiguj bez patrzenia", "Navigate without looking"), b(
                "Naucz się pięciu skrótów na pamięć: <code>→</code> / <code>Space</code> (następny), <code>←</code> (poprzedni), numer + <code>Enter</code> (skok do slajdu), <code>B</code> (czarny ekran), <code>Esc</code> (powrót do edycji). Zwłaszcza skok do numeru jest bezcenny, gdy chcesz wrócić do wykresu z pytania publiczności.",
                "Memorise five shortcuts: <code>→</code> / <code>Space</code> (next), <code>←</code> (previous), number + <code>Enter</code> (jump to slide), <code>B</code> (black screen), <code>Esc</code> (back to editing). Jumping to a number is priceless when you need to return to a chart from an audience question."
              )),
              warn(b(
                "W trybie pokazu nie klikaj prawym przyciskiem „przypadkiem” i nie otwieraj edycji. Jeśli musisz coś poprawić, zatrzymaj pokaz (<code>Esc</code>), popraw, a potem uruchom ponownie od bieżącego slajdu (<code>Shift + F5</code>). Publiczność nie powinna oglądać Twojego pulpitu, menu ani powiadomień.",
                "During a show do not right-click by accident and do not open editing. If you must fix something, stop the show (<code>Esc</code>), fix it and restart from the current slide (<code>Shift + F5</code>). The audience should never see your desktop, menus or notifications."
              )),
              exercise(b("Pokaz z sekcjami i ukrytym slajdem", "A show with sections and a hidden slide"), b(
                "Podziel swoją prezentację na co najmniej trzy sekcje z nazwami. Dodaj slajd „Pytania i źródła”, umieść go na końcu i oznacz jako ukryty. Uruchom pokaz i sprawdź: przejście do sekcji przez widok slajdów, skok numerem do ukrytego slajdu, powrót do slajdu z wykresem, czarny ekran i powrót do slajdu.",
                "Split your deck into at least three named sections. Add a “Questions and sources” slide at the end and mark it hidden. Start the show and test: jumping to a section via See All Slides, jumping to the hidden slide by number, returning to a chart slide, the black screen and returning to the slide."
              ),
                b("Sekcje mają nazwy zgodne z agendą", "Sections are named after agenda items"),
                b("Ukryty slajd nie pojawia się w normalnej nawigacji, ale daje się do niego skoczyć", "The hidden slide is skipped in normal navigation but can be reached"),
                b("Swobodnie wracasz do wcześniejszych slajdów", "You can move back to earlier slides freely"))
            ])
        ]
      },
      {
        title: b("Pokazy specjalne i sytuacje awaryjne", "Special shows and contingencies"),
        lessons: [
          l("p8-03", b("Pokazy niestandardowe, hiperłącza i interaktywne menu", "Custom shows, hyperlinks and interactive menus"), 45, 75,
            b("Pokazy niestandardowe dla różnych odbiorców, hiperłącza do slajdów, przyciski akcji i menu nawigacyjne — prezentacja, która dostosowuje się do rozmowy.", "Custom shows for different audiences, hyperlinks to slides, action buttons and navigation menus — a deck that adapts to the conversation."), [
              lead(b(
                "Czasem jedna prezentacja musi służyć kilku sytuacjom: wersja 5-minutowa dla zarządu, 20-minutowa dla zespołu i wersja na targi. Zamiast tworzyć trzy pliki, możesz zbudować jeden z pokazami niestandardowymi i interaktywną nawigacją.",
                "Sometimes one deck must serve several situations: a 5-minute version for the board, a 20-minute one for the team and a trade-show loop. Instead of making three files, build one with custom shows and interactive navigation."
              )),
              h(b("Pokazy niestandardowe", "Custom shows")),
              steps(
                b("Otwórz <strong>Pokaz slajdów > Pokazy niestandardowe > Niestandardowy pokaz slajdów</strong> (Slide Show > Custom Slide Shows > Custom Shows) i kliknij <strong>Nowy</strong> (New).", "Open <strong>Slide Show > Custom Slide Shows > Custom Shows</strong> and click <strong>New</strong>."),
                b("Nadaj nazwę (np. „Wersja 5 min — Zarząd”), wybierz slajdy z listy i dodaj je w wybranej kolejności. Możesz użyć tych samych slajdów w kilku pokazach.", "Name it (e.g. “5-min Board version”), pick slides from the list and add them in the desired order. The same slides can be reused in several shows."),
                b("Uruchamiaj przez <strong>Pokaz slajdów > Pokazy niestandardowe</strong> i wybór nazwy albo kliknij <strong>Pokaż</strong> w oknie dialogowym. W wersji docelowej możesz też po prostu ustawić w Ustaw pokaz zakres slajdów.", "Run it via <strong>Slide Show > Custom Slide Shows</strong> and choose the name, or click <strong>Show</strong> in the dialog. For a tailored delivery you can also just set a slide range in Set Up Show."),
                b("Na końcu prezentacji możesz dodać slajd z hiperłączami do każdego pokazu niestandardowego — publiczność lub prowadzący wybiera wersję jednym kliknięciem.", "At the end of the deck add a slide with hyperlinks to each custom show — the host or audience picks a version with one click.")
              ),
              h(b("Hiperłącza i przyciski akcji", "Hyperlinks and action buttons")),
              list(
                b("<strong>Hiperłącze do slajdu w tej samej prezentacji:</strong> zaznacz tekst lub obiekt > Wstaw > Łącze (Ctrl + K) > Umieść w tym dokumencie > wybierz slajd. Działa też w pokazie jako skok.", "<strong>Hyperlink to a slide in the same deck:</strong> select text or an object > Insert > Link (Ctrl + K) > Place in This Document > choose a slide. It also jumps during the show."),
                b("<strong>Przycisk akcji (Action Button):</strong> Wstaw > Kształty > przyciski akcji na dole listy (np. „Wstecz”, „Dalej”, „Początek”, „Koniec”). Po narysowaniu otwiera się okno Akcja — ustaw „Przejdź do slajdu” lub „Uruchom program” (to drugie bywa blokowane; raczej go unikaj).", "<strong>Action button:</strong> Insert > Shapes > action buttons at the bottom of the list (e.g. Back, Forward, Beginning, End). After drawing, the Action dialog opens — set “Hyperlink to” a slide or “Run program” (the latter is often blocked; avoid it)."),
                b("<strong>Hiperłącze do zewnętrznej strony lub pliku:</strong> w oknie Łącze wpisz adres URL albo wskaż plik. Pamiętaj, że w pokazie otworzy się przeglądarka — wróć do prezentacji Alt + Tab. Linki do plików lokalnych nie zadziałają na innym komputerze, jeśli plik nie pojedzie razem z prezentacją.", "<strong>Hyperlink to an external page or file:</strong> type the URL or pick a file. In the show a browser opens — return with Alt + Tab. Links to local files will not work on another computer unless the file travels with the deck."),
                b("<strong>Interaktywne menu:</strong> zbuduj slajd-agendę z przyciskami do sekcji (np. „Problem”, „Rozwiązanie”, „Wyniki”) i dodaj na slajdach sekcji mały przycisk „Menu” prowadzący z powrotem. Taki slajd ukryj, żeby nie pojawiał się w zwykłej nawigacji, i wstaw hiperłącze do niego z pierwszego slajdu.", "<strong>Interactive menu:</strong> build an agenda slide with buttons to sections (“Problem”, “Solution”, “Results”) and add a small “Menu” button on section slides that leads back. Hide that slide so it does not appear in normal navigation, and hyperlink to it from the first slide.")
              ),
              note(b("Kolory hiperłączy", "Hyperlink colours"), b(
                "Domyślnie hiperłącza są niebieskie i podkreślone, co potrafi zepsuć estetykę slajdu. Możesz zmienić ich kolory w motywie (Projekt > Warianty > Kolory > Dostosuj kolory > Hiperłącze i Obserwowane hiperłącze) albo sformatować pojedyncze łącze jako zwykły kształt z akcją — wtedy wygląda jak przycisk, a nie link.",
                "By default hyperlinks are blue and underlined, which can ruin the look. Change their colours in the theme (Design > Variants > Colors > Customize Colors > Hyperlink and Followed Hyperlink) or format an individual link as a plain shape with an action — then it looks like a button rather than a link."
              )),
              tip(b("Zamiast slajdów-załączników: ukryte slajdy + łącze", "Instead of appendix slides: hidden slides + links"), b(
                "Jeśli masz w prezentacji slajdy z dodatkowymi danymi (np. szczegółowe tabele, metodologia, źródła), oznacz je jako ukryte i dodaj na głównym slajdzie mały przycisk „Szczegóły”. W normalnej narracji ich nie widać, ale gdy ktoś zapyta, jedno kliknięcie pokazuje odpowiedź. To robi wrażenie przygotowanego prelegenta.",
                "If your deck has slides with extra data (detailed tables, methodology, sources), mark them hidden and add a small “Details” button on the main slide. They stay out of the regular flow, but one click answers a question. It makes you look like a well-prepared presenter."
              )),
              warn(b(
                "Każde hiperłącze i przycisk przetestuj w trybie pokazu, nie tylko w edycji. Upewnij się, że po powrocie z linku zewnętrznego wracasz do właściwego slajdu, a przyciski „Dalej/Wstecz” nie prowadzą w slepą uliczkę. Interaktywne menu bez testu to proszenie się o zawstydzające kliknięcia na scenie.",
                "Test every hyperlink and button in Slide Show mode, not just in editing. Make sure that after returning from an external link you land on the right slide and that “Next/Back” buttons do not lead to a dead end. An untested interactive menu is an invitation to embarrassing clicks on stage."
              )),
              exercise(b("Interaktywne menu prezentacji", "An interactive presentation menu"), b(
                "Dodaj do swojej prezentacji slajd-menu z trzema przyciskami do sekcji oraz przycisk „Menu” na slajdach sekcji. Oznacz slajd-menu jako ukryty i dodaj do niego hiperłącze z pierwszego slajdu. Sprawdź w pokazie, czy każda ścieżka działa i czy można wrócić do menu z dowolnego miejsca.",
                "Add a menu slide to your deck with three buttons to sections and a “Menu” button on section slides. Mark the menu slide as hidden and hyperlink to it from the first slide. Test in the show that every path works and you can return to the menu from anywhere."
              ),
                b("Menu i przyciski działają w pokazie", "The menu and buttons work in Slide Show mode"),
                b("Slajd-menu jest ukryty w normalnej nawigacji", "The menu slide is hidden from normal navigation"),
                b("Każda ścieżka ma powrót do menu", "Every path has a way back to the menu"))
            ]),

          l("p8-04", b("Trudne sytuacje: pytania, czas, trema i awarie", "Difficult moments: questions, time, nerves and breakdowns"), 40, 75,
            b("Jak radzić sobie z pytaniami, pilnować czasu, mówić pewnie i co robić, gdy sprzęt zawiedzie. Plan awaryjny na każdą prezentację.", "How to handle questions, watch the clock, speak with confidence and recover when gear fails. A fallback plan for every presentation."), [
              lead(b(
                "Nawet najlepiej przygotowana prezentacja spotka się z pytaniem, na które nie masz gotowej odpowiedzi, skróconym czasem albo projektorem, który nie chce współpracować. Różnica między amatorem a profesjonalistą polega na tym, że profesjonalista ma plan na takie momenty.",
                "Even the best-prepared talk meets a question you have no ready answer for, a shortened time slot or a projector that refuses to cooperate. The difference between an amateur and a professional is that the professional has a plan for such moments."
              )),
              h(b("Pytania publiczności", "Audience questions")),
              list(
                b("<strong>Wysłuchaj do końca.</strong> Nie przerywaj, nie poprawiaj, nie zaczynaj odpowiadać w połowie zdania. Kiwnij głową, zanotuj pytanie — zwłaszcza gdy jest kilka naraz.", "<strong>Listen to the end.</strong> Do not interrupt, correct or start answering mid-question. Nod, jot the question down — especially when several come at once."),
                b("<strong>Powturz pytanie.</strong> „Pytanie dotyczyło tego, czy…” — dzięki temu cała sala słyszy kontekst, a Ty zyskujesz kilka sekund na zastanowienie.", "<strong>Repeat the question.</strong> “The question was whether…” — the whole room hears the context and you gain a few seconds to think."),
                b("<strong>Odpowiadaj krótko, potem rozwiń, jeśli trzeba.</strong> Najpierw zdanie z odpowiedzią, potem uzasadnienie, potem ewentualny szczegół. Jeśli nie wiesz — powiedz to wprost: „Nie mam teraz tych danych; sprawdzę i wrócę z odpowiedzią”. To buduje zaufanie bardziej niż improwizowanie.", "<strong>Answer briefly, then expand if needed.</strong> First a sentence with the answer, then the reason, then an optional detail. If you do not know — say so plainly: “I don't have that data now; I'll check and get back to you.” That builds more trust than improvising."),
                b("<strong>Pytanie podchwytliwe lub wrogie:</strong> nie wchodź w spór. Przyjmij do wiadomości, oddziel osobę od problemu, wróć do faktów albo zaproponuj rozmowę po prezentacji. „Rozumiem wątpliwość; w naszych danych wygląda to tak…” działa lepiej niż „To nieprawda”.", "<strong>Loaded or hostile questions:</strong> do not argue. Acknowledge, separate the person from the problem, return to facts or offer to talk after the talk. “I understand the concern; our data shows…” works better than “That's not true”."),
                b("<strong>Brak pytań.</strong> Zadaj pytanie sobie sam albo przygotuj wcześniej „pytanie na rozgrzewkę” — np. „Często pytacie, skąd wzięliśmy te dane…”. Publiczność odetchnie i ktoś się odezwie.", "<strong>No questions.</strong> Ask yourself a question or prepare a “warm-up question” — e.g. “People often ask where these numbers come from…”. The room relaxes and someone speaks up.")
              ),
              h(b("Czas, trema, awarie", "Time, nerves, failures")),
              steps(
                b("<strong>Pilnuj czasu jak nawigator.</strong> Zapisz na notatkach punkty kontrolne: „po 5 min — slajd 4”, „po 15 min — slajd 10”. Miej wersję skróconą: wiedz, które slajdy możesz pominąć, żeby dojść do wniosków na czas.", "<strong>Watch time like a navigator.</strong> Write checkpoints on your notes: “at 5 min — slide 4”, “at 15 min — slide 10”. Have a short version: know which slides you can skip to reach the conclusion on time."),
                b("<strong>Z tremy pomaga rytuał:</strong> kilka wolnych oddechów (wdech 4 s, wydech 6 s), rozluźnienie barków, szklanka wody i pierwsze zdanie nauczone na pamięć. Nie musisz być idealny — publiczność chce zrozumieć przekaz, nie oceniać Twojej perfekcji.", "<strong>For nerves, use a ritual:</strong> a few slow breaths (in 4 s, out 6 s), relax your shoulders, drink water and memorise the first sentence. You do not have to be perfect — the audience wants to understand the message, not judge your perfection."),
                b("<strong>Projektor nie działa:</strong> nie panikuj i nie tłumacz się długo. Przełącz na laptopa (Win + P), sprawdź kabel, a jeśli to nie pomoże, poproś o wsparcie techniczne i rozpocznij od części, którą możesz opowiedzieć bez slajdów. Miej wcześniej PDF na telefonie i wysłany mailem do siebie.", "<strong>Projector fails:</strong> do not panic or over-apologise. Switch output to the laptop (Win + P), check the cable and if that fails ask for tech support and start with the part you can tell without slides. Keep a PDF on your phone and emailed to yourself."),
                b("<strong>Plik się nie otwiera:</strong> użyj kopii z pendrive'a lub PDF. Jeśli masz tylko PDF, poproś o zmianę slajdów w rytmie, który narzucisz głosem — publiczność tego nie zauważy, jeśli mówisz pewnie.", "<strong>File will not open:</strong> use the copy on the USB stick or the PDF. If you only have the PDF, ask someone to advance slides at your pace — the audience will not notice if you sound confident."),
                b("<strong>Zapomniałeś, co dalej:</strong> wróć do tytułu slajdu i zdania przejścia zapisanego w notatkach. Nikt nie zna Twojego skryptu na pamięć. Krótka pauza i łyk wody są niedostrzegalne, a dają czas na zebranie myśli.", "<strong>You forgot what comes next:</strong> go back to the slide title and the transition sentence in your notes. Nobody knows your script by heart. A short pause and a sip of water go unnoticed and give you time to collect yourself.")
              ),
              note(b("Pytania na końcu czy w trakcie?", "Questions at the end or during the talk?"), b(
                "Na początku powiedz, jak chcesz pracować: „Pytania proszę na końcu” albo „Jeśli coś jest niejasne, przerywajcie — chętnie wyjaśnię na bieżąco”. Pierwsze ustawienie chroni rytm opowieści, drugie buduje zaangażowanie. W obu przypadkach przygotuj się na pytanie „a czy to zadziała w naszym przypadku?” — miej pod ręką jeden konkretny przykład.",
                "At the start, say how you want to work: “Please hold questions until the end” or “If anything is unclear, interrupt — I'm happy to explain as we go.” The first protects the story's rhythm, the second builds engagement. In both cases prepare for “will this work in our case?” — have one concrete example ready."
              )),
              tip(b("Zakończenie, które zostaje w pamięci", "An ending that sticks"), b(
                "Nie kończ slajdem „Dziękuję za uwagę” bez niczego więcej. Ostatni slajd powinien zawierać jedno zdanie z główną myślą, jedno wezwanie do działania (co dalej, kogo zapytać, gdzie poczytać) i dane kontaktowe. Powiedz to zdanie na głos, zanim pozwolisz na pytania.",
                "Do not end on a bare “Thank you for your attention” slide. The last slide should hold one sentence with the key idea, one call to action (what next, whom to ask, where to read more) and contact details. Say that sentence aloud before you open the floor for questions."
              )),
              warn(b(
                "Nie improwizuj odpowiedzi na pytanie o dane, prawo czy bezpieczeństwo, jeśli nie jesteś pewien. Jedno „sprawdzę i wrócę z odpowiedzią” jest w porządku; wymyślona liczba może Cię kosztować reputację. Zapisz pytanie w notatkach, wróć do niego po prezentacji i odpowiedz mailowo wszystkim zainteresowanym.",
                "Do not improvise answers about data, law or safety unless you are sure. One “I'll check and get back to you” is fine; an invented number can cost you your reputation. Note the question, follow up after the talk and reply by email to everyone interested."
              )),
              exercise(b("Plan awaryjny i pytanie na rozgrzewkę", "A fallback plan and a warm-up question"), b(
                "Przygotuj jednostronicowy plan awaryjny dla swojej prezentacji: gdzie są kopie pliku, co zrobisz, gdy nie działa projektor, które slajdy pominiesz przy skróconym czasie, jakie trzy zdania powiesz na zakończenie. Zapisz też jedno pytanie na rozgrzewkę i jedno pytanie, którego się boisz — z krótką odpowiedzią.",
                "Prepare a one-page fallback plan for your talk: where the file copies are, what you do if the projector fails, which slides you skip when time is short, what three sentences you say at the end. Also write one warm-up question and one question you fear — with a short answer."
              ),
                b("Plan awaryjny mieści się na jednej stronie", "The fallback plan fits on one page"),
                b("Wiesz, które slajdy możesz pominąć przy skróconym czasie", "You know which slides to skip when time is short"),
                b("Masz gotowe zdanie zakończenia i odpowiedź na trudne pytanie", "You have a closing sentence and an answer to the hard question"))
            ])
        ]
      }
    ],
    project: {
      title: b("Projekt kursu: gotowa do pokazu prezentacja", "Course project: a presentation ready to perform"),
      text: b("Przygotuj swoją prezentację do wystąpienia na żywo: skonfiguruj pokaz z trybem prezentera, podziel ją na sekcje, dodaj ukryte slajdy zapasowe, interaktywne menu oraz plan awaryjny.", "Prepare your deck for a live talk: configure Presenter View, split it into sections, add hidden backup slides, an interactive menu and a fallback plan."),
      checklist: [
        b("Pokaz skonfigurowany na dwóch ekranach z trybem prezentera", "The show is configured for two screens with Presenter View"),
        b("Co najmniej trzy sekcje i jeden ukryty slajd zapasowy", "At least three sections and one hidden backup slide"),
        b("Interaktywne menu przetestowane w pokazie", "An interactive menu tested in the show"),
        b("Plan awaryjny i zakończenie zapisane na jednej stronie", "A fallback plan and closing written on one page")
      ]
    }
  });
})();
