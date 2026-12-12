# Mapping the Impact of AI

**DataDetectives | Data Visualization Project | University of Genoa**

An interactive website exploring the impact of artificial intelligence through data visualization. The project will evolve during the course as the team adds pages featuring different visualization types.

> **Project status:** The responsive React + Vite site contains three visualization pages: AI, Social Media & Trust; Evolution of AI Transparency; and Where Is Generative AI Being Used? GitHub Pages deployment is configured through GitHub Actions.

## Project overview

The objective is to build an interactive website that communicates insights about the impact of artificial intelligence using publicly available data. The site will introduce the project and its datasets, then link to dedicated visualization pages developed over the course.

The sources, transformations, encodings and limitations for all 17 charts are documented in [Data Sources and Calculation Methods](docs/DATA_SOURCES_AND_CALCULATIONS.md). The map compares estimated generative AI usage across 147 reporting economies and four periods, using a fixed color scale and Natural Earth projection.

## Team

**Group:** DataDetectives

**Team members:** 
- Marwan Alrifai: NodeJs, React, RestAPI and different types of databases.
- Zarifa Karimova: HTML, CSS basics
- Vladislav Solodov: HTML, parsed websites


## Technology stack

| Technology | Purpose | Status |
| --- | --- | --- |
| React | Component-based UI | Initialized |
| Vite | Local development and production builds | Initialized |
| JavaScript / JSX | Application logic and components | In use |
| CSS | Global styling, typography, responsive layout, and component styles | Implemented; ongoing |
| Git / GitHub | Version control and collaboration | In use |
| GitHub Pages | Public hosting and deployment | Implemented |
| Plotly.js | Interactive charts and world choropleth | In use |
| Query-based routing | Static GitHub Pages-compatible navigation | In use |

## Getting started

### Prerequisites

- Git
- Node.js and npm compatible with the version of Vite declared in `package.json`


### Local setup

```bash
git clone https://github.com/marwan04/ImapactOfAIWebsite_DataDetectives.git
cd ImapactOfAIWebsite_DataDetectives
npm install
npm run dev
```

Open the local URL printed by Vite, typically
http://localhost:5173/.

### Development commands

```bash
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run build    # Create a production build
npm run preview  # Preview the production build
```

Both `npm run lint` and `npm run build` have
been verified successfully after the initial
Vite template cleanup.

## Project structure

Current high-level structure:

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
│   └── Visualization03.jsx
├── App.jsx
├── main.jsx
└── index.css
```

The local basemap is in `public/maps/`; per-chart methodology is in `docs/DATA_SOURCES_AND_CALCULATIONS.md`.

## Collaboration workflow

The proposed team workflow is:

1. Pull the latest changes from `main`.
2. Create a focused branch, such as `feature/homepage` or `feature/visualization-01`.
3. Make changes and test them locally.
4. Commit with a descriptive message.
5. Open a pull request explaining the changes and how they were tested.
6. Have another team member review the pull request before merging into `main` when possible.

Detailed contribution guidelines are available in
[CONTRIBUTING.md](docs/CONTRIBUTING.md).

Branch protection and automated checks are not yet configured.

## Visualization quality checklist

Before merging a new visualization, check that it:

- Answers a clear question and communicates a defensible message.
- Documents its dataset, filters, aggregations, and transformations.
- Uses appropriate visual encodings and readable labels/units.
- Explains interactions and any important limitations.
- Works on common screen sizes and supports accessible interaction where feasible.
- Uses CSS selectors for SVG styling rather than inline styling.
- Integrates consistently with the rest of the site.

## Links

- **Repository:** https://github.com/marwan04/ImapactOfAIWebsite_DataDetectives.git
- **Live website:** https://marwan04.github.io/ImapactOfAIWebsite_DataDetectives/
- **Course:** Data Visualization — University of Genoa
