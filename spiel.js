'use strict';

const game = document.querySelector('#game');
const panel = document.querySelector('#panel');
const key = 'pytales:truemmerjahre:suche:v1';
const legacyKey = 'pytales:Trümmerjahre';
const icons = {
  dossier: 'M3 7h6l2 2h10v10H3z M3 7V5h6l2 2',
  map: 'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15m6-12v15',
  book: 'M3 5q5-2 9 2 4-4 9-2v14q-5-2-9 2-4-4-9-2z M12 7v14',
  clock: 'M12 5v7l5 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  pin: 'M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 0 1 14 0z M14.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
  letter: 'M3 5h18v14H3z M3 6l9 7 9-7',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  glass: 'M15.5 15.5l5 5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
  tin: 'M3 8l9-4 9 3-9 4z M3 8v9l9 4 9-5V7 M12 11v10',
  chevron: 'M9 5l7 7-7 7',
};
function icon(id) {
  const img = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  img.setAttribute('viewBox', '0 0 24 24');
  img.setAttribute('class', 'icon');
  img.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(img.namespaceURI, 'path');
  path.setAttribute('d', icons[id]);
  img.append(path);
  return img;
}
function el(tag, value, cls) {
  const n = document.createElement(tag);
  if (value != null) n.textContent = value;
  if (cls) n.className = cls;
  return n;
}
function btn(label, cls, fn) {
  const b = el('button', label, cls);
  b.type = 'button';
  b.addEventListener('click', fn);
  return b;
}
function link(label, url) {
  const a = el('a', label);
  a.href = url;
  return a;
}
function labeledIcon(label, kind, cls) {
  const n = el('span', null, cls);
  n.append(icon(kind), document.createTextNode(label));
  return n;
}
const names = {
  kaethe: 'Käthe Frings liest einen Brief auf einem hölzernen Lesepult. Ihr Ärmel ist geflickt.',
  dorn: 'Josef Dorn steht im Hof vor dem offenen Mietheft. Zwei Schlüssel liegen auf der rechten Seite.',
  jan: 'Jan Wrona steht am Tor. Vor ihm liegen Papiere in einem verschnürten Wachstuch.',
  helene: 'Helene sitzt mit dem Maßband um den Hals am Fenster. Vor ihr liegen Feder, Briefbogen und Umschlag.',
  postbote: 'Draußen im Schnee blickt der Briefträger zum Fenster hoch. Am Griff ist ein blauer Faden verknotet.',
  flickstube: 'Frau Martens hinter der Nähmaschine. Unter der Arbeitslampe liegen ein Stopfpilz und ein Strumpf.',
  kartei: 'Eine offene Holzschublade mit Karteikarten, daneben eine Lupe und ein Stempel.',
  'geschwister-1944': 'Paul und seine Schwester betrachten die Postkarte in der grünen Blechdose. Davor liegt der Schlüssel.',
  'geschwister-1949': 'Fünf Jahre später schauen die Geschwister über blühende Geranien aus dem ausgebesserten Fenster.',
  'szene-4': 'Zwei Suchhelferinnen hinter den Karteikästen.',
  'szene-8': 'Am geflickten Fenster der Behelfsstube liegen Werkzeug, Stoff und eine Schiefertafel.',
  'szene-13': 'Ein Brief liegt neben der Blechdose und einer Geranie auf der Fensterbank.',
  'hof-1944': 'Blick auf Torbogen, Doppelfenster und Pumpe vor dem letzten Kriegswinter.',
  'hof-1945': 'Derselbe Hof mit eingestürztem Dach, Schutt und verbretterter Tür.',
  'hof-1949': 'Der Hof mit geflicktem Dach, Bohnenranken und einer offenen Mauer.',
  'dose-1944': 'Die grüne Blechdose mit Bildpostkarte und Schlüssel.',
  'dose-1946': 'Eine Delle im Deckel, eine geknickte Karte und eine Schnur am Schlüssel.',
  'dose-1949': 'Rost und blanke Kanten an der Dose, eine geflickte Karte und neue Briefe.',
};
function picture(id, cls) {
  const n = el('img', null, cls);
  n.src = (id.startsWith('szene-') ? 'bilder/' : 'bilder/suche/') + id + '.webp';
  n.alt = names[id] || 'Illustration zur erzählten Szene.';
  return n;
}
function fresh(name = 'Hilde') {
  return { version: 1, name, scene: 'karte', path: [], draft: {} };
}
let state;
let onCover = true;
let storageNote = '';
let hasOld = false;
function own(obj, key) {
  return typeof key === 'string' && Object.hasOwn(obj, key);
}
function quality(path) {
  return path.findLast((row) => row.result)?.result;
}
function choices(scene, path) {
  return (scene.choices || []).filter((c) => !c.requires || c.requires === quality(path));
}
function validate(saved) {
  if (
    !saved ||
    saved.version !== 1 ||
    typeof saved.name !== 'string' ||
    !saved.name.trim() ||
    saved.name.length > 40 ||
    !Array.isArray(saved.path) ||
    saved.path.length > 150
  )
    return false;
  let id = 'karte';
  const visited = [];
  for (const step of saved.path) {
    if (!step || step.id !== id || !own(SZENEN, id) || !own(SZENEN, step.to)) return false;
    const scene = SZENEN[id];
    if (scene.task ? step.to !== scene.next : !choices(scene, visited).some((c) => c.to === step.to))
      return false;
    if (scene.task === 'anfrage') {
      if (
        !['knapp', 'genau'].includes(step.result) ||
        typeof step.letter !== 'string' ||
        step.letter.length > 3500
      )
        return false;
    } else if (step.result || step.letter) return false;
    visited.push(step);
    id = step.to;
  }
  return (
    saved.scene === id &&
    own(SZENEN, id) &&
    saved.draft &&
    typeof saved.draft === 'object' &&
    !Array.isArray(saved.draft)
  );
}
function restore() {
  let raw;
  try {
    hasOld = !!localStorage.getItem(legacyKey);
    raw = localStorage.getItem(key);
  } catch {
    storageNote = 'Der Browser kann diesen Spielstand nur bis zum Schließen der Seite behalten.';
    return;
  }
  if (!raw) return;
  try {
    const saved = JSON.parse(raw);
    if (!validate(saved)) throw new Error('incomplete');
    state = saved;
    onCover = false;
  } catch {
    storageNote = 'Der gespeicherte Stand lässt sich nicht laden. Du kannst die Suche neu beginnen.';
  }
}
function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    storageNote = '';
  } catch {
    storageNote = 'Der Browser kann diesen Spielstand nur bis zum Schließen der Seite behalten.';
  }
}
function fmt(line) {
  return line.replaceAll('{name}', () => state?.name || 'Hilde');
}
function modal(title, ...nodes) {
  panel.querySelector('#panelTitle').textContent = title;
  panel.querySelector('#panelBody').replaceChildren(...nodes);
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  panel.querySelector('.close').focus({ preventScroll: true });
}
function legacy() {
  const p = el('p', null, 'legacy');
  p.append(link('Früheren Spielstand im Original weiterspielen →', 'archiv/index.html'));
  return p;
}
function visit(to, result, letter) {
  const row = { id: state.scene, to };
  if (result) Object.assign(row, { result, letter });
  state.path.push(row);
  state.scene = to;
  state.draft = {};
  persist();
  render(true);
}
function visited() {
  return state ? [...state.path.map((p) => p.id), state.scene] : [];
}
function sceneLines(s) {
  const extra = (s.echoes || []).filter((line) => visited().includes(line.after));
  return s.paragraphs.concat(extra.map((line) => line.text));
}
function notes() {
  const evidence = new Map();
  for (const id of visited()) {
    for (const ev of SZENEN[id].evidence || []) {
      evidence.delete(ev.id);
      evidence.set(ev.id, { ...ev, scene: id });
    }
  }
  return [...evidence.values()].reverse();
}
function sources(ids) {
  const entries = ids ? QUELLEN.filter((s) => ids.includes(s.id)) : QUELLEN;
  const intro = el(
    'p',
    'Die Familie Lenz, ihre Post, die Anfragen, der Hof „Im Hof 12“ und die Wartezeiten sind für dieses Spiel erfunden. Die gezeichneten Ansichten sind Illustrationen. Die folgenden Quellen belegen den historischen Rahmen.',
    'panelintro',
  );
  const list = el('div', null, 'source-list');
  for (const s of entries) {
    const row = el('article');
    const links = el('p', null, 'source-links');
    links.append(link('Zum Nachweis ↗', s.url));
    if (s.beleg) links.append(link('Zum zweiten Nachweis ↗', s.beleg));
    for (const a of links.children) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    row.append(
      el('small', s.typ, 'eyebrow'),
      el('h3', s.titel),
      el('p', s.angabe, 'citation'),
      el('p', s.text),
    );
    if (s.abbildung) {
      const fig = el('figure', null, 'source-photo');
      const img = el('img');
      img.src = s.abbildung;
      img.alt =
        'Schwarzweißaufnahme der beschädigten Kölner Innenstadt mit Dom, Rhein und unterbrochener Brückenverbindung.';
      img.loading = 'lazy';
      fig.append(img, el('figcaption', s.bildtitel));
      row.append(fig);
    }
    row.append(links);
    list.append(row);
  }
  const whole = btn('Alle Quellen ansehen', 'text-button', () => sources());
  modal(ids ? 'Quellen zu dieser Szene' : 'Quellen & Spielwelt', intro, list, ...(ids ? [whole] : []));
}
function keepsakes() {
  const items = el('div', null, 'keepsakes');
  if (state.path.some((step) => step.id === 'karte')) {
    const card = el('details', null, 'saved-card');
    card.append(el('summary', 'Helenes Postkarte ansehen'), Dokumente.postkarte(state.name));
    items.append(card);
  }
  if (state.path.some((step) => step.id === 'skizze')) {
    const map = el('details');
    const strip = el('div', null, 'full-plan');
    strip.setAttribute('role', 'img');
    strip.setAttribute('aria-label', 'Von der Gasse durch das Tor, am Lattenzaun entlang, um die Pumpe und an der Ziegelmauer vorbei zur Nähstube.');
    for (const id of ['falte', 'fleck', 'riss']) {
      const piece = picture('plan-' + id);
      piece.alt = '';
      strip.append(piece);
    }
    map.append(el('summary', 'Den zusammengesetzten Plan ansehen'), strip,
      el('p', 'Fiktive Handskizze · Der Weg zur Nähstube', 'dok-credit'));
    items.append(map);
  }
  return items;
}
function dossier() {
  const intro = el(
    'p',
    state
      ? 'Die Suchmappe von ' + state.name + ' und Paul Lenz. Zu jedem Eintrag gehört, woher ihr ihn kennt.'
      : 'Hier sammeln die Geschwister, was sich über Helene belegen lässt. Der erste Eintrag entsteht, wenn du ihre Karte entziffert hast.',
    'panelintro',
  );
  const content = [intro];
  const items = state && keepsakes();
  const log = el('details', null, 'log');
  log.append(el('summary', 'Begegnungen und Familienpost nachlesen'),
    el('p', 'Gespräche, Briefe und Suchanfragen der Familie sind für das Spiel erfunden.', 'empty'));
  const pages = new Map();
  for (const id of visited().reverse()) {
    const s = SZENEN[id];
    const page = el('details');
    page.append(el('summary', s.date + ' · ' + s.title));
    page.append(familyText(s));
    const copy = state.path.find((step) => step.id === id)?.letter;
    if (copy) page.append(el('p', copy, 'letter-copy'));
    pages.set(id, page);
    log.append(page);
  }
  if (state) content.push(items, log);
  const evidence = notes();
  for (const [status, title] of [
    ['gesichert', 'Gesichertes Wissen'],
    ['vermutet', 'Vermutungen & offene Fragen'],
    ['widerlegt', 'Aufgeklärte Irrtümer'],
  ]) {
    const group = el('section', null, 'dossier-section status-' + status);
    group.append(el('h3', title));
    const selected = evidence.filter((n) => n.status === status);
    if (!selected.length) group.append(el('p', 'Noch kein Eintrag.', 'empty'));
    for (const n of selected) {
      const entry = el('div', null, 'fact');
      const s = SZENEN[n.scene];
      const card = n.id === 'karte' && items.querySelector('.saved-card');
      const label = card ? '2. Oktober 1944 · Postkarte' : s.date + ' · ' + s.title;
      const source = btn(label, 'fact-source', () => {
        if (!card) log.open = true;
        const page = card || pages.get(n.scene);
        page.open = true;
        page.firstElementChild.focus({ preventScroll: true });
        page.scrollIntoView({ block: 'start' });
      });
      source.prepend(icon('book'));
      entry.append(el('strong', n.title), el('p', fmt(n.text)), source);
      group.append(entry);
    }
    content.push(group);
  }
  if (state) content.push(btn('Neue Suche beginnen', 'text-button', restart));
  if (hasOld) content.push(legacy());
  modal('Das Dossier', ...content);
}
function newSearch() {
  state = null;
  onCover = true;
  storageNote = '';
  try {
    localStorage.removeItem(key);
  } catch {}
  panel.close();
  render(true);
}
function restart() {
  modal(
    'Neu anfangen?',
    el('p', 'Eine neue Suche ersetzt diesen Spielstand auf deinem Gerät.'),
    btn('Aktuellen Spielstand behalten', 'choice', () => panel.close()),
    btn('Neue Suche beginnen', 'primary', newSearch),
  );
}
function otherRoute() {
  const branch = state.path.findIndex((row) => row.id === 'gabel');
  const opposite = state.path[branch].to === 'nStart' ? 'aStart' : 'nStart';
  const label =
    opposite === 'aStart'
      ? 'Mit der Suche über die Akten beginnen'
      : 'Mit der Suche über die Nachbarn beginnen';
  const change = btn(label, 'choice', () => {
    state.path = state.path.slice(0, branch);
    state.scene = 'gabel';
    state.draft = {};
    panel.close();
    visit(opposite);
  });
  const startOver = btn('Neue Suche beginnen', 'text-button', newSearch);
  modal(
    'Den anderen Weg spielen?',
    el(
      'p',
      'Du kannst mit ' +
        state.name +
        ' am Abzweig im Frühjahr 1945 einsteigen. Die bisherigen Einträge ab dieser Weggabelung werden dabei ersetzt. Du kannst auch mit einer leeren Mappe ganz von vorn anfangen.',
    ),
    change,
    btn('Aktuellen Spielstand behalten', 'choice', () => panel.close()),
    startOver,
  );
}
function objectView(type) {
  const year = state ? SZENEN[state.scene].year : 1944;
  const title = type === 'dose' ? 'Die Blechdose' : 'Der Hinterhof';
  const list = el('div', null, 'object-pages');
  const contents = type === 'dose' && state ? [keepsakes()] : [];
  const years = (type === 'dose' ? [1944, 1946, 1949] : [1944, 1945, 1949]).filter((y) => y <= year);
  for (const y of years) {
    const id = type + '-' + y;
    const fig = el('figure');
    fig.append(picture(id), el('figcaption', y + ' · ' + names[id]));
    list.append(fig);
  }
  modal(title, ...contents, list, el('p', 'Gezeichnete Ansicht der fiktiven Familiengeschichte.', 'empty'));
}
function archiveCard(title, description, id, fn) {
  const c = btn('', 'desk-card', fn);
  const thumb = el('span', null, 'thumbnail');
  thumb.append(picture(id));
  const body = el('span', null, 'desk-copy');
  body.append(el('strong', title), el('span', description));
  c.append(thumb, body, icon('chevron'));
  return c;
}
function desk() {
  const section = el('section', null, 'desk');
  const head = el('div', null, 'ruled-title');
  head.append(el('h2', 'Auf dem Familientisch'));
  const grid = el('div', null, 'desk-grid');
  grid.append(
    archiveCard('Die Blechdose', 'Den Inhalt betrachten', 'dose-1944', () => objectView('dose')),
    archiveCard('Der Hinterhof', 'Die Ansicht untersuchen', 'hof-1944', () => objectView('hof')),
    archiveCard('Das Dossier', 'Den Spuren nachgehen', 'szene-4', dossier),
  );
  section.append(head, grid);
  return section;
}
function cover() {
  const hero = el('section', null, 'hero');
  const narrative = el('div', null, 'opening');
  const eyebrow = el('p', null, 'eyebrow cover-kicker');
  eyebrow.append(el('span', null, 'rule'), document.createTextNode('Ein historisches Suchspiel'));
  const h1 = el('h1', 'Trümmerjahre');
  h1.tabIndex = -1;
  narrative.append(
    eyebrow,
    h1,
    el('p', 'Die Adresse in der Blechdose', 'subtitle'),
    el('p', '„Glaubst du, Tante Helene lebt noch?“', 'pullquote'),
    el(
      'p',
      'Köln, 1944. Paul wartet auf eine Antwort. Dir bleiben eine ältere Postkarte, eine Adresse und die Blechdose, in der eure Mutter beides aufgehoben hat.',
      'lead',
    ),
  );
  if (!state) {
    const form = el('form', null, 'start-form');
    const label = el('label', 'Wie heißt Pauls Schwester?');
    label.htmlFor = 'name';
    const line = el('div', null, 'form-line');
    const input = el('input');
    input.id = 'name';
    input.name = 'name';
    input.value = 'Hilde';
    input.maxLength = 40;
    input.autocomplete = 'off';
    const b = el('button', 'Die Blechdose öffnen', 'primary');
    b.type = 'submit';
    b.append(icon('arrow'));
    line.append(input, b);
    form.append(label, line);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      state = fresh(input.value.trim() || 'Hilde');
      onCover = false;
      persist();
      render(true);
    });
    narrative.append(form);
  } else {
    const b = btn(
      SZENEN[state.scene].ending ? 'Zum Schluss zurückkehren' : 'Suche fortsetzen',
      'primary',
      () => {
        onCover = false;
        render(true);
      },
    );
    b.append(icon('arrow'));
    narrative.append(el('p', state.name + ' Lenz · ' + SZENEN[state.scene].date, 'resume-name'), b);
  }
  const meta = el('div', null, 'meta');
  meta.append(labeledIcon('Köln am Rhein', 'pin'), labeledIcon('1944–1949', 'clock'));
  narrative.append(meta);
  const art = el('div', null, 'hero-art');
  const frame = el('figure', null, 'cover-print');
  frame.append(picture('geschwister-1944'), el('figcaption', 'Köln, im Herbst 1944'));
  const slip = el('div', null, 'stamp');
  slip.setAttribute('aria-hidden', 'true');
  slip.append(el('span', 'KÖLN AM RHEIN'), el('b', '1944'), el('small', '★'));
  art.append(frame, slip);
  hero.append(narrative, art);
  game.append(hero, desk());
  if (hasOld) game.append(legacy());
}
function currentRoute() {
  const list = visited();
  return list.includes('nStart')
    ? 'Die ehemaligen Nachbarn'
    : list.includes('aStart')
      ? 'Der Weg über die Suchstelle'
      : 'Die Adresse in der Blechdose';
}
function familyText(s) {
  const block = el('div', null, 'scene-text');
  for (const [i, p] of sceneLines(s).entries()) {
    if (s.mail && i === s.mail.start) {
      const sheet = el('section', null, 'incoming-letter');
      sheet.append(el('div', s.mail.caption, 'letter-label'));
      const to = el('p', state.name + ' Lenz · Im Hof 12, Köln', 'letter-to');
      to.prepend(icon('letter'));
      sheet.append(to);
      for (const line of s.paragraphs.slice(i, s.mail.end + 1)) sheet.append(el('p', fmt(line), 'mail-body'));
      block.append(sheet);
    } else if (!s.mail || i < s.mail.start || i > s.mail.end) block.append(el('p', fmt(p), 'narrative'));
  }
  return block;
}
function choiceButton(choice) {
  const b = btn(fmt(choice.label), 'choice', () => visit(choice.to));
  b.dataset.to = choice.to;
  b.append(icon('arrow'));
  return b;
}
function compareNames(s) {
  const block = el('section', null, 'comparison');
  const slips = el('div', null, 'name-slips');
  const hint = el('p', '', 'compare-hint');
  hint.setAttribute('role', 'status');
  const actions = el('div', null, 'choices');
  const fields = [
    ['vor', 'Vorname', 'Helene', 'Helene'],
    ['ehe', 'Ehename', 'Mertens', 'Martens'],
    ['geburt', 'Geburtsname', 'Lenz', 'Kruse'],
  ];
  const records = state.scene === 'aVergleich'
    ? ['Hochzeitsbild', visited().includes('aBriefMartens') ? 'Brief von Frau Martens' : 'Zettel aus der Flickstube']
    : ['Streifen aus der Dose', 'Auskunft in der Schneiderei'];
  const refresh = () => {
    const { left, right } = state.draft;
    for (const button of slips.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(state.draft[button.dataset.side] === button.dataset.field));
    }
    actions.replaceChildren();
    if (!left && !right) hint.textContent = 'Wähle auf jedem Zettel eine Angabe zum Vergleich.';
    else if (!left || !right) hint.textContent = 'Wähle die passende Zeile auf dem anderen Zettel.';
    else if (left !== right) hint.textContent = 'Die Zeilen erzählen Verschiedenes. Vergleiche zum Beispiel beide Vornamen.';
    else {
      hint.textContent = {
        vor: 'Beide heißen Helene. Paul fragt, woran ihr sie trotzdem unterscheiden könnt.',
        ehe: 'Nur ein Buchstabe ist anders. Ein Hörfehler oder ein Schreibfehler wäre möglich. Wie hießen die Frauen vor ihrer Hochzeit?',
        geburt: 'Lenz und Kruse. Selbst wenn der eine Buchstabe im Ehenamen verwischt ist, könnt ihr die beiden Frauen jetzt unterscheiden.',
      }[left];
      for (const choice of choices(s, state.path)) {
        if (left === (choice.field || 'geburt')) actions.append(choiceButton(choice));
      }
    }
  };
  records.forEach((title, index) => {
    const side = index ? 'right' : 'left';
    const slip = el('div', null, 'name-slip');
    slip.setAttribute('role', 'group');
    slip.setAttribute('aria-label', title);
    slip.append(el('strong', title));
    for (const [field, label, first, second] of fields) {
      const button = btn('', 'name-line', () => {
        state.draft[side] = field;
        persist();
        refresh();
      });
      button.dataset.side = side;
      button.dataset.field = field;
      button.append(el('small', label), el('span', index ? second : first));
      slip.append(button);
    }
    slips.append(slip);
  });
  block.append(el('h2', 'Pauls Notizzettel'), slips, el('p', 'Fiktive Familienunterlagen', 'dok-credit'), hint, actions);
  refresh();
  return block;
}
function scene() {
  const s = SZENEN[state.scene];
  const trail = el('div', null, 'scene-top');
  const crumbs = el('div', null, 'crumbs');
  crumbs.append(
    btn('Trümmerjahre', 'text-button', () => {
      onCover = true;
      render(true);
    }),
    icon('chevron'),
    el('span', currentRoute()),
  );
  const count = notes().length;
  const folder = btn('Dossier · ' + count, 'top-dossier', dossier);
  folder.prepend(icon('dossier'));
  trail.append(crumbs, folder);
  const layout = el('div', null, 'scene-layout' + (s.task ? '' : ' reading'));
  const article = el('article', null, 'story-content');
  const eyebrow = el('p', null, 'eyebrow');
  eyebrow.append(el('span', null, 'rule'), document.createTextNode(s.date + ' · ' + s.place));
  const h1 = el('h1', s.title);
  h1.tabIndex = -1;
  article.append(eyebrow, h1);
  article.append(familyText(s));
  if (s.task) {
    const modules = { ...window.Stadt, ...window.Dokumente };
    article.append(
      modules[s.task]({
        name: state.name,
        scene: state.scene,
        draft: state.draft,
        save(draft) {
          state.draft = draft;
          persist();
        },
        done(result, letter) {
          visit(s.next, result, letter);
        },
      }),
    );
  } else if (s.compare) {
    article.append(compareNames(s));
  } else if (s.ending) {
    const actions = el('div', null, 'choices');
    actions.append(
      btn('Die Suchmappe durchsehen', 'choice', dossier),
      btn('Den anderen Weg spielen', 'primary', otherRoute),
    );
    article.append(actions);
  } else {
    const actions = el('div', null, 'choices');
    for (const choice of choices(s, state.path)) actions.append(choiceButton(choice));
    article.append(actions);
  }
  if (s.sources?.length) {
    const historical = btn('Historische Belege zu dieser Szene', 'source-button', () => sources(s.sources));
    historical.prepend(icon('book'));
    article.append(historical);
  }
  const sidebar = el('aside', null, 'scene-side');
  const fig = el('figure', null, 'scene-plate');
  const imageBtn = btn('', 'art-button', () =>
    modal(
      s.title,
      bildlupe(picture(s.image, 'large-image')),
      el('p', names[s.image] || 'Gezeichnete Spielszene.', 'empty'),
    ),
  );
  imageBtn.setAttribute('aria-label', 'Szenenbild vergrößern');
  imageBtn.append(picture(s.image), icon('glass'));
  fig.append(imageBtn, el('figcaption', s.date + ' · ' + s.place));
  const box = el('div', null, 'side-file');
  box.append(el('h2', 'Auf dem Familientisch'));
  for (const [label, id, fn] of [
    ['Blechdose betrachten', 'tin', () => objectView('dose')],
    ['Hofansichten vergleichen', 'map', () => objectView('hof')],
    [count === 1 ? 'Dossier · 1 Eintrag' : 'Dossier · ' + count + ' Einträge', 'dossier', dossier],
  ]) {
    const b = btn(label, 'side-action', fn);
    b.prepend(icon(id));
    b.append(icon('chevron'));
    box.append(b);
  }
  sidebar.append(fig, box);
  layout.append(article, sidebar);
  game.append(trail, layout);
}
function render(focus = false) {
  game.replaceChildren();
  game.dataset.scene = onCover ? 'cover' : state.scene;
  if (onCover) cover();
  else scene();
  if (storageNote) {
    const note = el('p', storageNote, 'save-note');
    note.setAttribute('role', 'status');
    game.prepend(note);
  }
  if (focus) {
    window.scrollTo(0, 0);
    game.querySelector('h1')?.focus({ preventScroll: true });
  }
  document.title = (onCover ? 'Die Adresse in der Blechdose' : SZENEN[state.scene].title) + ' · Trümmerjahre';
}
document.querySelector('#home').onclick = () => {
  onCover = true;
  render(true);
};
document.querySelector('#spielNav').onclick = () => {
  onCover = !state;
  render(true);
};
document.querySelector('#dossierNav').onclick = dossier;
document.querySelector('#quellenNav').onclick = () => sources();
panel.querySelector('.close').onclick = () => panel.close();
panel.addEventListener('click', (event) => {
  if (event.target === panel && !event.target.closest('#panelBody')) {
    const r = panel.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      panel.close();
  }
});
restore();
render();
