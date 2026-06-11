# showcase-kiosk

Electron wrapper for the Showcase web app (`https://app.showcase.space`).
Provides a locked, version-pinned Chromium runtime for all NUC display suite sites.

---

## What it does

- Loads `app.showcase.space` in a full-screen, frameless, kiosk-mode window
- Blocks navigation away from the Showcase domain
- Blocks popups and new windows
- No browser UI (no address bar, menus, update prompts)
- Chromium version is pinned to the Electron release — never auto-updates

---

## Requirements

- Node.js 18+
- Windows x64 (build target)

---

## Setup

```bash
npm install
```

---

## Dev (run locally)

```bash
npm start
```

Press `Alt+F4` to close during development. In production the kiosk flag locks this out.

---

## Build (Windows installer)

```bash
npm run build
```

Output: `dist/ShowcaseKiosk Setup 1.0.0.exe`

---

## Deploy to NUCs

1. Build the installer on your Windows build machine
2. Upload `ShowcaseKiosk Setup x.x.x.exe` to S3 (same bucket as NucMonitor)
3. Update `update.ps1` to pull and silently install the new version:

```powershell
# Silent install flag for NSIS one-click installer
Start-Process -FilePath "ShowcaseKiosk Setup x.x.x.exe" -ArgumentList "/S" -Wait
```

---

## Versioning

Bump `version` in `package.json` for each release.
Follow the same staged rollout pattern as NucMonitor versioning.

---

## Icon

Place a `build/icon.ico` file in the repo before building.
Recommended size: 256x256.

---

## Future

- Auto-launch on Windows startup (Task Scheduler or registry run key via `update.ps1`)
- Offline fallback screen if `app.showcase.space` is unreachable
- Hardware event bridge via `preload.js` (e.g. floorplate input -> web app)
