import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate as flush } from 'node:timers/promises';

globalThis.window = Object.assign(new EventTarget(), { localStorage: { 'ytaf-configuration': '{}' } });
const { configWrite } = await import('../config.js');
const { default: install, brandVideoCards, withBrandedResponses } = await import('./dearrow.js');

const id = n => String(n).padStart(11, '0');
const image = n => 'https://i.ytimg.com/vi/' + id(n) + '/default.jpg';
const tile = n => ({ tileRenderer: {
    contentId: id(n),
    header: { tileHeaderRenderer: { thumbnail: { thumbnails: [{ url: image(n) }] } } },
    metadata: { tileMetadataRenderer: { title: { simpleText: 'Standard' } } }
} });
const title = tile => tile.tileRenderer.metadata.tileMetadataRenderer.title.simpleText;
const result = { ok: true, json: async () => ({ titles: [{ votes: 1, title: 'Alternative' }] }) };

test('only preloads the first batch of identifiable shelf cards and reuses cached results', async () => {
    const calls = [];
    globalThis.fetch = async url => { calls.push(url); return result; };
    const source = () => ({ items: Array.from({ length: 48 }, (_, n) => tile(n)) });
    for (let run = 0; run < 2; run++) {
        const response = source();
        await brandVideoCards(response, false, 2500, true);
        assert.equal(title(response.items[0]), 'Alternative');
        assert.equal(title(response.items[12]), 'Standard');
        assert.equal(calls.length, 12);
    }
});

test('expired responses release only unshared queued lookups without late mutations', async () => {
    const pending = [];
    globalThis.fetch = () => new Promise(resolve => pending.push(resolve));
    const items = Array.from({ length: 24 }, (_, n) => tile(100 + n));
    const early = brandVideoCards({ items }, false, 15);
    const shared = tile(123);
    const later = brandVideoCards({ items: [shared] });
    await early;
    assert.equal(pending.length, 12);
    pending.splice(0).forEach(resolve => resolve(result));
    await flush();
    assert.equal(pending.length, 1);
    pending[0](result);
    await later;
    assert.equal(title(shared), 'Alternative');
    assert.ok(items.every(item => title(item) === 'Standard'));
});

test('an owner confirmation consuming the entire budget never adds a second wait', async t => {
    t.mock.timers.enable({ apis: ['Date', 'setTimeout'] });
    configWrite('blockedChannels', [{ name: 'Owner', id: 'UC' + 'a'.repeat(22) }]);
    const item = tile(200);
    item.tileRenderer.onSelectCommand = { watchEndpoint: { videoId: id(200) } };
    item.tileRenderer.metadata.tileMetadataRenderer.lines = [{ lineRenderer: { items: [
        { lineItemRenderer: { text: { simpleText: 'Owner' } } }
    ] } }];
    let calls = 0;
    globalThis.fetch = async () => { calls++; return result; };
    class Observable { constructor(subscribe) { this.subscribe = subscribe; } }
    const source = new Observable(s => s.next({ responseContext: {}, contents: [item] }));
    let response;
    withBrandedResponses(source, false, () => new Promise(() => {}), true)
        .subscribe({ next: value => { response = value; } });
    await flush();
    assert.equal(response, undefined);
    t.mock.timers.tick(2500);
    await flush();
    assert.equal(response.contents[0], item);
    assert.equal(calls, 0);
    configWrite('blockedChannels', []);
});

test('late results reach visible cards, recycled nodes stay correct and disabling restores originals', async () => {
    let reads = 0;
    let frames = [];
    const render = () => frames.splice(0).forEach(f => f());
    const text = { textContent: 'Original' };
    const img = { style: { backgroundImage: 'url(' + image(300) + ')' } };
    const card = {
        matches: () => true,
        getBoundingClientRect() { reads++; return { top: 0, bottom: 100, left: 0, right: 100, height: 100 }; },
        querySelector: s => s.includes('time-status') ? { textContent: '2:34' } : s.includes('details') ? img : text,
        toggleAttribute() {}, removeAttribute() {}
    };
    globalThis.document = { querySelectorAll: () => [card] };
    Object.assign(globalThis, { innerHeight: 1080, innerWidth: 1920, requestAnimationFrame: f => frames.push(f),
        MutationObserver: class { observe() {} }, Image: class { set src(url) { this.onload(); } } });
    window._yttv = { tv: { mappings: {}, get: () => ({ fetch() {} }) } };
    let release;
    globalThis.fetch = () => new Promise(resolve => { release = resolve; });
    install();
    render();
    const old = release;
    img.style.backgroundImage = 'url(' + image(301) + ')';
    text.textContent = 'New';
    window.dispatchEvent(new Event('scroll'));
    render();
    old(result);
    await flush();
    render();
    assert.equal(text.textContent, 'New');
    release({ ok: true, json: async () => ({ titles: [{ title: 'Better', votes: 1 }],
        thumbnails: [{ timestamp: 5, votes: 2 }] }) });
    await flush();
    render();
    await flush();
    render();
    assert.equal(text.textContent, 'Better');
    assert.match(img.style.backgroundImage, /dearrow-thumb/);
    configWrite('enableDeArrow', false);
    render();
    assert.equal(text.textContent, 'New');
    assert.equal(img.style.backgroundImage, 'url(' + image(301) + ')');
    reads = 0;
    window.dispatchEvent(new Event('keydown'));
    render();
    assert.equal(reads, 0);
});
