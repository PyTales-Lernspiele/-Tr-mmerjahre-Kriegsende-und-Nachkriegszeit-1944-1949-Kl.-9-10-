const QUELLEN = [
  {
    id: 'plan',
    typ: 'Historisches Kartenblatt',
    titel: 'Plan von Köln',
    angabe: 'Griebens Reiseführer, Berlin 1922. Stanford University Libraries, fh395mz4983.',
    text: 'Der Stadtplan verzeichnet Straßen, Eisenbahnlinien und Wasserwege. Norden liegt am rechten Blattrand. Wer ein Stück dreht, kann sich an der Richtung des Rheins und an durchlaufenden Linien orientieren. Das Blatt zeigt die Stadt vor den Bombenangriffen. Die Spielfragmente sind eigens gezeichnete Skizzen.',
    url: 'https://purl.stanford.edu/fh395mz4983',
    beleg:
      'https://github.com/OpenGeoMetadata/edu.stanford.purl/blob/5aa33386368523ef5c5bee170719f4858038b2d4/metadata-aardvark/fh/395/mz/4983/geoblacklight.json',
  },
  {
    id: 'koeln',
    typ: 'Zeitgenössische Fotografien',
    titel: 'Köln am Rhein im März 1945',
    angabe:
      'U.S. Army, The War Against Germany: Europe and Adjacent Areas, Bildtafel S. 354. Erstausgabe 1951, hier Ausgabe von 1989.',
    text: 'Die beiden Fotografien lassen den Dom, das Rheinufer und zerstörte Häuserblöcke erkennen. Als Aufnahmen der US-Armee zeigen sie den militärischen Blick auf die eingenommene Stadt. Der Hof, seine Bewohner und die Veränderungen an ihrer Werkstatt gehören zur erzählten Familiengeschichte.',
    abbildung: 'bilder/quellen/koeln-s354.jpg',
    bildtitel:
      'Der Dom über den beschädigten Häuserblöcken am Rhein. U.S. Army, Bildtafel 354 oben, CMH Pub 12–3. Digitalisat der Edition bei Project Gutenberg.',
    url: 'https://www.gutenberg.org/cache/epub/69527/pg69527-images.html#Page_354',
  },
  {
    id: 'miete',
    typ: 'Gesetz und Nürnberger Dokumentenedition',
    titel: 'Wie jüdische Mieterinnen und Mieter ihren Schutz verloren',
    angabe:
      '„Gesetz über Mietverhältnisse mit Juden“, 30. April 1939, Reichsgesetzblatt I, S. 864. Nürnberger Dokument 1419-PS.',
    text: 'Nach § 1 verlor ein jüdischer Mieter gegenüber einem nichtjüdischen Vermieter den Mieterschutz, wenn die Gemeinde eine andere Unterkunft bescheinigte. § 4 erlaubte es der Gemeinde, jüdische Bewohner zur Aufnahme weiterer jüdischer Mieter zu zwingen. Die englische Übersetzung gibt den Gesetzestext wieder. Was in einem einzelnen Kölner Haus geschah, müsste mit weiteren Unterlagen geklärt werden.',
    url: 'https://avalon.law.yale.edu/imt/1419-ps.asp',
    beleg: 'https://www.gutenberg.org/cache/epub/55368/pg55368-images.html#tab29',
  },
  {
    id: 'frank',
    typ: 'Familienbestand',
    titel: 'Telegramme einer getrennten Kölner Familie',
    angabe:
      'Wiener Holocaust Library, Frank family collection, WL1579, eine Mappe. Nachweis im European Holocaust Research Infrastructure Portal.',
    text: 'Der jüdische Anwalt Heinz Frank verlor 1933 in Köln seine Erwerbsgrundlage. Die Familie floh nach Amsterdam, später gingen die Angehörigen getrennte Wege. Der Bestand enthält Kopien von Rotkreuz-Telegrammen aus dem Krieg und Schriftverkehr mit einer Suchstelle aus der Nachkriegszeit. Die Post der Spielfamilie ist für das Spiel geschrieben.',
    url: 'https://portal.ehri-project.eu/units/gb-003348-wl1579',
    beleg:
      'https://github.com/EHRI/ehri-masi-dataset/blob/eba32ce37cb72998c709fcbd4f26275fb62d0a1b/train/gb-003348-wl1579.txt',
  },
  {
    id: 'film',
    typ: 'Zeitgenössische Wochenschau',
    titel: '„10 Millionen Menschen suchen sich“',
    angabe:
      'Welt im Film, Nr. 48, 1946. United States Holocaust Memorial Museum, irn1002740, Beitrag ab 01:37:05 in der Archivfassung.',
    text: 'Die britisch-amerikanische Wochenschau nennt Suchstellen in Hamburg und München. Sie zeigt Postbeutel mit Anfragen, eine Helferin beim Ausfüllen eines Formulars und die Arbeit mit Karteikarten. Der Bericht wirbt für die Suche. Aus seinen Erfolgszahlen lässt sich keine Wartefrist für eine einzelne Familie ableiten.',
    url: 'https://collections.ushmm.org/search/catalog/irn1002740',
    beleg:
      'https://github.com/EHRI/ehri-masi-dataset/blob/eba32ce37cb72998c709fcbd4f26275fb62d0a1b/train/us-005578-irn1002740.txt',
  },
  {
    id: 'biggs',
    typ: 'Zeitgenössischer Bericht',
    titel: 'Was die Suchstelle mit einer Postkarte tat',
    angabe:
      'John A. Biggs, „They Seek the Missing“, Information Bulletin der US-Militärregierung, Nr. 144, 21. September 1948, S. 8–11, besonders S. 10.',
    text: 'Biggs beschreibt die Münchner Kartei. Auf die Suchpostkarte gehören beide Namen und die bekannten Anschriften seit 1939. Fehlt eine passende Gegenmeldung, fragt das Büro bei den früheren Wohnorten nach. Biggs nennt Hamburg als Partnerstelle in der britischen Zone. Die einzelnen Rückfragen, Schreibvarianten und Antwortzeiten der Spielfamilie sind erfunden.',
    url: 'https://github.com/sgdorsey/8500-worksheets-dorsey/blob/fa6b1f9f576bec440ff325314cd6993643192099/InfoBulletin/IB144-Sep-1948.txt#L1173-L1255',
  },
  {
    id: 'dp',
    typ: 'Diplomatischer Brief',
    titel: 'Eine eigene Suche für Displaced Persons',
    angabe:
      'Roger Makins an H. Freeman Matthews, 6. Oktober 1945, Absatz 3. Foreign Relations of the United States, 1945, Band II, Dokument 552, S. 1193.',
    text: 'Im Oktober 1945 berichtet Makins von einem Büro der britischen Kontrollkommission für Displaced Persons. Es sollte etwa Menschen, die zur Zwangsarbeit nach Deutschland verschleppt worden waren, den Kontakt zu Angehörigen ermöglichen. Die Übernahme dieser Aufgabe durch UNRRA war damals noch geplant. Für den Suchbrief der Kölner Geschwister gibt es einen eigenen Beleg: 1946 nennt die Wochenschau eine Suchstelle in Hamburg und zeigt die eingehende Post.',
    url: 'https://history.state.gov/historicaldocuments/frus1945v02/d552',
  },
  {
    id: 'forschung',
    typ: 'Geschichtswissenschaftliche Forschung',
    titel: 'Wer suchte nach den Verfolgten?',
    angabe:
      'Henning Borggräfe, Christian Höschler und Isabel Panek (Hg.), Tracing and Documenting Nazi Victims Past and Present, Arolsen Research Series 1, Berlin 2020.',
    text: 'Der Forschungsband untersucht, wie Überlebende, alliierte Stellen und Hilfsorganisationen nach NS-Verfolgten suchten. Je nach Auftrag sammelten sie andere Unterlagen. Deshalb verrät eine leere Stelle in einer Kartei zunächst etwas über die Grenzen dieser Sammlung. Sie kann weder den Tod noch das Überleben einer gesuchten Person beweisen.',
    url: 'https://doi.org/10.1515/9783110665376',
    beleg: 'https://www.tib.eu/de/suchen/id/TIBKAT%3A1724757784',
  },
];
