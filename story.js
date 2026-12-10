const story = {
  "title": "Trümmerjahre",
  "subtitle": "Die Adresse in der Blechdose",
  "period": "Köln · 1944–1949",
  "role": "Als Hilde suchst du deine Tante und hilfst deinem Bruder Paul, wieder zur Schule zu gehen. Was lässt sich aus einem Stempel, einer Suchkarte oder einer Erinnerung erfahren?",
  "intro": "Köln, Herbst 1944. Du bist Hilde, sechzehn. Nach einer Bombennacht ist euer Haus beschädigt. Deine Mutter braucht Medikamente, dein Bruder Paul seine Schule. In einer Blechdose bewahrst du den letzten Brief eurer Tante auf.",
  "images": [
    "Ein beschädigter Bahnhof in Köln.",
    "Menschen räumen Trümmer aus einer Straße.",
    "Unterricht in einem provisorischen Schulraum.",
    "Ein wieder geöffnetes Geschäft."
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
      "art": 0,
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
          "target": "weg-3"
        },
        {
          "label": "Mit den Familien sprechen",
          "result": "Du lernst, wie man nachfragt, ohne falsche Hoffnung zu wecken.",
          "target": "weg-3"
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
          "target": "weg-6"
        },
        {
          "label": "Verfügbare Räume prüfen",
          "result": "Ein Hinterzimmer wird dein erster Arbeitsort für den Unterricht.",
          "target": "weg-6"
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
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Köln",
      "title": "Zwei Karten, ein Name",
      "art": 1,
      "text": "Sommer 1945. Zwei Suchkarten tragen denselben Familiennamen. Die jüngere Person hat zuletzt in einer Fabrik gearbeitet. Niemand weiß, ob beide zur selben Familie gehören.",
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
      "recalls": {}
    },
    "weg-4-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Köln",
      "title": "Der Heimkehrer an der Tür",
      "art": 0,
      "text": "Ein Mann erkennt auf eurem Suchzettel eine Straße. Er sei dort vorbeigekommen, sagt er, aber schon vor Monaten. Mutter hört nur das Wort „gesehen“.",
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
      "recalls": {}
    },
    "weg-5-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Köln",
      "title": "Eine Adresse mit neuem Namen",
      "art": 1,
      "text": "1947. Ein Umschlag kommt zurück. Der Straßenname der Tante wurde geändert, das alte Haus steht teilweise noch. Vor dem Eingang hat eine neue Familie ihren Namen angebracht.",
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
      }
    },
    "weg-6-0": {
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Köln",
      "title": "Ein Zimmer ohne Fenster",
      "art": 2,
      "text": "Sommer 1945. Die frühere Schule hat ein Loch im Dach. Eine Schneiderin bietet ein Zimmer an, solange der Stoffladen geschlossen bleibt. Paul möchte sofort anfangen.",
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
      "recalls": {}
    },
    "weg-7-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Köln",
      "title": "Die erste Geschichtsstunde",
      "art": 2,
      "text": "Ein Kind fragt, wohin die jüdische Familie von gegenüber verschwunden ist. Niemand in der Klasse kennt die ganze Geschichte. Die Lehrerin bittet dich um das alte Adressbuch.",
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
      "recalls": {}
    },
    "weg-8-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Köln",
      "title": "Kälte zwischen den Bänken",
      "art": 2,
      "text": "Winter 1946/47. Die Tinte ist dick, die Kinder behalten die Mäntel an. Die Lehrerin kann einen Raum heizen oder in zwei Räumen kürzer unterrichten.",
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
      }
    },
    "weg-9-0": {
      "chapter": 7,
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
      "chapter": 7,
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
      "chapter": 7,
      "place": "Köln",
      "title": "Eine neue Währung",
      "art": 3,
      "text": "Juni 1948. Im Westen wird die D-Mark eingeführt. Im Schaufenster erscheinen Waren, die gestern noch kaum zu sehen waren. Mutter hält das neue Geld so fest, als könne es durch die Finger fallen.",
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
      }
    },
    "weg-10-0": {
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
      "place": "Köln",
      "title": "Die beschädigte Fotografie",
      "art": 1,
      "text": "Im Herbst 1948 findet Paul ein Bild vom alten Viertel. Am Rand fehlt ein Stück. Eine Nachbarin hält die abgebildete Straße für eure, Mutter meint, es sei ein anderer Häuserblock.",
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
      "recalls": {}
    },
    "weg-11-0": {
      "chapter": 9,
      "place": "Der Brief im Mai",
      "title": "Ihr einen Besuch anbieten",
      "art": 3,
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
      "chapter": 9,
      "place": "Der Brief im Mai",
      "title": "Die Blechdose neu ordnen",
      "art": 3,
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
      "chapter": 9,
      "place": "Köln",
      "title": "Der Brief im Mai",
      "art": 3,
      "text": "Mai 1949. In der britischen Besatzungszone hört ihr von der Gründung der Bundesrepublik. Fast gleichzeitig kommt eine Karte der Tante aus einer anderen Stadt. Sie lebt, schreibt sie, hat inzwischen aber ein eigenes Zimmer und eine neue Arbeit.",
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
    }
  },
  "afterword": {},
  "color": "#5a5144",
  "foil": "#eac390",
  "chapters": 9,
  "endingRouteScene": "weg-2-1",
  "endArt": 3
};
