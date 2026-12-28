import { configChangeEmitter, configRead } from '../config.js';

let timer;
let label;

function refreshClock() {
    clearTimeout(timer);
    if (!configRead('enableClock')) {
        document.getElementById('wetube-clock')?.remove();
        label = null;
        return;
    }

    if (!label || !document.getElementById('wetube-clock')) {
        const clock = document.createElement('div');
        clock.id = 'wetube-clock';
        Object.assign(clock.style, {
            height: '45rem', width: '80rem', position: 'absolute',
            top: '50%', left: '50%', marginTop: '-22.5rem', marginLeft: '-40rem'
        });
        label = document.createElement('div');
        Object.assign(label.style, {
            position: 'absolute', zIndex: '9999', right: '5%', top: '2%', fontSize: '1.5em'
        });
        clock.appendChild(label);
        document.body.appendChild(clock);
    }

    const now = new Date();
    const twelve = configRead('isClock12HourFormat');
    const seconds = configRead('clockShowSeconds');
    const hideDuringPlayback = configRead('clockHideWhenVideoPlaying');
    const hidden = hideDuringPlayback &&
        document.querySelector('ytlr-watch-default')?.getAttribute('hybridnavfocusable') === 'true';
    const display = hidden ? 'none' : 'block';
    if (label.style.display !== display) label.style.display = display;

    const pad = number => String(number).padStart(2, '0');
    const hour = now.getHours();
    const suffix = twelve ? (hour >= 12 ? ' PM' : ' AM') : '';
    const time = pad(twelve ? hour % 12 || 12 : hour) + ':' + pad(now.getMinutes()) +
        (seconds ? ':' + pad(now.getSeconds()) : '') + suffix;
    if (label.textContent !== time) label.textContent = time;

    // Keep playback visibility responsive, otherwise wake only when the text changes.
    const interval = seconds || hideDuringPlayback ? 1000 : 60000;
    timer = setTimeout(refreshClock, interval - now.getTime() % interval);
}

configChangeEmitter.addEventListener('configChange', ({ detail: { key } }) => {
    if (['enableClock', 'clockShowSeconds', 'isClock12HourFormat', 'clockHideWhenVideoPlaying'].includes(key)) {
        refreshClock();
    }
});
refreshClock();
