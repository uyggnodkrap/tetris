const COLS = 10;
const ROWS = 20;
const BLOCK = 30;

const TETROMINOES = [
  { shape: [[1,1,1,1]],               color: '#00cfcf' }, // I
  { shape: [[1,1],[1,1]],             color: '#f0d000' }, // O
  { shape: [[0,1,0],[1,1,1]],         color: '#a000f0' }, // T
  { shape: [[0,1,1],[1,1,0]],         color: '#00c000' }, // S
  { shape: [[1,1,0],[0,1,1]],         color: '#e00000' }, // Z
  { shape: [[1,0,0],[1,1,1]],         color: '#0000e0' }, // J
  { shape: [[0,0,1],[1,1,1]],         color: '#f0a000' }, // L
];

const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const linesEl = document.getElementById('lines');
const levelEl = document.getElementById('level');
const startBtn = document.getElementById('startBtn');

let board, current, score, lines, level, timer, gameRunning;

function getSpeed() {
  return Math.max(100, 1000 - (level - 1) * 100);
}

function initBoard() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
}

function randomPiece() {
  const t = TETROMINOES[Math.floor(Math.random() * TETROMINOES.length)];
  return {
    shape: t.shape.map(row => [...row]),
    color: t.color,
    x: Math.floor(COLS / 2) - Math.floor(t.shape[0].length / 2),
    y: 0,
  };
}

function rotatePiece(shape) {
  const rows = shape.length;
  const cols = shape[0].length;
  const result = Array.from({ length: cols }, () => Array(rows).fill(0));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      result[c][rows - 1 - r] = shape[r][c];
    }
  }
  return result;
}

function isValid(shape, offsetX, offsetY) {
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (!shape[r][c]) continue;
      const nx = current.x + c + offsetX;
      const ny = current.y + r + offsetY;
      if (nx < 0 || nx >= COLS || ny >= ROWS) return false;
      if (ny >= 0 && board[ny][nx]) return false;
    }
  }
  return true;
}

function lock() {
  for (let r = 0; r < current.shape.length; r++) {
    for (let c = 0; c < current.shape[r].length; c++) {
      if (!current.shape[r][c]) continue;
      const ny = current.y + r;
      if (ny < 0) {
        endGame();
        return;
      }
      board[ny][current.x + c] = current.color;
    }
  }
  clearLines();
  spawn();
}

function clearLines() {
  let cleared = 0;
  for (let r = ROWS - 1; r >= 0; r--) {
    if (board[r].every(cell => cell !== null)) {
      board.splice(r, 1);
      board.unshift(Array(COLS).fill(null));
      cleared++;
      r++;
    }
  }
  if (cleared > 0) {
    score += cleared * 100;
    lines += cleared;
    scoreEl.textContent = score;
    linesEl.textContent = lines;

    const newLevel = Math.floor(lines / 4) + 1;
    if (newLevel !== level) {
      level = newLevel;
      levelEl.textContent = level;
      clearInterval(timer);
      timer = setInterval(drop, getSpeed());
    }
  }
}

function spawn() {
  current = randomPiece();
  if (!isValid(current.shape, 0, 0)) {
    endGame();
  }
}

function hardDrop() {
  if (!gameRunning) return;
  while (isValid(current.shape, 0, 1)) {
    current.y++;
  }
  lock();
  draw();
}

function drop() {
  if (!gameRunning) return;
  if (isValid(current.shape, 0, 1)) {
    current.y++;
  } else {
    lock();
  }
  draw();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawGrid();

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c]) {
        drawBlock(c, r, board[r][c]);
      }
    }
  }

  if (current) {
    for (let r = 0; r < current.shape.length; r++) {
      for (let c = 0; c < current.shape[r].length; c++) {
        if (current.shape[r][c]) {
          drawBlock(current.x + c, current.y + r, current.color);
        }
      }
    }
  }
}

function drawBlock(col, row, color) {
  ctx.fillStyle = color;
  ctx.fillRect(col * BLOCK + 1, row * BLOCK + 1, BLOCK - 2, BLOCK - 2);
  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  ctx.fillRect(col * BLOCK + 1, row * BLOCK + 1, BLOCK - 2, 4);
}

function drawGrid() {
  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 0.5;
  for (let c = 0; c <= COLS; c++) {
    ctx.beginPath();
    ctx.moveTo(c * BLOCK, 0);
    ctx.lineTo(c * BLOCK, ROWS * BLOCK);
    ctx.stroke();
  }
  for (let r = 0; r <= ROWS; r++) {
    ctx.beginPath();
    ctx.moveTo(0, r * BLOCK);
    ctx.lineTo(COLS * BLOCK, r * BLOCK);
    ctx.stroke();
  }
}

function startGame() {
  board = initBoard();
  score = 0;
  lines = 0;
  level = 1;
  scoreEl.textContent = '0';
  linesEl.textContent = '0';
  levelEl.textContent = '1';
  gameRunning = true;
  startBtn.textContent = '재시작';

  clearInterval(timer);
  spawn();
  draw();
  timer = setInterval(drop, getSpeed());
}

function endGame() {
  gameRunning = false;
  clearInterval(timer);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#e0e0e0';
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 16);
  ctx.font = '16px sans-serif';
  ctx.fillStyle = '#888';
  ctx.fillText(`점수: ${score}`, canvas.width / 2, canvas.height / 2 + 16);

  startBtn.textContent = '다시 시작';
}

document.addEventListener('keydown', (e) => {
  if (!gameRunning) return;
  switch (e.key) {
    case 'ArrowLeft':
      if (isValid(current.shape, -1, 0)) current.x--;
      break;
    case 'ArrowRight':
      if (isValid(current.shape, 1, 0)) current.x++;
      break;
    case 'ArrowDown':
      drop();
      return;
    case ' ':
      hardDrop();
      return;
    case 'ArrowUp': {
      const rotated = rotatePiece(current.shape);
      if (isValid(rotated, 0, 0)) current.shape = rotated;
      break;
    }
    default:
      return;
  }
  draw();
});

startBtn.addEventListener('click', startGame);

draw();
