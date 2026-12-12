const story = {
  "title": "Trümmerjahre",
  "subtitle": "Die Adresse in der Blechdose",
  "period": "Köln · 1944–1949",
  "role": "Köln · 1944–1949 · Eine spielbare historische Erzählung",
  "intro": "Paul fragt immer wieder, ob seine Tante noch lebt. Hilde besitzt eine Karte von ihr, doch der Stempel ist älter als die letzte Bombennacht. Vier Jahre lang begleitet die Blechdose die Geschwister. Erst ein Brief aus der Hand der Tante kann die Frage beantworten.",
  "images": [
    "Ein Reisender vor dem beschädigten Bahnhof in Köln.",
    "Menschen sortieren Ziegel in einer zerstörten Straße.",
    "Die Lehrerin am Pult eines provisorischen Schulraums.",
    "Ein Paket liegt auf der Theke des wieder geöffneten Geschäfts.",
    "Zwei Suchhelferinnen hinter Karteikästen.",
    "Eine Frau entziffert ein verwittertes Straßenschild.",
    "Eine Frau und ein Postbote am Schalter. Zwischen ihnen liegt ein Brief.",
    "Kinder vor ihren Schiefertafeln auf der Schulbank.",
    "Am geflickten Fenster der Behelfsstube liegen Werkzeug, Stoff und eine Schiefertafel.",
    "Unterwegs mit Schulsachen im beschädigten Viertel.",
    "Hilde betrachtet die Karte in der offenen Blechdose.",
    "Hilde und eine ältere Frau hinter den Karteikästen im Suchbüro.",
    "Paul und ein Mädchen mit einer Zeichnung auf einer Schiefertafel.",
    "Ein Brief liegt neben der Blechdose und einer Geranie auf der Fensterbank."
  ],
  "sources": [
    [
      "NS-Dokumentationszentrum Köln",
      "Köln im Nationalsozialismus und Kriegsende",
      "https://museenkoeln.de/ns-dokumentationszentrum/",
      ""
    ],
    [
      "Haus der Geschichte",
      "LeMO · Nachkriegsjahre",
      "https://www.hdg.de/lemo/kapitel/nachkriegsjahre",
      ""
    ]
  ],
  "scenes": {
    "start-0": {
      "chapter": 1,
      "place": "Die andere Rheinseite",
      "title": "Die Unterkunft aufsuchen",
      "art": 0,
      "text": "In der Notunterkunft stehen Liegen dicht beieinander. Eine Helferin fragt, welche Angehörigen bei euch sind.",
      "note": "Die nationalsozialistische Führung setzte den Krieg trotz absehbarer Niederlage fort. Luftangriffe zerstörten große Teile Kölns.",
      "choices": [
        {
          "label": "Die Namen vollständig eintragen",
          "result": "Die Karte hält fest, dass Paul in derselben Unterkunft lebt.",
          "target": "weg-1"
        },
        {
          "label": "Die getrennte Tante nennen",
          "result": "Ihre Adresse kommt auf einen Zettel für die nächste mögliche Nachricht.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start-1": {
      "chapter": 1,
      "place": "Die andere Rheinseite",
      "title": "Den Hausmeister aufsuchen",
      "art": 0,
      "text": "Er hat eine Liste erreichbarer Wohnungen. Eure frühere Nachbarin fehlt darauf.",
      "note": "Die nationalsozialistische Führung setzte den Krieg trotz absehbarer Niederlage fort. Luftangriffe zerstörten große Teile Kölns.",
      "choices": [
        {
          "label": "Den letzten sicheren Ort notieren",
          "result": "Ihr könnt später nach einer konkreten Adresse fragen.",
          "target": "weg-1"
        },
        {
          "label": "Mutter zuerst einen Platz sichern",
          "result": "Ein Bett in einem trockenen Zimmer wird für sie freigehalten.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start": {
      "chapter": 1,
      "place": "Köln",
      "title": "Die andere Rheinseite",
      "art": 10,
      "text": "Köln, Herbst 1944. Du bist Hilde, sechzehn. Nach einer Bombennacht ist euer Haus beschädigt. Deine Mutter braucht Medikamente, dein Bruder Paul seine Schule. In einer Blechdose bewahrst du den letzten Brief eurer Tante auf.",
      "note": "Die nationalsozialistische Führung setzte den Krieg trotz absehbarer Niederlage fort. Luftangriffe zerstörten große Teile Kölns.",
      "choices": [
        {
          "label": "Die Unterkunft aufsuchen",
          "result": "",
          "target": "start-0",
          "immediate": true
        },
        {
          "label": "Den Hausmeister aufsuchen",
          "result": "",
          "target": "start-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-1-0": {
      "chapter": 2,
      "place": "Zwei Daten auf einer Karte",
      "title": "Den Stempel betrachten",
      "art": 0,
      "text": "Die letzte Ziffer ist kaum zu erkennen. Ein Teil des Ortsnamens ist lesbar.",
      "note": "Schreibdatum, Stempel und Zustellung können auseinanderliegen. Besonders im Krieg waren Verzögerungen und unvollständige Angaben häufig.",
      "choices": [
        {
          "label": "Nur das Sichere abschreiben",
          "result": "Im Suchheft steht ein Ort mit einer offenen Ziffer, keine erfundene Gewissheit.",
          "target": "weg-2"
        },
        {
          "label": "Die Schrift mit der Anschrift vergleichen",
          "result": "Du unterscheidest die Hand deiner Tante von der Notiz der Post.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1-1": {
      "chapter": 2,
      "place": "Zwei Daten auf einer Karte",
      "title": "Den Inhalt mit Mutter lesen",
      "art": 0,
      "text": "Die Tante beschreibt einen warmen Abend. Draußen ist es längst Winter. Die Nachricht berichtet von einer früheren Zeit.",
      "note": "Schreibdatum, Stempel und Zustellung können auseinanderliegen. Besonders im Krieg waren Verzögerungen und unvollständige Angaben häufig.",
      "choices": [
        {
          "label": "Den Zeitpunkt einkreisen",
          "result": "Paul versteht, warum ein gestern zugestellter Brief viel älter sein kann.",
          "target": "weg-2"
        },
        {
          "label": "Die Karte trotzdem aufbewahren",
          "result": "Eine frühere Adresse bleibt für die spätere Suche wichtig.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1": {
      "chapter": 2,
      "place": "Köln",
      "title": "Zwei Daten auf einer Karte",
      "art": 0,
      "text": "Im Winter 1944/45 kommt eine alte Postkarte zurück. Ein Datum steht neben dem Bild, ein späteres auf dem Poststempel. Paul hält das spätere für ein neues Lebenszeichen der Tante.",
      "note": "Schreibdatum, Stempel und Zustellung können auseinanderliegen. Besonders im Krieg waren Verzögerungen und unvollständige Angaben häufig.",
      "choices": [
        {
          "label": "Den Stempel betrachten",
          "result": "",
          "target": "weg-1-0",
          "immediate": true
        },
        {
          "label": "Den Inhalt mit Mutter lesen",
          "result": "",
          "target": "weg-1-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-2-0": {
      "chapter": 3,
      "place": "Die Stadt im März",
      "title": "Bei der Suche nach Angehörigen helfen",
      "art": 1,
      "text": "Im Büro liegen Karten mit unterschiedlich geschriebenen Straßennamen. Deine eigene Blechdose enthält einen älteren Stadtplan.",
      "note": "Der linksrheinische Teil Kölns wurde Anfang März 1945 besetzt. Die bedingungslose Kapitulation trat erst im Mai in Kraft.",
      "choices": [
        {
          "label": "Die Adressen abgleichen",
          "result": "Die Suche nach Personen bestimmt deine nächsten Monate.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        },
        {
          "label": "Mit den Familien sprechen",
          "result": "Du lernst, wie man nachfragt, ohne falsche Hoffnung zu wecken.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        }
      ],
      "recalls": {}
    },
    "weg-2-1": {
      "chapter": 3,
      "place": "Die Stadt im März",
      "title": "Beim Wiederaufbau des Unterrichts helfen",
      "art": 1,
      "text": "Die Lehrerin zählt Hefte statt Kinder. Für eine ganze Klasse reichen die Vorräte kaum.",
      "note": "Der linksrheinische Teil Kölns wurde Anfang März 1945 besetzt. Die bedingungslose Kapitulation trat erst im Mai in Kraft.",
      "choices": [
        {
          "label": "Schreibmaterial sammeln",
          "result": "Du bleibst bei Paul und der kleinen Schulstube.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        },
        {
          "label": "Verfügbare Räume prüfen",
          "result": "Ein Hinterzimmer wird dein erster Arbeitsort für den Unterricht.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        }
      ],
      "recalls": {}
    },
    "weg-2": {
      "chapter": 3,
      "place": "Köln",
      "title": "Die Stadt im März",
      "art": 1,
      "text": "März 1945. Amerikanische Truppen erreichen das linksrheinische Köln. Der Krieg ist hier für viele Menschen unmittelbar vorbei, andernorts dauert er an. Paul fragt, ob morgen die Schule öffnet. Mutter fragt nach der Tante.",
      "note": "Der linksrheinische Teil Kölns wurde Anfang März 1945 besetzt. Die bedingungslose Kapitulation trat erst im Mai in Kraft.",
      "choices": [
        {
          "label": "Bei der Suche nach Angehörigen helfen",
          "result": "",
          "target": "weg-2-0",
          "immediate": true
        },
        {
          "label": "Beim Wiederaufbau des Unterrichts helfen",
          "result": "",
          "target": "weg-2-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-3-0": {
      "chapter": 12,
      "place": "Zwei Karten, ein Name",
      "title": "Die Geburtsdaten vergleichen",
      "art": 1,
      "text": "Eine Karte nennt nur das Jahr. Die andere enthält auch den Geburtsort.",
      "note": "Millionen Menschen waren durch Krieg, Evakuierung, Verschleppung und Flucht getrennt. Namensgleichheit bewies keine Verwandtschaft.",
      "choices": [
        {
          "label": "Eine offene Anfrage schreiben",
          "result": "Die Antwort kann später ohne voreilige Zuordnung ergänzt werden.",
          "target": "weg-4"
        },
        {
          "label": "Eine Familienangabe erfragen",
          "result": "Ein Detail trennt zwei ähnlich klingende Lebensgeschichten.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3-1": {
      "chapter": 12,
      "place": "Zwei Karten, ein Name",
      "title": "Die letzte Arbeitsstelle prüfen",
      "art": 1,
      "text": "Eine frühere Zwangsarbeiterin kennt die Fabrik. Sie sucht vor allem ihre eigenen Angehörigen.",
      "note": "Millionen Menschen waren durch Krieg, Evakuierung, Verschleppung und Flucht getrennt. Namensgleichheit bewies keine Verwandtschaft.",
      "choices": [
        {
          "label": "Ihr zuerst beim eigenen Formular helfen",
          "result": "Sie kann ihr Anliegen in eigenen Worten eintragen.",
          "target": "weg-4"
        },
        {
          "label": "Nach ihrem Einverständnis fragen",
          "result": "Sie gibt nur die Auskunft, die sie selbst weitergeben möchte.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3": {
      "chapter": 12,
      "place": "Köln",
      "title": "Zwei Karten, ein Name",
      "art": 1,
      "text": "Im Sommer kommen neue Meldungen herein. Am ähnlichen Straßennamen habt ihr erlebt, welche Hoffnung eine Übereinstimmung wecken kann. Jetzt geschieht dasselbe mit einem Familiennamen. Die ältere Suchkarte nennt eine Fabrik als letzten Ort. Die jüngere nennt denselben Nachnamen, mehr nicht.",
      "note": "Millionen Menschen waren durch Krieg, Evakuierung, Verschleppung und Flucht getrennt. Namensgleichheit bewies keine Verwandtschaft.",
      "choices": [
        {
          "label": "Die Geburtsdaten vergleichen",
          "result": "",
          "target": "weg-3-0",
          "immediate": true
        },
        {
          "label": "Die letzte Arbeitsstelle prüfen",
          "result": "",
          "target": "weg-3-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Beim nächsten Hinweis könnt ihr neue und schon geprüfte Orte unterscheiden.",
        "bogen-0-10:1": "Die Suche läuft auch dann weiter, wenn du deiner Familie zu Hause helfen musst."
      },
      "previousText": "Sommer 1945. Zwei Suchkarten tragen denselben Familiennamen. Die jüngere Person hat zuletzt in einer Fabrik gearbeitet. Niemand weiß, ob beide zur selben Familie gehören."
    },
    "weg-4-0": {
      "chapter": 13,
      "place": "Der Heimkehrer an der Tür",
      "title": "Mit dem Mann die Route zeichnen",
      "art": 0,
      "text": "Er erinnert sich an eine Brücke, nicht an eine Hausnummer.",
      "note": "Suchdienste unterschieden zwischen bestätigten Lebenszeichen und Berichten Dritter. Gewissheit blieb für viele Familien jahrelang aus.",
      "choices": [
        {
          "label": "Seinen Weg datieren",
          "result": "Die Spur bekommt eine Zeitangabe und bleibt als unbestätigt gekennzeichnet.",
          "target": "weg-5"
        },
        {
          "label": "Eine zweite Karte danebenlegen",
          "result": "Der Straßenname passt zu zwei verschiedenen Orten.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4-1": {
      "chapter": 13,
      "place": "Der Heimkehrer an der Tür",
      "title": "Mit Mutter den Zettel lesen",
      "art": 0,
      "text": "Sie möchte sofort aufbrechen. Die Fahrt wäre lang, der Ort unsicher.",
      "note": "Suchdienste unterschieden zwischen bestätigten Lebenszeichen und Berichten Dritter. Gewissheit blieb für viele Familien jahrelang aus.",
      "choices": [
        {
          "label": "Eine schriftliche Rückfrage schicken",
          "result": "Eine Antwort braucht Zeit, kostet aber keine gefährliche Reise ins Ungewisse.",
          "target": "weg-5"
        },
        {
          "label": "Eine bekannte Kontaktstelle einbeziehen",
          "result": "Die Anfrage wird mit anderen Meldungen am Zielort verglichen.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4": {
      "chapter": 13,
      "place": "Köln",
      "title": "Der Heimkehrer an der Tür",
      "art": 0,
      "text": "Der Suchzettel aus der Blechdose hat einen Menschen an eure Tür geführt. Was er gesehen hat und was eure Mutter hofft, sind zwei verschiedene Dinge. Der Mann erinnert sich an eine Brücke, aber an keine Hausnummer. Mutter hört, wie er den alten Straßennamen sagt.",
      "note": "Suchdienste unterschieden zwischen bestätigten Lebenszeichen und Berichten Dritter. Gewissheit blieb für viele Familien jahrelang aus.",
      "choices": [
        {
          "label": "Mit dem Mann die Route zeichnen",
          "result": "",
          "target": "weg-4-0",
          "immediate": true
        },
        {
          "label": "Mit Mutter den Zettel lesen",
          "result": "",
          "target": "weg-4-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "Ein Mann erkennt auf eurem Suchzettel eine Straße. Er sei dort vorbeigekommen, sagt er, aber schon vor Monaten. Mutter hört nur das Wort „gesehen“."
    },
    "weg-5-0": {
      "chapter": 14,
      "place": "Eine Adresse mit neuem Namen",
      "title": "Die Bewohner fragen",
      "art": 1,
      "text": "Sie sind selbst erst vor kurzem angekommen und haben keine alten Briefe geöffnet.",
      "note": "Umbenennungen, zerstörte Wohnungen und die Aufnahme von Geflüchteten veränderten Adressen und Nachbarschaften.",
      "choices": [
        {
          "label": "Eine Nachricht hinterlassen",
          "result": "Deine Tante kann sich melden, falls sie wieder vorbeikommt.",
          "target": "weg-9"
        },
        {
          "label": "Nach dem Hausbuch fragen",
          "result": "Ein alter Eintrag führt zu einer zeitweiligen Unterkunft.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5-1": {
      "chapter": 14,
      "place": "Eine Adresse mit neuem Namen",
      "title": "Das Amt aufsuchen",
      "art": 1,
      "text": "In der Kartei stehen die frühere und die neue Straße auf verschiedenen Stapeln.",
      "note": "Umbenennungen, zerstörte Wohnungen und die Aufnahme von Geflüchteten veränderten Adressen und Nachbarschaften.",
      "choices": [
        {
          "label": "Eine Karte ergänzen",
          "result": "Die Suche läuft künftig unter beiden Namen.",
          "target": "weg-9"
        },
        {
          "label": "Nach dem Datum des Umzugs fragen",
          "result": "Du kannst zwei Meldungen endlich in die richtige Reihenfolge bringen.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5": {
      "chapter": 14,
      "place": "Köln",
      "title": "Eine Adresse mit neuem Namen",
      "art": 1,
      "text": "1947 kommt eure eigene Anfrage als unzustellbar zurück. Diesmal führt die Spur zu einem geänderten Straßennamen; eure früheren Erfahrungen können euch einen zweiten falschen Schluss ersparen. Am neuen Türschild steht eine andere Familie. Das alte Haus ist auf dem Papier leichter wiederzufinden als in der Straße.",
      "note": "Umbenennungen, zerstörte Wohnungen und die Aufnahme von Geflüchteten veränderten Adressen und Nachbarschaften.",
      "choices": [
        {
          "label": "Die Bewohner fragen",
          "result": "",
          "target": "weg-5-0",
          "immediate": true
        },
        {
          "label": "Das Amt aufsuchen",
          "result": "",
          "target": "weg-5-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-3-0:0": "Die Antwort kann später ohne voreilige Zuordnung ergänzt werden.",
        "weg-3-0:1": "Ein Detail trennt zwei ähnlich klingende Lebensgeschichten.",
        "weg-3-1:0": "Sie kann ihr Anliegen in eigenen Worten eintragen.",
        "weg-3-1:1": "Sie gibt nur die Auskunft, die sie selbst weitergeben möchte."
      },
      "previousText": "1947. Ein Umschlag kommt zurück. Der Straßenname der Tante wurde geändert, das alte Haus steht teilweise noch. Vor dem Eingang hat eine neue Familie ihren Namen angebracht."
    },
    "weg-6-0": {
      "chapter": 12,
      "place": "Ein Zimmer ohne Fenster",
      "title": "Die Tische ausprobieren",
      "art": 2,
      "text": "Zwei Kinder können an einem Brett schreiben, am hinteren Ende ist es dunkel.",
      "note": "Unterricht begann regional zu unterschiedlichen Zeiten und unter Aufsicht der Besatzungsbehörden. Es fehlten Räume, Lehrmittel und Lehrkräfte.",
      "choices": [
        {
          "label": "Die Gruppen versetzen",
          "result": "Jedes Kind hat einen Teil des Morgens Licht zum Schreiben.",
          "target": "weg-7"
        },
        {
          "label": "Ein zweites Zimmer erfragen",
          "result": "Die Nachbarin lässt eine Lesegruppe in ihrer Küche üben.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6-1": {
      "chapter": 12,
      "place": "Ein Zimmer ohne Fenster",
      "title": "Aus alten Bögen Hefte machen",
      "art": 2,
      "text": "Auf der Vorderseite eines Bogens stehen nationalsozialistische Parolen. Die Rückseite ist leer.",
      "note": "Unterricht begann regional zu unterschiedlichen Zeiten und unter Aufsicht der Besatzungsbehörden. Es fehlten Räume, Lehrmittel und Lehrkräfte.",
      "choices": [
        {
          "label": "Die Bögen prüfen und neu binden",
          "result": "Die Kinder haben Schreibpapier. Die Lehrerin erklärt, warum alte Inhalte geprüft werden.",
          "target": "weg-7"
        },
        {
          "label": "Schiefertafeln ausleihen",
          "result": "Die Aufgaben müssen immer wieder abgewischt werden, aber niemand braucht den bedruckten Bogen.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6": {
      "chapter": 12,
      "place": "Köln",
      "title": "Ein Zimmer ohne Fenster",
      "art": 2,
      "text": "Sommer 1945. Paul hat endlich wieder regelmäßig Aufgaben. Die Gruppe wächst, und das Zimmer der Schneiderin reicht kaum noch. Sie bietet Stunden vor Ladenöffnung an; eine andere Familie hat einen zweiten Raum. Heute entscheidet sich, wie aus den ersten Treffen ein verlässlicher Stundenplan wird.",
      "note": "Unterricht begann regional zu unterschiedlichen Zeiten und unter Aufsicht der Besatzungsbehörden. Es fehlten Räume, Lehrmittel und Lehrkräfte.",
      "choices": [
        {
          "label": "Die Tische ausprobieren",
          "result": "",
          "target": "weg-6-0",
          "immediate": true
        },
        {
          "label": "Aus alten Bögen Hefte machen",
          "result": "",
          "target": "weg-6-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Wenn die Tante nach Paul sucht, kann sie die Familie über die Schule erreichen.",
        "bogen-1-10:1": "Die Nachricht über das Klassenzimmer wandert von Familie zu Familie."
      },
      "previousText": "Sommer 1945. Die frühere Schule hat ein Loch im Dach. Eine Schneiderin bietet ein Zimmer an, solange der Stoffladen geschlossen bleibt. Paul möchte sofort anfangen."
    },
    "weg-7-0": {
      "chapter": 13,
      "place": "Die erste Geschichtsstunde",
      "title": "Den Eintrag vorlesen",
      "art": 2,
      "text": "Im Buch stehen Beruf und Adresse. Über das spätere Schicksal sagt beides nichts.",
      "note": "Deportation und Ermordung jüdischer Menschen waren Teil der Shoah. Viele Überlebende konnten oder wollten nach 1945 nicht in ihre früheren Wohnungen zurückkehren.",
      "choices": [
        {
          "label": "Bekanntes von Ungewissem trennen",
          "result": "Die Klasse hält fest, was sie belegen kann und was offenbleibt.",
          "target": "weg-8"
        },
        {
          "label": "Eine zuständige Stelle anfragen",
          "result": "Ihr hofft auf Auskunft, ohne den Kindern eine Rückkehr zu versprechen.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7-1": {
      "chapter": 13,
      "place": "Die erste Geschichtsstunde",
      "title": "Mit der Lehrerin Material suchen",
      "art": 2,
      "text": "Ein ehemaliger Nachbar erinnert sich an den Laden. Über die Verfolgung möchte er wenig sagen.",
      "note": "Deportation und Ermordung jüdischer Menschen waren Teil der Shoah. Viele Überlebende konnten oder wollten nach 1945 nicht in ihre früheren Wohnungen zurückkehren.",
      "choices": [
        {
          "label": "Seine Aussage datieren",
          "result": "Spätere Leser sehen, wann und unter welchen Umständen die Erinnerung entstand.",
          "target": "weg-8"
        },
        {
          "label": "Weitere Zeugnisse suchen",
          "result": "Eine einzelne ausweichende Antwort bleibt nicht die einzige Stimme.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7": {
      "chapter": 13,
      "place": "Köln",
      "title": "Die erste Geschichtsstunde",
      "art": 2,
      "text": "Paul lernt, eine Frage aufzuschreiben. Ein anderes Kind fragt nach einer jüdischen Familie aus dem Viertel. Diese Frage nach NS-Verfolgung hat eine andere Vorgeschichte als die Suche nach der Tante. Im Adressbuch steht ein Laden, aber kein späteres Schicksal. Der Klasse eine Rückkehr zu versprechen wäre falsch.",
      "note": "Deportation und Ermordung jüdischer Menschen waren Teil der Shoah. Viele Überlebende konnten oder wollten nach 1945 nicht in ihre früheren Wohnungen zurückkehren.",
      "choices": [
        {
          "label": "Den Eintrag vorlesen",
          "result": "",
          "target": "weg-7-0",
          "immediate": true
        },
        {
          "label": "Mit der Lehrerin Material suchen",
          "result": "",
          "target": "weg-7-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "Ein Kind fragt, wohin die jüdische Familie von gegenüber verschwunden ist. Niemand in der Klasse kennt die ganze Geschichte. Die Lehrerin bittet dich um das alte Adressbuch."
    },
    "weg-8-0": {
      "chapter": 14,
      "place": "Kälte zwischen den Bänken",
      "title": "Eine gemeinsame Schicht planen",
      "art": 2,
      "text": "Die Älteren könnten den Jüngeren vorlesen. Dafür bleibt weniger Zeit für eigene Aufgaben.",
      "note": "Die Versorgungskrise des Winters 1946/47 verschärfte Hunger und Brennstoffmangel in vielen Städten.",
      "choices": [
        {
          "label": "Lesepaare bilden",
          "result": "Paul erklärt einem Kind die Buchstaben und übt dabei selbst.",
          "target": "weg-9"
        },
        {
          "label": "Aufgaben für zu Hause mitgeben",
          "result": "Die Kinder können im warmen Raum zuerst ihre Fragen stellen.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8-1": {
      "chapter": 14,
      "place": "Kälte zwischen den Bänken",
      "title": "Die Küche als zweiten Ort nutzen",
      "art": 2,
      "text": "Dort wird ohnehin gekocht. Am Nachmittag braucht die Köchin den Tisch wieder.",
      "note": "Die Versorgungskrise des Winters 1946/47 verschärfte Hunger und Brennstoffmangel in vielen Städten.",
      "choices": [
        {
          "label": "Nur mündlich üben",
          "result": "Die Küche bleibt benutzbar. Die Gruppe wiederholt Gedichte und Rechenaufgaben.",
          "target": "weg-9"
        },
        {
          "label": "Eine kurze Schreibzeit absprechen",
          "result": "Die Bretter werden nach jeder Stunde weggeräumt und der Unterricht kann bleiben.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8": {
      "chapter": 14,
      "place": "Köln",
      "title": "Kälte zwischen den Bänken",
      "art": 2,
      "text": "Der Winter bringt den Unterricht, auf den Paul sich gerade verlassen konnte, wieder in Gefahr. Er will seine angefangene Karte unbedingt selbst beenden. Die Tinte wird dick und die Kinder behalten ihre Mäntel an. Für zwei geheizte Räume fehlt der Brennstoff.",
      "note": "Die Versorgungskrise des Winters 1946/47 verschärfte Hunger und Brennstoffmangel in vielen Städten.",
      "choices": [
        {
          "label": "Eine gemeinsame Schicht planen",
          "result": "",
          "target": "weg-8-0",
          "immediate": true
        },
        {
          "label": "Die Küche als zweiten Ort nutzen",
          "result": "",
          "target": "weg-8-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-6-0:0": "Jedes Kind hat einen Teil des Morgens Licht zum Schreiben.",
        "weg-6-0:1": "Die Nachbarin lässt eine Lesegruppe in ihrer Küche üben.",
        "weg-6-1:0": "Die Kinder haben Schreibpapier. Die Lehrerin erklärt, warum alte Inhalte geprüft werden.",
        "weg-6-1:1": "Die Aufgaben müssen immer wieder abgewischt werden, aber niemand braucht den bedruckten Bogen."
      },
      "previousText": "Winter 1946/47. Die Tinte ist dick, die Kinder behalten die Mäntel an. Die Lehrerin kann einen Raum heizen oder in zwei Räumen kürzer unterrichten."
    },
    "weg-9-0": {
      "chapter": 15,
      "place": "Eine neue Währung",
      "title": "Die wichtigsten Ausgaben rechnen",
      "art": 3,
      "text": "Auf eurer Liste stehen Schuhe, ein Topf und eine Fahrt zur letzten bekannten Adresse der Tante.",
      "note": "Die Währungsreform in den Westzonen änderte Preise und Warenangebot. Haushalte profitierten je nach Besitz und Einkommen sehr unterschiedlich.",
      "choices": [
        {
          "label": "Den dringenden Bedarf zuerst decken",
          "result": "Paul erhält Schuhe. Der Besuch bei der Tante muss warten.",
          "target": "weg-10"
        },
        {
          "label": "Für die Fahrt Geld zurücklegen",
          "result": "Die Schuhe werden geflickt. Eure Suche kann weitergehen.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9-1": {
      "chapter": 15,
      "place": "Eine neue Währung",
      "title": "Den Schaufensterpreis vergleichen",
      "art": 3,
      "text": "Der volle Laden bedeutet noch lange nicht, dass ihr euch alles leisten könnt.",
      "note": "Die Währungsreform in den Westzonen änderte Preise und Warenangebot. Haushalte profitierten je nach Besitz und Einkommen sehr unterschiedlich.",
      "choices": [
        {
          "label": "Mit dem alten Haushaltsbuch vergleichen",
          "result": "Du siehst die Veränderung der Preise und die Grenzen eures Einkommens.",
          "target": "weg-10"
        },
        {
          "label": "Eine Anschaffung gemeinsam nutzen",
          "result": "Ein Topf dient zunächst zwei Haushalten und lässt Geld für anderes frei.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9": {
      "chapter": 15,
      "place": "Köln",
      "title": "Eine neue Währung",
      "art": 3,
      "text": "Mit dem neuen Geld wäre eine Fahrt zur letzten bekannten Adresse der Tante denkbar. Geld für Pauls Schuhe und eine Fahrkarte zugleich habt ihr kaum. Die Familie zählt im Juni 1948 das neue Geld. Paul ist aus den alten Schuhen herausgewachsen.",
      "note": "Die Währungsreform in den Westzonen änderte Preise und Warenangebot. Haushalte profitierten je nach Besitz und Einkommen sehr unterschiedlich.",
      "choices": [
        {
          "label": "Die wichtigsten Ausgaben rechnen",
          "result": "",
          "target": "weg-9-0",
          "immediate": true
        },
        {
          "label": "Den Schaufensterpreis vergleichen",
          "result": "",
          "target": "weg-9-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Die doppelt geschriebenen Straßen haben dich bei der Suche Zeit gekostet. Beim neuen Geld möchtest du Zahlen und Einheiten gleich auseinanderhalten.",
        "weg-2-0:1": "In vielen Gesprächen hast du gesehen, wie schnell aus einer Hoffnung ein Versprechen wird. Auch volle Auslagen garantieren deiner Familie noch keinen bezahlbaren Einkauf.",
        "weg-2-1:0": "Als du Hefte gesammelt hast, musstest du zwischen dringendem und aufschiebbarem Bedarf unterscheiden. Jetzt entscheidet ihr dasselbe für den eigenen Haushalt.",
        "weg-2-1:1": "Die Schulstube war nur mit Hilfe einer Nachbarin möglich. Auch über eine größere Anschaffung könnt ihr gemeinsam beraten."
      },
      "previousText": "Juni 1948. Im Westen wird die D-Mark eingeführt. Im Schaufenster erscheinen Waren, die gestern noch kaum zu sehen waren. Mutter hält das neue Geld so fest, als könne es durch die Finger fallen."
    },
    "weg-10-0": {
      "chapter": 16,
      "place": "Die beschädigte Fotografie",
      "title": "Die Fassaden vergleichen",
      "art": 1,
      "text": "Ein Torbogen passt zum alten Markt, die Fensterzahl jedoch nicht. Vielleicht ist das Foto von der Gegenseite aufgenommen.",
      "note": "Fotografien sind Ausschnitte mit einem Standpunkt. Für die Zuordnung helfen Beschriftung, Gebäudeformen und unabhängige Hinweise.",
      "choices": [
        {
          "label": "Einen zweiten Blickwinkel suchen",
          "result": "Eine Nachbarin erkennt die umgekehrte Blickrichtung.",
          "target": "weg-11"
        },
        {
          "label": "Die Unsicherheit anschreiben",
          "result": "Das Foto behält seinen Wert, ohne als sicher identifiziert zu gelten.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-1": {
      "chapter": 16,
      "place": "Die beschädigte Fotografie",
      "title": "Die Rückseite lesen",
      "art": 1,
      "text": "Unter einem Kleberest zeigt sich ein Name. Er könnte den Fotografen oder die frühere Besitzerin meinen.",
      "note": "Fotografien sind Ausschnitte mit einem Standpunkt. Für die Zuordnung helfen Beschriftung, Gebäudeformen und unabhängige Hinweise.",
      "choices": [
        {
          "label": "Nach einem Vergleichsbild fragen",
          "result": "Eine zweite Aufnahme hilft bei der Ortsbestimmung.",
          "target": "weg-11"
        },
        {
          "label": "Die Familienerinnerung ergänzen",
          "result": "Mutter diktiert, was sie selbst weiß und was sie nur vermutet.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-spur": {
      "chapter": 16,
      "place": "Die beschädigte Fotografie",
      "title": "Die Stempel aus der Blechdose vergleichen",
      "art": 1,
      "text": "Auf dem Rückkarton des Fotos liegt der Abdruck einer alten Postmarke. Deine sorgfältige Abschrift aus dem Winter zeigt eine andere Ziffer. So lässt sich wenigstens eine Verwechslung ausschließen.",
      "note": "Fotografien sind Ausschnitte mit einem Standpunkt. Für die Zuordnung helfen Beschriftung, Gebäudeformen und unabhängige Hinweise.",
      "choices": [
        {
          "label": "Die beiden Daten getrennt anschreiben",
          "result": "Paul kann Bild und Zustellung zeitlich auseinanderhalten.",
          "target": "weg-11"
        },
        {
          "label": "Die Tage auf dem Stadtplan markieren",
          "result": "Der Vergleich zeigt eine mögliche Route, ohne eine Reise zu beweisen.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10": {
      "chapter": 16,
      "place": "Köln",
      "title": "Die beschädigte Fotografie",
      "art": 1,
      "text": "Ein Bild des Viertels könnte der Tante helfen, einen Ort zu erkennen. Aber ein Bild allein beweist weder eine Adresse noch, wer an diesem Ort überlebt hat. Auf der Fotografie ist ein Torbogen zu sehen. Die eine Bildhälfte fehlt. Zwei Frauen nennen unterschiedliche Straßen.",
      "note": "Fotografien sind Ausschnitte mit einem Standpunkt. Für die Zuordnung helfen Beschriftung, Gebäudeformen und unabhängige Hinweise.",
      "choices": [
        {
          "label": "Die Fassaden vergleichen",
          "result": "",
          "target": "weg-10-0",
          "immediate": true
        },
        {
          "label": "Die Rückseite lesen",
          "result": "",
          "target": "weg-10-1",
          "immediate": true
        },
        {
          "label": "Die Stempel aus der Blechdose vergleichen",
          "result": "",
          "target": "weg-10-spur",
          "immediate": true,
          "requires": "weg-1-0"
        }
      ],
      "recalls": {},
      "previousText": "Im Herbst 1948 findet Paul ein Bild vom alten Viertel. Am Rand fehlt ein Stück. Eine Nachbarin hält die abgebildete Straße für eure, Mutter meint, es sei ein anderer Häuserblock."
    },
    "weg-11-0": {
      "chapter": 17,
      "place": "Der Brief im Mai",
      "title": "Ihr einen Besuch anbieten",
      "art": 13,
      "text": "Die Tante möchte selbst entscheiden, wann sie nach Köln kommt. Paul ist seit eurem ersten Brief fast erwachsen geworden.",
      "note": "Das Grundgesetz wurde am 23. Mai 1949 verkündet. Staatsgründung und individuelle Rückkehr waren verschiedene Prozesse.",
      "choices": [
        {
          "label": "Eine offene Einladung schreiben",
          "result": "Sie kann antworten, ohne sich zwischen zwei Zuhause entscheiden zu müssen.",
          "target": "schluss-0"
        },
        {
          "label": "Ihr zuerst ein Familienbild schicken",
          "result": "Die Tante sieht, wie ihr euch seit der Trennung verändert habt.",
          "target": "schluss-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-1": {
      "chapter": 17,
      "place": "Der Brief im Mai",
      "title": "Die Blechdose neu ordnen",
      "art": 13,
      "text": "In der Dose liegen Karten, Schulzettel und die alte Adresse. Keines dieser Dinge erzählt die ganze Nachkriegszeit.",
      "note": "Das Grundgesetz wurde am 23. Mai 1949 verkündet. Staatsgründung und individuelle Rückkehr waren verschiedene Prozesse.",
      "choices": [
        {
          "label": "Die Karte der Tante dazulegen",
          "result": "Der ungewisse Anfang bekommt ein bestätigtes Lebenszeichen.",
          "target": "schluss-1"
        },
        {
          "label": "Paul seine Erinnerung ergänzen lassen",
          "result": "Auch das Kind von damals erhält eine eigene Stimme in eurer Sammlung.",
          "target": "schluss-1"
        }
      ],
      "recalls": {}
    },
    "weg-11": {
      "chapter": 17,
      "place": "Köln",
      "title": "Der Brief im Mai",
      "art": 13,
      "text": "Die Karte, auf die Paul seit 1944 hofft, liegt vor euch. Die Tante lebt. Wie ihr den Kontakt neu aufnehmt, hängt nun auch davon ab, welchen Alltag ihr während der Suche aufgebaut habt. Paul kann ihre Handschrift inzwischen selbst lesen. Niemand muss ihm mehr nur erzählen, was auf der Karte steht.",
      "note": "Das Grundgesetz wurde am 23. Mai 1949 verkündet. Staatsgründung und individuelle Rückkehr waren verschiedene Prozesse.",
      "choices": [
        {
          "label": "Ihr einen Besuch anbieten",
          "result": "",
          "target": "weg-11-0",
          "immediate": true
        },
        {
          "label": "Die Blechdose neu ordnen",
          "result": "",
          "target": "weg-11-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Die Suche nach Personen bestimmt deine nächsten Monate.",
        "weg-2-0:1": "Du lernst, wie man nachfragt, ohne falsche Hoffnung zu wecken.",
        "weg-2-1:0": "Du bleibst bei Paul und der kleinen Schulstube.",
        "weg-2-1:1": "Ein Hinterzimmer wird dein erster Arbeitsort für den Unterricht."
      },
      "previousText": "Mai 1949. In der britischen Besatzungszone hört ihr von der Gründung der Bundesrepublik. Fast gleichzeitig kommt eine Karte der Tante aus einer anderen Stadt. Sie lebt, schreibt sie, hat inzwischen aber ein eigenes Zimmer und eine neue Arbeit."
    },
    "bogen-0-0": {
      "chapter": 4,
      "art": 4,
      "note": "Beschädigte Melderegister, Ortswechsel und unterbrochene Verkehrswege erschwerten die Suche nach Angehörigen. Ein Adresshinweis war noch kein Lebenszeichen.",
      "place": "Köln",
      "title": "Der Umschlag ohne Hausnummer",
      "text": "Köln, März 1945. Im Suchbüro drückt Hilde den Deckel ihrer Blechdose fest. Ein Mann hat einen Umschlag gebracht. Der Straßenname gleicht dem auf der Karte ihrer Tante, die Hausnummer ist abgerieben. Die Helferin will beide Meldungen sofort zusammenlegen. Du weißt, wie leicht aus Ähnlichkeit eine falsche Hoffnung wird.",
      "choices": [
        {
          "label": "Beide Karten getrennt ablegen",
          "result": "Der mögliche Zusammenhang steht auf einem Beiblatt, ohne den Namen festzulegen.",
          "target": "bogen-0-1"
        },
        {
          "label": "Den Überbringer nach dem Fundort fragen",
          "result": "Er nennt eine Sammelstelle, in der Post aus mehreren Vierteln lag.",
          "target": "bogen-0-1"
        }
      ],
      "recalls": {}
    },
    "bogen-0-1": {
      "chapter": 5,
      "art": 4,
      "note": "Beschädigte Melderegister, Ortswechsel und unterbrochene Verkehrswege erschwerten die Suche nach Angehörigen. Ein Adresshinweis war noch kein Lebenszeichen.",
      "place": "Köln",
      "title": "Eine Karte oder ein Mensch",
      "text": "Die Helferin braucht dich im Büro, um ähnliche Straßennamen abzugleichen. Eine ältere Frau bietet an, mit dir zu einem erhaltenen Straßenschild zu gehen. Sie hat dort vor dem Krieg gewohnt. Die Wege sind beschwerlich. Für beide Aufgaben reicht der Tag nicht.",
      "choices": [
        {
          "label": "Mit der früheren Bewohnerin in die Straße gehen",
          "result": "Sie nimmt dich auf einem begehbaren Umweg mit.",
          "target": "bogen-0-2"
        },
        {
          "label": "Im Büro die Kartenreihe neu ordnen",
          "result": "Du bekommst den Kasten mit den zurückgekommenen Briefen.",
          "target": "bogen-0-5"
        }
      ],
      "recalls": {}
    },
    "bogen-0-2": {
      "chapter": 6,
      "art": 5,
      "note": "Beschädigte Melderegister, Ortswechsel und unterbrochene Verkehrswege erschwerten die Suche nach Angehörigen. Ein Adresshinweis war noch kein Lebenszeichen.",
      "place": "Köln",
      "title": "Der halbe Name",
      "text": "An einer Hauswand siehst du noch vier Buchstaben des Straßennamens. Die Begleiterin ergänzt sie aus dem Gedächtnis. In ihrem Dialekt klingt ein Buchstabe anders als auf der Karte. Was sieht sie selbst, was weiß sie von früher?",
      "choices": [
        {
          "label": "Nur die lesbaren Buchstaben skizzieren",
          "result": "Die Lücke bleibt sichtbar. Im Büro lässt sich später nach mehreren Namen suchen.",
          "target": "bogen-0-3"
        },
        {
          "label": "Die Frau den ganzen früheren Namen sprechen lassen",
          "result": "Du schreibst ihre Erinnerung als Aussage einer ehemaligen Bewohnerin auf.",
          "target": "bogen-0-3"
        }
      ],
      "recalls": {}
    },
    "bogen-0-3": {
      "chapter": 7,
      "art": 5,
      "note": "Beschädigte Melderegister, Ortswechsel und unterbrochene Verkehrswege erschwerten die Suche nach Angehörigen. Ein Adresshinweis war noch kein Lebenszeichen.",
      "place": "Köln",
      "title": "Der Hof mit der Pumpe",
      "text": "Die alte Frau erkennt eine Wasserpumpe. In dem Hof dahinter lebte eine Näherin, bei der deine Tante gearbeitet haben könnte. Ein Mann in der Behelfsunterkunft kennt den Namen der Näherin, aber keine Tante. Die Begleiterin möchte ihn nicht bedrängen.",
      "choices": [
        {
          "label": "Nach dem damaligen Beruf fragen",
          "result": "Er erinnert sich an eine zweite Werkstatt in derselben Straße.",
          "target": "bogen-0-4"
        },
        {
          "label": "Eine Nachricht zur Weitergabe hinterlassen",
          "result": "Wer mehr weiß, kann selbst entscheiden, ob er sich meldet.",
          "target": "bogen-0-4"
        }
      ],
      "recalls": {}
    },
    "bogen-0-4": {
      "chapter": 8,
      "art": 5,
      "note": "Beschädigte Melderegister, Ortswechsel und unterbrochene Verkehrswege erschwerten die Suche nach Angehörigen. Ein Adresshinweis war noch kein Lebenszeichen.",
      "place": "Köln",
      "title": "Ein Zeichen am Tor",
      "text": "Der Rückweg führt an einer Kreidemarkierung vorbei. Eine Familie ist umgezogen und hat eine neue Adresse hinterlassen. Die Schrift ähnelt der auf dem Umschlag, passt aber nicht zur Handschrift deiner Tante. Auch eine fremde Adresse kann jemand anderem helfen.",
      "choices": [
        {
          "label": "Die Nachricht für das Büro kopieren",
          "result": "Eine andere Suchkarte erhält einen selbst angegebenen neuen Ort.",
          "target": "bogen-0-8"
        },
        {
          "label": "Die Begleiterin die Lesung kontrollieren lassen",
          "result": "Ein falsch gelesenes Stockwerk wird berichtigt, bevor der Zettel weiterwandert.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-5": {
      "chapter": 6,
      "art": 4,
      "note": "Suchstellen sammelten Meldungen aus unterschiedlichen Quellen. Verwechslungen konnten schmerzhafte Folgen haben.",
      "place": "Köln",
      "title": "Die Karte mit der Kerbe",
      "text": "Im Suchkasten steckt eine Karte hinter der falschen Trennwand. Ihr fehlt eine Ecke. Jemand hat den Straßennamen zusammen mit dem Geburtsort abgeschrieben. Eine Helferin deutet auf die Übereinstimmung mit deiner Tante. Erst die Jahreszahl passt gar nicht.",
      "choices": [
        {
          "label": "Geburtsort und Wohnort in zwei Zeilen trennen",
          "result": "Die Karte lässt sich einer anderen Suche zuordnen.",
          "target": "bogen-0-6"
        },
        {
          "label": "Die Herkunft der Abschrift suchen",
          "result": "Auf dem ersten Zettel steht die vollständige Jahreszahl. Ein Übertragungsfehler wird sichtbar.",
          "target": "bogen-0-6"
        }
      ],
      "recalls": {}
    },
    "bogen-0-6": {
      "chapter": 7,
      "art": 6,
      "note": "Suchstellen sammelten Meldungen aus unterschiedlichen Quellen. Verwechslungen konnten schmerzhafte Folgen haben.",
      "place": "Köln",
      "title": "Der Brief an eine Fremde",
      "text": "Eine Frau hat schon eine Nachricht bekommen, die womöglich für eine andere Familie bestimmt war. Du könntest die Änderung still im Kasten vornehmen. Dann wartet die Empfängerin weiter auf jemanden, für dessen Rückkehr ihr keinen Beleg habt.",
      "choices": [
        {
          "label": "Eine behutsame Berichtigung vorbereiten",
          "result": "Die Helferin erklärt der Frau die Verwechslung und lässt ihre eigene Suche weiterlaufen.",
          "target": "bogen-0-7"
        },
        {
          "label": "Die Frau ins Büro einladen",
          "result": "Sie kann ihren Zettel mitbringen und selbst nachfragen, was nun sicher ist.",
          "target": "bogen-0-7"
        }
      ],
      "recalls": {}
    },
    "bogen-0-7": {
      "chapter": 8,
      "art": 4,
      "note": "Suchstellen sammelten Meldungen aus unterschiedlichen Quellen. Verwechslungen konnten schmerzhafte Folgen haben.",
      "place": "Köln",
      "title": "Das Fach für offene Fälle",
      "text": "Der Büroleiter drängt, ungeklärte Karten unter dem ähnlichsten Namen zu sammeln. Der Tisch ist voll. Du hast gesehen, welchen Schaden eine vorschnelle Zuordnung anrichten kann. Neben dem Ofen steht eine kleine leere Kiste.",
      "choices": [
        {
          "label": "Ein Fach für unbestätigte Spuren anlegen",
          "result": "Die Karten bleiben greifbar, ohne eine falsche Bestätigung auszulösen.",
          "target": "bogen-0-8"
        },
        {
          "label": "Mit Verweisen auf beiden Karten arbeiten",
          "result": "Zusammenhänge lassen sich verfolgen und ebenso wieder auflösen.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-8": {
      "chapter": 9,
      "art": 11,
      "note": "Beschädigte Melderegister, Ortswechsel und unterbrochene Verkehrswege erschwerten die Suche nach Angehörigen. Ein Adresshinweis war noch kein Lebenszeichen.",
      "place": "Köln",
      "title": "Die Mutter am Eingang",
      "text": "Als du die Blechdose schließt, steht Mutter vor der Tür. Sie hat gehört, jemand sei in der Straße der Tante gewesen. In ihrer Frage klingt bereits ein Wiedersehen. Du musst ihr erklären, was die Untersuchung tatsächlich ergeben hat.",
      "choices": [
        {
          "label": "Ihr den Unterschied am alten Umschlag zeigen",
          "result": "Sie sieht, dass ihr eine Straße, aber noch keinen Menschen gefunden habt.",
          "target": "bogen-0-9"
        },
        {
          "label": "Einen nächsten überprüfbaren Schritt nennen",
          "result": "Statt sofort loszufahren wartet sie mit dir auf die nächste erreichbare Meldung.",
          "target": "bogen-0-9"
        }
      ],
      "recalls": {
        "bogen-0-4:0": "Eine andere Suchkarte erhält einen selbst angegebenen neuen Ort.",
        "bogen-0-4:1": "Ein falsch gelesenes Stockwerk wird berichtigt, bevor der Zettel weiterwandert.",
        "bogen-0-7:0": "Die Karten bleiben greifbar, ohne eine falsche Bestätigung auszulösen.",
        "bogen-0-7:1": "Zusammenhänge lassen sich verfolgen und ebenso wieder auflösen."
      }
    },
    "bogen-0-9": {
      "chapter": 10,
      "art": 12,
      "note": "Beschädigte Melderegister, Ortswechsel und unterbrochene Verkehrswege erschwerten die Suche nach Angehörigen. Ein Adresshinweis war noch kein Lebenszeichen.",
      "place": "Köln",
      "title": "Pauls Karte für die Tante",
      "text": "Paul hat eine eigene Karte gezeichnet. Darauf stehen euer Bett, die Schule, die er vermisst, und ein krummer Pfeil zur Unterkunft. Suchkarten verlangen Namen, Geburtsdaten und Orte. Seine Zeichnung könnte die Tante trotzdem sofort erkennen.",
      "choices": [
        {
          "label": "Beides zusammen verwahren",
          "result": "Im nächsten Familienbrief findet neben den Daten auch Pauls Stimme Platz.",
          "target": "bogen-0-10"
        },
        {
          "label": "Eine Abschrift für das Büro machen",
          "result": "Die originale Kinderzeichnung bleibt sicher in der Blechdose.",
          "target": "bogen-0-10"
        }
      ],
      "recalls": {}
    },
    "bogen-0-10": {
      "chapter": 11,
      "art": 6,
      "note": "Beschädigte Melderegister, Ortswechsel und unterbrochene Verkehrswege erschwerten die Suche nach Angehörigen. Ein Adresshinweis war noch kein Lebenszeichen.",
      "place": "Köln",
      "title": "Die erste beantwortete Anfrage",
      "text": "Die Tür geht auf. Die Frau von der zurückgelassenen Nachricht hat ihre Angehörige gefunden. Deine Tante ist es nicht. Zum ersten Mal siehst du, was ein genau geführter Zettel für eine fremde Familie bedeuten kann. Wo bleibt deine eigene, noch offene Spur?",
      "choices": [
        {
          "label": "Die überprüften Orte in die Dose legen",
          "result": "Beim nächsten Hinweis könnt ihr neue und schon geprüfte Orte unterscheiden.",
          "target": "weg-3"
        },
        {
          "label": "Die Rückfrage im Büro weiterführen",
          "result": "Die Suche läuft auch dann weiter, wenn du deiner Familie zu Hause helfen musst.",
          "target": "weg-3"
        }
      ],
      "recalls": {}
    },
    "ausklang-0": {
      "chapter": 18,
      "art": 13,
      "note": "Beschädigte Melderegister, Ortswechsel und unterbrochene Verkehrswege erschwerten die Suche nach Angehörigen. Ein Adresshinweis war noch kein Lebenszeichen.",
      "place": "Die Adresse in der Blechdose",
      "title": "Die Straße auf der Antwortkarte",
      "text": "Mai 1949. Die Tante schreibt ihren neuen Straßennamen sauber unter den Gruß. Auf der Skizze deiner Begleiterin von 1945 stand noch eine halbe alte Anschrift. Damals führte sie zu einer fremden Familie. Jetzt könnt ihr zum ersten Mal eine Adresse von der gesuchten Person selbst bestätigen lassen.",
      "choices": [
        {
          "label": "Mit der Tante einen Besuch verabreden",
          "result": "",
          "target": "epilog-0-0",
          "immediateEnd": true
        },
        {
          "label": "Den Suchvermerk als geklärt zurückmelden",
          "result": "",
          "target": "epilog-0-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Beim nächsten Hinweis könnt ihr neue und schon geprüfte Orte unterscheiden.",
        "bogen-0-10:1": "Die Suche läuft auch dann weiter, wenn du deiner Familie zu Hause helfen musst."
      }
    },
    "ausklang-1": {
      "chapter": 18,
      "art": 13,
      "note": "Suchstellen sammelten Meldungen aus unterschiedlichen Quellen. Verwechslungen konnten schmerzhafte Folgen haben.",
      "place": "Die Adresse in der Blechdose",
      "title": "Das Fach für offene Fälle",
      "text": "Die Tante hat geschrieben. Vor dir liegen die alte fremde Namenskarte und ein neues Lebenszeichen. Paul will die erste Karte jetzt wegwerfen. Gerade sie erinnert dich daran, dass ein Happy End für euch einen ungeklärten Fall einer anderen Familie nicht löst.",
      "choices": [
        {
          "label": "Die fremde Suchkarte ins Büro zurückbringen",
          "result": "",
          "target": "epilog-1-0",
          "immediateEnd": true
        },
        {
          "label": "Mit der Tante den damaligen Weg klären",
          "result": "",
          "target": "epilog-1-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Beim nächsten Hinweis könnt ihr neue und schon geprüfte Orte unterscheiden.",
        "bogen-0-10:1": "Die Suche läuft auch dann weiter, wenn du deiner Familie zu Hause helfen musst."
      }
    },
    "bogen-1-0": {
      "chapter": 4,
      "art": 7,
      "note": "Unterricht begann nach dem Kriegsende örtlich zu verschiedenen Zeiten, oft unter behelfsmäßigen Bedingungen. Die Lerngruppe in dieser Geschichte ist fiktiv.",
      "place": "Köln",
      "title": "Die Bank für Paul",
      "text": "März 1945. Die Lehrerin breitet eine Decke über zwei Holzkisten. Paul setzt sich darauf und hält einen stumpfen Bleistift wie früher den Schulranzen. Der Keller ist trocken, hat aber kaum Licht. Das Zimmer der Schneiderin hat Fenster, doch vor der Tür fehlt ein Stück Treppe.",
      "choices": [
        {
          "label": "Die Wege für kleine Kinder abgehen",
          "result": "Eine kleine Stufe ist für Paul zu schaffen, für das hinkende Mädchen nebenan kaum.",
          "target": "bogen-1-1"
        },
        {
          "label": "Die Kinder nach ihren Zeiten fragen",
          "result": "Einige müssen morgens Wasser tragen. Eine frühe Stunde würde sie ausschließen.",
          "target": "bogen-1-1"
        }
      ],
      "recalls": {}
    },
    "bogen-1-1": {
      "chapter": 5,
      "art": 7,
      "note": "Unterricht begann nach dem Kriegsende örtlich zu verschiedenen Zeiten, oft unter behelfsmäßigen Bedingungen. Die Lerngruppe in dieser Geschichte ist fiktiv.",
      "place": "Köln",
      "title": "Der Raum oder der Weg",
      "text": "Die Schneiderin hat Zeit, mit dir einen Unterrichtsraum herzurichten. Paul möchte mit einer älteren Schülerin die Kinder erreichen, die auf keiner Liste mehr stehen. Ein bequemer Raum hilft ihnen erst, wenn sie ihn finden. Wo setzt du die nächste Woche an?",
      "choices": [
        {
          "label": "Mit der Schneiderin einen Klassenraum herrichten",
          "result": "Sie schiebt ihre Arbeit in die Ecke und gibt dir einen Schlüssel auf Zeit.",
          "target": "bogen-1-2"
        },
        {
          "label": "Mit Paul die fehlenden Kinder aufsuchen",
          "result": "Ihr nehmt ein leeres Blatt mit Platz für freiwillige Rückmeldungen mit.",
          "target": "bogen-1-5"
        }
      ],
      "recalls": {}
    },
    "bogen-1-2": {
      "chapter": 6,
      "art": 8,
      "note": "Unterricht begann nach dem Kriegsende örtlich zu verschiedenen Zeiten, oft unter behelfsmäßigen Bedingungen. Die Lerngruppe in dieser Geschichte ist fiktiv.",
      "place": "Köln",
      "title": "Der zugeschnittene Fensterladen",
      "text": "Das Fenster steht nach dem ersten Regen offen. Die Schneiderin könnte einen alten Laden opfern. Der würde Licht wegnehmen, aber das Zimmer schützen. Paul möchte lieber in der Nähe des Fensters lesen können als im Dunkeln trocken sitzen.",
      "choices": [
        {
          "label": "Den Laden nur an der Wetterseite anbringen",
          "result": "Ein Teil des Zimmers bleibt hell, einer vor Regen geschützt.",
          "target": "bogen-1-3"
        },
        {
          "label": "Die Tische beweglich aufstellen",
          "result": "Bei gutem Wetter lernen die Kinder am Licht, bei Regen rücken sie weiter hinein.",
          "target": "bogen-1-3"
        }
      ],
      "recalls": {}
    },
    "bogen-1-3": {
      "chapter": 7,
      "art": 7,
      "note": "Unterricht begann nach dem Kriegsende örtlich zu verschiedenen Zeiten, oft unter behelfsmäßigen Bedingungen. Die Lerngruppe in dieser Geschichte ist fiktiv.",
      "place": "Köln",
      "title": "Ein Tisch für zwei Arbeiten",
      "text": "Am dritten Tag kommt eine Kundin mit einem beschädigten Mantel. Die Schneiderin braucht den Tisch für eine Stunde, die Lehrerin für das Rechnen. Die Kundin braucht den Mantel vor der nächsten kalten Nacht. Keine der beiden Aufgaben lässt sich einfach streichen.",
      "choices": [
        {
          "label": "Den Unterricht in eine mündliche Stunde ändern",
          "result": "Die Kinder rechnen mit Knöpfen auf ihren Knien, während der Mantel fertig wird.",
          "target": "bogen-1-4"
        },
        {
          "label": "Den Tag in zwei feste Zeiten teilen",
          "result": "Die Lehrerin kann die Familien künftig vor dem Weg zum Unterricht informieren.",
          "target": "bogen-1-4"
        }
      ],
      "recalls": {}
    },
    "bogen-1-4": {
      "chapter": 8,
      "art": 7,
      "note": "Unterricht begann nach dem Kriegsende örtlich zu verschiedenen Zeiten, oft unter behelfsmäßigen Bedingungen. Die Lerngruppe in dieser Geschichte ist fiktiv.",
      "place": "Köln",
      "title": "Die erste Tafel",
      "text": "An der Wand hängt ein glattes Brett. Kreide ist knapp, doch der Platz reicht für ein gemeinsames Wort. Paul möchte den Namen der Tante schreiben. Ein Mädchen in der Gruppe hat den Namen seiner Mutter seit Monaten nicht mehr schreiben können.",
      "choices": [
        {
          "label": "Namen als erste Übung zulassen",
          "result": "Alle dürfen selbst wählen, welchen vertrauten Namen sie üben.",
          "target": "bogen-1-8"
        },
        {
          "label": "Mit dem neuen Unterrichtsort anfangen",
          "result": "Die Kinder können anderen Familien schriftlich zeigen, wo die Stube liegt.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-5": {
      "chapter": 6,
      "art": 9,
      "note": "Evakuierung, Vertreibung und Wohnungsmangel veränderten die Zusammensetzung von Schulgruppen. Alte Klassenlisten konnten neue Wohnorte nicht zuverlässig abbilden.",
      "place": "Köln",
      "title": "Die Tür mit dem Kreidestrich",
      "text": "Paul zeigt auf ein Haus, aus dem eine Mitschülerin verschwunden ist. Die frühere Wohnung ist jetzt mit mehreren Familien belegt. Ein Kind an der Schwelle kennt den Namen nicht. Auch die neuen Bewohner möchten etwas über Unterricht erfahren.",
      "choices": [
        {
          "label": "Die Einladung für alle im Haus öffnen",
          "result": "Die Liste erfasst Kinder, die früher in ganz anderen Straßen gelebt haben.",
          "target": "bogen-1-6"
        },
        {
          "label": "Nach einer früheren Nachbarin fragen",
          "result": "Eine Erwachsene erinnert sich an eine vorübergehende Unterkunft außerhalb des Viertels.",
          "target": "bogen-1-6"
        }
      ],
      "recalls": {}
    },
    "bogen-1-6": {
      "chapter": 7,
      "art": 9,
      "note": "Evakuierung, Vertreibung und Wohnungsmangel veränderten die Zusammensetzung von Schulgruppen. Alte Klassenlisten konnten neue Wohnorte nicht zuverlässig abbilden.",
      "place": "Köln",
      "title": "Das Mädchen mit dem Eimer",
      "text": "In einer Seitenstraße erkennt Paul seine Mitschülerin Elsa. Sie trägt gerade Wasser für zwei Haushalte. „Was nützt eine Schule, wenn ich schon gehen muss, ehe die Stunde anfängt?“ Paul hatte sie für verschwunden gehalten. In Wahrheit fehlt ihr die Zeit.",
      "choices": [
        {
          "label": "Mit ihr den möglichen Nachmittag suchen",
          "result": "Eine kürzere zweite Gruppe wird für Elsa erreichbar.",
          "target": "bogen-1-7"
        },
        {
          "label": "Die betroffenen Familien zusammenbringen",
          "result": "Ein Erwachsener übernimmt einen der Wassergänge, damit Elsa einmal zum Unterricht gehen kann.",
          "target": "bogen-1-7"
        }
      ],
      "recalls": {}
    },
    "bogen-1-7": {
      "chapter": 8,
      "art": 12,
      "note": "Evakuierung, Vertreibung und Wohnungsmangel veränderten die Zusammensetzung von Schulgruppen. Alte Klassenlisten konnten neue Wohnorte nicht zuverlässig abbilden.",
      "place": "Köln",
      "title": "Der Brief ohne Ziel",
      "text": "Elsas Bruder ist evakuiert worden. Er soll wissen, dass seine Klasse wieder zusammenkommt. Die Familie kennt die letzte Unterkunft, aber keine sichere Postverbindung. Paul schlägt vor, den Brief einfach an die alte Schule zu schicken.",
      "choices": [
        {
          "label": "Eine Kopie bei der Familie lassen",
          "result": "Der Text ist nicht verloren, falls der erste Umschlag zurückkommt.",
          "target": "bogen-1-8"
        },
        {
          "label": "Die letzte bestätigte Adresse mit Datum einsetzen",
          "result": "Spätere Helfer können erkennen, von wann diese Spur stammt.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-8": {
      "chapter": 9,
      "art": 12,
      "note": "Unterricht begann nach dem Kriegsende örtlich zu verschiedenen Zeiten, oft unter behelfsmäßigen Bedingungen. Die Lerngruppe in dieser Geschichte ist fiktiv.",
      "place": "Köln",
      "title": "Das Wort auf der Karte",
      "text": "Nach der ersten gemeinsamen Stunde möchte Paul nach der Tante fragen. Schreiben übt er lieber mit einer echten Nachricht als mit abgeschriebenen Sätzen. Ihr wisst noch nicht, wo sie ist; eine Antwort dürft ihr ihm nicht versprechen.",
      "choices": [
        {
          "label": "Ihm eine Karte ohne falsche Zusage diktieren",
          "result": "Er schreibt, wo er lernt, und lässt Platz für die unbekannte Adresse.",
          "target": "bogen-1-9"
        },
        {
          "label": "Ihn eine Zeichnung zur Anschrift legen lassen",
          "result": "Die Tante könnte ihn am Bild wiedererkennen, selbst wenn die Schrift schwer lesbar bleibt.",
          "target": "bogen-1-9"
        }
      ],
      "recalls": {
        "bogen-1-4:0": "Alle dürfen selbst wählen, welchen vertrauten Namen sie üben.",
        "bogen-1-4:1": "Die Kinder können anderen Familien schriftlich zeigen, wo die Stube liegt.",
        "bogen-1-7:0": "Der Text ist nicht verloren, falls der erste Umschlag zurückkommt.",
        "bogen-1-7:1": "Spätere Helfer können erkennen, von wann diese Spur stammt."
      }
    },
    "bogen-1-9": {
      "chapter": 10,
      "art": 8,
      "note": "Unterricht begann nach dem Kriegsende örtlich zu verschiedenen Zeiten, oft unter behelfsmäßigen Bedingungen. Die Lerngruppe in dieser Geschichte ist fiktiv.",
      "place": "Köln",
      "title": "Der Schlüssel für morgen",
      "text": "Die Lehrerin wird für einen anderen Bezirk gebraucht. Niemand weiß, ob sie am nächsten Morgen kommt. Die Kinder kennen Raum und Zeit. Damit daraus Unterricht wird, muss jemand aufschließen und die Aufgaben erklären. Hilde allein kann keine Lehrerin ersetzen.",
      "choices": [
        {
          "label": "Eine erwachsene Vertretung organisieren",
          "result": "Die Schneiderin öffnet den Raum; eine frühere Lehrerin übernimmt eine kurze Stunde.",
          "target": "bogen-1-10"
        },
        {
          "label": "Eine gemeinsame Lesezeit vereinbaren",
          "result": "Die Kinder können unter Aufsicht üben, auch wenn der Fachunterricht ausfällt.",
          "target": "bogen-1-10"
        }
      ],
      "recalls": {}
    },
    "bogen-1-10": {
      "chapter": 11,
      "art": 10,
      "note": "Unterricht begann nach dem Kriegsende örtlich zu verschiedenen Zeiten, oft unter behelfsmäßigen Bedingungen. Die Lerngruppe in dieser Geschichte ist fiktiv.",
      "place": "Köln",
      "title": "Die Zeile für den nächsten Ort",
      "text": "Paul trägt seine Karte zur Blechdose. An ihrem Rand steht nun ein Satz über die kleine Schule. Der Alltag, den ihr der Tante später zeigen wollt, ist nicht mehr ganz leer. Jetzt entscheidest du, wer eine zweite Spur dieses Ortes erhalten soll.",
      "choices": [
        {
          "label": "Die Unterrichtsadresse im Suchbüro hinterlegen",
          "result": "Wenn die Tante nach Paul sucht, kann sie die Familie über die Schule erreichen.",
          "target": "weg-6"
        },
        {
          "label": "Eine zweite Karte für die alten Nachbarn schreiben",
          "result": "Die Nachricht über das Klassenzimmer wandert von Familie zu Familie.",
          "target": "weg-6"
        }
      ],
      "recalls": {}
    },
    "ausklang-2": {
      "chapter": 18,
      "art": 13,
      "note": "Unterricht begann nach dem Kriegsende örtlich zu verschiedenen Zeiten, oft unter behelfsmäßigen Bedingungen. Die Lerngruppe in dieser Geschichte ist fiktiv.",
      "place": "Die Adresse in der Blechdose",
      "title": "Der Schlüssel zum Schulzimmer",
      "text": "Auf Pauls Schulblatt hat die Tante einen kleinen Gruß zurückgeschickt. Jetzt kann er die Zeile selbst lesen. Der Schlüssel zur früheren Ersatzstube hängt noch an einem Nagel. Die Schneiderin braucht ihr Zimmer wieder für die Arbeit. Paul möchte der Tante zeigen, was dort begann.",
      "choices": [
        {
          "label": "Eine letzte Stunde im alten Raum vereinbaren",
          "result": "",
          "target": "epilog-2-0",
          "immediateEnd": true
        },
        {
          "label": "Die Tante zum neuen Schulweg einladen",
          "result": "",
          "target": "epilog-2-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Wenn die Tante nach Paul sucht, kann sie die Familie über die Schule erreichen.",
        "bogen-1-10:1": "Die Nachricht über das Klassenzimmer wandert von Familie zu Familie."
      }
    },
    "ausklang-3": {
      "chapter": 18,
      "art": 13,
      "note": "Evakuierung, Vertreibung und Wohnungsmangel veränderten die Zusammensetzung von Schulgruppen. Alte Klassenlisten konnten neue Wohnorte nicht zuverlässig abbilden.",
      "place": "Die Adresse in der Blechdose",
      "title": "Die Liste der fehlenden Kinder",
      "text": "1949 steht Pauls Name wieder in einem Schulheft. Elsa ist ebenfalls erreichbar. Die Tante fragt in ihrer Karte nach seinen Klassenkameraden. Er will ihr antworten, ohne aus einer alten Liste verschwundene Freunde voreilig für wiedergefunden zu erklären.",
      "choices": [
        {
          "label": "Mit Paul nur bestätigte Nachrichten schreiben",
          "result": "",
          "target": "epilog-3-0",
          "immediateEnd": true
        },
        {
          "label": "Elsa eine eigene Seite anbieten",
          "result": "",
          "target": "epilog-3-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Wenn die Tante nach Paul sucht, kann sie die Familie über die Schule erreichen.",
        "bogen-1-10:1": "Die Nachricht über das Klassenzimmer wandert von Familie zu Familie."
      }
    }
  },
  "endings": {
    "ende-0": {
      "title": "Die richtige Adresse",
      "text": "Die Suchkarten haben viele fremde Lebenswege gekreuzt. Nun steht die Tante mit ihrer eigenen Entscheidung vor euch. Ein Wiedersehen darf Zeit brauchen."
    },
    "ende-1": {
      "title": "Die Mappe der Suchenden",
      "text": "Paul liest die alte Karte laut. Zwischen zwei bestätigten Nachrichten lag jahrelange Ungewissheit. Eure Mappe lässt diese Lücke sichtbar."
    },
    "ende-2": {
      "title": "Ein freier Besuchstag",
      "text": "Im Schulzimmer ist wieder Unterricht. Paul kann der Tante endlich in seiner eigenen Handschrift von dem Haus erzählen, das sie einst verlassen musste."
    },
    "ende-3": {
      "title": "Das Heft in der Dose",
      "text": "Schulzettel und Suchkarte bleiben zusammen. Für Paul bedeutete Neubeginn auch, wieder schreiben zu können, für die Tante ein Zimmer in einer anderen Stadt."
    },
    "epilog-0-0": {
      "title": "Eine Antwort aus eigener Hand",
      "text": "Die Tante nennt einen Tag, der zu ihrer neuen Arbeit passt. Aus dem Suchen wird eine Einladung, die sie selbst annehmen kann."
    },
    "epilog-0-1": {
      "title": "Die Karte mit der richtigen Adresse",
      "text": "Im Büro muss niemand mehr über einen Straßennamen raten. In deiner Blechdose bleibt die Skizze als Erinnerung an eine andere Familie, der derselbe Weg half."
    },
    "epilog-1-0": {
      "title": "Zwei Familien, zwei Geschichten",
      "text": "Eine Karte wird geschlossen, die andere bleibt offen. Paul versteht, warum ein gefundener Name für manche eine Gewissheit und für andere erst eine Frage ist."
    },
    "epilog-1-1": {
      "title": "Die datierte Spur",
      "text": "Die Tante erklärt den Umzug mit wenigen Sätzen. Ihr tragt nur ihre bestätigten Angaben ein. Was aus anderen Menschen wurde, bleibt eine eigene Suche."
    },
    "epilog-2-0": {
      "title": "Die letzte Stunde bei der Schneiderin",
      "text": "Eine Seite aus der Stunde geht mit Pauls eigener Handschrift zur Tante. Der Raum wird zurückgegeben; das Schreiben nimmt er in die neue Schule mit."
    },
    "epilog-2-1": {
      "title": "Der erste Besuchstag",
      "text": "Die Tante entscheidet über den Termin. Wenn sie kommt, kann Paul ihr die Wege zeigen, die für ihn nach 1945 wieder Alltag wurden."
    },
    "epilog-3-0": {
      "title": "Der Brief der Klasse",
      "text": "Einige Kinder grüßen selbst. Neben anderen Namen bleibt Platz. Die Tante bekommt eine ehrliche Nachricht aus dem Viertel, nach dem sie so lange gefragt hat."
    },
    "epilog-3-1": {
      "title": "Eine zweite Handschrift",
      "text": "Elsa beschreibt den Eimer, wegen dessen sie die Stunde fast verpasste. In der Blechdose liegen künftig zwei Stimmen von Kindern, die wieder lernen konnten."
    }
  },
  "afterword": {},
  "color": "#5a5144",
  "foil": "#eac390",
  "chapters": 18,
  "endingRouteScene": "weg-2-1",
  "endArt": 13,
  "theme": "Die Adresse in der Blechdose",
  "goal": "Eine sichere Verbindung zur Tante finden und Paul bis dahin ein Stück Alltag zurückgeben.",
  "coverArt": 10,
  "acts": [
    "Die Blechdose",
    "Der unleserliche Straßenname",
    "Eine Schule für Paul",
    "Zwischen Gerücht und Gewissheit",
    "Eine Adresse für morgen",
    "Die Tante antwortet"
  ],
  "routeEndings": {
    "bogen-0-2": "ausklang-0",
    "bogen-0-5": "ausklang-1",
    "bogen-1-2": "ausklang-2",
    "bogen-1-5": "ausklang-3"
  }
};
