import assert from 'node:assert/strict';
import test from 'node:test';

globalThis.window = { localStorage: { 'ytaf-configuration': '{}' } };
const { configWrite } = await import('../config.js');

test('quality waits for the stream list and respects Auto, Shorts and manual changes', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    let video = 'a', formats = [], short = false;
    const calls = [];
    const player = Object.assign(new EventTarget(), {
        getVideoData: () => ({ video_id: video }),
        getPlayerStateObject: () => ({ isPlaying: true }),
        getVideoStats: () => ({ type: short ? 'shortspage' : 'video' }),
        getAvailableQualityData: () => formats,
        setPlaybackQualityRange: (...range) => calls.push(range)
    });
    globalThis.document = { querySelector: () => player };
    const { chooseQuality } = await import('./preferredVideoQuality.js');
    assert.equal(calls.length, 0);
    configWrite('preferredVideoQuality', '720p');
    assert.equal(calls.length, 0);
    formats = [{ quality: 'hd1080', qualityLabel: '1080p60' }, { quality: 'large', qualityLabel: '480p' }];
    t.mock.timers.tick(250);
    assert.deepEqual(calls, [['large', 'large']]);
    formats.push({ quality: 'hd720', qualityLabel: '720p' });
    const advance = () => player.dispatchEvent(new Event('onStateChange'));
    advance();
    assert.equal(calls.length, 1);
    video = 'b';
    advance();
    assert.deepEqual(calls[1], ['hd720', 'hd720']);
    assert.equal(chooseQuality(formats, '360p'), 'large');
    assert.equal(chooseQuality(formats, '2160p'), 'hd1080');
    video = 'c';
    short = true;
    advance();
    assert.equal(calls.length, 2);
    configWrite('preferredVideoQuality', 'auto');
    short = false;
    advance();
    assert.equal(calls.length, 2);
});

test('clock owns one timer, updates on settings changes and stops completely when hidden', async t => {
    t.mock.timers.enable({ apis: ['Date', 'setTimeout'] });
    let clock, label, queries = 0;
    globalThis.document = {
        getElementById: () => clock,
        body: { appendChild: node => { clock = node; } },
        createElement: () => ({ style: {}, appendChild(node) { label = node; }, remove() { clock = null; } }),
        querySelector: () => { queries++; return null; }
    };
    await import('../ui/clock.js');
    configWrite('clockHideWhenVideoPlaying', true);
    for (let cycle = 0; cycle < 5; cycle++) {
        configWrite('enableClock', true);
        configWrite('enableClock', false);
    }
    queries = 0;
    t.mock.timers.tick(1000);
    assert.equal(queries, 0);
    assert.equal(clock, null);
    configWrite('enableClock', true);
    configWrite('clockShowSeconds', true);
    assert.match(label.textContent, /:\d\d:01$/);
    queries = 0;
    t.mock.timers.tick(1000);
    assert.equal(queries, 1);
    assert.match(label.textContent, /:\d\d:02$/);
    configWrite('enableClock', false);
});
