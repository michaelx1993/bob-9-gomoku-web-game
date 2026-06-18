(function initGomokuCore(globalScope) {
const BOARD_SIZE = 15;
const EMPTY = "";
const BLACK = "black";
const WHITE = "white";

const DIRECTIONS = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1]
];

function createGame() {
  return {
    board: Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(EMPTY)),
    currentPlayer: BLACK,
    winner: null,
    winningCells: [],
    moves: 0,
    gameOver: false
  };
}

function playerLabel(player) {
  return player === BLACK ? "黑棋" : "白棋";
}

function placeStone(game, row, col) {
  if (!isInside(row, col)) {
    return { ok: false, reason: "out-of-board", game };
  }

  if (game.gameOver) {
    return { ok: false, reason: "game-over", game };
  }

  if (game.board[row][col] !== EMPTY) {
    return { ok: false, reason: "occupied", game };
  }

  game.board[row][col] = game.currentPlayer;
  game.moves += 1;

  const winningCells = getWinningCells(game.board, row, col, game.currentPlayer);
  if (winningCells.length >= 5) {
    game.winner = game.currentPlayer;
    game.winningCells = winningCells;
    game.gameOver = true;
    return { ok: true, winner: game.winner, game };
  }

  game.currentPlayer = game.currentPlayer === BLACK ? WHITE : BLACK;
  return { ok: true, game };
}

function getWinningCells(board, row, col, player) {
  for (const [rowDelta, colDelta] of DIRECTIONS) {
    const cells = [
      ...collectDirection(board, row, col, player, -rowDelta, -colDelta).reverse(),
      [row, col],
      ...collectDirection(board, row, col, player, rowDelta, colDelta)
    ];

    if (cells.length >= 5) {
      return cells;
    }
  }

  return [];
}

function collectDirection(board, row, col, player, rowDelta, colDelta) {
  const cells = [];
  let nextRow = row + rowDelta;
  let nextCol = col + colDelta;

  while (isInside(nextRow, nextCol) && board[nextRow][nextCol] === player) {
    cells.push([nextRow, nextCol]);
    nextRow += rowDelta;
    nextCol += colDelta;
  }

  return cells;
}

function isInside(row, col) {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

globalScope.GomokuGame = {
  BOARD_SIZE,
  EMPTY,
  BLACK,
  WHITE,
  createGame,
  playerLabel,
  placeStone,
  getWinningCells
};
})(globalThis);
