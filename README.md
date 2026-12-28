# NUTECH Connect

A campus app for NUTECH students: fact-checked posts, department chats, a GPA calculator and an AI mentor.

Live version: https://nutech-connect.vercel.app/

## Run locally

1. Install dependencies with `npm install`.
2. Start the dev server with `npm run dev`.
3. Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server on port 3000 |
| `npm test` | Runs the unit tests |
| `npm run typecheck` | Checks the TypeScript types |
| `npm run build` | Builds the app into `dist/` |

## Project structure

| Folder | Contents |
| --- | --- |
| `src/pages` | One file per page |
| `src/components` | UI parts: `ui` (buttons, fields, dialogs), `layout`, `feed`, `auth`, `art` |
| `src/state` | Shared app state, saved in the browser |
| `src/lib` | Logic without UI: GPA, fact check, digest, login, AI mentor |
| `src/data` | Demo content and official campus facts |
| `src/index.css` | Colours for the light and dark themes |

## AI mentor

The AI mentor works offline with a built-in campus handbook. For live answers, set `VITE_GEMINI_API_KEY` and rebuild.
Without a key, or without internet, the app uses the handbook.

Vite puts every `VITE_` variable into the public JavaScript, so anyone can read this key. Restrict it to your domain in
Google AI Studio, or call Gemini from a server instead.

## Demo parts

These parts have no server behind them yet: the email code is shown on screen, Google sign-in opens a guest session,
the campus pass code is decorative, and all data stays in your own browser.
