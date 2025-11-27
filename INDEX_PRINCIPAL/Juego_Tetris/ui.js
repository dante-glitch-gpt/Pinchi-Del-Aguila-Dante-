// INICIALIZACIÓN DE LA INTERFAZ (CORREGIDO)
function initializeUI() {
  console.log("Inicializando interfaz de usuario...");
  
  // Event Listeners para los botones del menú
  document.getElementById('start-btn').addEventListener('click', () => {
    console.log("Iniciando juego...");
    window.gameFunctions.resetGame();
    showScreen(document.getElementById('game-screen'));
  });

  document.getElementById('instructions-btn').addEventListener('click', () => {
    console.log("Mostrando instrucciones...");
    showScreen(document.getElementById('instructions-screen'));
  });

  document.getElementById('highscores-btn').addEventListener('click', () => {
    console.log("Mostrando puntuaciones...");
    window.gameFunctions.loadHighscores();
    showScreen(document.getElementById('highscores-screen'));
  });

  document.getElementById('back-from-instructions').addEventListener('click', () => {
    console.log("Volviendo al menú desde instrucciones...");
    showScreen(document.getElementById('menu-screen'));
  });

  document.getElementById('back-from-highscores').addEventListener('click', () => {
    console.log("Volviendo al menú desde puntuaciones...");
    showScreen(document.getElementById('menu-screen'));
  });

  // Event Listeners para los controles del juego
  document.getElementById('pause-btn').addEventListener('click', () => {
    console.log("Botón pausa clickeado");
    window.gameFunctions.togglePause();
  });

  document.getElementById('restart-btn').addEventListener('click', () => {
    console.log("Reiniciando juego...");
    window.gameFunctions.resetGame();
  });

  document.getElementById('menu-btn').addEventListener('click', () => {
    console.log("Volviendo al menú...");
    showScreen(document.getElementById('menu-screen'));
  });

  document.getElementById('play-again-btn').addEventListener('click', () => {
    console.log("Jugando de nuevo...");
    window.gameFunctions.resetGame();
    document.getElementById('game-over').classList.add('hidden');
  });

  document.getElementById('back-to-menu-btn').addEventListener('click', () => {
    console.log("Volviendo al menú desde game over...");
    showScreen(document.getElementById('menu-screen'));
  });

  // CONTROLES DE TECLADO - CORREGIDOS
  document.addEventListener('keydown', (event) => {
    const gameScreen = document.getElementById('game-screen');
    if (gameScreen.classList.contains('hidden')) return;
    
    // Verificar si el juego está en pausa o terminado
    if (window.gameOver || window.isPaused || !window.currentPiece) return;
    
    console.log("Tecla presionada:", event.key);
    
    switch (event.key) {
      case 'ArrowLeft':
        window.gameFunctions.movePiece(-1, 0);
        break;
      case 'ArrowRight':
        window.gameFunctions.movePiece(1, 0);
        break;
      case 'ArrowDown':
        window.gameFunctions.movePiece(0, 1);
        break;
      case 'ArrowUp':
        window.gameFunctions.rotatePiece();
        break;
      case ' ':
        window.gameFunctions.hardDrop();
        break;
      case 'p':
      case 'P':
        window.gameFunctions.togglePause();
        break;
      case 'r':
      case 'R':
        window.gameFunctions.resetGame();
        break;
      case 'm':
      case 'M':
        showScreen(document.getElementById('menu-screen'));
        break;
    }
  });

  // Efectos visuales para botones
  const buttons = document.querySelectorAll('button');
  buttons.forEach(button => {
    button.addEventListener('mousedown', () => {
      button.style.transform = 'scale(0.95)';
    });
    
    button.addEventListener('mouseup', () => {
      button.style.transform = '';
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  });

  console.log("Interfaz de usuario inicializada correctamente");
}

// Cambiar entre pantallas
function showScreen(screen) {
  console.log("Cambiando a pantalla:", screen.id);
  document.getElementById('menu-screen').classList.add('hidden');
  document.getElementById('game-screen').classList.add('hidden');
  document.getElementById('instructions-screen').classList.add('hidden');
  document.getElementById('highscores-screen').classList.add('hidden');
  
  screen.classList.remove('hidden');
}

// Inicializar cuando la página cargue
window.addEventListener('DOMContentLoaded', () => {
  console.log("DOM cargado, inicializando...");
  initializeUI();
  window.gameFunctions.initializeGame();
});