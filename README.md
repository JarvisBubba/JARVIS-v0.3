# J.A.R.V.I.S. — Stark Terminal v0.3

A Stark Industries–style AI terminal that runs entirely in the browser.
Live HUD, voice commands, a real-time global comms channel, and an AI uplink
that is **optional** — the terminal works 100% with no API key.

🔗 **Live site:** https://jarvisbubba.github.io/JARVIS-v0.3/

---

## 📸 Screenshots

| Main HUD | Access Terminal |
|:---:|:---:|
| ![HUD](screenshots/hud.png) | ![Access](screenshots/access.png) |

| Comms Channel | Targeting Mode |
|:---:|:---:|
| ![Chat](screenshots/chat.png) | ![Targeting](screenshots/targeting.png) |

> *Upload the four preview images into a `screenshots/` folder in this repo
> (Add file → Upload files). If you skip this, just delete the tables above.*

---

## ⚡ Features

- **Access Terminal** — sign-in gate with request / pending / denied flow
- **Admin Dashboard** — hidden panel to set access mode (Everyone / Restricted) and approve users
- **Live HUD** — UTC clock, core output, proximity scan, environment, uplink array
- **Command Console** — type commands or speak them with the 🎤 mic
- **LOCAL Brain** — fully functional with **no API key**, in 4 personality matrices:
  `Butler` · `Snark` · `Pirate` · `Hype`
- **Optional Gemini Uplink** — paste a free key in ⚙ SETTINGS for full AI answers
- **Targeting Mode** — press `T` (or ◎) to flip the HUD into red-alert with a live reticle
- **Comms Channel** (`chat.html`) — real-time multi-user chat over public MQTT with
  channels, callsigns, message pings, and automatic broker failover
- **100% client-side** — no backend, no build step; deploys free on GitHub Pages

---

## 🚀 Deploy your own (5 minutes)

1. Create a **public** repository on GitHub.
2. Upload `index.html` and `chat.html` at the repo **root**
   (the main file must be named exactly `index.html`).
3. Go to **Settings → Pages** → Source: *Deploy from a branch* →
   Branch: `main` → Folder: `/ (root)` → **Save**.
4. Open `https://YOUR-USERNAME.github.io/REPO-NAME/` and hard-refresh (`Ctrl + Shift + R`).

---

## 🎮 Controls

| Input | Action |
|---|---|
| `help` | List console commands |
| `status` / `scan` | System reports |
| `target` or key `T` | Toggle targeting mode |
| `clear` | Wipe the console feed |
| `settings` | Open the settings matrix |
|  | Voice input (needs HTTPS — GitHub Pages provides it) |
| `↑ ↑ ↓ ↓ ← → ← → B A` | **Konami code → opens the Admin Dashboard** |

---

## 🔑 Optional Gemini Uplink

The terminal boots in **LOCAL mode** and works fine without any key.
For real AI answers: **⚙ SETTINGS → paste a free key from
[aistudio.google.com](https://aistudio.google.com) → SAVE.**
The key is stored only in your browser's `localStorage` — never in the code.

---

## ⚠️ Security note

The comms channel rides on **public** MQTT brokers. Anyone who knows a channel
name can read it. Never transmit secrets, passwords, or API keys through chat.

---

## 🗂️ Files

- `index.html` — main HUD, access gate, settings, local brain, optional Gemini uplink
- `chat.html` — comms channel (live MQTT relay)
- `screenshots/` — *(optional)* preview images for this README

---

## 🧬 v0.3 Changelog

- API key now **optional** — LOCAL brain fallback with personality-flavored replies
- 4-personality matrix (Butler / Snark / Pirate / Hype)
- Real-time comms channel with broker failover, sound pings & voice input
- Targeting hotkey + full red-alert overlay
- Live UTC clock & simulated telemetry
- Admin dashboard unlocked via Konami code

---

*Stark Industries © 2024 — "Just A Rather Very Intelligent System"*
