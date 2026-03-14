const colors = [
  "#f28482",
  "#84a59d",
  "#f6bd60",
  "#90dbf4",
  "#cdb4db",
  "#a8dadc",
  "#b7b7a4",
  "#dda15e",
  "#6c757d",
  "#8d99ae",
];

const colorCount = 2;
const rowCount = 10;
const colCount = 10;

let board = [];

const directions = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

const getRandomNumber = (min, max) => {
  return Math.floor(Math.random() * max) + min;
};

// Inject styles
const style = document.createElement("style");
style.textContent = `
  * { box-sizing: border-box; }
  body {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    width: 100%;
    margin: 0;
    flex-direction: column;
    gap: 26px;
  }
  .board {
    width: 300px;
    height: 300px;
    display: flex;
    flex-wrap: wrap;
  }
  .cell {
    width: 30px;
    height: 30px;
    background-color: #ccc;
    border-radius: 2px;
    border: 1px solid #fff;
  }
  .buttons {
    display: flex;
    width: 300px;
    flex-wrap: wrap;
  }
  .buttons .cell {
    width: 60px;
    height: 60px;
    cursor: pointer;
  }
`;
document.head.appendChild(style);

// Create DOM
const boardEl = document.createElement("div");
boardEl.className = "board";
document.body.appendChild(boardEl);

const buttonsEl = document.createElement("div");
buttonsEl.className = "buttons";
document.body.appendChild(buttonsEl);

function colorPress(color) {
  const firstColor = board[0][0];
  if (firstColor === color) return;
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  const queue = [[0, 0]];
  board[0][0] = color;
  while (queue.length > 0) {
    const first = queue.shift();
    for (const dir of dirs) {
      const nextRow = first[0] + dir[0];
      const nextCol = first[1] + dir[1];

      if (
        nextRow >= 0 &&
        nextCol >= 0 &&
        nextRow < rowCount &&
        nextCol < colCount &&
        board[nextRow][nextCol] === firstColor
      ) {
        board[nextRow][nextCol] = color;
        queue.push([nextRow, nextCol]);
      }
    }
  }
  let counter = 0;
  for (const row of board) {
    for (const col of row) {
      if (color == col) {
        counter++;
      }
    }
  }
  if (counter == rowCount * colCount) {
    alert("you win");
    initGame();
  }
  drawBoard();
}

function initGame() {
  board = [];
  for (let row = 0; row < rowCount; row++) {
    const boardRow = [];
    for (let col = 0; col < colCount; col++) {
      const nodeValue = getRandomNumber(0, colorCount);
      boardRow.push(nodeValue);
    }
    board.push(boardRow);
  }
  buttonsEl.innerHTML = "";
  for (let i = 0; i < colorCount; i++) {
    const buttonEl = document.createElement("div");
    buttonEl.className = "cell";
    buttonEl.style.width = `${300 / colorCount}px`;
    buttonEl.style.height = `${300 / colorCount}px`;
    buttonEl.style.backgroundColor = colors[i];
    buttonEl.style.cursor = "pointer";
    buttonEl.addEventListener("click", () => colorPress(i));
    buttonsEl.append(buttonEl);
  }
}

function drawBoard() {
  boardEl.innerHTML = "";
  for (let row = 0; row < rowCount; row++) {
    for (let col = 0; col < colCount; col++) {
      const cellEl = document.createElement("div");
      cellEl.className = "cell";
      cellEl.style.backgroundColor = colors[board[row][col]];
      boardEl.appendChild(cellEl);
    }
  }
}

initGame();
drawBoard();
