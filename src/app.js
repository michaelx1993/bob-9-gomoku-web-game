const { BOARD_SIZE, BLACK, createGame, placeStone, playerLabel } = window.GomokuGame;

const boardElement = document.querySelector("[data-board]");
const currentPlayerElement = document.querySelector("[data-current-player]");
const resultElement = document.querySelector("[data-result]");
const resetButton = document.querySelector("[data-reset]");

let game = createGame();
const cells = [];

function renderBoard() {
  boardElement.innerHTML = "";
  cells.length = 0;

  for (let row = 0; row < BOARD_SIZE; row += 1) {
    cells[row] = [];

    for (let col = 0; col < BOARD_SIZE; col += 1) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "cell";
      cell.dataset.row = String(row);
      cell.dataset.col = String(col);
      cell.setAttribute("role", "gridcell");
      cell.setAttribute("aria-label", `${row + 1} 行 ${col + 1} 列，空位`);
      cell.addEventListener("click", () => handleMove(row, col));
      cells[row][col] = cell;
      boardElement.appendChild(cell);
    }
  }
}

function handleMove(row, col) {
  const result = placeStone(game, row, col);
  if (!result.ok) {
    return;
  }

  syncUi();
}

function syncUi() {
  for (let row = 0; row < BOARD_SIZE; row += 1) {
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      const value = game.board[row][col];
      const cell = cells[row][col];
      const isWinning = game.winningCells.some(([winRow, winCol]) => winRow === row && winCol === col);

      cell.classList.toggle("black", value === BLACK);
      cell.classList.toggle("white", value !== "" && value !== BLACK);
      cell.classList.toggle("winning", isWinning);
      cell.disabled = game.gameOver || value !== "";
      cell.setAttribute("aria-label", `${row + 1} 行 ${col + 1} 列，${value ? playerLabel(value) : "空位"}`);
    }
  }

  boardElement.classList.toggle("game-over", game.gameOver);

  if (game.winner) {
    currentPlayerElement.textContent = "对局结束";
    resultElement.textContent = `${playerLabel(game.winner)}获胜`;
    return;
  }

  currentPlayerElement.textContent = playerLabel(game.currentPlayer);
  resultElement.textContent = "进行中";
}

function resetGame() {
  game = createGame();
  syncUi();
}

resetButton.addEventListener("click", resetGame);
renderBoard();
syncUi();
