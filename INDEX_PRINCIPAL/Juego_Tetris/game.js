// Constantes del juego - TABLERO MÁS ANCHO
const BLOCK_SIZE = 40;
const BOARD_WIDTH = 14; // Aumentado de 10 a 14 (más ancho)
const BOARD_HEIGHT = 16; // Reducido de 20 a 16 (más ancho que alto)

// Colores para las piezas - paleta mejorada
const COLORS = [
  '#6c5ce7', '#fd79a8', '#00b894', '#fdcb6e',
  '#e17055', '#a29bfe', '#00cec9', '#ffeaa7',
  '#fab1a0', '#74b9ff', '#55efc4', '#81ecec',
  '#dfe6e9', '#b2bec3', '#636e72', '#2d3436'
];

// Definición de piezas
const PIECES = [
  [ // O
    [1, 1],
    [1, 1]
  ],
  [ // I
    [1, 1, 1, 1]
  ],
  [ // T
    [0, 1, 0],
    [1, 1, 1]
  ],
  [ // S
    [0, 1, 1],
    [1, 1, 0]
  ],
  [ // Z
    [1, 1, 0],
    [0, 1, 1]
  ],
  [ // J
    [1, 0, 0],
    [1, 1, 1]
  ],
  [ // L
    [0, 0, 1],
    [1, 1, 1]
  ]
];

// Variables del juego (ahora en el scope global para que ui.js pueda acceder)
let board = [];
let currentPiece = null;
let nextPiece = null;
let score = 0;
let level = 1;
let lines = 0;
let gameOver = false;
let isPaused = false;
let dropCounter = 0;
let lastTime = 0;
let currentColorIndex = 0;
let animationId = null;
let highscores = JSON.parse(localStorage.getItem('tetrisHighscores')) || [];

// Elementos del DOM
const gameCanvas = document.getElementById('game-canvas');
const nextPieceCanvas = document.getElementById('next-piece-canvas');
const scoreElement = document.getElementById('score');
const levelElement = document.getElementById('level');
const linesElement = document.getElementById('lines');
const finalScoreElement = document.getElementById('final-score');
const gameOverElement = document.getElementById('game-over');
const pauseOverlay = document.getElementById('pause-overlay');

// Contextos de canvas
const ctx = gameCanvas.getContext('2d');
const nextCtx = nextPieceCanvas.getContext('2d');

// Configuración de canvas
ctx.scale(BLOCK_SIZE, BLOCK_SIZE);
nextCtx.scale(BLOCK_SIZE / 2.5, BLOCK_SIZE / 2.5);

// Inicializar el tablero
function createBoard() {
  return Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(0));
}

// Obtener una pieza aleatoria
function getRandomPiece() {
  const pieceIndex = Math.floor(Math.random() * PIECES.length);
  const colorIndex = currentColorIndex % COLORS.length;
  currentColorIndex++;
  
  return {
    shape: PIECES[pieceIndex],
    position: { x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 },
    color: COLORS[colorIndex]
  };
}

// Dibujar el tablero
function drawBoard() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

  // Dibujar la cuadrícula del tablero
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 0.05;
  for (let y = 0; y < BOARD_HEIGHT; y++) {
    for (let x = 0; x < BOARD_WIDTH; x++) {
      ctx.strokeRect(x, y, 1, 1);
    }
  }

  // Dibujar las piezas en el tablero
  board.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value) {
        ctx.fillStyle = value;
        ctx.fillRect(x, y, 1, 1);
        
        // Efecto 3D mejorado
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 0.1;
        ctx.strokeRect(x, y, 1, 1);
        
        // Sombra interior
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(x + 0.1, y + 0.1, 0.8, 0.1);
        ctx.fillRect(x + 0.1, y + 0.1, 0.1, 0.8);
      }
    });
  });

  // Dibujar la pieza actual
  if (currentPiece) {
    currentPiece.shape.forEach((row, y) => {
      row.forEach((value, x) => {
        if (value) {
          ctx.fillStyle = currentPiece.color;
          ctx.fillRect(x + currentPiece.position.x, y + currentPiece.position.y, 1, 1);
          
          // Efecto 3D mejorado
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.lineWidth = 0.1;
          ctx.strokeRect(x + currentPiece.position.x, y + currentPiece.position.y, 1, 1);
          
          // Sombra interior
          ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
          ctx.fillRect(x + currentPiece.position.x + 0.1, y + currentPiece.position.y + 0.1, 0.8, 0.1);
          ctx.fillRect(x + currentPiece.position.x + 0.1, y + currentPiece.position.y + 0.1, 0.1, 0.8);
        }
      });
    });
  }
}

// Dibujar la siguiente pieza
function drawNextPiece() {
  nextCtx.fillStyle = '#000';
  nextCtx.fillRect(0, 0, nextPieceCanvas.width, nextPieceCanvas.height);
  
  if (nextPiece) {
    const offsetX = (5 - nextPiece.shape[0].length);
    const offsetY = (5 - nextPiece.shape.length);
    
    nextPiece.shape.forEach((row, y) => {
      row.forEach((value, x) => {
        if (value) {
          nextCtx.fillStyle = nextPiece.color;
          nextCtx.fillRect(x * 2.5 + offsetX, y * 2.5 + offsetY, 2.5, 2.5);
          
          // Efecto 3D
          nextCtx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
          nextCtx.lineWidth = 0.2;
          nextCtx.strokeRect(x * 2.5 + offsetX, y * 2.5 + offsetY, 2.5, 2.5);
        }
      });
    });
  }
}

// Actualizar la pantalla de información
function updateInfo() {
  scoreElement.textContent = score;
  levelElement.textContent = level;
  linesElement.textContent = lines;
}

// Verificar colisiones
function checkCollision() {
  for (let y = 0; y < currentPiece.shape.length; y++) {
    for (let x = 0; x < currentPiece.shape[y].length; x++) {
      if (currentPiece.shape[y][x]) {
        const boardX = currentPiece.position.x + x;
        const boardY = currentPiece.position.y + y;
        
        if (
          boardX < 0 || 
          boardX >= BOARD_WIDTH || 
          boardY >= BOARD_HEIGHT ||
          (boardY >= 0 && board[boardY][boardX])
        ) {
          return true;
        }
      }
    }
  }
  return false;
}

// Rotar pieza
function rotatePiece() {
  const originalShape = currentPiece.shape;
  const rows = originalShape.length;
  const cols = originalShape[0].length;
  
  // Crear nueva forma rotada
  const rotated = Array.from({ length: cols }, () => Array(rows).fill(0));
  
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      rotated[x][rows - 1 - y] = originalShape[y][x];
    }
  }
  
  currentPiece.shape = rotated;
  
  // Si hay colisión, revertir la rotación
  if (checkCollision()) {
    currentPiece.shape = originalShape;
  }
}

// Mover pieza
function movePiece(dx, dy) {
  currentPiece.position.x += dx;
  currentPiece.position.y += dy;
  
  if (checkCollision()) {
    currentPiece.position.x -= dx;
    currentPiece.position.y -= dy;
    
    // Si el movimiento fue hacia abajo, solidificar la pieza
    if (dy > 0) {
      solidifyPiece();
      return false;
    }
    return false;
  }
  return true;
}

// Solidificar la pieza actual en el tablero
function solidifyPiece() {
  currentPiece.shape.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value) {
        const boardY = currentPiece.position.y + y;
        if (boardY >= 0) {
          board[boardY][currentPiece.position.x + x] = currentPiece.color;
        }
      }
    });
  });
  
  // Verificar líneas completadas
  checkLines();
  
  // Obtener nueva pieza
  currentPiece = nextPiece;
  nextPiece = getRandomPiece();
  drawNextPiece();
  
  // Verificar si el juego ha terminado
  if (checkCollision()) {
    endGame();
  }
}

// Verificar y eliminar líneas completas
function checkLines() {
  let linesCleared = 0;
  
  for (let y = BOARD_HEIGHT - 1; y >= 0; y--) {
    if (board[y].every(cell => cell !== 0)) {
      board.splice(y, 1);
      board.unshift(Array(BOARD_WIDTH).fill(0));
      linesCleared++;
      y++;
    }
  }
  
  if (linesCleared > 0) {
    const points = [0, 100, 300, 500, 800];
    score += points[linesCleared] * level;
    lines += linesCleared;
    level = Math.floor(lines / 10) + 1;
    updateInfo();
  }
}

// Bajar la pieza rápidamente
function hardDrop() {
  while (movePiece(0, 1)) {}
}

// Finalizar el juego
function endGame() {
  gameOver = true;
  gameOverElement.classList.remove('hidden');
  finalScoreElement.textContent = `Puntuación: ${score}`;
  
  // Guardar puntuación si es alta
  saveHighscore(score);
}

// Guardar puntuación alta
function saveHighscore(newScore) {
  // Agregar nueva puntuación
  highscores.push({
    name: 'Jugador',
    score: newScore,
    date: new Date().toLocaleDateString()
  });
  
  // Ordenar por puntuación (descendente)
  highscores.sort((a, b) => b.score - a.score);
  
  // Mantener solo las 10 mejores
  if (highscores.length > 10) {
    highscores = highscores.slice(0, 10);
  }
  
  // Guardar en localStorage
  localStorage.setItem('tetrisHighscores', JSON.stringify(highscores));
}

// Cargar puntuaciones altas
function loadHighscores() {
  const highscoresList = document.getElementById('highscores-list');
  highscoresList.innerHTML = '';
  
  if (highscores.length === 0) {
    highscoresList.innerHTML = '<p class="no-highscores">Aún no hay puntuaciones guardadas</p>';
    return;
  }
  
  highscores.forEach((highscore, index) => {
    const highscoreItem = document.createElement('div');
    highscoreItem.className = 'highscore-item';
    highscoreItem.innerHTML = `
      <span class="highscore-rank">${index + 1}</span>
      <span class="highscore-name">${highscore.name}</span>
      <span class="highscore-score">${highscore.score}</span>
    `;
    highscoresList.appendChild(highscoreItem);
  });
}

// Bucle principal del juego
function update(time = 0) {
  if (isPaused || gameOver) {
    animationId = requestAnimationFrame(update);
    return;
  }
  
  const deltaTime = time - lastTime;
  lastTime = time;
  
  dropCounter += deltaTime;
  
  if (dropCounter > 1000 - (level - 1) * 100) {
    movePiece(0, 1);
    dropCounter = 0;
  }
  
  drawBoard();
  animationId = requestAnimationFrame(update);
}

// Reiniciar el juego
function resetGame() {
  board = createBoard();
  currentPiece = getRandomPiece();
  nextPiece = getRandomPiece();
  score = 0;
  level = 1;
  lines = 0;
  gameOver = false;
  isPaused = false;
  dropCounter = 0;
  lastTime = 0;
  currentColorIndex = 0;
  
  updateInfo();
  drawNextPiece();
  gameOverElement.classList.add('hidden');
  pauseOverlay.classList.add('hidden');
  
  if (animationId) {
    cancelAnimationFrame(animationId);
  }
  animationId = requestAnimationFrame(update);
}

// Alternar pausa
function togglePause() {
  isPaused = !isPaused;
  document.getElementById('pause-btn').textContent = isPaused ? 'REANUDAR' : 'PAUSA';
  
  if (isPaused) {
    pauseOverlay.classList.remove('hidden');
  } else {
    pauseOverlay.classList.add('hidden');
  }
}

// Inicializar el juego
function initializeGame() {
  resetGame();
  loadHighscores();
}

// Exportar funciones para uso en ui.js (CORREGIDO)
window.gameFunctions = {
  resetGame,
  togglePause,
  movePiece,
  rotatePiece,
  hardDrop,
  loadHighscores,
  initializeGame
};

// Hacer variables globales para que ui.js pueda acceder
window.board = board;
window.currentPiece = currentPiece;
window.gameOver = gameOver;
window.isPaused = isPaused;