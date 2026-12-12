'use strict';

const AKTEN = {
  aStart: {
    date: 'November 1945',
    year: 1945,
    place: 'Köln · Im Hof',
    title: 'Eine Anschrift für die Antwort',
    image: 'hof-1945',
    paragraphs: [
      'Eine Hälfte des Doppelfensters ist noch mit Pappe geflickt. Hinter der anderen sitzt Käthe. Früher hat sie sich hier von Helene die Ärmel abstecken lassen. Jetzt sieht man ihr Handgelenk durch das Loch in der eigenen Strickjacke.',
      '„Wenn jemand eure Tante findet, wohin soll er schreiben?“ Paul zeigt auf die Nähstube. „Und woran erkennt er, dass Post für euch hier abgegeben werden kann?“ Käthe schiebt ihm den Stift zu. Paul schreibt deinen Namen so groß auf die Pappe, dass man ihn vom Tor aus lesen kann.',
      'Ein Mann mit einem gefalteten Blatt wartet im Tor. Auf Käthes Tisch liegt ihr Heft mit den Namen der Leute, die seit März im Hof waren.',
    ],
    evidence: [
      {
        id: 'rueckpost',
        status: 'gesichert',
        title: 'Wo Post euch erreicht',
        text: 'Käthe nimmt für {name} Lenz Briefe an. Rückanschrift der Familie ist c/o Nähstube, Im Hof 12, Köln.',
      },
    ],
    choices: [
      { label: 'Käthe bitten, ihr Heft aufzuschlagen', to: 'aHofliste' },
      { label: 'Den Mann am Tor nach seinem Blatt fragen', to: 'aJan' },
    ],
  },
  aHofliste: {
    date: 'November 1945',
    year: 1945,
    place: 'Köln · Nähstube',
    title: 'Ein Datum neben jedem Namen',
    image: 'kaethe',
    paragraphs: [
      'Käthe streicht sich den Finger am Rock sauber, ehe sie blättert. „Da hat einer drei Nächte geschlafen. Den da habe ich nur zur Pumpe gehen sehen.“ In ihrem Heft stehen beide untereinander. Bei deinem eigenen Namen steht noch die Kellerstube, in der ihr längst nicht mehr schlaft.',
      'Paul findet unter M keinen Eintrag für Mertens. „Dann war sie gar nicht hier?“ Käthe zieht die Vorhänge auf. „Im April lag ich mit Fieber hinten. Wer hätte da vorn schreiben sollen?“ Ihr lasst im Suchheft Platz für ein Datum, an dem jemand Helene wirklich gesehen hat.',
    ],
    evidence: [
      {
        id: 'aHofbuch',
        status: 'gesichert',
        title: 'Käthes Heft hat Lücken',
        text: 'Die private Hofliste verzeichnet einige Besuche und Übernachtungen. Käthe konnte sie im April 1945 nicht führen. Helenes Name fehlt.',
      },
    ],
    choices: [{ label: 'Mit Paul die Unterlagen der Familie holen', to: 'aSchublade' }],
  },
  aJan: {
    date: 'November 1945',
    year: 1945,
    place: 'Köln · Torbogen',
    title: 'Ein zweites Blatt für Jan',
    image: 'jan',
    paragraphs: [
      '„Jan Wrona“, liest du. Der Mann tippt auf das zweite Wort. „Wrona. Schreibst du das auch auf den kleinen Zettel? Der große weicht mir durch.“ Die Nationalsozialisten haben Jan aus Polen nach Deutschland verschleppt und hier zur Arbeit gezwungen. Auf seinen Papieren steht Johann. Seine Schwester nennt ihn Jan.',
      'Jan will bei einer Stelle für verschleppte Menschen nach der Schwester fragen. Er schreibt beide Formen auf und setzt den Namen ihres Dorfes darunter. Als Paul ihm eure Karte hinhält, gibt er sie gleich zurück. „Für meine Schwester können sie vielleicht Listen aus den Lagern prüfen. Wo deine Tante gewohnt hat, weiß ich nicht.“',
      'Jan faltet den Zettel in ein Stück Wachstuch. Den falschen Vornamen darauf mag er immer noch nicht. Aber er möchte, dass jemand nach beiden Einträgen schaut.',
    ],
    sources: ['dp'],
    evidence: [
      {
        id: 'aJan',
        status: 'gesichert',
        title: 'Jan und Johann',
        text: 'Jan zeigt euch seine Papiere. Für die Suche nach seiner Schwester schreibt er beide Namensformen auf.',
      },
    ],
    choices: [{ label: 'Mit Paul nach den Namen in eurer Schublade sehen', to: 'aSchublade' }],
  },
  aSchublade: {
    date: 'Januar 1946',
    year: 1946,
    place: 'Köln · Bei der Mutter',
    title: 'Die Namen auf dem Hochzeitsbild',
    image: 'dose-1946',
    paragraphs: [
      'Mutter holt das Hochzeitsbild von der Wand. Hinten auf dem Rahmen stehen die beiden Namen, die sie euch im Frühjahr genannt hat. „Meine Mutter hat das geschrieben“, sagt sie. Sie lässt die Brille auf, obwohl sie nur noch das Gesicht ihrer Schwester anschaut.',
      'Auf der Karte ist jetzt ein Knick quer durch den Dom. Du streichst sie glatt, während Paul die Kölner Anschrift und den 2. Oktober 1944 abschreibt.',
    ],
    echoes: [
      {
        after: 'aJan',
        text: 'Wie Jan am Tor setzt Paul zwei Namen nebeneinander. „Das sieht ja aus wie zwei Leute.“ Mutter macht einen Bleistiftstrich dazwischen und schreibt „geborene“ darüber.',
      },
      {
        after: 'aHofliste',
        text: 'Paul zieht mit dem Lineal Spalten wie in Käthes Hofbuch. Hinter „zuletzt gesehen“ hält er die Feder so lange über dem Papier, bis ein Tropfen fällt.',
      },
    ],
    evidence: [
      {
        id: 'name',
        status: 'gesichert',
        title: 'Lenz war Helenes Geburtsname',
        text: 'Mutter nennt ihre Schwester Helene Mertens, geborene Lenz. Die Beschriftung des Familienbildes bestätigt beide Namen.',
      },
    ],
    choices: [{ label: 'Die beiden Namen für eine Suchanfrage aufheben', to: 'aHamburg' }],
  },
  aHamburg: {
    date: 'Oktober 1946',
    year: 1946,
    place: 'Köln · Nähstube',
    title: 'Ein Brief nach Hamburg',
    image: 'kartei',
    paragraphs: [
      'Käthe hat endlich eine Adresse für eure Suche. An den Suchdienst in Hamburg könnt ihr aus der britischen Besatzungszone schreiben. Paul legt Karte, Adresszettel und die Abschrift der Namen vor dich hin.',
      '„Schreib auch, wo du das herhast, {name}. Sonst denken sie am Ende, wir hätten sie gestern erst gesehen.“',
    ],
    sources: ['film', 'biggs'],
    task: 'anfrage',
    next: 'aWarte',
  },
  aWarte: {
    date: 'Dezember 1946',
    year: 1946,
    place: 'Köln · Im Hof',
    title: 'Die erste Post ist für jemand anderen',
    image: 'hof-1945',
    paragraphs: [
      'Käthe hat zwei Briefe auf dem Tisch. Auf keinem steht Lenz. Paul stellt die Dose wieder ins Regal. Das Blech hat dort schon eine helle Rille hinterlassen.',
      'Der Briefträger kann den zweiten Umschlag keinem Eingang zuordnen. Draußen ruft Frau Beck aus dem Hinterhaus nach jemandem, der mit ihr eine eigene Anfrage aufsetzt. Du hast Zeit, bevor es dunkel wird.',
    ],
    choices: [
      { label: 'Mit dem Briefträger den Eingang suchen', to: 'aBote' },
      { label: 'Bei Frau Beck eine zweite Anfrage schreiben', to: 'aBender' },
    ],
  },
  aBote: {
    date: 'Dezember 1946',
    year: 1946,
    place: 'Köln · Hinterhaus',
    title: 'Das Fenster mit dem blauen Faden',
    image: 'postbote',
    paragraphs: [
      'Am Hinterhaus bindet eine Frau einen blauen Wollfaden um den Fenstergriff. „An der Tür hängt er morgen nicht mehr.“ Der Briefträger fragt nach dem vollen Namen auf dem Umschlag. Sie ruft ihre Schwägerin, und erst die holt den Brief herein.',
      'Auf dem Rückweg zeigt der Mann, wo er Käthes Namen auf seiner Liste vermerkt hat. „Und wenn ich mal krank bin? Mein Kollege kennt sich hier nicht aus.“ Paul zeichnet den Torbogen an den Rand der Liste. „Dann weiß er, welchen ich meine.“',
    ],
    evidence: [
      {
        id: 'aBote',
        status: 'gesichert',
        title: 'Der Briefträger kennt das Hoffenster',
        text: 'Der Bote hat die Annahmestelle in der Nähstube bei seinem Rundgang vermerkt. Paul kann sie für den nächsten Brief beschreiben.',
      },
    ],
    choices: [{ label: 'Am Hoffenster wieder nach Post sehen', to: 'aRuecklauf' }],
  },
  aBender: {
    date: 'Dezember 1946',
    year: 1946,
    place: 'Köln · Hinterhaus',
    title: 'Der Mann mit den zwei Berufen',
    image: 'dose-1946',
    paragraphs: [
      'Frau Beck ist noch im Mantel. Auf dem Tisch liegt der Brief ihres Mannes. „Er war Bäcker“, diktiert sie. Auf dem Briefkopf steht aber „Lagerarbeiter“. Frau Beck dreht die Tasse ihres Mannes um, die sauber mit dem Rand nach unten auf dem Tisch steht. „Als die Backstube zu war. Das hab ich immer weggelassen.“',
      'Du setzt zu beiden Berufen die Zeit, aus der sie stammen. Frau Beck will selbst unterschreiben. „Wenn er das in die Hände kriegt, soll er mich an dem krummen B erkennen.“ Um die Abschrift eurer eigenen Anfrage knotet sie einen alten Schürzenfaden. So findet ihr sie zwischen all den Zetteln in der Dose.',
    ],
    evidence: [
      {
        id: 'aBender',
        status: 'gesichert',
        title: 'Zwei zeitlich verschiedene Angaben',
        text: 'Frau Becks Mann war Bäcker, später Lagerarbeiter. Seine Frau setzt die Berufe mit dem jeweiligen Zeitraum in ihre eigene Anfrage.',
      },
    ],
    choices: [{ label: 'Am Hoffenster wieder nach Post sehen', to: 'aRuecklauf' }],
  },
  aRuecklauf: {
    date: 'Frühjahr 1947',
    year: 1947,
    place: 'Köln · Nähstube',
    title: 'Ein Umschlag an dich',
    image: 'szene-8',
    paragraphs: [
      '„{name} Lenz, c/o Nähstube, Im Hof 12, Köln.“ Paul liest die Zeile langsam. Auf dem Nähtisch liegt ein Umschlag aus Hamburg.',
    ],
    echoes: [
      {
        after: 'aBote',
        text: 'Ein fremder Briefträger steht vor der Scheibe. Er tippt auf den kleinen Bogen am Rand seiner Liste. Paul grinst. „Der stimmt bis auf den letzten Stein.“',
      },
      {
        after: 'aBender',
        text: 'Frau Beck hat ihn für euch angenommen. Am Schürzenfaden zieht Paul eure Abschrift aus der Dose. „Lesen Sie mit, Frau Beck? Dann wissen Sie schon, wie so eine Antwort aussieht.“',
      },
    ],
    sources: ['film', 'biggs'],
    choices: [
      { label: 'Die Bitte um Ergänzung lesen', to: 'aRueckfrage', requires: 'knapp' },
      { label: 'Die Nachricht zur Suche lesen', to: 'aEingetragen', requires: 'genau' },
    ],
  },
  aRueckfrage: {
    date: 'Frühjahr 1947',
    year: 1947,
    place: 'Köln · Nähstube',
    title: 'Was in der Anfrage noch fehlt',
    image: 'kartei',
    paragraphs: [
      '„An {name} Lenz. Können Sie uns den vollständigen Namen mit Geburtsnamen sowie die letzte sicher bekannte Anschrift und deren Datum zusammen mitteilen?“ Paul sieht eure Abschrift durch. „Wir hatten die Karte bei uns. In Hamburg konnten sie die doch nicht sehen.“',
      'Du gehst mit ihm die vier Angaben durch. Paul holt die Zeile vom Hochzeitsbild. Ihr legt die Karte neben den Adresszettel und unterschreibt den Nachtrag gemeinsam.',
    ],
    sources: ['biggs'],
    choices: [
      {
        label: 'Nachtrag senden · Helene Mertens, geb. Lenz, Im Hof 12, Köln, am 2. Oktober 1944',
        to: 'aNachtrag',
      },
    ],
  },
  aNachtrag: {
    date: 'Sommer 1947',
    year: 1947,
    place: 'Köln · Hoffenster',
    title: 'Zwei Umschläge für eine Anfrage',
    image: 'dose-1946',
    paragraphs: [
      'Käthe hat das Papier für den zweiten Brief beigesteuert. An Pauls Hose kann man sehen, wie lange ihr schon wartet. Zweimal hat Käthe den Saum ausgelassen. In der Dose liegen jetzt eure erste Abschrift und der Nachtrag darüber.',
      'Als Paul ein Stück Kreide am Brett vor der Nähstube aufhebt, entdeckt er über seinem Kopf eine Karte mit fast demselben Namen.',
    ],
    evidence: [
      {
        id: 'aAnfrage',
        status: 'gesichert',
        title: 'Ergänzung nach Hamburg geschickt',
        text: 'Der erste Brief ließ Fragen offen. Mit dem Nachtrag sind Geburtsname, Ehename, letzte belegte Anschrift und Schreibdatum gemeinsam übermittelt.',
      },
    ],
    choices: [{ label: 'Die Karte am Brett genauer ansehen', to: 'aSpur' }],
  },
  aEingetragen: {
    date: 'Frühjahr 1947',
    year: 1947,
    place: 'Köln · Nähstube',
    title: 'Ein Blatt kann weiterwandern',
    image: 'kartei',
    paragraphs: [
      '„An {name} Lenz. Wir führen Ihre Suche nach Helene Mertens, geb. Lenz. Eine jüngere Anschrift können wir Ihnen bisher nicht mitteilen.“ Du liest das „bisher“ noch einmal. Es ist das einzig Neue auf dem Blatt.',
      'Die Angaben aus eurer ersten Anfrage genügen zum Vergleichen. Vor der Nähstube geht der Alltag weiter. Als Paul im Sommer wieder über das Brett mit den Zetteln schaut, bleibt sein Finger an einem großen H hängen.',
    ],
    sources: ['biggs', 'forschung'],
    evidence: [
      {
        id: 'aAnfrage',
        status: 'gesichert',
        title: 'Erste Anfrage konnte eingeordnet werden',
        text: 'Der Suchdienst führt die Suche unter Helene Mertens, geb. Lenz. Der Bescheid an {name} Lenz enthält noch keine jüngere Anschrift.',
      },
    ],
    choices: [{ label: 'Die Karte am Brett genauer ansehen', to: 'aSpur' }],
  },
  aSpur: {
    date: 'Sommer 1947',
    year: 1947,
    place: 'Köln · Torbogen',
    title: 'H. Martens',
    image: 'hof-1945',
    paragraphs: [
      '„H. Martens, Näherin, nimmt wieder Wäsche zum Ausbessern an.“ Darunter eine Straße in Köln. In der Tinte ist aus dem a beinahe ein e geworden. Paul drückt seinen Daumen auf das H. „Sie hat doch genau solche Sachen geflickt!“',
      'Den Geburtsnamen habt ihr. Jetzt fehlt eine Angabe der anderen Frau, die ihr damit vergleichen könnt. Auf ihrem privaten Aushang steht dazu nichts.',
    ],
    evidence: [
      {
        id: 'aMartens',
        status: 'vermutet',
        title: 'Ist H. Martens eure Tante?',
        text: 'Anfangsbuchstabe und Arbeit passen. Der Familienname auf dem Aushang klingt ähnlich. Niemand hat die Frau als Helene Mertens, geb. Lenz, erkannt.',
      },
    ],
    choices: [
      { label: 'An ihrer Arbeitsadresse selbst vorsprechen', to: 'aBesuchMartens' },
      { label: 'Eine persönliche Rückfrage im Umschlag schicken', to: 'aBriefMartens' },
    ],
  },
  aBesuchMartens: {
    date: 'Sommer 1947',
    year: 1947,
    place: 'Köln · Eine Flickstube',
    title: 'Die Frau unter der Arbeitslampe',
    image: 'flickstube',
    paragraphs: [
      'Die Frau unter der Lampe hält einen Strumpf über einen Stopfpilz. Paul sieht die Hände vor dem Gesicht. Als sie hochschaut, schüttelt er schon den Kopf. Trotzdem fragt sie, wie die Frau heißt, die ihr sucht. Bei „Helene“ nickt sie.',
      '„Helene Martens, geborene Kruse. Meine Schwestern hießen auch alle Kruse. Soll ich euch das aufschreiben?“ Sie taucht die Feder ein und setzt die beiden Namen untereinander. Für den Strumpf auf dem Pilz wartet draußen ein Junge.',
    ],
    choices: [{ label: 'Ihre beiden Namen neben Mutters Angabe legen', to: 'aVergleich' }],
  },
  aBriefMartens: {
    date: 'Spätsommer 1947',
    year: 1947,
    place: 'Köln · Hoffenster',
    title: 'Die fremde Helene schreibt zurück',
    image: 'dose-1946',
    paragraphs: [
      'Käthe schiebt dir ein gefaltetes Blatt über den Tisch. „Liebe {name} Lenz, ich heiße auch Helene. Mein Mann hieß Martens, mit a, und mein Vater Kruse. Ich habe lange überlegt, wie ich euch das schreiben soll. Ich weiß, wie einem zumute ist, wenn endlich ein Umschlag da ist. Helene Martens, geb. Kruse.“',
      'Paul hat den oberen Rand des Papiers festgehalten. Wo seine Finger lagen, ist es weich geworden. „Dürfen wir ihren Brief behalten?“ Ihr legt ihn neben die Abschrift vom Hochzeitsbild.',
    ],
    choices: [{ label: 'Ihre beiden Namen neben Mutters Angabe legen', to: 'aVergleich' }],
  },
  aVergleich: {
    date: 'Herbst 1947',
    year: 1947,
    place: 'Köln · Nähstube',
    title: 'Welche Angabe trennt die beiden Frauen?',
    image: 'dose-1946',
    compare: true,
    paragraphs: [
      'Paul legt die Abschrift vom Hochzeitsbild neben die Zeilen der Frau aus der Flickstube. „Hier hat jemand mit dem Ärmel die Tinte verwischt. Wenn das doch ein e ist?“',
    ],
    choices: [
      { label: 'Paul die beiden Geburtsnamen zeigen', to: 'aGetrennt', field: 'geburt' },
      { label: 'Den einzelnen Buchstaben mit Paul untersuchen', to: 'aBuchstabe', field: 'ehe' },
    ],
  },
  aBuchstabe: {
    date: 'Herbst 1947',
    year: 1947,
    place: 'Köln · Nähstube',
    title: 'Der nasse Tintenklecks',
    image: 'dose-1946',
    paragraphs: [
      '„Du hast doch selbst zweimal hingeschaut, {name}.“ Paul zeigt auf den tintigen Buchstaben. Eine Abschrift kann einen Namen anders wiedergeben. Auf dem zweiten Zettel hat die Frau persönlich geschrieben, wie sie vor der Hochzeit hieß. Diese Angabe lässt sich mit Mutters Erinnerung und dem Hochzeitsbild vergleichen.',
    ],
    choices: [{ label: 'Kruse und Lenz im Suchheft gegenüberstellen', to: 'aGetrennt' }],
  },
  aGetrennt: {
    date: 'Herbst 1947',
    year: 1947,
    place: 'Köln · Nähstube',
    title: 'Ein Name darf wieder ihr gehören',
    image: 'hof-1945',
    paragraphs: [
      '„Dann ist der Zettel einfach für Leute, die ihre Socken hinbringen“, sagt Paul. Als ihr am Brett vorbeikommt, löst sich der Aushang an einer Ecke. Er drückt ihn fest. Die Frau soll wieder Aufträge bekommen.',
      'Du streichst die Anschrift der Flickstube aus eurer Liste. Hinter dem Namen steht jetzt „geborene Kruse“.',
    ],
    echoes: [
      {
        after: 'aBesuchMartens',
        text: '„Kann sie auch Ärmel verlängern?“ Paul zieht an seinem zu kurzen Pullover. Beim zweiten Besuch in der Flickstube nimmt Frau Martens erst einmal Maß.',
      },
      {
        after: 'aBriefMartens',
        text: 'Den Dank an Frau Martens schreibt Paul allein. Dann kommt er noch mal zurück. „Wie schreibt man eigentlich das Wort, das sie gebraucht hat? Zumute?“',
      },
    ],
    evidence: [
      {
        id: 'aMartens',
        status: 'widerlegt',
        title: 'Der Aushang gehört Helene Martens, geb. Kruse',
        text: 'Die Näherin nennt ihren eigenen Geburtsnamen Kruse. Die Tante ist als geborene Lenz belegt. Beide Frauen haben denselben Vornamen und eine ähnliche Arbeit.',
      },
    ],
    choices: [{ label: 'Die Hamburger Anfrage weiter offenhalten', to: 'aMeldung' }],
  },
  aMeldung: {
    date: 'Frühjahr 1948',
    year: 1948,
    place: 'Köln · Eingangspost',
    title: 'Die Auskunft vom Meldeamt',
    image: 'kartei',
    paragraphs: [
      'Die Suchstelle hat am letzten bekannten Wohnort nachgefragt. „Für {name} Lenz. Zur gesuchten Helene Mertens, geb. Lenz, ist in der Auskunft des Kölner Meldeamts die Anschrift Im Hof 12 vermerkt. Eine spätere Adresse wurde uns nicht mitgeteilt.“',
      '„Aber das ist hier.“ Paul geht hinaus und sieht durch das Doppelfenster wieder herein. Du setzt das Datum der Auskunft neben die alte Anschrift.',
    ],
    echoes: [
      {
        after: 'aHofliste',
        text: 'Käthe holt ihr Heft. Neben deinem Namen steht immer noch „Kellerstube“. „Wann seid ihr da raus, {name}?“ Sie lässt den alten Eintrag stehen und fügt das Auszugsdatum hinzu.',
      },
      {
        after: 'aJan',
        text: 'Jan hat vor seiner Abreise bei Käthe eine Anschrift für seine Schwester hinterlegt. „Ob sie inzwischen weiß, wo er ist?“ Käthe schüttelt den Kopf. „Ich hab ihm geschrieben. Antwort hab ich noch keine.“',
      },
    ],
    sources: ['biggs'],
    evidence: [
      {
        id: 'aMeldung',
        status: 'gesichert',
        title: 'Die letzte Kölner Meldung',
        text: 'Die übermittelte Auskunft des Meldeamts nennt nur Im Hof 12. Das Datum der Auskunft belegt keinen Aufenthalt Helenes im Jahr 1948.',
      },
    ],
    choices: [{ label: 'Die Auskunft mit ihrem Datum in die Dose legen', to: 'aWinter' }],
  },
  aWinter: {
    date: 'Januar 1949',
    year: 1949,
    place: 'Köln · Nähstube',
    title: 'Das Schild hinter der Scheibe',
    image: 'dose-1949',
    paragraphs: [
      'Paul muss sich längst nicht mehr auf die Zehenspitzen stellen, um auf dem Fensterbrett nach Post zu sehen. Die Pappe kommt herunter. Käthe hält den Namen, den Paul damals darauf geschrieben hat, hinter die neue Scheibe.',
      '„Liest man das von draußen, {name}?“ Ihr prüft es vom Tor aus. Das L ist fast weg. Paul zieht es nach, während du den Brief an den Suchdienst aufsetzt. „Sie erreichen uns weiterhin bei Käthe Frings in der Nähstube.“',
    ],
    evidence: [
      {
        id: 'rueckpost',
        status: 'gesichert',
        title: 'Die Rückanschrift ist weiterhin erreichbar',
        text: 'Käthe nimmt im Januar 1949 weiterhin Briefe an {name} Lenz, c/o Nähstube, Im Hof 12, Köln, an. Der Name ist vom Tor aus zu lesen.',
      },
    ],
    choices: [{ label: 'Die Nähstube als Rückanschrift bestätigen', to: 'aTreffer' }],
  },
  aTreffer: {
    date: 'Frühjahr 1949',
    year: 1949,
    place: 'Köln · Torbogen',
    title: 'Jemand hat auch nach euch gefragt',
    image: 'hof-1949',
    paragraphs: [
      '„An {name} Lenz. Eine Frau, die sich Helene Mertens, geb. Lenz, nennt, sucht ebenfalls Angehörige. Sie nennt Köln, Im Hof 12, und fragt nach zwei Geschwistern, darunter einem Paul. Sie bittet um Weiterleitung eines Familienbriefs an eine Nähstube in Bonn.“',
      '„Sie hat nach uns gefragt?“ Paul liest seinen Namen noch einmal. Die Stelle hat beide Suchmeldungen miteinander verglichen. Die Bonner Nähstube nimmt Post an. Ob die Frau auch dort wohnt, steht nirgends.',
    ],
    echoes: [
      {
        after: 'aBote',
        text: 'Unter die Rückanschrift zeichnet Paul den Torbogen, genau wie auf der Liste des Briefträgers. „Falls sie den Weg vergessen hat.“',
      },
      {
        after: 'aBender',
        text: 'Paul zieht den Faden um eure Abschrift auf und trägt sie zu Frau Beck. Sie leiht ihm ihren Federhalter für den Brief nach Bonn. „Sie soll doch an deiner Schrift sehen, wie groß du schon bist.“',
      },
    ],
    sources: ['biggs', 'forschung'],
    evidence: [
      {
        id: 'aSuchmeldung',
        status: 'gesichert',
        title: 'Zwei Suchmeldungen passen zusammen',
        text: 'Name, Geburtsname, Hof und die Geschwister verbinden die beiden Meldungen. Die Bonner Nähstube ist für die Weiterleitung freigegeben. Eine Wohnadresse ist unbekannt.',
      },
    ],
    choices: [{ label: 'Paul seine eigenen Zeilen in den Familienbrief legen lassen', to: 'aWeiterleitung' }],
  },
  aWeiterleitung: {
    date: 'Frühjahr 1949',
    year: 1949,
    place: 'Köln · Nähstube',
    title: 'Der Umschlag im Umschlag',
    image: 'szene-13',
    paragraphs: [
      'Paul faltet seine Seite in deine. Auf den inneren Umschlag schreibst du „Helene Mertens, persönlich“. Der äußere Umschlag geht nach Hamburg. Von dort reist euer verschlossener Brief weiter zur Nähstube in Bonn.',
      'Wochen später klopft Käthe mit einer Schere an die Scheibe. Sie hält einen dünnen Umschlag hoch. Die Schrift darauf kennst du vom Oktober 1944.',
    ],
    choices: [{ label: 'Den Umschlag mit Paul öffnen', to: 'briefA' }],
  },
};
