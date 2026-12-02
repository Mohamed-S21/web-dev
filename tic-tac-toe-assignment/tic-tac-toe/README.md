# Tic-Tac-Toe

Web Development, DAUST Fall 2026: Assignment 2.

A tic-tac-toe game built with React and Vite, following the official tutorial: https://react.dev/learn/tutorial-tic-tac-toe

![A won game: X wins on the top row, with the list of moves on the right](screenshot.png)

## What it does

- Two players take turns, X first.
- It shows "Winner: X" or "Winner: O" when someone wins, and the game stops.
- It stores the history of the game (`history` and `currentMove` in `Game`).
- You can go back to any move with the "Go to move" buttons and play again from there.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Code

Everything is in `src/App.jsx`:

- `Square`: one button, gets `value` and `onSquareClick` as props.
- `Board`: draws the 3x3 grid and the status, and calls `onPlay` with the new squares.
- `Game` (default export): holds `history` and `currentMove`. `xIsNext` is calculated from `currentMove`, it is not state.
- `calculateWinner`: returns `'X'`, `'O'` or `null`.

The styles in `src/index.css` are the tutorial's `styles.css`.
