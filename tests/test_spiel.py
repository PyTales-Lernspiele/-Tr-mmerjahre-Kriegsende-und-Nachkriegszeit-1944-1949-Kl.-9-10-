"""Start with `python tests/test_spiel.py` (Python Playwright and Chromium required)."""

import argparse
import json
import os
import re
import shutil
from concurrent.futures import ProcessPoolExecutor
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
SAVE = 'pytales:truemmerjahre:suche:v1'
LEGACY = 'pytales:Trümmerjahre'


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


@contextmanager
def local_game():
    handler = partial(QuietHandler, directory=ROOT)
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f'http://127.0.0.1:{server.server_port}/'
        finally:
            server.shutdown()
            thread.join()


def paths_through(scenes):
    """Explore the real choice graph; the letter determines the available replies."""
    def visit(scene_id, quality, path):
        assert scene_id not in {step[0] for step in path}, ('cycle', scene_id, path)
        scene = scenes[scene_id]
        if scene.get('ending'):
            yield path + [(scene_id, None, None)]
            return
        if scene.get('task'):
            results = ['genau', 'knapp'] if scene['task'] == 'anfrage' else [None]
            for result in results:
                yield from visit(scene['next'], result or quality, path + [(scene_id, scene['next'], result)])
        else:
            choices = [c for c in scene['choices'] if not c.get('requires') or c['requires'] == quality]
            assert choices, ('dead end', scene_id, quality)
            for choice in choices:
                target = choice['to']
                yield from visit(target, quality, path + [(scene_id, target, None)])

    return list(visit('karte', None, []))


def coverage(path):
    route = 'akten' if any(step[0] == 'aStart' for step in path) else 'nachbarn'
    letter = next(result for _, _, result in path if result)
    return set(path) | {(route, letter, path[-1][0])}


def covering_paths(paths):
    """Each edge, form result and route × letter × ending gets a complete UI playthrough."""
    candidates = [(path, coverage(path)) for path in paths]
    remaining = set.union(*(units for _, units in candidates))
    selected = []
    while remaining:
        path, units = max(candidates, key=lambda pair: len(pair[1] & remaining))
        selected.append(path)
        remaining -= units
    return selected


def action(page, label):
    return page.get_by_role('button', name=label, exact=True)


def live_scene(page, expected):
    expect(page.locator('#game')).to_have_attribute('data-scene', expected)


def inspect_layout(page):
    assert page.evaluate('document.documentElement.scrollWidth') <= page.viewport_size['width'] + 1, (
        'horizontal overflow', page.viewport_size, page.url, page.locator('#game').get_attribute('data-scene'))
    for img in page.locator('#game img:visible').all():
        assert img.evaluate('im => im.decode().then(() => im.naturalWidth > 0)'), img.get_attribute('src')
    # Scale the paintings as a whole even in narrow landscape windows.
    cropped = page.locator('.art-button img, .cover-print img, .plate .illustration').evaluate_all("""
        pictures => pictures.filter(img => getComputedStyle(img).objectFit !== 'contain'
          && Math.abs(img.offsetHeight - img.offsetWidth * img.naturalHeight / img.naturalWidth) > 2
        ).map(img => img.src)
    """)
    assert not cropped, ('Bild beschnitten oder verzerrt', cropped, page.viewport_size)


def solve_card(page, exhaustive):
    if exhaustive:
        page.locator('.dok-tin').tap()
        page.locator('.dok-view').tap()
        action(page, 'Bildseite ansehen').click()
        action(page, 'Karte wenden').press('Enter')
    else:
        action(page, 'Postkarte herausnehmen').click()
        action(page, 'Karte wenden').click()
    inspect_layout(page)
    if exhaustive:
        for area in ['Handschrift', 'Poststempel', 'Absenderzeile']:
            action(page, area).click()
            expect(action(page, area)).to_have_attribute('aria-pressed', 'true')
        page.get_by_text('Lesehilfe in Druckschrift', exact=True).click()
        page.locator('#dok-word').fill('Mantel')
        action(page, 'Lesart prüfen').click()
        expect(page.get_by_role('status').filter(has_text='Vergleiche')).to_be_visible()
        page.reload()
        expect(page.locator('#dok-word')).to_have_value('Mantel')
        expect(action(page, 'Absenderzeile')).to_have_attribute('aria-pressed', 'true')
    page.locator('#dok-word').fill('Doppel-Fenster')
    page.locator('#dok-word').press('Enter')
    if exhaustive:
        action(page, 'Der Stempel beweist, dass sie am 4. Oktober noch dort wohnte.').click()
        expect(page.get_by_role('status').filter(has_text='Der Stempel stammt')).to_be_visible()
        page.reload()
    page.get_by_role('button', name=re.compile('^Am 2. Oktober schrieb')).click()


def solve_hof(page, exhaustive):
    check = action(page, 'Anschrift abgleichen')
    if exhaustive:
        check.click()
        expect(page.get_by_role('status').filter(has_text='zweiten Ansicht')).to_be_visible()
        page.locator('.stadt-spot[data-detail="bogen"]').tap()
        expect(page.get_by_label('Der runde Backsteinbogen')).to_be_checked()
    action(page, '1945 ansehen').click()
    if exhaustive:
        # Space on a focused checkbox also works without a pointing device.
        wrong = page.get_by_label('Der Mantel an der Leine')
        wrong.focus()
        wrong.press('Space')
        check.click()
        expect(page.get_by_role('status').filter(has_text='nur in einem Jahr')).to_be_visible()
        page.reload()
        expect(wrong).to_be_checked()
        expect(action(page, '1945 ansehen')).to_have_attribute('aria-pressed', 'true')
        wrong.uncheck()
        expect(page.locator('.stadt-spot[data-detail="bogen"]')).to_have_attribute('aria-pressed', 'true')
        for marker in ('fenster', 'pumpe'):
            page.locator(f'.stadt-spot[data-detail="{marker}"]').tap()
        expect(page.locator('.stadt-marks input:checked')).to_have_count(3)
    for label in ['Der runde Backsteinbogen', 'Das schmale Doppelfenster', 'Die eiserne Pumpe rechts vorn']:
        page.get_by_label(label).check()
    check.click()


def solve_map(page, exhaustive):
    if exhaustive:
        action(page, 'Weg prüfen').click()
        expect(page.get_by_role('status').filter(has_text='Gasse')).to_be_visible()
    page.get_by_role('button', name=re.compile('Blatt mit Falte')).click()
    left = action(page, '← Nach links')
    if exhaustive:
        page.locator('.stadt-tile').last.drag_to(page.locator('.stadt-tile').nth(1))
    else:
        left.focus()
        left.press('Enter')
    if exhaustive:
        page.reload()
        expect(page.get_by_role('button', name='Platz 2, Blatt mit Falte')).to_have_attribute('aria-pressed', 'true')
    left.click()
    action(page, 'Weg prüfen').click()


def write_letter(page, result, name, exhaustive):
    field = page.locator('#dok-inquiry')
    expect(page.locator('.dok-letter')).to_contain_text(name + ' Lenz')
    greeting = field.input_value()
    if exhaustive:
        field.fill('')
        action(page, 'Suchanfrage abschicken').click()
        expect(page.get_by_role('status').filter(has_text='noch leer')).to_be_visible()
        own = 'Ich suche Helene Mertens, geb. Lenz. Im Hof 11, Köln. Ihre Karte vom 02.10.1944 liegt bei.'
        field.fill(own)
        expect(page.locator('.dok-feedback').filter(has_text='Hausnummer')).to_be_visible()
        field.fill(own.replace('11', '12'))
        expect(page.locator('.dok-feedback').filter(has_text='stehen im Brief')).to_be_visible()
        field.fill(greeting + '\nPaul hat einen Knopf von seiner Jacke beigelegt.')
        page.reload()
        assert 'einen Knopf' in field.input_value()
    if result == 'genau' or exhaustive:
        clues = [
            ('Geburtsname', 'Mertens', 'Lenz', 'Hochzeit'),
            ('Letzte Anschrift', 'Köln am Rhein', 'Im Hof 12, Köln', 'richtige Tor'),
            ('Datum der Karte', '4. Oktober 1944', '2. Oktober 1944', 'abgestempelt'),
        ]
        for label, wrong, correct, hint in clues:
            action(page, label).click()
            if exhaustive:
                before = field.input_value()
                action(page, wrong).click()
                feedback = page.locator('.dok-letterform').get_by_role('status')
                expect(feedback).to_contain_text(hint)
                expect(field).to_have_value(before)
                page.reload()
                expect(feedback).to_contain_text(hint)
                expect(field).to_have_value(before)
                expect(action(page, label)).to_have_attribute('aria-expanded', 'true')
            if result == 'genau':
                action(page, correct).click()
                expect(action(page, label)).to_be_disabled()
    if result == 'genau':
        expect(page.get_by_text('Name, Geburtsname, letzte Anschrift und Datum stehen im Brief.')).to_be_visible()
    expected_text = field.input_value()
    action(page, 'Suchanfrage abschicken').click()
    return expected_text


def compare_names(page, target, exhaustive, mobile):
    def select(side, field):
        row = page.locator(f'.name-line[data-side="{side}"][data-field="{field}"]')
        if mobile:
            row.tap()
        else:
            row.press('Space')
        expect(row).to_have_attribute('aria-pressed', 'true')
    expect(page.locator('.comparison .choice')).to_have_count(0)
    if exhaustive:
        select('right', 'vor')
        select('left', 'vor')
        expect(page.locator('.compare-hint')).to_contain_text('Beide heißen Helene')
        select('right', 'ehe')
        expect(page.locator('.compare-hint')).to_contain_text('Verschiedenes')
        expect(page.locator('.comparison .choice')).to_have_count(0)
        select('left', 'ehe')
        expect(page.locator('.compare-hint')).to_contain_text('Schreibfehler')
    field = 'ehe' if target == 'aBuchstabe' else 'geburt'
    select('left', field)
    if exhaustive:
        page.reload()
        expect(page.locator(f'.name-line[data-side="left"][data-field="{field}"]')).to_have_attribute('aria-pressed', 'true')
    select('right', field)
    expect(page.locator(f'[data-to="{target}"]')).to_be_visible()
    inspect_layout(page)


def dialog(page, button_id):
    page.locator(button_id).click()
    panel = page.get_by_role('dialog')
    expect(panel).to_be_visible()
    return panel


def dismiss(page):
    page.keyboard.press('Escape')
    expect(page.get_by_role('dialog')).to_have_count(0)


def check_zoom(page, opener):
    viewer = dialog(page, opener)
    frame = viewer.locator('.lupenrahmen')
    photo = frame.locator('img')
    assert photo.evaluate('img => img.decode().then(() => img.naturalWidth > 0)')
    assert frame.evaluate('f => f.scrollWidth <= f.clientWidth && f.scrollHeight <= f.clientHeight')
    action(page, 'Details vergrößern').tap()
    assert frame.evaluate('f => f.scrollWidth > f.clientWidth && f.scrollLeft > 0')
    frame.press('Home')
    action(page, 'Ganzes Bild zeigen').tap()
    assert frame.evaluate('f => f.scrollWidth <= f.clientWidth && f.scrollLeft === 0')
    dismiss(page)


def check_graph(page, scenes):
    sources = set(page.evaluate('QUELLEN.map(q=>q.id)'))
    assert sources and len(sources) == page.evaluate('QUELLEN.length')
    for key, scene in scenes.items():
        assert set(scene.get('sources', [])) <= sources, key
        assert scene['paragraphs'] and scene['title'] and scene['place'], key
        assert all(e['status'] in {'gesichert', 'vermutet', 'widerlegt'} for e in scene.get('evidence', []))
    paths = paths_through(scenes)
    assert {node for path in paths for node, _, _ in path} == set(scenes), 'unreachable scene'
    for path in paths:
        years = [scenes[scene_id]['year'] for scene_id, _, _ in path]
        assert years == sorted(years), path
        evidence = {}
        seen = set()
        for scene_id, _, _ in path:
            echoes = scenes[scene_id].get('echoes', [])
            if echoes:
                assert sum(line['after'] in seen for line in echoes) == 1, (scene_id, seen)
            seen.add(scene_id)
            for entry in scenes[scene_id].get('evidence', []):
                evidence[entry['id']] = entry['status']
        assert evidence['leben'] == 'gesichert'
        assert 'widerlegt' in evidence.values()
    return paths


def play_path(browser, url, scenes, path, width, run_index, restored, errors):
    mobile = width < 600
    ctx = browser.new_context(viewport={'width': width, 'height': 820}, has_touch=mobile,
                              is_mobile=mobile, reduced_motion='reduce')
    page = ctx.new_page()
    page.set_default_timeout(4000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: errors.append(f'{r.status} {r.url}') if r.status >= 400 else None)
    page.goto(url)
    name = 'Hilde' if run_index == 0 else 'Eva-Marie'
    inspect_layout(page)
    field = page.locator('#name')
    expect(field).to_have_value('Hilde')
    field.fill(name)
    start = page.get_by_role('button', name=re.compile('Die Blechdose öffnen', re.I))
    if mobile:
        start.tap()
    else:
        start.focus()
        start.press('Enter')
    expected_text = None
    seen = set()
    for scene_id, target, result in path:
        live_scene(page, scene_id)
        scene = scenes[scene_id]
        if scene_id not in restored:
            page.reload()
            live_scene(page, scene_id)
            restored.add(scene_id)
        inspect_layout(page)
        assert '{name}' not in page.locator('#game').inner_text()
        if scene.get('echoes'):
            displayed = page.locator('.scene-text').inner_text()
            for echo in scene['echoes']:
                line = echo['text'].replace('{name}', name)
                assert (line in displayed) == (echo['after'] in seen), (scene_id, line, seen)
        seen.add(scene_id)
        if scene_id == 'nStart' and run_index == 0:
            check_zoom(page, '.art-button')
        if scene_id == 'gabel' and run_index < 2:
            dossier = dialog(page, '.top-dossier')
            dossier.get_by_text('Helenes Postkarte ansehen').click()
            expect(dossier.locator('.dok-recipient')).to_contain_text(name + ' und Paul Lenz')
            dossier.get_by_text('Den zusammengesetzten Plan ansehen').click()
            expect(dossier.locator('.full-plan img:visible')).to_have_count(3)
            assert dossier.evaluate('d => d.scrollWidth <= d.clientWidth + 1')
            dossier.locator('.fact-source').first.click()
            expect(dossier.locator('.log details[open]')).to_contain_text('Messingschild')
            dossier.get_by_text('Helenes Postkarte ansehen').click()
            dossier.locator('.fact-source').filter(has_text='Postkarte').click()
            expect(dossier.locator('.saved-card .dok-back')).to_be_visible()
            dismiss(page)
        if scene_id in {'briefN','briefA'}:
            expect(page.locator('#game')).to_contain_text(name + ' Lenz')
            expect(page.locator('#game')).to_contain_text('Ich lebe.')
        if scene_id in {'aSpur', 'nSchachtel', 'aGetrennt', 'nHand', 'nUnterschied'} and run_index < 2:
            dossier = dialog(page, '#dossierNav')
            if scene_id in {'aSpur', 'nSchachtel'}:
                expect(dossier.locator('.status-vermutet')).to_contain_text('H. Martens')
            else:
                expect(dossier.locator('.status-vermutet')).not_to_contain_text('Martens')
                expect(dossier.locator('.status-widerlegt')).to_contain_text('Kruse')
            dismiss(page)
        if scene_id in {'aRuecklauf', 'nPost'}:
            choices = [c for c in scene['choices'] if c.get('requires')]
            assert len(choices) == 2
            expect(page.locator(f'button[data-to="{target}"]')).to_be_visible()
            for other in choices:
                if other['to'] != target:
                    expect(page.locator(f'button[data-to="{other["to"]}"]')).to_have_count(0)
        if scene.get('ending'):
            dossier = dialog(page, '#dossierNav')
            expect(dossier).to_contain_text('Lebenszeichen vom 18. Juni 1949')
            expect(dossier.locator('.status-vermutet')).to_contain_text('Wohnt Helene in Bonn?')
            expect(dossier.locator('.status-vermutet')).not_to_contain_text('Pauls offene Frage')
            if 'nVermittelt' in seen:
                expect(dossier.locator('.status-gesichert')).to_contain_text('Frau Franken hat den Brief weitergegeben')
            expect(dossier).to_contain_text('Kruse')
            assert '{name}' not in dossier.inner_text()
            assert expected_text, 'No letter written'
            dossier.get_by_text('Begegnungen und Familienpost nachlesen', exact=True).click()
            for echo in scene['echoes']:
                line = echo['text'].replace('{name}', name)
                assert (line in dossier.locator('.log').text_content()) == (echo['after'] in seen)
            copy = dossier.locator('.letter-copy')
            copy.locator('..').locator('summary').click()
            expect(copy).to_be_visible()
            assert expected_text in copy.inner_text()
            expect(copy).to_contain_text(name + ' Lenz')
            dismiss(page)
            if run_index < 2:
                for button_label, years in [('Blechdose betrachten', ['1944', '1946', '1949']),
                                            ('Hofansichten vergleichen', ['1944', '1945', '1949'])]:
                    action(page, button_label).click()
                    captions = page.get_by_role('dialog').locator('figcaption').all_text_contents()
                    assert [caption[:4] for caption in captions] == years
                    dismiss(page)
                action(page, 'Den anderen Weg spielen').click()
                action(page, 'Aktuellen Spielstand behalten').click()
                live_scene(page, scene_id)
                action(page, 'Den anderen Weg spielen').click()
                route = 'aStart' if any(step[0] == 'nStart' for step in path) else 'nStart'
                change = page.get_by_role('button', name=re.compile('^Mit der Suche über die '))
                change.focus()
                change.press('Enter')
                live_scene(page, route)
                page.reload()
                live_scene(page, route)
                saved = json.loads(page.evaluate('(key) => localStorage.getItem(key)', SAVE))
                assert saved['name'] == name
                assert [step['id'] for step in saved['path']] == ['karte','hof44','hof45','skizze','gabel']
                dossier = dialog(page, '#dossierNav')
                expect(dossier).to_contain_text('Die Suchmappe von ' + name)
                expect(dossier.locator('.status-gesichert')).to_contain_text('Helenes Karte')
                expect(dossier.locator('.status-vermutet')).to_contain_text('Pauls offene Frage')
                expect(dossier.locator('.status-widerlegt')).to_contain_text('Noch kein Eintrag')
                expect(dossier.locator('.letter-copy')).to_have_count(0)
                for echo in scene['echoes']:
                    assert echo['text'].replace('{name}', name) not in dossier.text_content()
                action(page, 'Neue Suche beginnen').click()
                action(page, 'Neue Suche beginnen').click()
                live_scene(page, 'cover')
                expect(page.locator('#name')).to_have_value('Hilde')
            break
        task = scene.get('task')
        exhaustive = run_index < 2
        if task == 'karte':
            solve_card(page, exhaustive)
        elif task == 'hof':
            solve_hof(page, exhaustive)
        elif task == 'plan':
            solve_map(page, exhaustive)
        elif task == 'anfrage':
            expected_text = write_letter(page, result, name, exhaustive)
            saved = json.loads(page.evaluate('(key) => localStorage.getItem(key)', SAVE))
            assert any(row.get('result') == result and expected_text in row.get('letter', '') for row in saved['path'])
        else:
            if scene.get('compare'):
                compare_names(page, target, exhaustive, mobile)
            option = page.locator(f'button[data-to="{target}"]')
            if mobile:
                option.tap()
            else:
                option.click()
    ctx.close()


def check_recovery(browser, url):
    ctx = browser.new_context(viewport={'width':390,'height':844}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(url)
    for value in ['{kaputt', json.dumps({'version':1,'name':'Hilde','scene':'endeBild','path':[],'draft':{}})]:
        page.evaluate('([key,value]) => localStorage.setItem(key,value)', [SAVE, value])
        page.reload()
        expect(page.locator('#name')).to_be_visible()
    legacy = json.dumps({'edition':2,'earlierEdition':False,'view':'scene','history':[{'scene':'start','pick':0}]})
    page.evaluate('([key,value]) => localStorage.setItem(key,value)', [LEGACY, legacy])
    page.reload()
    expect(page.locator('#name')).to_be_visible()
    page.get_by_role('link', name=re.compile('Früheren Spielstand')).click()
    expect(page.locator('h1')).to_have_text('Die Unterkunft aufsuchen')
    inspect_layout(page)
    check_zoom(page, '.picture-button')
    assert page.evaluate('(key)=>localStorage.getItem(key)', LEGACY) == legacy
    ctx.close()
    # Private browsing or a full storage quota must still permit play.
    ctx = browser.new_context()
    ctx.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('storage denied'); } });")
    page = ctx.new_page()
    page.goto(url)
    page.locator('#name').fill(' ')
    page.get_by_role('button', name=re.compile('Die Blechdose öffnen', re.I)).click()
    live_scene(page, 'karte')
    action(page, 'Postkarte herausnehmen').click()
    action(page, 'Karte wenden').click()
    expect(page.locator('.dok-recipient')).to_contain_text('Hilde und Paul Lenz')
    ctx.close()


def play_batch(url, scenarios, scenes, verbose):
    restored, errors = set(), []
    with sync_playwright() as pw:
        chromium = os.getenv('CHROMIUM') or shutil.which('chromium') or pw.chromium.executable_path
        browser = pw.chromium.launch(executable_path=chromium)
        for i, path in scenarios:
            width = (320, 390, 1280)[i % 3]
            if verbose:
                print(f'Browser {i+1} — {width}px, {path[-1][0]}', flush=True)
            play_path(browser, url, scenes, path, width, i, restored, errors)
        browser.close()
    assert not errors, errors
    return restored


def run(url, all_paths=False, workers=1):
    with sync_playwright() as pw:
        chromium = os.getenv('CHROMIUM') or shutil.which('chromium') or pw.chromium.executable_path
        browser = pw.chromium.launch(executable_path=chromium)
        page = browser.new_page()
        page.goto(url)
        scenes = page.evaluate('SZENEN')
        paths = check_graph(page, scenes)
        sources = dialog(page, '#quellenNav')
        expect(sources).to_contain_text('They Seek the Missing')
        for link in sources.locator('a').all():
            assert link.get_attribute('href'), 'empty source link'
        dismiss(page)
        check_recovery(browser, url)
        browser.close()
    selected = list(enumerate(paths if all_paths else covering_paths(paths)))
    if workers == 1:
        restored = play_batch(url, selected, scenes, verbose=True)
    else:
        with ProcessPoolExecutor(max_workers=workers) as pool:
            batches = [selected[i::workers] for i in range(workers)]
            tasks = [pool.submit(play_batch, url, batch, scenes, False) for batch in batches]
            restored = set.union(*(task.result() for task in tasks))
    assert restored == set(scenes)
    edges = {(node,to) for path in paths for node,to,_ in path if to}
    print(f'OK: {len(scenes)} Szenen mit Neuladen, {len(edges)} Übergänge, '
          f'{len(paths)} vollständige Modellpfade, {len(selected)} vollständige Browserdurchläufe.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', help='Test a supplied deployment URL, including its trailing slash.')
    parser.add_argument('--all-paths', action='store_true', help='Play every complete model path in the browser.')
    parser.add_argument('--workers', type=int, choices=range(1, 9), default=1, help='Parallel browsers (default: 1).')
    args = parser.parse_args()
    if args.url:
        run(args.url, args.all_paths, args.workers)
    else:
        with local_game() as address:
            run(address, args.all_paths, args.workers)
