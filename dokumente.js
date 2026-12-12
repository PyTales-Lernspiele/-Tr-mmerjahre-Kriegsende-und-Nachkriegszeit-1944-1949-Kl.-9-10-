'use strict';

window.Dokumente = (() => {
  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }

  function action(label, fn, primary = false) {
    const node = el('button', label, 'dok-button' + (primary ? ' dok-solid' : ''));
    node.type = 'button';
    node.addEventListener('click', fn);
    return node;
  }

  function plain(value) {
    return value
      .toLocaleLowerCase('de')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ß/g, 'ss');
  }

  function cardImage() {
    // Crop the printed view from the very card lying inside the pictured tin.
    const picture = el('canvas', 'Kölner Dom und Rheinbrücke vom anderen Rheinufer aus gesehen.', 'dok-view');
    picture.width = 680;
    picture.height = 280;
    picture.setAttribute('role', 'img');
    picture.setAttribute('aria-label', picture.textContent);
    const original = new Image();
    original.onload = () => {
      const g = picture.getContext('2d');
      if (!g) return;
      const right = { x: 157, y: -44 };
      const down = { x: 23, y: 82 };
      const determinant = right.x * down.y - right.y * down.x;
      g.transform(
        (picture.width * down.y) / determinant,
        (-picture.height * right.y) / determinant,
        (-picture.width * down.x) / determinant,
        (picture.height * right.x) / determinant,
        0,
        0,
      );
      g.translate(-123, -95);
      g.drawImage(original, 0, 0, 600, (600 * original.height) / original.width);
    };
    original.src = 'bilder/suche/dose-1944.webp';
    return picture;
  }

  const handwritten = 'Ich nähe wieder am Doppelfenster.';
  function cardBack(name) {
    const card = el('figure', undefined, 'dok-card dok-back');
    const left = el('div', undefined, 'dok-writing');
    left.append(
      el('span', '2. Oktober 1944', 'dok-written-date'),
      el('span', 'Ihr Lieben,'),
      el('span', handwritten),
      el('span', 'Paul, dein Knopf steckt noch in meiner Schürze.'),
      el('span', 'Eure Helene', 'dok-sign'),
    );
    const right = el('div', undefined, 'dok-recipient');
    right.append(
      el('span', 'KÖLN\n4.10.44', 'dok-postmark'),
      el('span', 'An die Geschwister', 'dok-print'),
      el('span', name + ' und Paul Lenz'),
      el('span', 'Köln'),
    );
    card.append(left, right, el('div', 'Absenderin · Helene Mertens · Im Hof 12 · Köln', 'dok-sender'));
    return card;
  }

  function cardCredit() {
    return el('p', 'Fiktive Familienunterlage · Bildpostkarte', 'dok-credit');
  }

  function lift(item, label, fn) {
    const handle = el('button', undefined, 'dok-lift');
    handle.type = 'button';
    handle.setAttribute('aria-label', label);
    handle.append(item, el('span', label, 'dok-button dok-solid'));
    handle.addEventListener('click', fn);
    return handle;
  }

  function postkarte(name) {
    const root = el('div', undefined, 'dok-object');
    root.append(cardBack(name), cardCredit());
    return root;
  }

  function karte(ctx) {
    const root = el('section', undefined, 'dok-object');
    root.setAttribute('aria-label', 'Helenes Postkarte');
    let draft = { ...ctx.draft };
    const save = (changes) => {
      draft = { ...draft, ...changes };
      ctx.save({ ...draft });
    };
    function redraw(changes, focus) {
      save(changes);
      render();
      if (focus) root.querySelector(focus)?.focus();
    }
    function render() {
      root.replaceChildren();
      if (!draft.open) {
        const image = el('img', undefined, 'dok-tin');
        image.src = 'bilder/suche/dose-1944.webp';
        image.alt = 'In der grünen Blechdose liegen eine Bildpostkarte mit dem Kölner Dom und ein Schlüssel.';
        root.append(lift(image, 'Postkarte herausnehmen', () => redraw({ open: true, side: 'vorn' }, '.dok-turn')));
        return;
      }
      const back = draft.side === 'hinten';
      if (!back) {
        const face = el('span', undefined, 'dok-card');
        face.append(cardImage(), el('span', 'Köln am Rhein', 'dok-front-title'));
        const flip = lift(face, 'Karte wenden', () => redraw({ side: 'hinten' }, '.dok-back'));
        flip.classList.add('dok-turn');
        root.append(flip, cardCredit());
        return;
      }
      const card = cardBack(ctx.name);
      card.tabIndex = -1;
      root.append(card, cardCredit(), action('Bildseite ansehen', () => redraw({ side: 'vorn' }, '.dok-turn')));

      const tools = el('div', undefined, 'dok-tools');
      const caption = el('p', 'Eine Stelle näher betrachten', 'dok-label');
      tools.append(caption);
      const zooms = [
        ['schrift', 'Handschrift', '2. Oktober 1944\n' + handwritten + '\nEure Helene'],
        ['stempel', 'Poststempel', 'KÖLN · 4.10.44'],
        ['absender', 'Absenderzeile', 'Helene Mertens · Im Hof 12 · Köln'],
      ];
      for (const [id, label, excerpt] of zooms) {
        const zoom = action(label, () => redraw({ zoom: draft.zoom === id ? '' : id }, '#dok-zoom-' + id));
        zoom.id = 'dok-zoom-' + id;
        zoom.setAttribute('aria-pressed', String(draft.zoom === id));
        tools.append(zoom);
      }
      root.append(tools);
      const zoom = zooms.find((item) => draft.zoom === item[0]);
      if (zoom) root.append(el('div', zoom[2], 'dok-zoom dok-zoom-' + zoom[0]));

      if (!draft.read) {
        const form = el('form', undefined, 'dok-reading');
        const label = el('label', '„Ich nähe wieder am …“ Welches Wort liest du?', 'dok-question');
        const input = el('input');
        input.id = 'dok-word';
        input.name = 'lesart';
        input.autocomplete = 'off';
        input.spellcheck = false;
        input.maxLength = 100;
        input.value = typeof draft.word === 'string' ? draft.word : '';
        label.htmlFor = input.id;
        input.addEventListener('input', () => save({ word: input.value }));
        const helper = el('details', undefined, 'dok-help');
        helper.open = draft.helper === true;
        helper.append(
          el('summary', 'Lesehilfe in Druckschrift'),
          el(
            'p',
            'Nach „am“ schreibt Helene „Doppel“ und gleich dahinter „fenster“. Das lange Wort steht für zwei Fenster nebeneinander.',
          ),
        );
        helper.addEventListener('toggle', () => {
          if (draft.helper !== helper.open) save({ helper: helper.open });
        });
        const submit = el('button', 'Lesart prüfen', 'dok-button dok-solid');
        submit.type = 'submit';
        const feedback = el('p', '', 'dok-feedback');
        feedback.setAttribute('role', 'status');
        form.append(label, input, helper, submit, feedback);
        form.addEventListener('submit', (event) => {
          event.preventDefault();
          const reading = plain(input.value).replace(/[\s\-‐–]/g, '');
          if (!/^(?:ichnahe(?:wieder)?am|am)?doppelfenster[.!“”"]?$/.test(reading)) {
            feedback.textContent =
              'Vergleiche das große D und die letzten sechs Buchstaben. Du kannst die Handschrift vergrößern oder die Lesehilfe öffnen.';
            input.focus();
            return;
          }
          redraw({ read: true, word: input.value }, '.dok-conclusion');
        });
        root.append(form);
      } else {
        const question = el(
          'p',
          '„Lebt sie noch?“ Paul wartet. Was kannst du ihm mit der Karte sagen?',
          'dok-question dok-conclusion',
        );
        question.tabIndex = -1;
        const feedback = el('p', '', 'dok-feedback');
        feedback.setAttribute('role', 'status');
        const verdicts = [
          ['Am 2. Oktober schrieb Helene selbst aus Köln. Wo sie heute ist, bleibt offen.', null],
          [
            'Der Stempel beweist, dass sie am 4. Oktober noch dort wohnte.',
            'Der Stempel stammt von der Post. Am 4. Oktober wurde die Karte bearbeitet. Helenes eigener Satz ist älter.',
          ],
          [
            'Helene sitzt heute noch am Doppelfenster.',
            'Schau auf ihr Schreibdatum. „Ich nähe wieder“ beschreibt den Tag, an dem sie die Karte schrieb.',
          ],
        ];
        root.append(el('p', 'Entziffert · Doppelfenster', 'dok-credit'), question);
        verdicts.forEach(([label, hint]) => {
          const option = action(label, () => {
            if (hint) feedback.textContent = hint;
            else ctx.done();
          });
          option.classList.add('dok-verdict');
          root.append(option);
        });
        root.append(feedback);
      }
    }
    render();
    return root;
  }

  const details = [
    {
      id: 'geburt',
      label: 'Geburtsname',
      question: 'Unter welchem Namen könnte Helene vor ihrer Hochzeit verzeichnet sein?',
      slips: [
        ['Mertens', 'Absenderin der Postkarte'],
        ['Lenz', 'Mutters Erinnerung an die Kindheit'],
      ],
      answer: 'Lenz',
      hint: 'Mertens steht seit ihrer Hochzeit auf den Briefen. Wie hieß Helene, als sie und Mutter Kinder waren?',
      conflict:
        /\b(?:geburtsname(?:\s+(?:ist|war|lautet))?|geboren[er]?|geb\.?)\s*[:,]?\s*(?:als\s+)?(?:m[ae]rtens|kruse)\b/,
      correction:
        'Prüfe den Geburtsnamen in deinem Brief. Mutter erinnert sich daran, wie ihre Schwester vor der Hochzeit hieß.',
      sentence: 'Ihr Geburtsname ist Lenz.',
      matches: (text) =>
        /\b(?:(?:geburtsname(?:\s+(?:ist|war|lautet))?|geboren[er]?|geb\.?)\s*[:,]?\s*(?:war sie\s+|als\s+)?lenz|lenz\s+(?:ist|war)\s+ihr\s+geburtsname)\b/.test(
          text,
        ),
    },
    {
      id: 'ort',
      label: 'Letzte Anschrift',
      question: 'Welche Zeile führt zu einem bestimmten Hauseingang?',
      slips: [
        ['Im Hof 12, Köln', 'Adressstreifen in der Dose'],
        ['Köln am Rhein', 'Aufdruck unter dem Bild'],
      ],
      answer: 'Im Hof 12, Köln',
      hint: 'Das steht unter dem Bild vom Dom. Suche die Zeile, mit der ihr selbst das richtige Tor gefunden habt.',
      conflict: /\bim\s+hof\s*(?:nr\.?\s*)?(?!12\b)\d+\b/,
      correction:
        'Die Hausnummer in deinem Brief weicht vom Adressstreifen ab. Schau im Dossier noch einmal nach.',
      sentence: 'Auf ihrer letzten Karte steht die Anschrift Im Hof 12 in Köln.',
      matches: (text) =>
        /\b(?:im\s+hof\s*(?:nr\.?\s*)?12\s*[,]?\s*(?:in\s+)?k(?:o|oe)ln|k(?:o|oe)ln\s*[,;·–-]?\s*(?:in der stra(?:ss|ß)e\s+)?im\s+hof\s*(?:nr\.?\s*)?12)\b/.test(
          text,
        ),
    },
    {
      id: 'datum',
      label: 'Datum der Karte',
      question: 'Welches Datum hat Helene selbst auf die Karte geschrieben?',
      slips: [
        ['4. Oktober 1944', 'Im runden Poststempel'],
        ['2. Oktober 1944', 'Über der Anrede „Ihr Lieben“'],
      ],
      answer: '2. Oktober 1944',
      hint: 'An diesem Tag hat die Post die Karte abgestempelt. Paul will wissen, wann Helene den Stift in der Hand hatte.',
      conflict:
        /\b(?:karte vom|datiert auf|geschrieben am|schrieb (?:sie )?am|auf den)\s+(?:0?4\.?\s*(?:oktober|okt\.?)\s*(?:19)?44|0?4\s*[./-]\s*10\s*[./-]\s*(?:19)?44)\b/,
      correction: 'Vergleiche das Datum der Karte mit dem Stempel. Wer hat welches Datum eingetragen?',
      sentence: 'Die Karte ist auf den 2. Oktober 1944 datiert.',
      matches: (text) =>
        /\b(?:(?:0?2\.?|zweiten?|zweiter)\s*(?:oktober|okt\.?)\s*(?:19)?44|0?2\s*[./-]\s*10\s*[./-]\s*(?:19)?44|1944-10-02)\b/.test(
          text,
        ),
    },
  ];

  function anfrage(ctx) {
    const root = el('section', undefined, 'dok-object dok-letterform');
    root.setAttribute('aria-label', 'Suchanfrage schreiben');
    const neighbor = ctx.scene === 'nAnfrage';
    const recipient = neighbor ? 'Frau Franken · Nähstube · Bonn' : 'Suchdienst · Hamburg';
    const greeting = neighbor ? 'Liebe Frau Franken,' : 'Sehr geehrte Damen und Herren,';
    const signature = ctx.name + ' Lenz';
    const returnAddress = 'bei der Nähstube · Im Hof 12 · Köln';
    const original =
      'Ich suche meine Tante Helene Mertens. Können Sie mir helfen, ihr eine Nachricht zukommen zu lassen?';
    const letter = el('div', undefined, 'dok-letter');
    letter.append(el('p', 'An ' + recipient, 'dok-addressee'), el('p', greeting, 'dok-greeting'));
    const label = el('label', 'Dein Brieftext', 'dok-label');
    const field = el('textarea');
    field.id = 'dok-inquiry';
    label.htmlFor = field.id;
    field.rows = 7;
    field.maxLength = 2400;
    field.value = typeof ctx.draft?.letter === 'string' ? ctx.draft.letter : original;
    letter.append(
      label,
      field,
      el('p', signature, 'dok-signature'),
      el('p', 'Antwort an ' + signature + ', ' + returnAddress, 'dok-return'),
    );
    const facts = el('div', undefined, 'dok-tools');
    facts.append(
      el('p', 'Schreib selbst oder vergleiche die Fundstücke und übernimm eine Zeile.', 'dok-label'),
    );
    const tray = el('div', undefined, 'dok-tray');
    tray.id = 'dok-fundstuecke';
    const advice = el('p', '', 'dok-feedback');
    advice.setAttribute('aria-live', 'polite');
    const outcome = el('p', '', 'dok-feedback');
    outcome.setAttribute('role', 'status');
    let active = details.find((item) => item.id === ctx.draft?.active);
    let mistaken = ctx.draft?.mistaken === true;

    const categories = details.map((item) => {
      const button = action(item.label, () => {
        active = active === item ? undefined : item;
        mistaken = false;
        update();
        tray.querySelector('button')?.focus();
      });
      button.setAttribute('aria-label', item.label);
      button.setAttribute('aria-controls', tray.id);
      facts.append(button);
      return button;
    });

    function transfer(item, value) {
      if (value !== item.answer) {
        mistaken = true;
        outcome.textContent = item.hint;
        save();
        return;
      }
      const text = field.value.trimEnd();
      const next = text + (text ? '\n' : '') + item.sentence;
      if (next.length > field.maxLength) {
        outcome.textContent = 'Kürze deinen Brief etwas, damit noch eine Zeile hineinpasst.';
        return;
      }
      field.value = next;
      field.scrollTop = field.scrollHeight;
      active = undefined;
      mistaken = false;
      update();
      outcome.textContent = 'Übernommen · ' + item.sentence;
      const nextButton = categories.find((button) => !button.disabled);
      (nextButton || send).focus();
    }

    function showSlips(item) {
      const prompt = el('p', item.question, 'dok-question');
      prompt.id = 'dok-frage';
      const slips = el('div', undefined, 'dok-slips');
      slips.setAttribute('role', 'group');
      slips.setAttribute('aria-labelledby', prompt.id);
      for (const [value, origin] of item.slips) {
        const slip = action(value, () => transfer(item, value));
        slip.setAttribute('aria-label', value);
        const description = el('span', origin, 'dok-label');
        description.id = 'dok-beleg-' + slips.childElementCount;
        slip.setAttribute('aria-describedby', description.id);
        slip.prepend(description);
        slips.append(slip);
      }
      tray.append(prompt, slips);
    }

    function save() {
      ctx.save({ letter: field.value, active: active?.id, mistaken });
    }

    function update(persist = true) {
      const normalized = plain(field.value);
      const conflict = active?.conflict.test(normalized)
        ? active
        : details.find((item) => item.conflict.test(normalized));
      const complete =
        details.every((item) => item.matches(normalized)) &&
        /\bhelene\s+mertens\b/.test(normalized) &&
        !conflict;
      tray.replaceChildren();
      details.forEach((item, i) => {
        const button = categories[i];
        button.disabled = item.matches(normalized) && !item.conflict.test(normalized);
        if (button.disabled && active === item) active = undefined;
        button.setAttribute('aria-expanded', String(active === item));
      });
      tray.hidden = !active;
      if (active) {
        if (active === conflict) {
          tray.append(action('Im Brief verbessern', () => field.focus()));
        } else showSlips(active);
      }
      outcome.textContent = active && mistaken ? active.hint : '';
      if (persist) save();
      advice.textContent =
        conflict?.correction ||
        (complete
          ? 'Name, Geburtsname, letzte Anschrift und Datum stehen im Brief.'
          : 'Du kannst den Brief so abschicken. Fehlende Angaben können eine Rückfrage nötig machen.');
      return complete;
    }
    field.addEventListener('input', () => {
      mistaken = false;
      update();
    });
    const send = action(
      'Suchanfrage abschicken',
      () => {
        if (!field.value.trim()) {
          outcome.textContent = 'Das Blatt ist noch leer. Schreibe wenigstens, wen du suchst.';
          field.focus();
          return;
        }
        const full = update();
        const copy = [
          'An ' + recipient,
          greeting,
          field.value.trim(),
          signature,
          'Antwort an ' + signature + ', ' + returnAddress,
        ].join('\n\n');
        ctx.done(full ? 'genau' : 'knapp', copy);
      },
      true,
    );
    root.append(
      letter,
      el('p', 'Fiktive Familienunterlage · Dein Entwurf', 'dok-credit'),
      facts,
      tray,
      outcome,
      advice,
      send,
    );
    update(false);
    return root;
  }

  return { karte, postkarte, anfrage };
})();
