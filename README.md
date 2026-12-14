# Arun Babu's portfolio

A responsive React portfolio built with Vite. The opening studio scene has interactive project, about, and contact panels, plus motion that adapts to reduced motion preferences. Career details and project summaries live in [src/data.js](src/data.js), while the resume download is served from [public/Arun-Resume.pdf](public/Arun-Resume.pdf).

## Run locally

```bash
npm install
npm run dev
```

## Check and build

```bash
npm run lint
npm run build
```

The production site is generated in `dist/`.

## Update content

- Edit `src/data.js` for the name, work history, projects, skills, education, and contact links.
- Replace `public/Arun-Resume.pdf` when the resume changes.
- Replace `public/studio-scene.webp` to change the illustrated opening scene.
- Update the page title and social description in `index.html` if the role or positioning changes.
