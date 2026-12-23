<div align="center">

<img src="icons/icon-128.png" width="96" height="96" alt="Pollux Palette Icon" />

# ✨ Pollux Palette

**🎨 Gemini Material You Theme** — standalone WebExtension for **Firefox Desktop & Mobile** that brings dynamic **Material You (Monet)** theming and cohesive **Material 3** styling to [Gemini Web](https://gemini.google.com/) and the embedded One Google Account widget (`ogs.google.com`).

[![Get the Add-on](https://img.shields.io/badge/Firefox%20Add--ons-Get%20Pollux%20Palette-FF7139?style=for-the-badge&logo=firefox-browser&logoColor=white)](https://addons.mozilla.org/en-US/firefox/addon/pollux-palette/)

[![Version](https://img.shields.io/badge/version-v1.0.0-814F70?style=flat-square)](https://addons.mozilla.org/en-US/firefox/addon/pollux-palette/)
[![Firefox Desktop](https://img.shields.io/badge/Firefox-140%2B-FF7139?style=flat-square&logo=firefox&logoColor=white)](https://addons.mozilla.org/en-US/firefox/addon/pollux-palette/)
[![Firefox Android](https://img.shields.io/badge/Firefox%20Android-142%2B-FF7139?style=flat-square&logo=android&logoColor=white)](https://addons.mozilla.org/en-US/firefox/addon/pollux-palette/)
[![License: Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-2E6C4C?style=flat-square)](LICENSE)
[![Telemetry: Zero](https://img.shields.io/badge/telemetry-none-006495?style=flat-square)](amo-metadata.json)
[![Engine: Vanilla JS](https://img.shields.io/badge/engine-Zero%20Deps%20JS-6750A4?style=flat-square&logo=javascript&logoColor=white)](material-color.js)

[✨ Features](#-features) • [🎨 Schemes & Presets](#-schemes--presets) • [🔧 Tuning & Modes](#-tuning--modes) • [🦊 Installation](#-installation) • [📦 Build](#-build) • [🔒 Privacy](#-privacy--permissions)

</div>

---

## ✨ Features

- 🧠 **Zero-Dependency Color Engine (`material-color.js`)** — Pure Vanilla JS `sRGB` / `CIE XYZ` / `CIE L*a*b*` tonal palette generator running 100% locally with zero network requests.
- 🕰️ **Monet Eras (`2021` & `2026*`)**:
  - `Monet 2021` *(AOSP)* — Follows documented Android 12 `ColorScheme.kt` chroma ratios.
  - `Monet 2026*` *(Approx.)* — Cleanroom algorithmic approximation inspired by Material 3 Expressive higher vibrancy *(see [Disclaimer](#-disclaimer))*.
- 🌓 **Light, Dark & 🌑 AMOLED Pure Black (`#000000`)** — Toggle Light/Dark live, drop dark surfaces to true `#000000` OLED black (`surface`, `surfaceDim`, `surfaceContainerLowest`), or sync directly with your active **Firefox / Pywalfox** theme.
- 🎡 **Color Wheel, Curated Presets & `+` Custom Chips** — Fine-tune seed color + brightness (`HEX` input supported), or click `+` to pin the `Active Seed` as a persistent custom preset (with remove `×` and responsive 1/2-column grid parity).
- 🖼️ **Wallpaper Color Picker (`popup/picker.html`)** — Drop or paste any image to extract its dominant seed color and apply the generated Monet palette immediately.
- ⚙️ **In-Popup Material 3 Settings & Tuning** — Live sliders + preset chips for **Contrast Level**, **Vibrancy**, and **Surface Tint**, plus header reset, **Text Edit Mode**, and **6-language UI**.
- ⚡ **Zero FOUC + Power Switch** — Injects dynamically via `document.adoptedStyleSheets` at `document_start`, with an instant popup header power toggle that reloads open `gemini.google.com` tabs cleanly.
- 🧩 **Full Surface Coverage** — Covers main chat, React/StyleX islands (`/library`, `/import`, Search Chats modal), blockquotes, code blocks, snackbars, menus, tooltips, dialogs, mobile/compact viewports, and the `ogs.google.com` Google Account widget (`color-scheme` synced).

---

## 🎨 Schemes & Presets

<details open>
<summary>🌈 <b>8 Dynamic Color Schemes</b> (7 Material 3 Monet schemes + Direct linear mode)</summary>

| Scheme | ID | Character |
| :--- | :--- | :--- |
| 🎯 **Tonal Spot** | `tonal_spot` | Balanced classic Material You — tinted surfaces + calm primary accent |
| 🌈 **Rainbow** | `rainbow` | Multi-hue expressive accents paired with clean neutral surfaces |
| ⚡ **Vibrant** | `vibrant` | Higher chroma across primary, secondary, and tertiary roles |
| 🎭 **Expressive** | `expressive` | Bold shifted accent hues with richer dynamic contrast |
| 🪨 **Neutral** | `neutral` | Soft low-chroma palette with understated warm/cool tinting |
| 🎨 **Fidelity** | `fidelity` | Stays tight to your chosen seed color hue and chroma |
| 🖤 **Monochrome** | `monochrome` | Pure achromatic grayscale Material 3 tokens |
| 📐 **Direct** | `direct` | Non-Monet linear RGB tint/shade scale derived straight from the seed color |

</details>

<details open>
<summary>🌸 <b>8 Built-in Seed Presets</b> (+ unlimited persistent <code>+</code> custom seeds)</summary>

| 🌸 Sakura | 💜 Lavender | 🌿 Emerald | 🌊 Ocean | 🟠 Amber | 🫐 Berry | ❄️ Nord | 🔷 Slate |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `#814F70` | `#6750A4` | `#2E6C4C` | `#006495` | `#8C5000` | `#984061` | `#5E81AC` | `#3B5998` |

</details>

---

## 🔧 Tuning & Modes

| Setting | Control | Range / Options |
| :--- | :--- | :--- |
| 🌗 **AMOLED Black** | Switch | Pure `#000000` OLED surface override in Dark Mode |
| 🌐 **Language** | Dropdown | `English` (`EN`), `Українська` (`UA`), `Русский` (`RU`), `Deutsch` (`DE`), `日本語` (`JA`), `中文 (简体)` (`ZH`) |
| 🕰️ **Monet Era** | Segmented Pill | `2021` (AOSP) · `2026*` (Approx.) |
| ✏️ **Text Edit Mode** | Segmented Pill | `Canon` (unified Monet edit bubble) · `Legacy` (classic wide edit box) |
| ◐ **Contrast Level** | Slider + Chips | `-0.5` .. `+1.0` (`Soft`, `Standard`, `Medium`, `High`) |
| 🎨 **Vibrancy** | Slider + Chips | `0.0×` .. `2.0×` (`Muted`, `Standard`, `Vivid`, `Max`) |
| 💧 **Surface Tint** | Slider + Chips | `0.0×` .. `3.0×` (`Clean`, `Standard`, `Rich`, `Deep`) |

---

## 🦊 Installation

### 🌐 Official Install — Mozilla Add-ons *(Recommended)*

Pollux Palette is officially published on **Mozilla Add-ons (AMO)** for both **Firefox Desktop (140+)** and **Firefox for Android (142+)** with automatic updates:

➡️ **[Install Pollux Palette from Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/pollux-palette/)**

1. Open the official [Pollux Palette AMO page](https://addons.mozilla.org/en-US/firefox/addon/pollux-palette/) in Firefox (Desktop or Android).
2. Click **"Add to Firefox"**.
3. Open [gemini.google.com](https://gemini.google.com/) and click the **Pollux Palette** icon in your toolbar (or Extensions menu on Android) to customize your theme.

<details>
<summary>🛠️ <b>Manual, Self-Signed & Development Installation</b></summary>

#### 🚀 Self-Signed `.xpi` (Custom Builds on Release Firefox)
1. Build the clean release bundle:
   ```bash
   python3 build.py
   ```
2. Submit `dist/pollux-palette-1.0.0-amo.zip` to Mozilla Add-ons using the **Unlisted ("On your own")** channel — either:
   - **🌐 Web upload:** open [Mozilla Add-ons Developer Hub](https://addons.mozilla.org/developers/addon/submit/distribution), choose **"On your own"**, upload `dist/pollux-palette-1.0.0-amo.zip`, and download the signed `.xpi`.
   - **⌨️ CLI signing:** create API keys at [AMO API Keys](https://addons.mozilla.org/developers/addon/api/key/) and run:
     ```bash
     AMO_JWT_ISSUER="your-issuer" AMO_JWT_SECRET="your-secret" python3 build.py --sign
     ```
     Signed `.xpi` packages are saved to `dist/signed/`.
3. In Firefox, open `about:addons` ➡️ click the gear icon ⚙️ ➡️ **"Install Add-on From File..."** ➡️ select your signed `.xpi`.

#### 🧪 Unsigned Direct Install (Firefox ESR / Developer Edition / Nightly / LibreWolf)
1. Open `about:config` and set `xpinstall.signatures.required` to `false`.
2. Open `about:addons` ➡️ click the gear icon ⚙️ ➡️ **"Install Add-on From File..."** ➡️ select `dist/pollux-palette-1.0.0-unsigned.xpi`.

#### 🧰 Temporary Install (Development / Testing)
- **🖥️ Firefox Desktop:** Open `about:debugging#/runtime/this-firefox` ➡️ **"Load Temporary Add-on..."** ➡️ pick `manifest.json` (or `dist/pollux-palette-1.0.0-unsigned.xpi`).
- **📱 Firefox Android (Nightly / Beta):** Enable Debug mode in Firefox Settings (tap the Firefox logo 5 times) and install via Custom Add-on Collection or USB `about:debugging`.

</details>

---

## 📦 Build

📦 Package unsigned `.xpi` and AMO upload `.zip` into `dist/`:
```bash
python3 build.py
```

🔍 Package and validate strictly clean release files with `web-ext lint`:
```bash
python3 build.py --lint
```

### 📁 Generated Artifacts & Repo Layout

- `dist/pollux-palette-1.0.0-unsigned.xpi` — standalone unsigned `.xpi` (ESR / Developer Edition / Nightly / LibreWolf / debugging).
- `dist/pollux-palette-1.0.0-amo.zip` — strictly allowlisted archive (runtime files + `LICENSE` + `NOTICE`) for AMO Unlisted or Listed submission.
- `dist/gemini-monet.xpi`, `dist/gemini-monet.zip` — compatibility aliases matching legacy filenames.

<details>
<summary>🗂️ <b>Repository Layout & Documentation</b></summary>

```text
pollux-palette/
├── manifest.json                 # WebExtension MV2 manifest (Gecko 140+ / Android 142+)
├── material-color.js             # Zero-deps Monet 2021/2026 & CIE L*a*b* color engine
├── theme-map.json                # Mapping between Material 3 tokens & Gemini/Lumi CSS vars
├── background.js                 # Tab broadcast helpers, Pywalfox sync, lifecycle IPC
├── content.js                    # Early adoptedStyleSheets injection & OGS/iframe sync
├── inject.css                    # Scoped @scope M3 surface & component styling
├── popup/                        # M3 popup UI, Settings, 6-lang i18n, Wallpaper Picker
├── icons/                        # Extension icons (16 / 32 / 48 / 128 / 512 px)
├── build.py                      # Reproducible packager + web-ext lint / sign wrapper
├── amo-metadata.json             # Listed AMO store copy & reviewer rationale
├── PUBLISHING_AMO.md             # Pre-flight AMO Listed checklist
├── GEMINI_MONET_ARCHITECTURE.md  # Deep technical notes & architecture
├── LICENSE                       # Apache License 2.0
└── NOTICE                        # Third-party attribution
```

For public AMO Listed submission instructions and store metadata, see [PUBLISHING_AMO.md](PUBLISHING_AMO.md) and [amo-metadata.json](amo-metadata.json).

</details>

---

## 🔒 Privacy & Permissions

Pollux Palette collects **zero telemetry, zero analytics, and makes zero external network requests** (`data_collection_permissions.required = ["none"]`). All preferences live locally in `browser.storage.local`.

| Permission | Why it's needed |
| :--- | :--- |
| `storage` | Persists your active seed, scheme, Monet era, sliders, AMOLED mode, language, edit mode, custom presets, and power state locally |
| `theme` | Optional read/listen via `browser.theme` for Firefox / Pywalfox active desktop accent sync |
| `https://gemini.google.com/*` | Injects Material You styles & queries/updates open Gemini tabs (without requesting broad `"tabs"`) |
| `https://ogs.google.com/*` | Themes the embedded One Google Account widget (`all_frames: true`) cleanly alongside Gemini |

---

## 📜 License & Attribution

Licensed under the **[Apache License 2.0](LICENSE)**. See [NOTICE](NOTICE) for full third-party attribution.

- 🎯 **UI Icons:** Vector SVG `<path>` icons in the popup and wallpaper picker use **Google Material Symbols Rounded** (`google/material-design-icons`, Apache License 2.0).
- 🧪 **Color Constants:** `Monet 2021` references public tonal chroma constants from the **Android Open Source Project (AOSP)** (`ColorScheme.kt`, Apache License 2.0).

---

## 📌 Disclaimer

- **Unofficial Project:** Pollux Palette is an independent, unofficial extension and is **not** affiliated with, endorsed by, or sponsored by Google LLC. "Google", "Gemini", "Material You", and "Material Design" are trademarks or service marks of Google LLC.
- **"Monet 2026" Mode:** Google has not published an official algorithm under the name "Monet 2026". This option is an independent algorithmic approximation inspired by Material 3 Expressive dynamic color concepts and is explicitly labeled as an approximation both in source code and UI.
- **Zero Google Proprietary Assets:** No proprietary Google stylesheets, scripts, or copyrighted images are bundled inside this extension.
