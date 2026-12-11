// Alle Familienunterlagen, Personen und Gespräche dieses Erzählwegs sind erfunden.
const NACHBARN = {
  nStart: {
    date: 'Frühjahr 1945',
    year: 1945,
    place: 'Köln · Im Hof',
    title: 'Wer hatte den Schlüssel?',
    image: 'hof-1945',
    paragraphs: [
      'Im Herbst hing hier Wäsche zwischen den Fenstern. Jetzt steht Käthe Frings auf demselben Mäuerchen und schlägt einen krummen Nagel gerade. „Mein Mann hat immer gesagt, zum Geradebiegen seien Nägel zu billig.“ Sie steckt ihn ein.',
      'Ihr zeigt ihr die Anschrift. „Bei Helene habe ich meine Jacke enger machen lassen. Mitten im Krieg! Als hätte meine Taille sich das so ausgesucht.“ Am Tor dreht ein älterer Mann einen Schlüsselbund um den Finger. Josef Dorn hat früher für den Besitzer die Miete eingesammelt. Paul hält das Bild der alten Karte fest, damit die Ecke im Wind nicht hochklappt.',
    ],
    choices: [
      { label: 'Käthe bitten, den Weg zur Schneiderin zu zeigen', to: 'nBank' },
      { label: 'Mit Josef Dorn durch den Torbogen gehen', to: 'nBund' },
    ],
    sources: ['koeln'],
  },
  nBank: {
    date: 'Frühjahr 1945',
    year: 1945,
    place: 'Köln · Hinterhaus',
    title: 'Die Jacke mit dem blauen Futter',
    image: 'kaethe',
    paragraphs: [
      'Von der Treppe sind drei Stufen geblieben. Käthe setzt sich auf die unterste. „Da hat Helene die Säume abgesteckt. Im Zimmer war es dafür zu dunkel.“ Sie dreht ihren Ärmel um. Das blaue Futter reicht nur auf einer Seite bis zum Handgelenk.',
      '„Die Bank vor der Tür war von mir“, sagt sie. Dann fährt ihr Daumen unter den Saum. „Ach was. Ich hab sie gekriegt, als Benders oben rausmussten. Wenn du das aufschreibst, {name}, schreib auch das hin.“ Helene habe später nach der Tochter Ruth gefragt. Ruths neue Anschrift habe sie auf einem Umschlag. Der liegt in einem Koffer bei ihrer Schwägerin.',
    ],
    choices: [
      { label: 'Käthe bitten, Ruth selbst um Auskunft zu fragen', to: 'nLuftpost' },
      { label: 'Mit Käthe die Herkunft der Bank bei Dorn klären', to: 'nBankbuch' },
    ],
    sources: ['miete'],
    evidence: [
      {
        id: 'nKaethesJacke',
        status: 'gesichert',
        title: 'Käthe kannte Helenes Arbeit',
        text: 'Käthe zeigt die gefütterte Jacke und beschreibt eine Anprobe im Hof. Wann Helene fortging, hat sie dabei nicht gesehen.',
      },
    ],
  },
  nBund: {
    date: 'Frühjahr 1945',
    year: 1945,
    place: 'Köln · Toreinfahrt',
    title: 'Dorns Schlüssel',
    image: 'dorn',
    paragraphs: [
      'Herr Dorn schließt eine Tür auf, von der nur der untere Teil noch in den Angeln hängt. „Sie hat immer geklemmt“, sagt er. Paul geht neben dem Rahmen hindurch. Dorn sieht es und hält den Schlüssel in der Hand, bis Paul zurück ist.',
      '„Helene hat unten gearbeitet. Oben war später Platz. Die Benders sind umgezogen.“ Käthe klopft von draußen gegen das Blech am Tor. „Umgezogen, Josef? Sag doch mal, wer den Wagen bestellt hat.“ Auf einer flachen Kiste steht in breiter Schrift „Bender“. Dorn setzt einen Fuß davor. „Ich hab die Namen eingetragen. Ich war doch nicht der Eigentümer.“',
    ],
    choices: [
      { label: 'Dorn nach dem Eintrag für Benders Wohnung fragen', to: 'nBankbuch' },
      { label: 'Käthe fragen, ob Ruth Bender selbst antworten möchte', to: 'nLuftpost' },
    ],
    sources: ['miete'],
  },
  nBankbuch: {
    date: 'Sommer 1945',
    year: 1945,
    place: 'Köln · Der Tisch am Tor',
    title: 'Das Wort neben dem Datum',
    image: 'dorn',
    paragraphs: [
      'Als ihr wiederkommt, ist über dem Tisch ein Stück Dachpappe festgenagelt. Dorn hat sein altes Heft geholt. Unter Bender, Mai 1939, steht „frei“. Der Eintrag ist kürzer als der darunter über eine undichte Dachrinne.',
      '„Jüdische Familie“, sagt Käthe. „Der Besitzer hat ihnen gekündigt. Deine Mutter hat oben noch beim Packen geholfen, {name}.“ Dorn fährt mit dem Bleistift unter dem Wort entlang. „Ich hab ihnen die neue Unterkunft nennen müssen. Sie durften sich nichts aussuchen.“ Er klappt das Heft zu. „Ich bin mit dem Wagen mitgegangen. Ruth hatte die Bank schon aufgeladen. Ich hab sie wieder heruntergetragen.“',
      'Für Helenes Verbleib gibt es in diesem Heft keine Zeile. Dorn will seine früheren Mieter nach der Schneiderin fragen. Käthe kennt noch Kunden, die damals Stoffreste bei ihr holten. Ihr vereinbart, euch am Tor wiederzusehen.',
    ],
    choices: [{ label: 'Dorns und Käthes Antworten im Hof abwarten', to: 'nSchachtel' }],
    sources: ['miete'],
    evidence: [
      {
        id: 'nBenderHeft',
        status: 'gesichert',
        title: 'Was im Mietheft steht',
        text: 'Im Heft steht bei Bender „frei“. Dorn berichtet, dass der Vermieter der jüdischen Familie gekündigt hatte. Das Wort allein verrät die erzwungene Räumung nicht.',
      },
    ],
  },
  nLuftpost: {
    date: 'Sommer 1946',
    year: 1946,
    place: 'Köln · Käthes Küchentisch',
    title: 'Ruths Antwort',
    image: 'kaethe',
    paragraphs: [
      'Ihr habt den Hof mehrmals vergeblich aufgesucht. Jetzt liegt ein Umschlag aus England auf Käthes Tisch. Käthe hat gelesen, dass Ruth die Grüße an dich ausrichten lässt, {name}. Erst dann schiebt sie dir den Brief hin.',
      '„Als der Besitzer uns 1939 kündigte, weil wir Juden waren, bin ich zu meiner Tante nach England gefahren. Mein Vater wollte mich am Bahnhof bis zum Fenster heben. Ich war dreizehn, das war mir furchtbar peinlich. Jetzt wüsste ich gern, ob ihn jemand dort nach der Abfahrt gesehen hat. Fragt nach ihm. Mit der Geschichte von unserer Bank könnt ihr euch Zeit lassen.“',
      'Ruth erinnert sich, dass Helene ihrer Mutter einen Mantel geändert hat. Über Helenes Leben nach dem Krieg wisse sie nichts. Käthe faltet den Brief am alten Knick. Paul fragt, ob er abschreiben darf. „Nur die Frage nach dem Bahnhof“, sagt sie. Sie legt ein zweites Blatt für Ruth neben das für eure Tante.',
    ],
    choices: [{ label: 'Ruths Frage nach dem Abschied im Hof stellen', to: 'nBahnhof' }],
    sources: ['miete'],
    evidence: [
      {
        id: 'nRuthBrief',
        status: 'gesichert',
        title: 'Ruth hat selbst geschrieben',
        text: 'Ihr Brief belegt Kontakt aus England. Sie kennt Helenes Arbeit aus der Zeit vor dem Krieg und sucht ein letztes Zeugnis vom Abschied ihres Vaters.',
      },
    ],
  },
  nBahnhof: {
    date: 'Spätsommer 1946',
    year: 1946,
    place: 'Köln · Im Hof',
    title: 'Was ihr Ruth zurückschreibt',
    image: 'dorn',
    paragraphs: [
      '„Am Bahnhof bin ich nicht gewesen“, sagt Dorn. Er überlegt. „Im Hof habe ich Herrn Bender danach noch einmal gesehen. Er hat die Klingelschnur repariert. Kam dafür noch mal vom anderen Ende der Stadt. Ich habe mich nicht mal bedankt.“ Paul fragt, ob er das Ruth schreiben darf. Dorn zieht den Bleistift aus der Weste. „Gib her. Das kann ich selber unterschreiben.“',
      'Ihr klebt den Umschlag zusammen. Über das spätere Schicksal von Ruths Vater weiß Dorn nichts. „Jetzt muss sie wenigstens nicht mehr überlegen, ob sich hier überhaupt noch jemand an ihn erinnert“, sagt Käthe. Sie hat auch für euch herumgefragt. Im Herbst will eine Kundin aus ihrem Ausweichquartier zurückkommen.',
    ],
    choices: [{ label: 'Käthes Kundin im Herbst aufsuchen', to: 'nSchachtel' }],
    evidence: [
      {
        id: 'nRuthAntwort',
        status: 'gesichert',
        title: 'Dorns Antwort an Ruth',
        text: 'Dorn schreibt Ruth, woran er sich nach ihrer Abreise persönlich erinnert. Über das spätere Schicksal ihres Vaters gibt es in seiner Antwort keine Auskunft.',
      },
    ],
  },
  nSchachtel: {
    date: 'Herbst 1946',
    year: 1946,
    place: 'Köln · Wieder am Hoftor',
    title: 'Ein Name auf Packpapier',
    image: 'dose-1946',
    paragraphs: [
      'Dorn hat die untere Tür ausgehängt und auf zwei Böcke gelegt. Auf diesem Tisch sortiert er jetzt Werkzeug. Käthe kommt mit einem Streifen Packpapier. „Von einer Kundin. Sie will eine Schneiderin bei der Stoffausgabe gesehen haben. Vornamen kriegt sie nicht mehr zusammen.“',
      'Auf dem Streifen steht „H. Martens · Änderungen“. Paul hält den Streifen und eure alte Karte nebeneinander. „Ein a. Kann man sich doch verhören!“ Käthe nickt. „Und Helene hat dauernd an Mänteln gesessen.“ Sie kennt Frau Albers, die bei der Ausgabe Namen aufschrieb, und eine Kundin namens Lotte, die sich dort einen Rock kürzen ließ.',
    ],
    choices: [
      { label: 'Die Kundin Lotte nach ihrer Anprobe fragen', to: 'nLotte' },
      { label: 'Mit Frau Albers den Abholschein ansehen', to: 'nSchein' },
    ],
    evidence: [
      {
        id: 'nMartens',
        status: 'vermutet',
        title: 'Ist H. Martens eure Tante?',
        text: 'Ein Zettel nennt „H. Martens · Änderungen“. Beruf und Anfangsbuchstabe passen. Mertens steht auf der Familienkarte mit e.',
      },
    ],
  },
  nLotte: {
    date: 'Frühjahr 1947',
    year: 1947,
    place: 'Köln · Lottes Küche',
    title: 'Der Rocksaum',
    image: 'dose-1946',
    paragraphs: [
      'Lotte legt einen Rock auf den Küchentisch. „Als ich wuchs, hat sie immer ein Stück ausgelassen. Ich darf den Saum selbst wieder aufmachen, hat sie gesagt.“ Sie ruft ihre Mutter, die den Abholtermin im Kalender gesucht hat. „Sie hieß Helene, da wette ich drauf.“',
      'Paul nimmt den Bleistift aus der Dose. Lotte hält seine Hand fest. „Mit Nachnamen Martens. Das weiß ich so genau, weil sie mal Kruse hieß, wie meine Mutter. Die beiden haben überlegt, ob sie verwandt sind. Waren sie aber nicht.“ Unten auf dem Abholschein steht die Anschrift der Schneiderin. Dort könnt ihr sie selbst fragen.',
    ],
    choices: [{ label: 'Helene Martens den Zettel zeigen', to: 'nMartensSelbst' }],
  },
  nSchein: {
    date: 'Frühjahr 1947',
    year: 1947,
    place: 'Köln · Ehemalige Stoffausgabe',
    title: 'Frau Albers hebt etwas auf',
    image: 'dose-1946',
    paragraphs: [
      'Frau Albers benutzt alte Abholscheine als Lesezeichen. Mit jedem Buch verschwindet ein Stück ihrer Ordnung. „Ich verleihe sie nicht mehr“, sagt sie. Zwischen zwei Kochrezepten liegt ein Durchschlag mit einer Unterschrift. „Helene Martens. Hier war sie für die Änderungen zuständig.“',
      'Später kommt ihre frühere Kollegin vorbei, um einen Topf abzuholen. „Martens? Die kenne ich noch als Helene Kruse. Stand als Kind schon auf meinem Treppchen.“ Sie zeigt euch, wo Martens heute arbeitet. Paul steckt den Durchschlag ins Buch zurück. „Dann fragen wir sie selbst.“',
    ],
    choices: [{ label: 'Die Schneiderin an ihrem Arbeitstisch besuchen', to: 'nMartensSelbst' }],
  },
  nMartensSelbst: {
    date: 'Frühjahr 1947',
    year: 1947,
    place: 'Köln · Änderungsschneiderei',
    title: 'Zwei Frauen namens Helene',
    image: 'dose-1946',
    paragraphs: [
      'Frau Martens legt ihr Maßband quer auf den Tisch. „Ja, der Zettel gehört zu mir. Und ja, vor meiner Heirat hieß ich Kruse.“ Paul zeigt ihr die alte Handschrift auf der Karte. „Eine hübsche Hand. Meine Kinder sagen, meine Schrift sähe aus wie ein umgefallener Zaun.“',
      'Paul fährt mit dem Finger unter dem Namen auf der Rückseite entlang. Den Geburtsnamen eurer Tante kennt ihr aus der Familie: Lenz. In der Dosenecke liegt der schmale Streifen mit „H. Martens“.',
    ],
    choices: [
      { label: 'Die beiden Geburtsnamen für das Dossier festhalten', to: 'nUnterschied' },
      { label: 'Frau Martens fragen, ob sie die Handschrift wiedererkennt', to: 'nHand' },
    ],
  },
  nUnterschied: {
    date: 'Frühjahr 1947',
    year: 1947,
    place: 'Köln · Änderungsschneiderei',
    title: 'Lenz und Kruse',
    image: 'dose-1946',
    paragraphs: [
      '„Helene Mertens, geborene Lenz“, liest du vor. Darunter schreibt Paul: „Helene Martens, geborene Kruse. Hat ihren eigenen Zettel erkannt.“ Er reißt das Packpapier nicht weg. Wenn die nächste Nachbarin mit derselben Nachricht kommt, kann er ihr zeigen, woher der Irrtum stammt.',
      'Frau Martens schiebt euch das Maßband aus dem Weg. „Als Schneiderin höre ich viel. Von eurer Tante habe ich leider nichts gehört.“ Käthe hatte noch andere Kundinnen fragen wollen. Zu ihr könnt ihr mit einer genauen Antwort zurück.',
    ],
    choices: [{ label: 'Käthe das Ergebnis bringen', to: 'nWeiter' }],
    evidence: [
      {
        id: 'nMartens',
        status: 'widerlegt',
        title: 'H. Martens ist eine andere Schneiderin',
        text: 'Sie hat den eigenen Zettel erkannt und bestätigt den Geburtsnamen Kruse. Eure Tante hieß vor ihrer Heirat Lenz. Die Tätigkeit und der Vorname stimmen bei beiden überein.',
      },
    ],
  },
  nHand: {
    date: 'Frühjahr 1947',
    year: 1947,
    place: 'Köln · Änderungsschneiderei',
    title: 'Die Grenze ihres Gedächtnisses',
    image: 'dose-1946',
    paragraphs: [
      '„Soviel Platz zwischen den Worten“, sagt Frau Martens. „Das gefällt mir. Aber die Schreiberin kenne ich nicht.“ Sie schiebt euch die Karte zurück und unterschreibt einen frischen Zettel mit beiden Namen. „Den dürft ihr behalten, wenn es euch hilft.“',
      'Auf dem Zettel steht „Helene Martens, geb. Kruse“. Paul schreibt den alten Namen eurer Tante daneben: Lenz. „Bei Käthe hätten wir schon beinahe gesagt, wir hätten sie gefunden.“ Ihr nehmt euch vor, ihr die zwei Namen nebeneinander zu zeigen.',
    ],
    choices: [{ label: 'Käthe die beiden Namen zeigen', to: 'nWeiter' }],
    evidence: [
      {
        id: 'nMartens',
        status: 'widerlegt',
        title: 'H. Martens ist eine andere Schneiderin',
        text: 'Sie erkennt den Zettel als ihren und unterschreibt mit dem Geburtsnamen Kruse. Eure Tante hieß vor ihrer Heirat Lenz. Die fremde Handschrift kann Frau Martens nicht zuordnen.',
      },
    ],
  },
  nWeiter: {
    date: 'Herbst 1948',
    year: 1948,
    place: 'Köln · Im Hof',
    title: 'Eine Bitte, die schon unterwegs ist',
    image: 'kaethe',
    paragraphs: [
      'Diesmal findet ihr Käthe an der Tür auf den Böcken. Dorn hat die Splitter abgeschliffen. Käthe schneidet Stoff darauf zu. Auf dem blauen Jackenärmel sitzt inzwischen ein grauer Flicken. „Den Flicken kann ich wieder abtrennen“, sagt sie zu Paul. „Der Ärmel darunter muss noch einen Winter halten.“',
      '„Eine frühere Kundin Helenes arbeitet in Bonn. Frau Franken, in einer Nähstube. Ich hab ihr geschrieben, {name}.“ Käthe liest euch die Antwort vor. „Schickt mir die Frage für Frau Mertens. Ich gebe sie den Frauen mit, die sie damals kannten. Ich kann euch nichts versprechen.“',
      'Der Umschlag trägt eine vollständige Rückanschrift. Käthe hält ihn über die Dose, bis du den verbogenen Deckel aufbekommst. „Da rein damit. Meine Schürzentasche ist für so was zu löchrig.“',
    ],
    choices: [{ label: 'Die Anfrage für Frau Franken in Bonn schreiben', to: 'nAnfrage' }],
    evidence: [
      {
        id: 'nFranken',
        status: 'gesichert',
        title: 'Ein Kontakt in Bonn',
        text: 'Frau Franken aus einer Bonner Nähstube bietet schriftlich an, eine Nachricht weiterzugeben. Sie nennt keine gegenwärtige Anschrift Helenes.',
      },
    ],
  },
};
