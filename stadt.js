/* Untersuchungen am fiktiven Kölner Hof. Jeder Eingriff aktualisiert den Szenenentwurf. */
window.Stadt = (() => {
  'use strict';

  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }

  function button(label, className, action) {
    const node = el('button', className, label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  function picture(name, description, width, height) {
    const image = el('img');
    image.src = 'bilder/suche/' + name + '.webp';
    image.alt = description;
    image.width = width;
    image.height = height;
    return image;
  }

  function feedback() {
    const node = el('p', 'stadt-feedback');
    node.setAttribute('role', 'status');
    return node;
  }

  const views = {
    1944: 'Der Hof im Herbst 1944. Links führt ein runder Backsteinbogen auf die Straße. Rechts daneben stehen zwei schmale Rundbogenfenster. Rechts vorn steht die eiserne Pumpe. Das Dach ist gedeckt, an der Leine hängt ein Mantel.',
    1945: 'Der Hof im Frühjahr 1945. Durch den runden Backsteinbogen links sieht man auf die Straße. Die zwei schmalen Rundbogenfenster und die eiserne Pumpe stehen noch. Das Dach ist aufgerissen, vor der Tür sitzen Bretter. Auf dem Pflaster liegen Ziegel.',
  };

  const details = [
    ['bogen', 'Der runde Backsteinbogen', true],
    ['dach', 'Das durchgehend gedeckte Dach', false],
    ['pumpe', 'Die eiserne Pumpe rechts vorn', true],
    ['mantel', 'Der Mantel an der Leine', false],
    ['fenster', 'Das schmale Doppelfenster', true],
    ['bretter', 'Die Bretter vor der Tür', false],
  ];

  // Left, top, width and height in percent of each year's full drawing.
  const areas = {
    1944: {
      bogen: [13, 35, 31, 57],
      dach: [16, 0, 76, 21],
      pumpe: [72, 55, 14, 45],
      mantel: [86, 45, 13, 33],
      fenster: [44, 41, 15, 39],
    },
    1945: {
      bogen: [12, 27, 31, 58],
      pumpe: [73, 51, 15, 49],
      fenster: [44, 37, 15, 36],
      bretter: [60, 38, 13, 28],
    },
  };

  function hof(ctx) {
    const saved = ctx.draft || {};
    let year = saved.year === '1945' ? '1945' : '1944';
    const seen = new Set(
      (Array.isArray(saved.seen) ? saved.seen : []).filter((y) => Object.hasOwn(views, y)),
    );
    seen.add(year);
    const marks = new Set(
      (Array.isArray(saved.marks) ? saved.marks : []).filter((id) => details.some((d) => d[0] === id)),
    );
    const write = () => ctx.save({ year, seen: [...seen], marks: [...marks] });
    const section = el('section', 'stadt-werk');
    const caption = el('p', 'stadt-note', 'Alte Anschrift aus der Dose');
    const address = el('p', 'stadt-hand', 'Im Hof 12');
    const intro = el(
      'p',
      'stadt-intro',
      'Was erkennst du 1945 an derselben Stelle wieder? Markiere drei Merkmale direkt auf den Bildern oder in der Liste. Erneutes Antippen entfernt eine Markierung.',
    );
    const bar = el('div', 'stadt-tabs');
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Hofansicht wählen');
    const figure = el('figure', 'stadt-photo');
    const photo = picture('hof-' + year, views[year], 1024, 504);
    const sign = el('figcaption', 'stadt-photo-note');
    const drawing = el('div', 'stadt-drawing');
    drawing.append(photo);
    figure.append(drawing, sign);
    const spots = new Map();
    const notice = el('p', 'stadt-discovery');
    notice.setAttribute('aria-live', 'polite');
    photo.addEventListener('click', () => {
      notice.textContent = 'Schau auf die Hauswand und die Gegenstände im Hof. Die Liste unten hilft dir bei der Suche.';
    });
    const help = feedback();
    const check = button('Anschrift abgleichen', 'stadt-primary', () => {
      if (seen.size < 2) {
        help.textContent = 'Blättere zur zweiten Ansicht. Für den Vergleich brauchst du beide Jahre.';
        return;
      }
      if (!marks.size) {
        help.textContent = 'Wähle die Merkmale, deren Lage in beiden Zeichnungen übereinstimmt.';
        return;
      }
      if (details.some(([id, , matches]) => !matches && marks.has(id))) {
        help.textContent =
          'Eines der gewählten Merkmale ist nur in einem Jahr zu sehen. Prüfe Dach, Leine und Tür. Tippe auf einen gewählten Eintrag, um ihn zu streichen.';
        return;
      }
      if (details.some(([id, , matches]) => matches && !marks.has(id))) {
        help.textContent =
          'Das passt bislang. Sieh noch einmal vom Durchgang links über die Fenster bis zum rechten Rand des Hofs.';
        return;
      }
      ctx.done();
    });
    function updateView() {
      photo.src = 'bilder/suche/hof-' + year + '.webp';
      photo.alt = views[year];
      sign.textContent = year === '1944' ? 'Herbst 1944' : 'Frühjahr 1945';
      for (const tab of bar.children) tab.setAttribute('aria-pressed', String(tab.dataset.year === year));
      for (const [id, spot] of spots) {
        const area = areas[year][id];
        spot.hidden = !area;
        if (!area) continue;
        const [left, top, width, height] = area;
        Object.assign(spot.style, {
          left: left + '%', top: top + '%', width: width + '%', height: height + '%',
        });
      }
      notice.textContent = marks.size ? 'Markierte Merkmale · ' + marks.size : 'Tippe ein Merkmal im Hof an.';
    }
    for (const date of Object.keys(views)) {
      const tab = button(date + ' ansehen', 'stadt-tab', () => {
        year = date;
        seen.add(date);
        updateView();
        write();
        help.textContent = '';
      });
      tab.dataset.year = date;
      bar.append(tab);
    }
    const list = el('fieldset', 'stadt-marks');
    list.append(el('legend', '', 'Welche Merkmale bleiben?'));
    for (const [id, label] of details) {
      const wrap = el('label', 'stadt-mark');
      const box = el('input');
      box.type = 'checkbox';
      box.checked = marks.has(id);
      const spot = button('', 'stadt-spot', () => box.click());
      spot.dataset.detail = id;
      spot.title = label;
      const tick = el('span', 'stadt-tick', '✓');
      tick.setAttribute('aria-hidden', 'true');
      spot.append(tick);
      spot.setAttribute('aria-pressed', String(box.checked));
      spots.set(id, spot);
      drawing.append(spot);
      box.addEventListener('change', () => {
        if (box.checked) marks.add(id);
        else marks.delete(id);
        spot.setAttribute('aria-pressed', String(box.checked));
        notice.textContent = label + (box.checked ? ' · markiert' : ' · entfernt');
        help.textContent = '';
        write();
      });
      wrap.append(box, el('span', '', label));
      list.append(wrap);
    }
    updateView();
    section.append(
      caption,
      address,
      intro,
      bar,
      figure,
      notice,
      el('p', 'stadt-credit', 'Fiktive Anschrift und gezeichnete Hofansichten.'),
      list,
      help,
      check,
    );
    return section;
  }

  const scraps = {
    falte: {
      name: 'Falte',
      text: 'Die Gasse führt links durch zwei Torpfeiler. Rechts verlässt der Weg das Blatt weit oben. Darunter läuft ein Zaun aus kurzen Querstrichen bis an die Kante.',
    },
    fleck: {
      name: 'Tintenfleck',
      text: 'Links kommen oben ein Weg und darunter ein Lattenzaun herein. Der Weg macht an der Pumpe einen Bogen. Rechts verläuft er weit unten. Eine dünne Ziegelmauer endet dort oberhalb des Wegs.',
    },
    riss: {
      name: 'Riss',
      text: 'Am linken Rand liegt der Weg weit unten, darüber eine Ziegelmauer. Der Weg zieht nach rechts hinauf und endet an der Tür der Nähstube.',
    },
  };
  const initial = ['fleck', 'riss', 'falte'];

  function plan(ctx) {
    const saved = ctx.draft || {};
    const valid =
      Array.isArray(saved.order) &&
      saved.order.length === 3 &&
      new Set(saved.order).size === 3 &&
      saved.order.every((k) => Object.hasOwn(scraps, k));
    let order = valid ? [...saved.order] : [...initial];
    let selected = order.includes(saved.selected) ? saved.selected : order[0];
    const section = el('section', 'stadt-werk');
    const instruction = el(
      'p',
      'stadt-intro',
      'Lege den Weg vom alten Tor bis zur Nähstube. Wische einen Schnipsel seitwärts oder wähle ihn aus und nutze die Pfeiltasten darunter. Achte auf die Höhe des Wegs, den Lattenzaun und die Ziegelmauer.',
    );
    const strip = el('div', 'stadt-strip');
    strip.setAttribute('role', 'group');
    strip.setAttribute('aria-label', 'Reihenfolge der drei Kartenfragmente, von links nach rechts');
    const actions = el('div', 'stadt-move');
    const left = button('← Nach links', 'stadt-control', () => move(-1));
    const right = button('Nach rechts →', 'stadt-control', () => move(1));
    actions.append(left, right);
    const readout = el('p', 'stadt-selection');
    readout.setAttribute('aria-live', 'polite');
    const enlarged = el('figure', 'stadt-scrap');
    const enlargedImg = picture('plan-' + selected, scraps[selected].text, 600, 474);
    const enlargedCaption = el('figcaption');
    enlarged.append(enlargedImg, enlargedCaption);
    const explanation = el('details', 'stadt-description');
    const description = el('p');
    explanation.append(el('summary', '', 'Kartenzeichen in Worten'), description);
    const help = feedback();
    const write = () => ctx.save({ order: [...order], selected });
    const tiles = {};
    for (const [id, scrap] of Object.entries(scraps)) {
      const tile = button('', 'stadt-tile', () => {
        selected = id;
        update();
        write();
      });
      const image = picture('plan-' + id, '', 600, 474);
      image.draggable = false;
      tile.append(image, el('span', 'stadt-tile-name', scrap.name));
      let start;
      tile.addEventListener('pointerdown', (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        start = event;
        tile.setPointerCapture(event.pointerId);
      });
      tile.addEventListener('pointercancel', () => { start = null; });
      tile.addEventListener('pointerup', (event) => {
        if (event.pointerId !== start?.pointerId) return;
        const dx = event.clientX - start.clientX;
        const dy = event.clientY - start.clientY;
        start = null;
        if (Math.abs(dx) < 24 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
        move(Math.sign(dx), id);
      });
      tiles[id] = tile;
    }
    function update() {
      order.forEach((id, i) => {
        const tile = tiles[id];
        tile.setAttribute('aria-label', 'Platz ' + (i + 1) + ', Blatt mit ' + scraps[id].name);
        tile.setAttribute('aria-pressed', String(selected === id));
        if (strip.children[i] !== tile) strip.insertBefore(tile, strip.children[i] || null);
      });
      const position = order.indexOf(selected);
      left.disabled = position === 0;
      right.disabled = position === 2;
      readout.textContent = 'Ausgewählt: ' + scraps[selected].name + ' · Platz ' + (position + 1) + ' von 3';
      enlargedImg.src = 'bilder/suche/plan-' + selected + '.webp';
      enlargedImg.alt = scraps[selected].text;
      enlargedCaption.textContent = 'Unter der Lupe · Blatt mit ' + scraps[selected].name;
      description.textContent = scraps[selected].text;
    }
    function move(step, id = selected) {
      const from = order.indexOf(id);
      const to = from + step;
      if (to < 0 || to > 2) return;
      selected = id;
      [order[from], order[to]] = [order[to], order[from]];
      const active = document.activeElement;
      update();
      if (active === left && left.disabled) right.focus();
      if (active === right && right.disabled) left.focus();
      help.textContent = '';
      write();
    }
    const check = button('Weg prüfen', 'stadt-primary', () => {
      if (order[0] !== 'falte') {
        help.textContent =
          'Suche den Beginn an der Gasse. Auf diesem Schnipsel läuft der Weg zwischen zwei Torpfeilern hindurch.';
        return;
      }
      if (order[1] !== 'fleck') {
        help.textContent =
          'Am ersten Übergang bricht der Weg ab. Ein hoch liegender Weg und ein Zaun darunter müssen auf beiden Seiten der Schnittkante zu sehen sein.';
        return;
      }
      ctx.done();
    });
    const restart = button('Neu auslegen', 'stadt-control', () => {
      order = [...initial];
      selected = order[0];
      update();
      write();
      help.textContent = 'Die drei Schnipsel liegen wieder wie am Anfang.';
    });
    const footer = el('div', 'stadt-check');
    footer.append(check, restart);
    update();
    section.append(
      instruction,
      strip,
      readout,
      actions,
      enlarged,
      explanation,
      el('p', 'stadt-credit', 'Fiktive Handskizze des Hofs. Die Zeichnung ist nicht maßstäblich.'),
      help,
      footer,
    );
    return section;
  }
  return { hof, plan };
})();
