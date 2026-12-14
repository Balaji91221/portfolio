# Kelavath Balaji Naik — Portfolio

**Applied AI, full-stack engineering, and technical writing in one place.**

A personal portfolio built with Next.js and TypeScript. Visitors can explore selected projects, engineering experience, skills, and contact information through dedicated pages and a responsive interface.

[Explore the code](app) · [Project gallery](app/projects/page.tsx) · [Setup](#run-locally) · [Architecture](#architecture)

## Purpose

A project list rarely explains the work behind it. This site gives recruiters, collaborators, and other engineers a place to understand the projects, technologies, and experience represented in the portfolio.

## What is included

- Home page with selected work, skills, writing topics, and professional background.
- Dedicated about, experience, projects, and contact pages.
- Reusable navigation, theme, and UI components.
- Metadata, sitemap, robots, and Open Graph image routes.

## Run locally

Use Node.js and npm. From the repository root:

```bash
npm ci
npm run dev
```

Open the address printed by Next.js, normally `http://localhost:3000`.

```bash
npm run build
npm start
```

The second pair builds and serves a production bundle. The package declares Next.js 14, React 18, TypeScript and Tailwind CSS.

## Architecture

```mermaid
flowchart LR
  Visitor[Visitor] --> Routes[Next.js App Router]
  Routes --> Pages[Home and profile pages]
  Pages --> Components[Shared UI components]
  Pages --> Content[Project and skills content]
  Components --> Assets[Images and public assets]
```

Page components own the content and composition. Shared components provide presentation and interaction; reusable skill data lives in `lib/profile.ts`.

| Location | Responsibility |
|---|---|
| [`app/`](app) | Pages, layouts, styles, metadata, and discoverability routes |
| [`components/`](components) | Navigation, themes, animation, and reusable UI |
| [`lib/`](lib) | Shared data and utilities |
| [`package.json`](package.json) | Dependencies and development scripts |

## Customize

Start with `app/page.tsx` and `app/projects/page.tsx` for the featured work, then update the about, experience, and contact pages. Replace the associated images and review the page metadata when adapting the site.

## Contributing

For a fix, describe the affected page and expected behavior in an issue or pull request. Include a screenshot when changing the visual presentation.
