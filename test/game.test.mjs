import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const { BOARD_SIZE, BLACK, WHITE, createGame, placeStone } = await loadGameCore();

test("creates an empty 15x15 board with black to move first", () => {
  const game = createGame();

  assert.equal(game.board.length, BOARD_SIZE);
  assert.equal(game.board.every((row) => row.length === BOARD_SIZE), true);
  assert.equal(game.currentPlayer, BLACK);
  assert.equal(game.gameOver, false);
});

test("alternates turns and rejects occupied cells without switching player", () => {
  const game = createGame();

  assert.equal(placeStone(game, 7, 7).ok, true);
  assert.equal(game.currentPlayer, WHITE);

  const rejected = placeStone(game, 7, 7);
  assert.equal(rejected.ok, false);
  assert.equal(rejected.reason, "occupied");
  assert.equal(game.currentPlayer, WHITE);
});

test("detects horizontal five-in-a-row", () => {
  const game = createGame();

  playMoves(game, [
    [7, 3],
    [0, 0],
    [7, 4],
    [0, 1],
    [7, 5],
    [0, 2],
    [7, 6],
    [0, 3],
    [7, 7]
  ]);

  assert.equal(game.winner, BLACK);
  assert.equal(game.gameOver, true);
  assert.equal(game.winningCells.length, 5);
});

test("detects vertical five-in-a-row", () => {
  const game = createGame();

  playMoves(game, [
    [3, 8],
    [0, 0],
    [4, 8],
    [0, 1],
    [5, 8],
    [0, 2],
    [6, 8],
    [0, 3],
    [7, 8]
  ]);

  assert.equal(game.winner, BLACK);
});

test("detects left diagonal five-in-a-row", () => {
  const game = createGame();

  playMoves(game, [
    [3, 3],
    [0, 0],
    [4, 4],
    [0, 1],
    [5, 5],
    [0, 2],
    [6, 6],
    [0, 3],
    [7, 7]
  ]);

  assert.equal(game.winner, BLACK);
});

test("detects right diagonal five-in-a-row", () => {
  const game = createGame();

  playMoves(game, [
    [3, 7],
    [0, 0],
    [4, 6],
    [0, 1],
    [5, 5],
    [0, 2],
    [6, 4],
    [0, 3],
    [7, 3]
  ]);

  assert.equal(game.winner, BLACK);
});

test("locks board after victory and reset creates a fresh game", () => {
  const game = createGame();

  playMoves(game, [
    [7, 3],
    [0, 0],
    [7, 4],
    [0, 1],
    [7, 5],
    [0, 2],
    [7, 6],
    [0, 3],
    [7, 7]
  ]);

  const rejected = placeStone(game, 9, 9);
  assert.equal(rejected.ok, false);
  assert.equal(rejected.reason, "game-over");

  const reset = createGame();
  assert.equal(reset.winner, null);
  assert.equal(reset.moves, 0);
  assert.equal(reset.board[7][7], "");
});

function playMoves(game, moves) {
  for (const [row, col] of moves) {
    placeStone(game, row, col);
  }
}

async function loadGameCore() {
  const source = await readFile(new URL("../src/game.js", import.meta.url), "utf8");
  const context = { globalThis: {} };
  context.globalThis = context;
  vm.createContext(context);
  vm.runInContext(source, context);
  return context.GomokuGame;
}
