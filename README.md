# Farelia

A small collection of things you would like to do, for when you are bored. Pick a mood and a time, get three ideas, do one. Finishing something hatches a butterfly.

It is a web app that installs from the browser to the home screen of an iPhone or Android phone. It works offline, needs no account, and keeps everything on the phone.

## Working on it

Plain HTML, CSS and JavaScript with no build step. Serve the folder with any static server.

- `js/art.js` drawings, `js/data.js` ideas and categories, `js/store.js` saved data and suggestions
- `js/pages.js` home, library and activities, `js/play.js` I'm bored, surprise and Discover, `js/more.js` garden, collections, settings and About
- `js/jokes.js` what the home butterfly does when it is tapped too much
- `js/do.js` the screens where an activity happens, `js/decks.js` topics, riddles, problems, words and languages, `js/games.js` the game screens
- `js/jigsaw.js` the jigsaw and its pictures, `js/how.js` how to play the bigger games
- `js/sudoku.js`, `js/chess.js` and `js/crossword.js` the rules and puzzle makers. `LEVELS` in chess.js set how strong the computer is
- After any change run `node tools/stamp.mjs`, so installed copies notice the update
- `node tools/check.mjs` walks through the whole app (needs Playwright)
- `node tools/icons.mjs` redraws the icons

Fonts are Figtree and Yeseva One, under the licences in `fonts/`.
