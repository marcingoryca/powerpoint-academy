/* SLIDE — kurs 09: Współpraca i recenzja / Collaboration and review */
(function () {
  const { b, p, h, lead, list, steps, tip, warn, note, code, exercise, l, c } = window.WD;

  c({
    id: "wspolpraca",
    title: b("Współpraca i recenzja", "Collaboration and review"),
    subtitle: b("Praca zespołowa nad prezentacją: współautorstwo w chmurze, komentarze, porównywanie wersji, recenzja i dostępność.", "Teamwork on a deck: cloud co-authoring, comments, version comparison, review and accessibility."),
    level: "ninja",
    hours: 3,
    palette: ["#1d4ed8", "#f59e0b"],
    motif: "collab",
    icon: "user",
    description: b(
      "Prezentacje w organizacjach rzadko powstają w pojedynkę. Ten kurs pokazuje, jak pracować nad slajdami w zespole bez wysyłania dziesiątek plików „final_v3”: współautorstwo w OneDrive lub SharePoint, komentarze i wzmianki, porównywanie i scalanie prezentacji, recenzja oraz budowanie dostępności, która nikogo nie wyklucza.",
      "Presentations in organisations are rarely a solo effort. This course shows how to work on slides as a team without emailing dozens of “final_v3” files: co-authoring in OneDrive or SharePoint, comments and mentions, comparing and merging decks, review and building accessibility that excludes no one."
    ),
    outcomes: [
      b("Pracujesz w chmurze ze współautorami i wiesz, jak uniknąć konfliktów wersji.", "You work in the cloud with co-authors and know how to avoid version conflicts."),
      b("Prowadzisz recenzję z komentarzami, śledzeniem zmian i porównywaniem prezentacji.", "You run a review with comments, tracked changes and deck comparison."),
      b("Sprawdzasz i poprawiasz dostępność prezentacji: alt text, kontrast, kolejność odczytu, napisy.", "You check and fix deck accessibility: alt text, contrast, reading order, captions.")
    ],
    modules: [
      {
        title: b("Praca zespołowa", "Teamwork"),
        lessons: [
          l("w9-01", b("Udostępnianie i współautorstwo w chmurze", "Sharing and cloud co-authoring"), 45, 75,
            b("OneDrive i SharePoint jako wspólne miejsce pracy, uprawnienia, współautorstwo w czasie rzeczywistym i historia wersji.", "OneDrive and SharePoint as a shared workspace, permissions, real-time co-authoring and version history."), [
              lead(b(
                "Klasyczny sposób pracy „każdy robi swoje slajdy, potem sklejamy” kończy się dziesiątkami plików i pytaniem „która wersja jest aktualna?”. Współautorstwo w chmurze rozwiązuje ten problem u źródła: wszyscy pracują na jednym pliku, widzą zmiany na bieżąco i mogą wrócić do dowolnej wcześniejszej wersji.",
                "The classic “everyone builds their own slides, then we merge” approach ends in dozens of files and the question “which version is current?”. Cloud co-authoring solves the problem at its root: everyone works in one file, sees changes live and can return to any earlier version."
              )),
              h(b("Gdzie trzymać prezentację zespołową", "Where to keep a team deck")),
              list(
                b("<strong>OneDrive</strong> — dobre dla małych zespołów i plików roboczych. Plik ma jednego właściciela, który zarządza uprawnieniami.", "<strong>OneDrive</strong> — good for small teams and work-in-progress files. The file has one owner who manages permissions."),
                b("<strong>SharePoint (witryna zespołu)</strong> — dobre dla organizacji: plik jest własnością zespołu, a nie jednej osoby, i przetrwa jej odejście lub urlop. Współautorstwo działa tak samo jak w OneDrive.", "<strong>SharePoint (team site)</strong> — good for organisations: the file belongs to the team rather than one person and survives holidays or departures. Co-authoring works just like in OneDrive."),
                b("<strong>Microsoft Teams</strong> — udostępniając plik w czacie lub kanale, w praktyce umieszczasz go w OneDrive lub SharePoint. Zakładka Pliki w kanale to wygodny punkt wejścia dla zespołu.", "<strong>Microsoft Teams</strong> — sharing a file in a chat or channel actually places it in OneDrive or SharePoint. The Files tab in a channel is a convenient team entry point."),
                b("<strong>Pliki lokalne i pendrive</strong> — dobre do pracy indywidualnej offline. Do współpracy się nie nadają, chyba że celowo wymieniasz wersje i łączysz je ręcznie.", "<strong>Local files and USB sticks</strong> — fine for solo offline work. They are not for collaboration unless you deliberately exchange versions and merge them by hand.")
              ),
              h(b("Udostępnianie z właściwymi uprawnieniami", "Sharing with the right permissions")),
              steps(
                b("Otwórz prezentację w PowerPoint dla sieci Web lub na komputerze i kliknij <strong>Udostępnij</strong> (Share) w prawym górnym rogu.", "Open the deck in PowerPoint for the web or on the desktop and click <strong>Share</strong> in the top-right corner."),
                b("Wybierz, kto ma dostęp: konkretne osoby, zespół lub „osoby w organizacji”. Zdecyduj, czy mają <strong>edytować</strong> (Can edit), czy tylko <strong>wyświetlać</strong> (Can view). Do recenzji często wystarczy „wyświetlanie” z komentarzami lub „edytowanie” dla wybranych.", "Choose who gets access: specific people, a team or “people in your organisation”. Decide whether they can <strong>edit</strong> or only <strong>view</strong>. For review, view access with comments or edit access for a few reviewers is often enough."),
                b("W polu wiadomości napisz krótko, czego oczekujesz: „Proszę o uwagi do slajdów 4–8 do czwartku”. Bez tego recenzenci nie wiedzą, od czego zacząć.", "In the message box state briefly what you need: “Please review slides 4–8 by Thursday”. Without it reviewers do not know where to start."),
                b("Sprawdź ustawienia zaawansowane (koło zębate w oknie udostępniania): czy odbiorcy mogą ponownie udostępniać, czy wygasanie linku jest potrzebne. Do wrażliwych prezentacji nie używaj linku „każdy z linkiem”.", "Check advanced settings (gear icon in the sharing dialog): whether recipients can reshare, whether link expiry is needed. For sensitive decks never use “anyone with the link”."),
                b("Ustal strukturę pliku, żeby uniknąć kolizji: np. jedna osoba odpowiada za sekcję, slajdy mają inicjały w notatkach, a zmiany wprowadzane są w ustalonych godzinach.", "Set a working structure to avoid collisions: e.g. one owner per section, initials in notes, changes made at agreed times.")
              ),
              h(b("Współautorstwo w praktyce", "Co-authoring in practice")),
              list(
                b("<strong>AutoSave</strong> (Automatyczny zapis) musi być włączony — w chmurze to on zapisuje każdą zmianę i umożliwia współpracę w czasie rzeczywistym. Jeśli plik jest offline, AutoSave jest niedostępny, a zmiany zsynchronizują się po połączeniu.", "<strong>AutoSave</strong> must be on — in the cloud it saves every change and enables real-time collaboration. If the file is offline, AutoSave is unavailable and changes sync once you reconnect."),
                b("<strong>Kto jest obecnie w pliku</strong> — w prawym górnym rogu widać inicjały lub zdjęcia osób pracujących nad prezentacją. Kliknij awatar, żeby zobaczyć, na którym slajdzie pracuje dana osoba, albo podążaj za nią (Follow).", "<strong>Who is in the file</strong> — initials or photos of people working on the deck appear in the top-right corner. Click an avatar to see which slide they are on or follow them."),
                b("<strong>Kolizje</strong> — jeśli dwie osoby edytują ten sam tekst jednocześnie, PowerPoint pokazuje konflikt i pozwala wybrać wersję. Najprościej unikać kolizji: każdy edytuje swój obszar slajdu (np. oddzielne pola), a zmiany w tym samym polu robi się po kolei.", "<strong>Collisions</strong> — if two people edit the same text at once, PowerPoint flags a conflict and lets you choose. Easiest way to avoid them: each person edits their own area (e.g. separate boxes) and edits to the same box happen one after another."),
                b("<strong>Historia wersji</strong> (Plik > Historia / File > History) — lista zapisanych wersji z czasem i autorem. Możesz przywrócić całą wersję albo porównać z bieżącą. To Twoja sieć bezpieczeństwa, gdy ktoś przypadkiem usunie slajdy.", "<strong>Version history</strong> (File > History) — a list of saved versions with time and author. You can restore a whole version or compare it with the current one. It is your safety net when someone accidentally deletes slides."),
                b("<strong>Tryb offline</strong> — jeśli nie masz internetu, pracuj dalej; po połączeniu zmiany się zsynchronizują. Uważaj na pracę dwóch osób offline na tym samym pliku — wtedy powstaną rozbieżne kopie.", "<strong>Offline mode</strong> — keep working without internet; changes sync when you reconnect. Be careful with two people working offline on the same file — that creates diverging copies.")
              ),
              note(b("Komentarze zamiast maili", "Comments instead of emails"), b(
                "Zamiast pisać do autora „a na slajdzie 7 jest literówka”, dodaj komentarz bezpośrednio przy slajdzie (Recenzja > Nowy komentarz / Review > New Comment). Autor widzi go w kontekście, może odpowiedzieć i oznaczyć jako rozwiązany. W komentarzu możesz użyć @, żeby zawołać konkretną osobę — dostanie powiadomienie.",
                "Instead of emailing the author “there's a typo on slide 7”, add a comment right on the slide (Review > New Comment). The author sees it in context, can reply and mark it resolved. Use @ in a comment to mention someone — they get a notification."
              )),
              tip(b("Ustal zasady na starcie", "Agree on rules up front"), b(
                "Współautorstwo idzie gładko, gdy zespół ma proste zasady: kto jest właścicielem slajdu, gdzie piszemy uwagi (komentarze, nie maile), jak nazywamy wersje i kiedy jest zamrożenie treści (content freeze) przed wysyłką. Dziesięć minut ustaleń oszczędza godziny sprzątania.",
                "Co-authoring goes smoothly when the team has simple rules: who owns which slide, where feedback lives (comments, not email), how versions are named and when the content freeze happens before delivery. Ten minutes of agreement saves hours of cleanup."
              )),
              warn(b(
                "Nie wysyłaj prezentacji z chmury jako załącznika .pptx, jeśli chcesz zachować współpracę — wyślij <strong>łącze</strong> (link). Załącznik tworzy kopię, która natychmiast się rozjeżdża z oryginałem. Jeśli ktoś musi mieć plik offline, oznacz go datą i wersją i poinformuj, że to kopia robocza.",
                "Do not send a cloud deck as an email .pptx attachment if you want to keep collaborating — send a <strong>link</strong>. An attachment creates a copy that immediately diverges from the original. If someone needs an offline file, date and version it and say clearly it is a working copy."
              )),
              exercise(b("Wspólna prezentacja w chmurze", "A shared cloud presentation"), b(
                "Przenieś swoją prezentację do OneDrive lub SharePoint, włącz AutoSave i udostępnij ją jednej osobie z uprawnieniem do edycji. Poproś ją o zmianę jednego slajdu, a sam w tym czasie edytuj inny. Sprawdź awatary współautorów, dodaj komentarz z wzmianką @ i zajrzyj do historii wersji.",
                "Move your deck to OneDrive or SharePoint, turn on AutoSave and share it with one person with edit access. Ask them to change one slide while you edit another. Check the co-author avatars, add a comment with an @mention and look at version history."
              ),
                b("Plik jest w chmurze, a AutoSave włączony", "The file is in the cloud and AutoSave is on"),
                b("Druga osoba może edytować i widać jej obecność", "A second person can edit and their presence is visible"),
                b("Historia wersji pokazuje zmiany obu osób", "Version history shows both people's changes"))
            ]),

          l("w9-02", b("Komentarze, śledzenie zmian i recenzja", "Comments, tracked changes and review"), 45, 75,
            b("Prowadzenie recenzji bez bałaganu: komentarze, odpowiedzi, wzmianki, śledzenie zmian i tryb recenzji, Lista kontrolna recenzenta.", "Running a clean review: comments, replies, mentions, tracked changes and review mode. A reviewer's checklist."), [
              lead(b(
                "Recenzja prezentacji to nie „przejrzałem, jest ok”. To świadomy proces: autor wskazuje, na czym mu zależy, recenzenci zgłaszają uwagi w kontekście, a autor decyduje, co przyjąć. PowerPoint ma do tego komentarze i śledzenie zmian — trzeba tylko wiedzieć, jak z nich korzystać.",
                "Reviewing a deck is not “looked at it, fine”. It is a deliberate process: the author says what matters, reviewers raise points in context and the author decides what to accept. PowerPoint has comments and tracked changes for this — you just need to know how to use them."
              )),
              h(b("Komentarze: dobre praktyki", "Comments: good practice")),
              list(
                b("<strong>Komentarz do slajdu, nie do całej prezentacji.</strong> Zaznacz fragment tekstu lub obiekt, jeśli uwaga dotyczy konkretnie jego — komentarz będzie przypięty do właściwego miejsca.", "<strong>Comment on the slide, not the whole deck.</strong> Select a piece of text or an object when the note is about it — the comment anchors to the right spot."),
                b("<strong>Pisz konkretnie:</strong> nie „słabo widać”, tylko „wykres na slajdzie 6: etykiety osi za małe na projektor, proponuję 14 pt”. Podaj działanie, nie tylko ocenę.", "<strong>Be specific:</strong> not “hard to see”, but “chart on slide 6: axis labels too small for the projector, suggest 14 pt”. Offer an action, not just a judgement."),
                b("<strong>Używaj wzmianek @</strong>, gdy chcesz, żeby konkretna osoba odpowiedziała. Osoba dostaje powiadomienie z linkiem do komentarza.", "<strong>Use @mentions</strong> when a specific person should respond. They get a notification with a link to the comment."),
                b("<strong>Odpowiadaj w wątku.</strong> Kliknij komentarz i odpowiedz (Reply), zamiast tworzyć nowy obok. Wątek można oznaczyć jako <strong>rozwiązany</strong> (Resolve), gdy sprawa jest zamknięta.", "<strong>Reply in the thread.</strong> Click the comment and Reply instead of creating a new one next to it. Mark the thread <strong>Resolved</strong> when done."),
                b("<strong>Filtruj i przeglądaj:</strong> Recenzja > Pokaż komentarze / Następny komentarz (Show Comments / Next). W okienku komentarzy możesz filtrować po autorze i statusie, a na koniec usunąć wszystkie rozwiązane.", "<strong>Filter and review:</strong> Review > Show Comments / Next. In the Comments pane you can filter by author and status and finally delete all resolved ones.")
              ),
              h(b("Śledzenie zmian i porównywanie", "Track changes and compare")),
              steps(
                b("<strong>Śledzenie zmian</strong> (Recenzja > Śledź zmiany / Review > Track Changes) włącza zapis edycji: PowerPoint zapamiętuje, kto co dodał, usunął lub sformatował. Autor może potem zaakceptować (Accept) lub odrzucić (Reject) każdą zmianę.", "<strong>Track Changes</strong> (Review > Track Changes) records edits: PowerPoint remembers who added, deleted or formatted what. The author can then Accept or Reject each change."),
                b("<strong>Pokaż zaznaczenie</strong> (Show Markup): wybierz, czy widzieć zmiany konkretnych osób, komentarze i formatowanie. Możesz też przełączyć widok na „Wszystkie zaznaczenia” albo „Bez zaznaczeń”, żeby zobaczyć finalny wygląd.", "<strong>Show Markup</strong>: choose whether to see specific reviewers' changes, comments and formatting. You can also switch to “All Markup” or “No Markup” to see the final appearance."),
                b("<strong>Recenzent</strong> (Reviewer): w oknie opcji śledzenia ustaw swoje imię i inicjały, żeby autor wiedział, czyje są zmiany. Dobre praktyki: jeden recenzent = jeden zakres slajdów, żeby uwagi się nie nakładały.", "<strong>Reviewer</strong>: set your name and initials in tracking options so the author knows whose changes are whose. Good practice: one reviewer = one slide range so notes do not overlap."),
                b("<strong>Porównaj</strong> (Recenzja > Porównaj / Review > Compare): wskaż prezentację oryginalną i zmodyfikowaną. PowerPoint połączy je w widok porównania z panelami zmian i komentarzy. To ratunek, gdy ktoś wysłał plik mailem i nie wiesz, co zmienił.", "<strong>Compare</strong> (Review > Compare): point to the original and the modified presentation. PowerPoint merges them into a comparison view with a revisions pane. A lifesaver when someone emailed a file and you do not know what changed."),
                b("<strong>Zaakceptuj wszystko / Odrzuć wszystko</strong> (Accept All / Reject All) — używaj ostrożnie, po przejrzeniu zmian. Na koniec wyłącz śledzenie zmian przed publikacją, żeby nie zostały znaczniki w pliku.", "<strong>Accept All / Reject All</strong> — use carefully after reviewing. Finally turn Track Changes off before publishing so no markup remains in the file.")
              ),
              note(b("Komentarze w eksporcie PDF", "Comments in PDF export"), b(
                "W Plik > Eksport > Utwórz dokument PDF/XPS możesz w opcjach publikowania zaznaczyć „Dokument i zaznaczenie” (Document and markup), jeśli chcesz, żeby komentarze i zmiany trafiły do PDF jako uwagi. Do wersji dla publiczności wybierz „Dokument” albo najpierw usuń komentarze. Do recenzji wyślij PDF z zaznaczeniem — recenzent może dopisywać uwagi w czytniku.",
                "In File > Export > Create PDF/XPS you can tick “Document and markup” in Publish Options if you want comments and changes to appear as PDF annotations. For an audience version pick “Document” or delete comments first. For review, send the PDF with markup — reviewers can add notes in their reader."
              )),
              tip(b("Reguła trzech rund", "The three-round rule"), b(
                "Dobra recenzja prezentacji ma najwyżej trzy rundy: (1) struktura i treść — czy historia się trzyma, (2) slajdy — czytelność, dane, wykresy, (3) język i literówki. Nie mieszaj porządkowania treści z poprawianiem przecinków w jednej rundzie, bo autor utonie w uwagach i straci z oczu najważniejsze.",
                "A good review has at most three rounds: (1) structure and content — does the story hold, (2) slides — readability, data, charts, (3) language and typos. Do not mix restructuring with comma fixing in one round, or the author drowns in notes and loses sight of what matters."
              )),
              warn(b(
                "Nie edytuj cudzej prezentacji „na żywo” bez uzgodnienia i nie zostawiaj po sobie komentarzy typu „do poprawy” bez wskazania, co i jak. Recenzja to nie ocena, tylko pomoc w poprawieniu. Jeśli musisz wprowadzić zmianę samodzielnie, włącz śledzenie zmian — autor będzie widział każdy ruch i mógł go zaakceptować lub odrzucić.",
                "Do not edit someone else's deck “live” without agreement and do not leave comments like “needs work” without saying what and how. Review is not grading, it is help to improve. If you must make the change yourself, turn Track Changes on — the author will see every edit and can accept or reject it."
              )),
              exercise(b("Recenzja dwóch slajdów", "A two-slide review"), b(
                "Poproś kolegę o udostępnienie dwóch slajdów (albo weź swoje i poproś o recenzję). Dodaj trzy konkretne komentarze z propozycją poprawy, jedną wzmiankę @ i odpowiedz na uwagę recenzenta. Włącz śledzenie zmian, wprowadź jedną drobną edycję, a potem przejrzyj zmiany jako autor.",
                "Ask a colleague to share two slides (or take yours and ask for review). Add three specific comments with a proposed fix, one @mention and reply to one reviewer note. Turn on Track Changes, make one small edit, then review the changes as the author."
              ),
                b("Trzy komentarze są konkretne i przypięte do właściwych elementów", "Three comments are specific and anchored to the right elements"),
                b("Wątek komentarza ma odpowiedź i jest rozwiązany", "A comment thread has a reply and is resolved"),
                b("Zmiany z śledzenia są widoczne w panelu recenzji", "Tracked changes show up in the revisions pane"))
            ])
        ]
      },
      {
        title: b("Dostępność i gotowość do publikacji", "Accessibility and publishing readiness"),
        lessons: [
          l("w9-03", b("Dostępność prezentacji: alt text, kontrast, kolejność odczytu", "Deck accessibility: alt text, contrast, reading order"), 45, 80,
            b("Jak sprawdzić dostępność w PowerPoncie (Sprawdź ułatwienia dostępu), pisać dobry tekst alternatywny, dobierać kontrast i porządkować kolejność odczytu oraz tytuły slajdów.", "How to check accessibility in PowerPoint (Accessibility Checker), write good alt text, choose contrast, tidy reading order and slide titles."), [
              lead(b(
                "Dostępna prezentacja to nie „wersja dla niepełnosprawnych”. To prezentacja, którą każdy może przeczytać i zrozumieć: w sali z projektorem, na telefonie, z czytnikiem ekranu, w druku i w eksporcie PDF. Wiele zasad dostępności to jednocześnie zasady dobrego projektowania — czytelny kontrast, jasna struktura, opisane obrazy pomagają wszystkim.",
                "An accessible deck is not a “version for the disabled”. It is a deck anyone can read and understand: in a room with a projector, on a phone, with a screen reader, in print and in PDF export. Many accessibility rules are also good design rules — clear contrast, clear structure and described images help everyone."
              )),
              h(b("Sprawdź ułatwienia dostępu", "Accessibility Checker")),
              steps(
                b("Otwórz <strong>Recenzja > Sprawdź ułatwienia dostępu</strong> (Review > Check Accessibility). Panel po prawej pokaże listę problemów z podziałem na kategorie: błędy, ostrzeżenia, wskazówki.", "Open <strong>Review > Check Accessibility</strong>. The pane on the right lists issues by category: errors, warnings, tips."),
                b("Kliknij pozycję na liście, żeby przejść do problematycznego slajdu lub obiektu. Pod listą znajdziesz wyjaśnienie, dlaczego to ważne i jak to naprawić (Additional Information).", "Click an item to jump to the problem slide or object. Below the list you will find why it matters and how to fix it (Additional Information)."),
                b("Naprawiaj od góry: brakujące tytuły slajdów, brakujący tekst alternatywny, zbyt niski kontrast, zduplikowane lub nieopisane elementy. Uruchamiaj sprawdzanie ponownie po każdej większej zmianie.", "Fix from the top: missing slide titles, missing alt text, low contrast, duplicate or undescribed elements. Re-run the check after every major change."),
                b("Sprawdź też, czy plik ma ustawiony <strong>język</strong> (Recenzja > Język / Review > Language) — to wpływa na wymowę czytnika ekranu i sprawdzanie pisowni. Dla fragmentów w innym języku ustaw język lokalnie.", "Also check the file <strong>language</strong> (Review > Language) — it affects screen reader pronunciation and spell-check. For passages in another language set the language locally.")
              ),
              h(b("Tekst alternatywny, który naprawdę opisuje", "Alt text that actually describes")),
              list(
                b("<strong>Alt text</strong> (tekst alternatywny) to opis obiektu dla osób, które go nie widzą: zdjęcia, wykresu, ikony, schematu. Dodasz go przez prawy przycisk > Edytuj tekst alternatywny (Edit Alt Text) albo w okienku zaznaczania. Czytnik ekranu odczyta ten opis.", "<strong>Alt text</strong> is a description of an object for people who cannot see it: a photo, chart, icon, diagram. Add it via right-click > Edit Alt Text or in the Selection Pane. A screen reader reads it aloud."),
                b("<strong>Dobre alt text</strong> mówi, co obiekt pokazuje i dlaczego jest na slajdzie — nie „zdjęcie” ani nie nazwa pliku. Np. „Wykres słupkowy: przychód wzrósł o 18% w trzecim kwartale, największy wzrost w regionie północnym”.", "<strong>Good alt text</strong> says what the object shows and why it is on the slide — not “image” or a file name. E.g. “Column chart: revenue grew 18% in Q3, with the biggest increase in the north region.”"),
                b("<strong>Długie wykresy i tabele</strong> — w alt text zmieść najważniejszy wniosek i krótko opisz dane; szczegóły umieść w treści slajdu lub w notatkach, żeby były dostępne także bez obrazu.", "<strong>Long charts and tables</strong> — put the key takeaway and a short description of the data in alt text; keep details in the slide text or notes so they are available without the image."),
                b("<strong>Obiekty dekoracyjne</strong> (linie, tła, powtarzające się ikony) oznacz jako <strong>dekoracyjne</strong> (Mark as decorative) — wtedy czytnik ekranu je pominie i nie będzie czytał „prostokąt, prostokąt, prostokąt”.", "<strong>Decorative objects</strong> (lines, backgrounds, repeated icons) mark as <strong>decorative</strong> — screen readers then skip them instead of saying “rectangle, rectangle, rectangle”."),
                b("<strong>Nazwy obiektów w okienku zaznaczania</strong> też mają znaczenie: „Wykres przychodów Q3” jest lepszą nazwą niż „Wykres 7”. Nazwa pomaga też w nawigacji osobom korzystającym z czytnika i Tobie przy pracy z Morph.", "<strong>Object names in the Selection Pane</strong> matter too: “Q3 revenue chart” is better than “Chart 7”. Names also help screen reader users navigate and help you with Morph.")
              ),
              h(b("Kolejność odczytu i kontrast", "Reading order and contrast")),
              p(b(
                "Czytnik ekranu odczytuje obiekty w kolejności z okienka zaznaczania (Alt + F10), od góry listy (czyli od wierzchu stosu) — a niekoniecznie w kolejności, w jakiej czyta je wzrok. Na slajdzie z tytułem, wykresem i podpisem źródła kolejność powinna być: tytuł → treść główna → wykres → źródło. W okienku zaznaczania przeciągnij elementy albo użyj strzałek, a potem sprawdź w widoku „Sprawdź ułatwienia dostępu”, czy nie ma ostrzeżeń o kolejności odczytu.",
                "A screen reader reads objects in the order shown in the Selection Pane (Alt + F10), from the top of the list (top of the stack) — not necessarily in the order your eyes read them. On a slide with a title, chart and source caption the order should be: title → main content → chart → source. Drag items in the Selection Pane or use the arrows, then check in Check Accessibility for reading-order warnings."
              )),
              list(
                b("<strong>Kontrast</strong> — dla zwykłego tekstu co najmniej 4,5:1, dla dużego (18 pt bold lub 24 pt regularnie) co najmniej 3:1. Jasnoszary tekst na białym tle, żółty na białym i ciemnoniebieski na czarnym to klasyczne błędy. Kontrast sprawdzisz w narzędziach dostępności lub zewnętrznym kalkulatorze.", "<strong>Contrast</strong> — at least 4.5:1 for body text and 3:1 for large text (18 pt bold or 24 pt regular). Light grey on white, yellow on white and dark blue on black are classic failures. Check contrast with accessibility tools or an external calculator."),
                b("<strong>Kolor nie może być jedynym nośnikiem informacji.</strong> Jeśli seria na wykresie jest „czerwona” albo ważny fragment jest „na czerwono”, dodaj też wzór, etykietę, pogrubienie lub ikonę. Osoby z zaburzeniami widzenia barw mogą nie zobaczyć różnicy.", "<strong>Colour must not be the only carrier of information.</strong> If a chart series is “red” or an important bit is “in red”, also add a pattern, label, bold or icon. People with colour vision deficiency may not see the difference."),
                b("<strong>Rozmiar tekstu</strong> — nie schodź poniżej 18 pt dla treści i 12–14 pt dla podpisów. Prezentacja czytana na laptopie w oknie i na projektorze ma zupełnie inną czytelność niż na Twoim monitorze 27 cali.", "<strong>Text size</strong> — do not go below 18 pt for body copy and 12–14 pt for captions. A deck read in a window on a laptop and on a projector has very different legibility from your 27-inch monitor."),
                b("<strong>Napisy do multimediów</strong> — każde wideo z mową powinno mieć napisy (Wstaw > Napisy), a każdy film opis w alt text. Transkrypcja narracji w notatkach również pomaga.", "<strong>Captions for media</strong> — every video with speech should have captions (Insert > Captions) and every clip an alt text description. A narration transcript in the notes helps too.")
              ),
              note(b("Dobra prezentacja dostępna to nie „dodatek”", "An accessible deck is not an add-on"), b(
                "Wiele organizacji i instytucji publicznych ma obowiązek zapewnienia dostępności materiałów. Nawet jeśli nie masz takiego obowiązku, dostępność poszerza grono odbiorców i poprawia jakość prezentacji. Warto traktować „Sprawdź ułatwienia dostępu” jak spellcheck: uruchamiać przed każdą publikacją i traktować poważnie ostrzeżenia.",
                "Many organisations and public institutions are required to make their materials accessible. Even without such a requirement, accessibility widens your audience and improves the deck. Treat Check Accessibility like a spellchecker: run it before every release and take warnings seriously."
              )),
              tip(b("Test z czytnikiem ekranu", "Screen reader test"), b(
                "Jeśli chcesz sprawdzić prezentację naprawdę, włącz czytnik ekranu (NVDA lub Narrator w Windows) i przejdź przez kilka slajdów w trybie pokazu. Usłyszysz, czy tytuły są czytane, czy alt text ma sens i czy kolejność odczytu nie skacze. Pięć minut takiego testu potrafi odkryć rzeczy, których nie pokaże żaden automatyczny sprawdzian.",
                "If you want to truly test a deck, turn on a screen reader (NVDA or Narrator on Windows) and walk through a few slides in Slide Show mode. You will hear whether titles are announced, whether alt text makes sense and whether reading order jumps around. Five minutes of such a test reveals things no automated checker will."
              )),
              warn(b(
                "Fałszywe poczucie bezpieczeństwa: sam alt text „Zdjęcie” albo „Wykres” nie spełnia wymagań dostępności. Czytnik odczyta „wykres”, ale osoba niewidząca nie dowie się, co wykres pokazuje. Tak samo sam tytuł slajdu w postaci „Slajd 7” nic nie wnosi — tytuł ma opisywać treść.",
                "False sense of security: alt text reading “Image” or “Chart” does not meet accessibility needs. The screen reader says “chart”, but a blind person learns nothing about what it shows. Likewise a slide title like “Slide 7” adds nothing — the title should describe the content."
              )),
              exercise(b("Audyt dostępności trzech slajdów", "A three-slide accessibility audit"), b(
                "Uruchom Sprawdź ułatwienia dostępu na swojej prezentacji. Wybierz trzy slajdy z największą liczbą problemów i napraw je: nadaj tytuły, dodaj opisowy alt text do obrazów i wykresów, popraw kontrast co najmniej jednego elementu, ustaw kolejność odczytu w okienku zaznaczania i oznacz dekoracje. Na koniec uruchom sprawdzanie ponownie i sprawdź, czy zostały tylko wskazówki.",
                "Run Check Accessibility on your deck. Pick the three slides with most issues and fix them: add titles, write descriptive alt text for images and charts, fix the contrast of at least one element, set reading order in the Selection Pane and mark decorations. Re-run the checker and see whether only tips remain."
              ),
                b("Trzy slajdy nie mają błędów krytycznych", "The three slides have no critical errors"),
                b("Obrazy i wykresy mają opisowy alt text", "Images and charts have descriptive alt text"),
                b("Kolejność odczytu jest logiczna: tytuł, treść, szczegóły", "Reading order is logical: title, content, details"))
            ]),

          l("w9-04", b("Przygotowanie do publikacji: higiena pliku i przekazanie", "Publishing readiness: file hygiene and handover"), 45, 80,
            b("Inspekcja prezentacji, usuwanie metadanych i nieużywanych elementów, ostateczna kontrola jakości, wersjonowanie i przekazanie odbiorcom (PDF, wideo, link, materiały).", "Inspecting the deck, removing metadata and unused elements, final quality check, versioning and handover (PDF, video, link, handouts)."), [
              lead(b(
                "Prezentacja gotowa do publikacji to nie tylko ładne slajdy. To plik, który nie zawiera przypadkowych komentarzy, ukrytych danych klienta, nieużywanych wzorców i informacji o autorze, których nie chcesz ujawniać. Higiena pliku to ostatni, często pomijany krok przed wysłaniem prezentacji na zewnątrz.",
                "A deck ready to publish is not just good-looking slides. It is a file without stray comments, hidden client data, unused masters and author metadata you would rather not disclose. File hygiene is the last, often skipped step before sending a deck outside."
              )),
              h(b("Inspekcja prezentacji", "Inspect Presentation")),
              steps(
                b("Kliknij <strong>Plik > Informacje > Sprawdź, czy nie ma problemów > Inspekcja prezentacji</strong> (File > Info > Check for Issues > Inspect Presentation).", "Click <strong>File > Info > Check for Issues > Inspect Presentation</strong>."),
                b("Zaznacz obszary do sprawdzenia: komentarze i adnotacje, wersje, notatki, właściwości dokumentu i informacje osobiste, ukryte slajdy, zawartość spoza slajdów, osadzone pliki. Kliknij <strong>Sprawdź</strong>.", "Tick the areas to inspect: comments and annotations, versions, notes, document properties and personal information, hidden slides, off-slide content, embedded files. Click <strong>Inspect</strong>."),
                b("Przejrzyj wyniki i usuń to, czego nie chcesz wysyłać. Uwaga: usunięcie ukrytych slajdów z inspekcji usunie je z pliku — jeśli mają zostać, pomiń tę opcję lub użyj <strong>Usuń wszystko</strong> tylko dla wybranych kategorii.", "Review the results and remove what you do not want to share. Note: removing hidden slides here deletes them from the file — if they should stay, skip that option or use <strong>Remove All</strong> only for selected categories."),
                b("Sprawdź <strong>Plik > Informacje > Właściwości</strong>: autor, firma, tytuł, data. Usuń lub popraw dane, których nie chcesz ujawniać. W nowszych wersjach PowerPonta możesz też zapisać kopię bez danych osobowych.", "Check <strong>File > Info > Properties</strong>: author, company, title, date. Clear or correct anything you do not want to disclose. Newer PowerPoint versions can also save a copy without personal data."),
                b("Na koniec sprawdź <strong>Zgodność</strong> (Check Compatibility) w Plik > Informacje — jeśli odbiorca używa starszej wersji PowerPonta, dowiesz się, które funkcje nie będą działać.", "Finally check <strong>Compatibility</strong> (Check Compatibility) under File > Info — if the recipient uses an older PowerPoint, you will learn which features will not work.")
              ),
              h(b("Lista kontrolna przed publikacją", "Pre-publish checklist")),
              list(
                b("<strong>Treść:</strong> tytuły działaniowe, brak literówek, spójna terminologia, poprawne nazwy własne. Przeczytaj prezentację na głos albo poproś kogoś o recenzję.", "<strong>Content:</strong> action titles, no typos, consistent terminology, correct proper nouns. Read the deck aloud or ask someone to review."),
                b("<strong>Spójność wizualna:</strong> wszystkie slajdy korzystają z właściwych układów i motywu, brak ręcznych czcionek spoza palety, wyrównanie do siatki. Widok Sortowania pokazuje całość najlepiej.", "<strong>Visual consistency:</strong> all slides use the right layouts and theme, no stray fonts outside the palette, alignment on the grid. Slide Sorter shows the whole picture best."),
                b("<strong>Dane i źródła:</strong> liczby się zgadzają, wykresy mają jednostki i źródła, daty są aktualne. Sprawdź, czy nie ma slajdów z danymi poufnymi.", "<strong>Data and sources:</strong> numbers add up, charts have units and sources, dates are current. Make sure no confidential data slides remain."),
                b("<strong>Dostępność:</strong> Sprawdź ułatwienia dostępu nie pokazuje błędów krytycznych, tytuły slajdów są unikalne, alt text istnieje, kontrast jest wystarczający, media mają napisy.", "<strong>Accessibility:</strong> Check Accessibility shows no critical errors, slide titles are unique, alt text is present, contrast is sufficient, media have captions."),
                b("<strong>Media i linki:</strong> wideo i audio działają w pokazie na innym komputerze, hiperłącza prowadzą we właściwe miejsca, pliki zewnętrzne są dostępne lub załączone.", "<strong>Media and links:</strong> video and audio work in a show on another computer, hyperlinks go to the right places, external files are available or attached."),
                b("<strong>Pliki wyjściowe:</strong> .pptx (źródło), PDF (do czytania), opcjonalnie .ppsx i MP4. Nazwy plików z datą i wersją, np. <code>2026-05_oferta_dla_klienta_v3.pptx</code>.", "<strong>Output files:</strong> .pptx (source), PDF (for reading), optionally .ppsx and MP4. File names with date and version, e.g. <code>2026-05_client-proposal_v3.pptx</code>.")
              ),
              note(b("Co komu wysłać", "What to send to whom"), b(
                "Do zarządu zwykle PDF (czytają na telefonie, nie edytują). Do zespołu sprzedaży — wersja edytowalna .pptx z instrukcją, co można zmieniać. Do uczestników szkolenia — materiały informacyjne lub PDF z notatkami. Do publikacji w intranecie — link do pliku w chmurze (zawsze aktualny) lub wideo MP4. Jedna prezentacja, kilka postaci — tak wygląda dojrzałe przekazanie.",
                "For executives usually a PDF (they read on phones, they do not edit). For the sales team an editable .pptx with guidance on what may change. For training attendees handouts or a PDF with notes. For the intranet a cloud link (always current) or an MP4 video. One presentation, several forms — that is a mature handover."
              )),
              tip(b("Wersjonuj bez wstydu", "Version without shame"), b(
                "Nie twórz plików „final”, „final2” i „final_ostateczny”. Ustal prosty schemat: <code>RRRR-MM_nazwa_v01.pptx</code>, a wersje robocze trzymaj w jednym folderze lub polegaj na historii wersji w chmurze. W dniu wysyłki zrób kopię z datą i nie ruszaj jej — to Twój punkt odniesienia, gdy klient wróci po tygodniu z uwagami.",
                "Do not create “final”, “final2” and “final_ultimate” files. Pick a simple scheme: <code>YYYY-MM_name_v01.pptx</code>, keep working versions in one folder or rely on cloud version history. On delivery day make a dated copy and do not touch it — it is your reference when the client comes back a week later with notes."
              )),
              warn(b(
                "Inspekcja prezentacji usuwa rzeczy bezpowrotnie. Zanim klikniesz „Usuń wszystko” dla ukrytych slajdów, komentarzy czy notatek, zapisz kopię roboczą. Szczególnie notatki prelegenta bywają Twoim najcenniejszym skryptem — nie usuwaj ich z wersji źródłowej, tylko z tej, którą wysyłasz na zewnątrz.",
                "Inspect Presentation removes things permanently. Before clicking “Remove All” for hidden slides, comments or notes, save a working copy. Speaker notes in particular are often your most valuable script — remove them from the copy you send outside, not from the source."
              )),
              exercise(b("Przygotuj paczkę do wysyłki", "Prepare a delivery pack"), b(
                "Weź gotową prezentację i przeprowadź pełną higienę: Inspekcja prezentacji, sprawdzenie metadanych, kontrola dostępności, test mediów i linków. Przygotuj trzy wersje: źródłowy .pptx (z notatkami), PDF do czytania oraz krótkie podsumowanie w mailu (3–5 zdań: co to jest, co zawiera, czego oczekujesz od odbiorcy). Nazwij pliki według schematu z datą.",
                "Take a finished deck and run full hygiene: Inspect Presentation, check metadata, accessibility check, test media and links. Prepare three versions: the source .pptx (with notes), a PDF for reading and a short email summary (3–5 sentences: what it is, what it covers, what you need from the recipient). Name files with the date scheme."
              ),
                b("Inspekcja nie wykazała niechcianych danych", "Inspection found no unwanted data"),
                b("Każdy plik ma nazwę z datą i wersją", "Every file has a date and version in its name"),
                b("Mail zawiera krótkie podsumowanie i oczekiwane działanie", "The email includes a short summary and expected action"))
            ])
        ]
      }
    ],
    project: {
      title: b("Projekt kursu: recenzja i publikacja prezentacji", "Course project: review and publish a presentation"),
      text: b("Przeprowadź prezentację przez pełny cykl zespołowy: współautorstwo w chmurze, recenzję z komentarzami, audyt dostępności i przygotowanie paczki do wysyłki.", "Take a deck through the full team cycle: cloud co-authoring, a commented review, an accessibility audit and preparing the delivery pack."),
      checklist: [
        b("Plik w chmurze z historią wersji i komentarzami zespołu", "A cloud file with version history and team comments"),
        b("Wszystkie komentarze rozwiązane lub świadomie zostawione", "All comments resolved or deliberately kept"),
        b("Sprawdź ułatwienia dostępu bez błędów krytycznych", "Check Accessibility shows no critical errors"),
        b("Paczka: źródło .pptx, PDF, krótkie podsumowanie", "A pack: source .pptx, PDF, short summary")
      ]
    }
  });
})();
