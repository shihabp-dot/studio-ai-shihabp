# Public Spare Parts Br.1

Website for **Public Spare Parts Branch 1** (`الجمهور لقطع الغيار`), featuring:
- Animated background slideshow using real shop photos
- Crimson red theme with shimmer title animation
- Interactive, mobile-friendly **Contact Sales Team** slide carousel with photos (and blank frames for staff without photos), direct Call, WhatsApp, Copy, Email, and Website links
- Filterable & searchable catalog for Toyota, Nissan, Mitsubishi, and Korean spare parts (Engine parts, Engine Oil, Coolant, Brake Pads, Shock Absorbers, Batteries)
- Background music player with Play/Pause toggle
- Google Maps shop location link & photo gallery

## Upload to GitHub

1. Create a new repository on [GitHub](https://github.com/new) (for example: `public-spare-parts-br1`).
2. Extract or copy this project folder to your computer.
3. Open a terminal inside the project folder and run:

```bash
git init
git add .
git commit -m "Initial upload: Public Spare Parts Br.1 website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/public-spare-parts-br1.git
git push -u origin main
```

## Run Locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

This project uses `base: './'` in `vite.config.ts`, so static builds work smoothly on GitHub Pages without broken images or audio.

```bash
npm run build
```

Upload the generated `dist/` folder to GitHub Pages (or use the GitHub Actions Vite deployment workflow in your repository's **Settings → Pages → Build and deployment → GitHub Actions**).
