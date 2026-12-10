# YouthCare homepage

A static, single-page React site (Vite + TypeScript + CSS Modules). Links go to the matching pages on [youthcare.org](https://youthcare.org/).

## Develop

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the build
```

## Where things are

- `src/links.ts`: every link on the page
- `src/styles/global.css`: colors, fonts and the 1136px content width
- `src/components/Hero.tsx` and `Locations.tsx`: carousel slides, including the placeholders to replace
- `src/components/`: one component and stylesheet per page section

## Deploy to GitHub Pages

In the repository, set **Settings > Pages > Build and deployment > Source** to **GitHub Actions**. Every push to `main` then builds and publishes the site (`.github/workflows/deploy.yml`).
