<p align="center"><img src="./assets/mytube-mark.svg" width="112" alt="MyTube logo"></p>
<h1 align="center">MyTube</h1>
<p align="center"><a href="https://github.com/llqw0dni/MyTube/releases" title="APK downloads across all public releases, including repeat downloads"><img src="https://raw.githubusercontent.com/llqw0dni/MyTube/download-count/downloads.svg" width="190" height="26" alt="Total MyTube APK downloads" referrerpolicy="no-referrer"></a></p>
<p align="center"><strong>YouTube on your terms.</strong></p>
<p align="center"><a href="https://llqw0dni.github.io/MyTube/">Website</a> · <a href="https://github.com/llqw0dni/MyTube/releases/latest/download/WeTube-arm64.apk">Download APK</a> · <a href="./CHANGELOG.md">Changelog</a> · <a href="./ROADMAP.md">Roadmap</a> · <a href="https://github.com/llqw0dni/MyTube/issues">Issues</a></p>

MyTube is an independently developed, community-oriented Android TV project based on TizenTube Cobalt. It aims to bring uninterrupted viewing, advanced customization, content controls, privacy and quality-of-life improvements to the familiar YouTube TV interface.

MyTube is free and developed independently of YouTube. For a comparison of the interface approaches taken by MyTube, SmartTube and TizenTube Cobalt, see the [website FAQ](https://llqw0dni.github.io/MyTube/#faq).

MyTube 2.0.20 brings the new name to Android TV. Look for the YouTube logo with a subtle multicolour border on the app shelf. ARM64 is stable and ARMv7 remains beta.

## Download

[Jump to Family builds for 32-bit and 64-bit TVs](#family-builds)

Standard APKs retain their original filenames for existing download links. All variants keep the same Android package and signing key. If an older build cannot download an update after the repository rename, install the matching signed APK manually over the existing installation. Keep your app data. If Projectivy still shows the old artwork, clear the launcher’s cache in Android TV settings and reopen it.

| Build | Use it when Android reports | Downloads |
| --- | --- | --- |
| **ARM64 — Stable** | `arm64-v8a` | [APK](https://github.com/llqw0dni/MyTube/releases/latest/download/WeTube-arm64.apk) · [SHA-256](https://github.com/llqw0dni/MyTube/releases/latest/download/SHA256SUMS.txt) |
| **ARMv7 — Beta 1** | `armeabi-v7a` without `arm64-v8a` | [APK](https://github.com/llqw0dni/MyTube/releases/download/v2.0.20-armv7-beta.1/WeTube-armv7.apk) · [SHA-256](https://github.com/llqw0dni/MyTube/releases/download/v2.0.20-armv7-beta.1/SHA256SUMS.txt) · [Beta notes](https://github.com/llqw0dni/MyTube/releases/tag/v2.0.20-armv7-beta.1) |

On a computer with authorized ADB access to your TV, run `adb shell getprop ro.product.cpu.abilist` to see the ABIs Android can run. Choose ARM64 Stable if both ARM ABIs are listed. All builds require Android 7.0 (API 24) or later. Initial owner testing confirmed installation and basic operation on the KPN TV+ Box (Sagemcom DIW7022) with 32-bit Android 14. Broader feature testing and other KPN models remain open. ARMv7 has a separate beta update channel for newer base versions. Same-version beta updates require manual installation.

Use your TV’s sideloading flow, or run `adb install -r WeTube-arm64.apk` or `adb install -r WeTube-armv7.apk` for the selected build. Downloader code [`3577273`](https://aftv.news/3577273) serves ARM64 Stable. See [APK verification](./SECURITY.md) for signing information and [privacy documentation](./PRIVACY.md) for what MyTube stores and sends.

### Family builds

**[Download Family ARMv7 · 32-bit beta](https://github.com/llqw0dni/MyTube/releases/download/v2.0.20-armv7-beta.1/MyTube-family-armv7.apk)** for 32-bit Android TV boxes such as the tested KPN DIW7022. The earlier ARMv7 build installed and ran on that box. Testing this Family release on it is still pending.

[Download Family ARM64 · 64-bit](https://github.com/llqw0dni/MyTube/releases/download/v2.0.20/MyTube-family-arm64.apk) for devices that list `arm64-v8a`. Each architecture’s checksum file above covers both variants.

Family builds keep DeArrow titles and thumbnails on and default SponsorBlock, startup update checks and the welcome message to off. Saved preferences override these defaults. Both variants share one installation and signing identity. Manual update checks can install the standard build. To turn off startup checks in either variant, open **MyTube Settings → MyTube Updater → Check for updates on startup**.

## Why I built MyTube

I first subscribed to YouTube Premium around 2020. My biggest frustration was still having to reach for the remote to skip sponsor segments in the middle of videos.

Then I discovered SponsorBlock. I ran a self-hosted setup for a long time, and it worked great for skipping sponsors. The catch was that I couldn’t play Shorts while the SponsorBlock device was connected. I also wanted DeArrow on my TV so I could see community-written titles and thumbnails before deciding what to watch.

TizenTube Cobalt looked like it had almost everything I wanted, including the familiar YouTube TV interface. On my setup, though, I couldn’t get SponsorBlock or DeArrow to work. When YouTube cancelled my Indian Premium subscription and then my Turkish one, I decided it was time to build something myself.

I built MyTube on top of TizenTube Cobalt so my family could pick up the remote and feel right at home. That includes watching on compatible boxes from our TV provider, where I can install the app over ADB. My goal is to give anyone watching YouTube on TV a premium experience with fewer interruptions, clearer choices and more control, all for free.

**Why the name MyTube?** I wanted a more personal name for the app I built for my family. I renamed WeTube to MyTube to avoid confusion with similarly named projects such as WeTrakr. MyTube is independent and has no affiliation with WeTrakr.

## Features

Open **MyTube Settings** in the YouTube TV settings menu.

| Area | Features |
| --- | --- |
| Ads | Toggle ad blocking. |
| SponsorBlock | Automatic or manual segment skipping, per-category controls, skip notifications, highlights, and a whole-video Exclusive Access label. Timed categories cover sponsors, self-promotion, interaction reminders, intros and intermissions, outros and credits, previews and recaps, filler, and off-topic music. |
| DeArrow | Community titles and thumbnails on supported video cards in Home, Search, channel shelves, and the player's Up next shelf. Toggle thumbnails separately or show the red crossed-out DeArrow badge when a video has no available branding. Starting in 2.0.4, the badge sits in the top-right corner. |
| Playback | Preferred video quality and codec, playback speed with configurable increments, a stutter workaround, previous and next buttons, mini player, picture-in-picture where supported, and optional automatic frame-rate matching with a configurable pause on compatible Android 11 and newer devices. Player settings also control related videos, end-screen cards, and the Super Thanks and Ask buttons where available. |
| Video tools | Chapter navigation when available, a playback queue, and QR-code sharing. Long-press a video card for actions such as playing, queuing, saving to a playlist or Watch Later, opening the channel, and adjusting recommendations where those actions are available. |
| Backup & Restore | Export and restore versioned local JSON backups for MyTube settings. Save timestamped backups directly to Downloads and restore them with the TV remote. The system picker is available for other locations. Backups exclude account and session data. |
| Appearance and support | Optional OLED black theme, TV-focused menus, and an optional Support MyTube page with a locally generated Monero QR code. |
| Subtitles | Suppress automatically selected generated captions at playback startup, keep manual subtitle selection, remember caption styling, and expose more subtitle languages. |
| Original audio and titles | Prefer the original audio track and title when reliable metadata is available. Manual audio choices take precedence after playback starts. DeArrow takes priority over an original title when it supplies a replacement. |
| Channel blocking | Block channels locally and manage them in MyTube Settings. Filter video cards where the channel ID can be identified. YouTube’s recommendation feedback remains a separate action. |
| Sidebar and startup | Open the signed-in account’s Watch Later playlist from the configurable sidebar shortcut. Pin channels with their avatars, reorder or hide sidebar items, hide sidebar channels, sort subscriptions alphabetically, choose the startup page, and optionally reload Home on startup. Reopen an older pinned channel to refresh its avatar. |
| TV interface | Hide watched videos on selected pages with a configurable threshold. Control Shorts, video previews, thumbnail quality and focus sizing, layout fixes, the clock, screen dimming, the screen-off playback action, viewing prompts, the paid promotion overlay, profile selection, and welcome or guest sign-in reminders. |
| App updates | Manually check for a new MyTube version or enable startup checks. The Android updater selects the appropriate ARM64 stable or ARMv7 beta channel, with native package and signature checks before installation. |

## MyTube on Android TV

![MyTube Settings in the native YouTube TV interface, showing Ad Block, SponsorBlock, DeArrow and Blocked Channels](./assets/mytube-settings-android-tv.jpg)

[**Try the interactive DeArrow comparison**](https://llqw0dni.github.io/MyTube/#dearrow-comparison) · [See the full screenshot showcase](https://llqw0dni.github.io/MyTube/#screenshots)

| DeArrow off | DeArrow on |
| :---: | :---: |
| ![Three YouTube TV cards with original titles and thumbnails](https://llqw0dni.github.io/MyTube/assets/showcase/search-dearrow-off.webp) | ![The same three cards with community titles and thumbnails](https://llqw0dni.github.io/MyTube/assets/showcase/search-dearrow-on.webp) |

The crossed-out DeArrow logo means no replacement is available for that video. [See the badge on an actual MyTube card](https://llqw0dni.github.io/MyTube/#dearrow-unavailable).

## Compatibility notes

On NVIDIA Shield devices running Android 9 or earlier, use the internal
Mini Player from Playback Settings. Native Android picture-in-picture is
disabled on these devices because it can enter a pinned window without
displaying video.

ARM64 is the stable channel. ARMv7 is a separate beta channel for Android
7.0 or later with `armeabi-v7a`. A community tester confirmed the prior
2.0.14 ARMv7 beta on a device with ABI list `armeabi-v7a,armeabi`.
Initial owner testing on the KPN DIW7022 with 32-bit Android 14 confirmed successful installation and basic operation. Full feature testing remains ongoing. Install the current ARMv7 beta manually over 2.0.14.
Starting with 2.0.15, ARMv7 update checks use the beta channel.
[Community device report](https://github.com/llqw0dni/MyTube/issues/1#issuecomment-7651014895)

Automatic frame-rate switching requires **Android 11 or newer** and compatible display hardware. Android 9 Shield verification covers playback and manual quality selection. Video branding, original-language choices and channel filtering depend on available metadata and supported shelves.

## Roadmap and contributions

See the [public roadmap](./ROADMAP.md) for priorities beyond the current release. Share feature requests and bug reports in [GitHub Issues](https://github.com/llqw0dni/MyTube/issues). Include your MyTube version, TV model, Android version and the steps to reproduce the issue. Please remove any account details from logs and screenshots.

See the [contribution guide](./CONTRIBUTING.md) for reproducible reports and pull requests.

## Source and credits

- MyTube builds on [TizenTube Cobalt](https://github.com/reisxd/TizenTubeCobalt) and [TizenTube](https://github.com/reisxd/TizenTube) by Reis Can (reisxd) and their contributors. The MyTube fork is maintained by [@llqw0dni](https://github.com/llqw0dni).
- The Android client uses [Cobalt](https://github.com/youtube/cobalt) and Chromium. [SponsorBlock](https://sponsor.ajay.app/) and [DeArrow](https://dearrow.ajay.app/) supply community-contributed segment and branding data.
- The crossed-out badge uses the [DeArrow logo](https://dearrow.ajay.app/logo.svg), based on Twemoji by Twitter, Inc. and contributors under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MyTube adds a slash and red background.
- The MyTube modifications are distributed under the [GNU General Public License, version 3](./LICENSE). The app includes upstream attribution and the license in **About and Licenses**.

See the [Android TV build and signing guide](https://github.com/llqw0dni/MyTube/blob/build/wetube/android/README.md) for the corresponding source and pinned Cobalt revision. The [Tizen installation guide](https://github.com/llqw0dni/MyTube/blob/build/wetube/docs/README.md) covers the separate standalone Samsung TV build.

The active source is on the [build/wetube branch](https://github.com/llqw0dni/MyTube/tree/build/wetube).
