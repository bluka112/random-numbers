let interval;
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

const boardEl = document.querySelector(".board");
const gridSize = 5;
let direction = "right";

boardEl.style.width = `${gridSize * 50 + (gridSize - 1) * 5}px`;
boardEl.style.height = `${gridSize * 50 + (gridSize - 1) * 5}px`;

const board = [];
const snake = [
  { x: Math.floor(gridSize / 2), y: Math.floor(gridSize / 2) },
  { x: Math.floor(gridSize / 2), y: Math.floor(gridSize / 2) - 1 },
];

let food = { x: Math.floor(gridSize / 2) - 1, y: Math.floor(gridSize / 2) };

// CREATE BOARD
function createBoard() {
  for (let i = 0; i < gridSize; i++) {
    const row = [];
    for (let j = 0; j < gridSize; j++) {
      row.push({ x: i, y: j });
    }
    board.push(row);
  }
}

createBoard();

// DRAW RAW BOARD
function drawBoard() {
  boardEl.innerHTML = "";
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      const tileEl = document.createElement("div");
      tileEl.className = "tile";
      tileEl.setAttribute("x", board[i][j].x);
      tileEl.setAttribute("y", board[i][j].y);
      boardEl.appendChild(tileEl);
    }
  }
}

// DRAW SNAKE

function drawSnake() {
  for (let i = 0; i < snake.length; i++) {
    const tile = snake[i];
    const tileEl = document.querySelector(`[x="${tile.x}"][y="${tile.y}"]`);
    if (i === 0) {
      tileEl.className = "tile head";
    } else {
      tileEl.className = "tile body";
    }
  }
}

function generateFood() {
  const x = getRandomNumber(0, gridSize);
  const y = getRandomNumber(0, gridSize);

  for (let i = 0; i < snake.length; i++) {
    const tile = snake[i];
    if (tile.x === x && tile.y === y) {
      return generateFood();
    }
  }
  food.x = x;
  food.y = y;
}

function eat() {
  if (snake[0].x == food.x && snake[0].y == food.y) {
    const tail = snake[snake.length - 1];
    snake.push({ x: tail.x, y: tail.y });
    generateFood();
  } else {
    for (let i = 1; i < snake.length; i++) {
      if (snake[0].x == snake[i].x && snake[0].y == snake[i].y) {
        clearInterval(interval);
        alert("you lose");
        window.location.reload();
      }
    }
  }
}
function drawFood() {
  const tileEl = document.querySelector(`[x="${food.x}"][y="${food.y}"]`);
  tileEl.className = "tile food";
}

drawBoard();
drawSnake();
generateFood();
drawFood();

function moveRight() {
  if (direction == "left") return;
  direction = "right";
  for (let i = snake.length - 1; i > 0; i--) {
    snake[i].y = snake[i - 1].y;
    snake[i].x = snake[i - 1].x;
  }
  snake[0].y = (snake[0].y + 1) % gridSize;
  drawBoard();
  eat();
  drawSnake();
  drawFood();
}

function moveBottom() {
  if (direction == "top") return;
  direction = "bottom";
  for (let i = snake.length - 1; i > 0; i--) {
    snake[i].y = snake[i - 1].y;
    snake[i].x = snake[i - 1].x;
  }
  snake[0].x = (snake[0].x + 1) % gridSize;
  drawBoard();
  eat();
  drawSnake();
  drawFood();
}

function moveLeft() {
  if (direction == "right") return;
  direction = "left";
  for (let i = snake.length - 1; i > 0; i--) {
    snake[i].y = snake[i - 1].y;
    snake[i].x = snake[i - 1].x;
  }
  snake[0].y = snake[0].y !== 0 ? snake[0].y - 1 : gridSize - 1;
  drawBoard();
  eat();
  drawSnake();
  drawFood();
}

function moveTop() {
  for (let i = snake.length - 1; i > 0; i--) {
    snake[i].y = snake[i - 1].y;
    snake[i].x = snake[i - 1].x;
  }
  snake[0].x = snake[0].x !== 0 ? snake[0].x - 1 : gridSize - 1;
  drawBoard();
  eat();
  drawSnake();
  drawFood();
}

window.addEventListener("keydown", function (e) {
  const key = e.key;

  switch (key) {
    case "ArrowUp":
      if (direction == "bottom") break;
      direction = "top";
      break;
    case "ArrowDown":
      if (direction == "top") break;
      direction = "bottom";
      break;
    case "ArrowRight":
      if (direction == "left") break;
      direction = "right";
      break;
    case "ArrowLeft":
      if (direction == "right") break;
      direction = "left";
      break;
  }
});
interval = setInterval(function () {
  switch (direction) {
    case "top":
      moveTop();
      break;
    case "bottom":
      moveBottom();
      break;
    case "right":
      moveRight();
      break;
    case "left":
      moveLeft();
      break;
  }
}, 250);
