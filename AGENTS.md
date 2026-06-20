# AGENTS.md

## Repo

Standalone hangman game (Juego del Ahorcado). No build system, no package manager, no tests.

## Running

Open `ahorcado/index.html` in a browser. That's it.

## Architecture

- `ahorcado/script.js` — **active** game logic. All functions are global.
- `ahorcado/game.js` — **legacy**, do not use.
- `ahorcado/index.html` — entry point, loads `script.js` and `styles.css`.
- `ahorcado/styles.css` — active styles. `ahorcado/style.css` is a duplicate.

## Key conventions

- **Words:** 30 words in `CONFIG.words`, split into 3 levels (10 each). Selection is sequential by level index, not random.
- **Max mistakes:** 6. Displayed as hearts (❤️/💔).
- **Keyboard:** Spanish layout includes `ñ`.
- **DOM IDs to remember:** `word-display`, `keyboard`, `hearts-container`, `mistakes-count`, `message`, `restart-btn`, `gallows-container`, `gallows-svg`, `toggle-word-btn`.
- **State guard:** Always check `gameState.isPlaying` before accepting input.
- **Level progression:** Sequential — level N uses words at index `(N-1) * 10`. If a level runs out of words, the game shows "Juego Completado".
- **Win/Loss flow:** After 3-second delay, auto-advances to next level or ends game.

## Gotchas

- `gameState.guessedLetters` is a `Set` storing lowercase letters. All comparisons are case-insensitive.
- `renderWord()` uses a local `lettersFound` counter to detect win — visible-but-unguessed slots do NOT count.
- `resetUI()` fully rebuilds the keyboard (`innerHTML = ''` then `createKeyboard()`).
- `showBodyPart()` references `elements.gallowsParts[partNumber - 1]` — off-by-one is intentional (1-based partNumber).
- DOM element verification in `verifyElements()` throws an `alert` if critical elements are missing.
- `gameWin()` and `gameLoss()` both check `gameState.level < CONFIG.levels` before advancing — if false, they set `gameState.currentWord = ''` and end the game.
