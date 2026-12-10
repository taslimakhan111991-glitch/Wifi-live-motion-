# WiFi DensePose AI

A responsive research dashboard starter for consent-based Wi-Fi CSI sensing experiments.

## Included
- React + TypeScript + Vite frontend
- Responsive overview, monitoring, analytics, history, sensor and settings views
- Explicit consent gate before starting a demo monitoring session
- Clearly labelled simulated data (no real CSI hardware is connected)
- Netlify build configuration and SPA redirect

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to Netlify
1. Create a new, empty GitHub repository.
2. Upload/push the contents of this project to the repository root.
3. In Netlify choose **Add new site → Import an existing project**.
4. Connect GitHub and select this repository.
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Deploy.

`netlify.toml` already contains the build and redirect settings.

## Important hardware note
This repository is a frontend demo. It does not collect Wi-Fi CSI and does not detect real people. Values and skeleton-style illustration are simulated UI examples. Real sensing requires compatible CSI hardware, supported firmware, a documented data interface, validated research models, and a separately deployed secure backend. Do not describe demo data as real measurements.

## Suggested next integration
Implement a separately hosted FastAPI service with authenticated device registration and WebSocket streaming. Add a hardware adapter only after verifying the exact chipset, firmware, SDK and legal requirements. Keep consent visible and require explicit permission for every monitoring session.
