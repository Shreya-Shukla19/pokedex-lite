# Pokedex App

A modern React + TypeScript Pokedex web app built with Vite. This project demonstrates a clean, scalable architecture with reusable components, client-side routing, API integration, and polished UI behavior.

## Features

- Search bar for real-time filtering by Pokémon name
- Favorites system with persistent storage in `localStorage`
- Pokémon details modal with stat bars, abilities, and type badges
- Paginated list using PokéAPI `limit` and `offset`
- Smooth card hover animation and responsive layout
- Clean separation of concerns using `components`, `pages`, `hooks`, `services`, and `utils`

## Tech Stack

- React 18
- TypeScript
- Vite
- React Router
- PokéAPI for Pokémon data

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:4173` in your browser.

## Build

```bash
npm run build
```

## Deployment

1. Build the production bundle:

```bash
npm run build
```

2. Serve the generated `dist/` directory with any static host.

For example, with Vite preview:

```bash
npm run preview
```

3. Deploy to services like Vercel, Netlify, or GitHub Pages by pointing them at the `dist/` output.

## Challenges Faced

- Keeping the favorites feature consistent across pagination and refresh cycles while storing only stable identifiers in `localStorage`
- Balancing data loading performance with interactive UI responsiveness during API requests
- Designing a reusable modal and card system that supports details, favorites, and type badges without unnecessary re-renders
- Ensuring smooth, accessible interactions across keyboard and pointer navigation

## Project Structure

- `src/components` — reusable UI pieces like cards, modals, and search inputs
- `src/pages` — page-level screens and route entrypoints
- `src/hooks` — custom hooks for API loading and persistence
- `src/services` — API integration with PokéAPI
- `src/utils` — shared helpers, types, and formatting utilities


## Live Demo

 - https://pokedex-lite.onrender.com

## Author

- SHREYA SHUKLA
