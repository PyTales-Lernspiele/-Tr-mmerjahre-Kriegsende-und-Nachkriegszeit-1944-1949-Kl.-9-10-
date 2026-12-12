'use strict';

const RAHMEN = {
  karte: {
    date: 'November 1944',
    year: 1944,
    place: 'Köln · Im Hof',
    title: 'Eine Karte aus dem Oktober',
    image: 'geschwister-1944',
    paragraphs: [
      '„Lebt Tante Helene noch?“ Paul stellt sich neben deinen Stuhl. Die Küche hat nur noch eine ganze Scheibe. Beim letzten Angriff ist der Fensterkitt auf das Tischtuch gebröckelt. Seitdem bewahrt Mutter die Post in ihrer Blechdose auf.',
      'Du bist sechzehn. Paul ist neun und überzeugt, dass seine große Schwester die schrägen Buchstaben lesen kann. „Du kennst doch ihr H“, sagt er. Unter der Karte liegt ein abgerissener Adressstreifen. Als du ihn herausziehst, klappert Helenes Ersatzschlüssel auf dem Blech.',
    ],
    task: 'karte',
    next: 'hof44',
    sources: ['koeln'],
  },
  hof44: {
    date: 'Winter 1944/45',
    year: 1944,
    place: 'Köln · Vor dem Hoftor',
    title: 'Der Weg zur Zwölf',
    image: 'hof-1944',
    sources: ['koeln'],
    paragraphs: [
      'Auf dem Streifen in der Dose steht „Im Hof 12“. Paul steckt den Finger durch das runde Ende des Schlüssels. „Den hat sie uns gegeben, als ich den Knopf an der Jacke verloren hab. Wir sollten ihn abholen.“',
      'Am Tor ist von der Zwölf nur ein heller Fleck im Putz geblieben. Käthe Frings setzt ihren Eimer ab. „Bei Helene brannte oft noch Licht, wenn ich Wasser geholt habe.“ Wann zuletzt? Käthe überlegt lange. Paul zeichnet den Bogen, das Doppelfenster und die Pumpe auf einen Umschlag. Bevor ihr zur Nähstube kommt, ruft Mutter euch in den Keller.',
    ],
    choices: [{ label: 'Pauls Zeichnung in die Dose legen', to: 'hof45' }],
    evidence: [
      {
        id: 'karte',
        status: 'gesichert',
        title: 'Helenes Karte',
        text: 'Helene unterschrieb am 2. Oktober 1944. Die Karte nennt Im Hof 12 in Köln. Der Poststempel vom 4. Oktober datiert die Bearbeitung durch die Post.',
      },
      {
        id: 'leben',
        status: 'vermutet',
        title: 'Pauls offene Frage',
        text: 'Helene könnte noch leben. Die Karte gibt dafür nach dem Schreibdatum keinen Beleg.',
      },
    ],
  },
  hof45: {
    date: 'Frühjahr 1945',
    year: 1945,
    place: 'Köln · Vor demselben Hoftor',
    title: 'Die Lücke im Häuserzug',
    image: 'hof-1945',
    sources: ['koeln'],
    paragraphs: [
      'Nach dem Einmarsch der Amerikaner im linksrheinischen Köln gehst du mit Paul wieder hier entlang. Der Dachstuhl liegt offen. Wo Käthe ihren Eimer abstellte, schiebt sie jetzt Ziegel beiseite. „Fass unten an, {name}, der Henkel hält nur noch an einer Seite.“',
      'Paul legt seine Zeichnung neben die alte Anschrift. „Wenn das Schild weg ist, wie finden wir die Zwölf?“ Im Staub der Dose bleibt ein dunkler Rand, als du das Blatt heraushebst.',
    ],
    task: 'hof',
    next: 'skizze',
  },
  skizze: {
    date: 'Frühjahr 1945',
    year: 1945,
    place: 'Köln · Im Hof 12',
    title: 'Ein Weg aus drei Stücken',
    image: 'hof-1945',
    sources: ['plan'],
    paragraphs: [
      'Früher gingt ihr durch den Flur. Jetzt ragen Bretter aus der Tür. „Hintenrum geht’s auch“, sagt Käthe. „Helene hat ihren Kundinnen den Weg immer aufgezeichnet.“',
      'Ein Stück von Helenes Skizze steckt unter dem Deckel der Dose, zwei stecken im Umschlag. Paul legt sie hin, wie sie ihm in die Hände fallen. Der Weg endet mitten in der Mauer.',
    ],
    task: 'plan',
    next: 'gabel',
    evidence: [
      {
        id: 'ort',
        status: 'gesichert',
        title: 'Das Haus wiedererkannt',
        text: 'Pauls Zeichnung und der heutige Hof stimmen in Tor, Doppelfenster und Pumpe überein. Wer heute hier wohnt, geht daraus nicht hervor.',
      },
    ],
  },
  gabel: {
    date: 'Frühjahr 1945',
    year: 1945,
    place: 'Köln · In der Nähstube',
    title: 'Wen fragst du zuerst?',
    image: 'szene-8',
    sources: ['koeln', 'miete'],
    paragraphs: [
      'Der Schlüssel aus der Dose passt in die Hintertür. Paul drückt die Schulter gegen das Holz und stolpert fast über den Zuschneidetisch. Käthe will die Stube herrichten und hier wieder Post für euch annehmen.',
      'In der Schublade liegt ein Messingschild. Bender. Als der Hausbesitzer der Familie 1939 kündigte, weil sie jüdisch war, hast du mit Ruth die Bücherkiste hinuntergetragen. Paul erinnert sich nur an den hellen Fleck an der Tür. Käthe legt das Schild zurück.',
      'Mutter liest den Adressstreifen. „Denk dran, {name}, früher hieß meine Schwester Lenz. Genau wie du. Mertens steht erst seit der Hochzeit auf ihren Sachen.“ Du schreibst den zweiten Namen dazu. Paul bindet eine Schnur um den Schlüssel, damit ihr ihn zwischen den Zetteln gleich zu fassen kriegt.',
    ],
    choices: [
      { label: 'Mit Käthe die früheren Nachbarn aufsuchen', to: 'nStart' },
      { label: 'Mit Mutter Helenes Namen und Anschriften melden', to: 'aStart' },
    ],
    evidence: [
      {
        id: 'name',
        status: 'gesichert',
        title: 'Ein zweiter Name',
        text: 'Mutter nennt den Geburtsnamen ihrer Schwester. Die gesuchte Schneiderin heißt Helene Mertens, geborene Lenz.',
      },
      {
        id: 'rueckpost',
        status: 'gesichert',
        title: 'Post für Familie Lenz',
        text: 'Käthe nimmt in der Nähstube Im Hof 12 in Köln Post für die Geschwister an.',
      },
    ],
  },
  nAnfrage: {
    date: 'Herbst 1948',
    year: 1948,
    place: 'Köln · Am Zuschneidetisch',
    title: 'Ein Brief nach Bonn',
    image: 'dose-1946',
    sources: [],
    paragraphs: [
      'Käthe schreibt die Bonner Anschrift in großen Buchstaben auf euren Umschlag. „Und wo findet sie uns, {name}?“, fragt Paul. Du drehst den Umschlag um und schreibst die Adresse der Kölner Nähstube auf die Klappe.',
    ],
    echoes: [
      {
        after: 'nHand',
        text: 'Paul zieht den Zettel mit der Unterschrift von Frau Martens heraus. „Ihre Schrift sieht gar nicht aus wie ein Zaun.“ Er legt den Zettel beiseite, damit ihr beim Abschreiben die beiden Frauen auseinanderhaltet.',
      },
      {
        after: 'nUnterschied',
        text: '„Warte.“ Paul legt das Stück Packpapier neben euren Entwurf. Auf der Rückseite stehen beide Frauen untereinander. Mit dem Lineal deckt er die Zeile mit Kruse ab.',
      },
    ],
    task: 'anfrage',
    next: 'nPost',
  },
  nPost: {
    date: 'Winter 1948/49',
    year: 1948,
    place: 'Köln · In der Nähstube',
    title: 'Der freie Haken',
    image: 'szene-8',
    paragraphs: [
      'Seit Wochen schaust du beim Hereinkommen zuerst auf den Haken neben der Tür. Hier hing früher der Beutel für eure Post. Heute steht Käthe am Fenster und schüttelt den Beutel aus. Zwischen zwei losen Nähten hat sich ein schmaler Umschlag verfangen.',
    ],
    choices: [
      { label: 'Frau Frankens Rückfrage lesen', to: 'nNachtrag', requires: 'knapp' },
      { label: 'Frau Frankens Empfangsbestätigung lesen', to: 'nVermittelt', requires: 'genau' },
    ],
  },
  nNachtrag: {
    date: 'Januar 1949',
    year: 1949,
    place: 'Köln · Eingangspost',
    title: 'Welche Helene?',
    image: 'dose-1949',
    paragraphs: [
      'An {name} Lenz, Im Hof 12, Köln. „Liebe {name}, mit der kurzen Nachricht komme ich hier nicht weiter. Zwei Frauen werden bei uns Lene genannt. Woran kann ich erkennen, für wen der Brief ist? Ihre L. Franken.“',
      'Du legst Karte und Adressstreifen nebeneinander. Mutter hält das Papier fest. Diesmal schreibst du Helenes beide Namen aus, dazu Im Hof 12, Köln, und den 2. Oktober 1944. Paul drückt ein Stück Löschpapier auf den letzten Tropfen Tinte.',
    ],
    choices: [{ label: 'Den datierten Nachtrag über Käthe schicken', to: 'nVermittelt' }],
  },
  nVermittelt: {
    date: 'Frühjahr 1949',
    year: 1949,
    place: 'Köln · Im Hof 12',
    title: 'In die richtigen Hände',
    image: 'hof-1949',
    paragraphs: [
      '„Für {name} Lenz. Ich habe Ihren Brief am Zuschneidetisch weitergegeben. Ob die Empfängerin antwortet, entscheidet sie selbst. L. Franken.“ Paul wendet den schmalen Streifen um. Mehr steht da nicht.',
      'Ihr stellt einen zweiten Stuhl ans Doppelfenster. Diesmal legt Paul seinen Bleistift quer auf das Heft und lässt die erste Zeile frei.',
    ],
    choices: [{ label: 'Im Sommer wieder nach der Post sehen', to: 'briefN' }],
    evidence: [
      {
        id: 'nFranken',
        status: 'gesichert',
        title: 'Frau Franken hat den Brief weitergegeben',
        text: 'Frau Franken bestätigt die Übergabe am Zuschneidetisch. Wer den Brief bekommen hat, schreibt sie nicht.',
      },
    ],
  },
};

function tantenbrief(nachbarn) {
  return {
    date: 'Sommer 1949',
    year: 1949,
    place: 'Köln · Am Doppelfenster',
    title: 'Helenes Handschrift',
    image: 'helene',
    mail: { start: 1, end: 2, caption: 'Fiktiver Familienbrief · Bonn, 18. Juni 1949' },
    paragraphs: [
      'Der Umschlag trägt euren Namen. „{name} Lenz, bei der Nähstube, Im Hof 12, Köln.“ Am hinteren Rand der Dose glänzt das Blech blank, als Paul den Deckel über den Tisch zieht.',
      nachbarn
        ? '„Liebe {name}, lieber Paul, Frau Franken hat mich gefragt, ob sie mir den Brief reichen darf. Käthes große Schrift auf dem Umschlag hätte ich auch ohne Brille erkannt.“'
        : '„Liebe {name}, lieber Paul, jetzt hat sich mein Zettel tatsächlich mit eurem getroffen. Als die weitergeleitete Post kam, bin ich damit zuerst ins Licht ans Fenster gegangen.“',
      '„Ich lebe. Paul, dein Knopf ist mit mir bis nach Bonn gefahren. Ich habe ihn gerade auf das alte Schnittmuster für deine Jacke gelegt und geheult, weil ich nicht mehr weiß, wie lang deine Arme sind. Könnt ihr sie messen? Schreibt mir über die Nähstube. Wo ich schlafe, möchte ich vorerst für mich behalten. Eure Tante Helene. Bonn, 18. Juni 1949.“',
      'Paul zieht den Ärmel glatt. „Sie hat vergessen, zu sagen, welchen Arm.“ Nach einer Weile hält er dir beide hin.',
    ],
    choices: [
      { label: 'Mit Paul die Ärmel messen und antworten', to: 'endeMass' },
      { label: 'Mit Paul den Hof für Helene zeichnen', to: 'endeBild' },
    ],
    evidence: [
      {
        id: 'leben',
        status: 'gesichert',
        title: 'Ein Lebenszeichen vom 18. Juni 1949',
        text: 'Helene schreibt selbst aus Bonn. Sie erinnert sich an Pauls Knopf und bittet um Antwort über die Nähstube.',
      },
      {
        id: 'wohnort',
        status: 'vermutet',
        title: 'Wohnt Helene in Bonn?',
        text: 'Über die Nähstube in Bonn kommt Post bei ihr an. Ob sie auch dort wohnt, bleibt offen. Helene möchte ihren Schlafplatz für sich behalten.',
      },
    ],
  };
}
RAHMEN.briefN = tantenbrief(true);
RAHMEN.briefA = tantenbrief(false);
RAHMEN.endeMass = {
  date: 'Sommer 1949',
  year: 1949,
  place: 'Köln · Im Hof 12',
  title: 'Zwei Striche am Maßband',
  image: 'geschwister-1949',
  ending: true,
  paragraphs: [
    'Links einen halben Zentimeter länger, behauptet Paul. Du misst ein zweites Mal. Als er die Schultern entspannt, stimmen die Striche überein. Paul schreibt die Zahl auf beide Seiten des Blatts.',
    '„Liebe Tante“, schreibst du darüber. „Paul ist inzwischen so groß, dass er die Dose vom oberen Brett holen kann.“ Paul nimmt dir den Bleistift ab. „Den Knopf kannst du wieder annähen.“',
  ],
  echoes: [
    {
      after: 'nBahnhof',
      text: 'Käthe hat schon die Briefmarke in der Hand, als Paul den Umschlag wieder aufmacht. „Eine Frage noch. Weißt du noch, wie Herr Bender die Klingel repariert hat? Seine Tochter Ruth sammelt alles, was wir noch von ihm wissen.“',
    },
    {
      after: 'nBankbuch',
      text: 'Dorn fragt, ob ihr noch einen Umschlag habt. Er möchte Käthe bitten, einen Brief für Ruth auf den Weg zu bringen. „Wegen der Bank“, sagt er. Er fängt dreimal an, bis er die erste Zeile stehen lässt.',
    },
    {
      after: 'aBote',
      text: 'Der Briefträger holt eure Antwort am Fenster ab. „Den Bogen zeichnest du mir doch wieder hin, Paul?“ Paul dreht den Umschlag um. „Hab ich schon.“',
    },
    {
      after: 'aBender',
      text: '„Darf ich Bonn schreiben?“, fragt Frau Beck. Paul gibt ihr die Feder. Ihr krummes B füllt fast zwei Zeilen. Ihr bringt den Brief zu dritt zum Kasten.',
    },
  ],
};
RAHMEN.endeBild = {
  date: 'Sommer 1949',
  year: 1949,
  place: 'Köln · Im Hof 12',
  title: 'Das Fenster auf der Rückseite',
  image: 'geschwister-1949',
  ending: true,
  paragraphs: [
    'Paul fängt beim Tor an. Neben den Bogen zeichnet er die Pumpe und darüber die Bohnenranken. Den Schutt hinter der rechten Mauer lässt er stehen. Du schreibst die Ärmellängen an den Rand.',
    'Paul legt den Schlüssel aus der Dose auf die Rückseite und fährt mit dem Stift um die Zacken. Darunter schreibt er „Der passt immer noch. Wenn du wiederkommst, rufst du, und ich komme runter.“',
  ],
  echoes: [
    {
      after: 'nBahnhof',
      text: 'Dorn betrachtet das Blatt. „Da fehlt die Klingelschnur.“ Er zeigt Paul, wo Herr Bender sie festgemacht hat. Ihr zeichnet sie ein zweites Mal, auf die Karte für Ruth.',
    },
    {
      after: 'nBankbuch',
      text: 'Käthe schiebt Paul das Blatt noch einmal hin. „Machst du die Bank auch drauf?“ Sie sucht nach ihrer Brille und schreibt in die Ecke der Zeichnung „Die Bank gehörte Benders.“',
    },
    {
      after: 'aBote',
      text: 'Der Briefträger hält schon den Beutel auf. Paul leiht sich seinen blauen Stift. Ein einziger Strich am Fenstergriff, dann darf der Mann den Brief mitnehmen.',
    },
    {
      after: 'aBender',
      text: '„Deine Tante soll doch sehen, wer jetzt hier wohnt.“ Frau Beck stellt sich ans Fenster im Hinterhaus. Paul zeichnet sie so klein, dass sie über ihren eigenen Hut lachen muss. Unter das Fenster setzt sie ihr krummes B.',
    },
  ],
};
const SZENEN = { ...RAHMEN, ...NACHBARN, ...AKTEN };
