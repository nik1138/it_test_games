# 🦉 IT Test Games

The catalogue page for the IT test games. It lists every game with a
description and a link to that game's published site, grouped by category,
with live search and a dark/light theme. It uses the same retro-PC design
system as the games themselves (`../design/`).

This folder is a plain static site — no build step, no dependencies.

## Languages

The page is localized in English, Français, 中文 and Русский. The language is
auto-detected from the browser on first visit (`navigator.languages`, in
order), remembered in `localStorage`, and switchable from the header picker.
Game descriptions come from each entry's `localizedDescriptions` in
`games.js`; category names are translated in `app.js`. Switching language
keeps the current search text and re-renders the catalogue.

## Games

The catalogue data lives in `games.js` (`window.IT_TEST_GAMES`): one entry per
game with a short `code`, `name`, `category`, `description`, localized
`localizedDescriptions` (fr/ru/zh) and the published `url`. `app.js` renders
the entries grouped by category and wires up search, the language picker and
the theme toggle.

### Add a game

1. Publish the game's own site (each game is its own GitHub Pages project,
   e.g. `https://nik1138.github.io/vue_test_game/`).
2. Add one entry to `games.js` with the game's `url` and its localized
   descriptions.

## Run locally

Serve the folder with any static server, for example:

```bash
npx serve .
# or
python -m http.server
```

Then open the printed URL.

## Files

```
index.html   page shell, header, search box, catalogue mount point
styles.css   shared design tokens, light/dark themes, responsive rules
games.js     the catalogue data (edit this to add a game)
app.js       rendering, search filtering, language picker and theme toggle
```
