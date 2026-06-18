# Web Gomoku Game

A standalone 15x15 Gomoku game for issue BOB-9.

## Run

Open `index.html` directly in a browser, or run a local static server:

```sh
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Test

```sh
npm test
```

The tests cover board setup, turn switching, occupied-cell rejection, all four five-in-a-row win directions, game-over locking, reset behavior, and static page structure.
