import { configRead, configChangeEmitter } from "../config.js";

const SELECTORS = {
    PLAYER: '.html5-video-player',
};

const EVENTS = {
    YT_STATE_CHANGE: 'onStateChange',
    CONFIG_CHANGE: 'configChange',
};

const CONFIG_KEYS = {
    QUALITY: 'preferredVideoQuality',
};

class PreferredQualityHandler {
    #player = null;
    #attachTimeout = null;
    #lastVideoId = null;
    #hasAppliedQuality = false;
    #retryTimer = null;
    #attempts = 0;

    constructor() {
        this.init();
    }

    init() {
        this.#pollForPlayer();
        this.#setupConfigListener();
    }

    #pollForPlayer() {
        clearTimeout(this.#attachTimeout);

        const playerElement = document.querySelector(SELECTORS.PLAYER);

        if (!playerElement) {
            this.#attachTimeout = setTimeout(() => this.#pollForPlayer(), 100);
            return;
        }

        this.#player = playerElement;

        this.#player.addEventListener(EVENTS.YT_STATE_CHANGE, this.#handleStateChange);

        this.#handleStateChange();
    }

    #setupConfigListener() {
        configChangeEmitter.addEventListener(EVENTS.CONFIG_CHANGE, (ev) => {
            if (ev.detail?.key === CONFIG_KEYS.QUALITY) {
                this.#reset();
                this.#handleStateChange();
            }
        });
    }

    #reset() {
        clearTimeout(this.#retryTimer);
        this.#attempts = 0;
        this.#hasAppliedQuality = false;
    }

    #handleStateChange = () => {
        if (!this.#player) return;
        const videoId = this.#player.getVideoData?.()?.video_id;
        if (videoId !== this.#lastVideoId) {
            this.#lastVideoId = videoId;
            this.#reset();
        }

        const preference = configRead(CONFIG_KEYS.QUALITY);
        if (!videoId || this.#hasAppliedQuality || !preference || preference === 'auto' ||
            !this.#player.getPlayerStateObject?.()?.isPlaying) return;

        try {
            if (Object.values(this.#player.getVideoStats?.() || {}).includes('shortspage')) return;
            const quality = chooseQuality(this.#player.getAvailableQualityData?.(), preference);
            clearTimeout(this.#retryTimer);
            if (!quality) {
                if (++this.#attempts < 6) {
                    this.#retryTimer = setTimeout(this.#handleStateChange, 250);
                } else {
                    this.#hasAppliedQuality = true; // Leave adaptive playback in control.
                }
                return;
            }

            // Mark before calling the player. It can synchronously emit state changes.
            this.#hasAppliedQuality = true;
            this.#player.setPlaybackQualityRange(quality, quality);
        } catch (e) {
            console.warn('[PreferredQuality] Failed to apply quality:', e);
        }
    };
}

export function chooseQuality(qualities, preference) {
    const target = parseInt(preference, 10);
    if (!target || !Array.isArray(qualities)) return;
    let best;
    let height = 0;
    for (const option of qualities) {
        const value = parseInt(option?.qualityLabel, 10);
        if (!option?.quality || !(value > 0)) continue;
        if (value === target) return option.quality;
        // Prefer a lower stream. Use the smallest higher one only if all exceed the target.
        if (!best || (height > target ? value < height : value < target && value > height)) {
            best = option.quality;
            height = value;
        }
    }
    return best;
}

window.preferredVideoQualityHandler = new PreferredQualityHandler();
