# E-Fest Group — Energy to Fuels Electrosynthesis

Research group website for **Dr. Arun Prakash P** (Research Assistant Professor, Dept. of Chemistry, SRMIST).

An immersive single-page experience covering the group's work on mass transfer at the solid–liquid–gas interface, alkali-stable anion exchange membranes (AEM), and high-performance energy materials for clean power, hydrogen, oxygen, and eco-friendly fuels.

## Highlights

- **Interactive 3D hero** (Three.js) — a glowing electrocatalyst nanoparticle with electron orbit rings and drifting H₂O / H₂ / OH⁻ molecules; drag to rotate, pointer parallax throughout
- **Live interface simulation** — liquid electrolyte ripples, a pulsing nanoparticle lattice with toggleable active sites, and gas-evolution bubbles (play/pause + ion-flux controls)
- **AEM water electrolyzer simulation** — animated silver cathode (H₂), copper anode (O₂), gold membrane with OH⁻ transport, live voltage / current-density readouts driven by a cell-voltage slider
- **Research pillars bento**, team grid, selected publications, and a contact form that opens a pre-filled email to `arunprap1@srmist.edu.in`
- Lenis momentum scrolling, masked line-by-line reveals, editorial marquee, framer-motion micro-interactions

## Stack

React 19 (CRA + craco) · Tailwind CSS · Three.js · Framer Motion · Lenis · react-fast-marquee · Sonner

## Run locally

```bash
cd frontend
yarn install
yarn start
```

## Build

```bash
cd frontend
yarn build   # outputs to frontend/build
```

## Deployment

Deploys automatically to **GitHub Pages** via GitHub Actions on every push to `main` (see `.github/workflows/deploy.yml`).

## Contact

- Email: [arunprap1@srmist.edu.in](mailto:arunprap1@srmist.edu.in)
- Google Scholar: [profile](https://scholar.google.com/citations?hl=en&user=YWFlHL8AAAAJ)
- LinkedIn: [Dr. Arun Prakash Periasamy](https://www.linkedin.com/in/arun-prakash-periasamy-10a32985/)
