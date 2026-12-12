# Application Architecture

## Overview

DataDetectives is a React single-page application built with Vite. It will host interactive data visualizations exploring the impact of artificial intelligence.

The application has a shared layout, homepage, and three interactive visualization pages. Plotly renders charts from committed JSON and chart helpers; the world map consumes a local TopoJSON asset.

## Application structure

```text
src/
├── components/
│   └── layout/
│       ├── Header.jsx
│       ├── Header.css
│       ├── Footer.jsx
│       └── Footer.css
├── charts/
├── data/
├── pages/
│   ├── Home.jsx
│   ├── Visualization01.jsx
│   ├── Visualization02.jsx
│   └── Visualization03.jsx (and page styles)
├── App.jsx
├── main.jsx
└── index.css
```

## Component responsibilities

| Component | Responsibility |
|---|---|
| `main.jsx` | Mounts the React application and imports global CSS |
| `App.jsx` | Composes the shared layout |
| `Header.jsx` | Displays project branding and navigation |
| `Home.jsx` | Contains homepage content and visualization links |
| `Visualization01.jsx` | Comparing categories: AI disclosure, trust and automated activity |
| `Visualization02.jsx` | Time series, distributions and web traffic |
| `Visualization03.jsx` | Interactive world choropleth with period and economy selection |
| `public/maps/world_110m.json` | Local Plotly UN-derived country boundaries |
| `Footer.jsx` | Displays project and university attribution |
| `index.css` | Global styles, typography, and layout rules |
| `Header.css` | Header-specific styles |
| `Footer.css` | Footer-specific styles |

## Component hierarchy

```text
main.jsx
└── App
    ├── Header
    ├── Home / Visualization01 / Visualization02 / Visualization03
    └── Footer
```

## Component description 

### Homepage

The `Home` component implements the introductory page of the website.

It contains:

- A hero section introducing the project.
- An overview describing the project's objectives.
- Cards linking to all three visualization pages.
- A section identifying the DataDetectives team members.

The homepage uses semantic HTML and responsive CSS. Visualization topics, datasets, and navigation are integrated; see the per-chart source reference.

## Styling conventions

- Use Roboto Slab for headings.
- Use Fira Sans for body text.
- Keep styling in dedicated CSS files.
- Use semantic HTML elements.
- Use CSS selectors for SVG styling rather than inline styling.
- Design components to work across desktop and mobile screen sizes.

The current layout uses a UniGe-inspired blue color scheme. A complete design system has not yet been finalized.

## Navigation

The root route displays Home; `?page=visualization01`, `?page=visualization02`, and `?page=visualization03` render the respective pages. Query-based navigation works on GitHub Pages without server-side rewrites.

Visualization 03 joins reported economy values to ISO-3 country polygons, uses a fixed 0–80% color scale, and represents Singapore with a point marker. The local geometry loads from the configured Vite base path. See [DATA_SOURCES_AND_CALCULATIONS.md](DATA_SOURCES_AND_CALCULATIONS.md).

## Future development

Future assignments may introduce additional visualization pages and chart types.

## Deployment

The application is hosted on GitHub Pages and deployed automatically using GitHub Actions.

### Deployment workflow

The workflow is defined in `.github/workflows/deploy.yml`.

When changes are pushed to `main`, GitHub Actions:

1. Checks out the repository.
2. Installs Node.js and project dependencies.
3. Runs ESLint.
4. Builds the application using Vite.
5. Uploads the production build from `dist/`.
6. Deploys the build to GitHub Pages.

### Vite configuration

The application uses the following base path:

`/ImapactOfAIWebsite_DataDetectives/`

This is configured in `vite.config.js` to ensure that assets and navigation work correctly when the website is hosted under the repository path.

### Live website

https://marwan04.github.io/ImapactOfAIWebsite_DataDetectives/

Deployment configuration changes should be tested locally before being merged into `main`.

## Maintaining this document

Update this document whenever the application structure, component responsibilities, routing, or deployment architecture changes.