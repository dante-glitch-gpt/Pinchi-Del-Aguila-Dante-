// Configuración de pestañas
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase activa de todos los botones y secciones
            tabButtons.forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Activar el botón y sección seleccionados
            this.classList.add('active');
            const tabId = this.id.replace('tab-', '') + '-section';
            document.getElementById(tabId).classList.add('active');
        });
    });
});

// Juego tipo "El Chavo" con movimiento por botones y voces
document.addEventListener('DOMContentLoaded', function() {
    const characters = {
        chavo: {
            element: document.getElementById('chavo'),
            speech: document.getElementById('chavo-speech'),
            phrases: [
                { text: "¡Fue sin querer queriendo!", audio: "https://www.myinstants.com/media/sounds/chavo_8_1.mp3" },
                { text: "¡Es que no me tienen paciencia!", audio: "https://www.myinstants.com/media/sounds/chavo_8.mp3" },
                { text: "¡Se me chispoteó!", audio: "https://www.myinstants.com/media/sounds/chavo-fue-sin-querer-queriendo.mp3" },
                { text: "¡Ya llegó, ya llegó!", audio: "https://www.myinstants.com/media/sounds/chavo_3.mp3" }
            ],
            x: 100,
            y: 50,
            speed: 20
        },
        quico: {
            element: document.getElementById('quico'),
            speech: document.getElementById('quico-speech'),
            phrases: [
                { text: "¡Mi mamá me lo va a prohibir!", audio: "https://www.myinstants.com/media/sounds/quico-mi-mama-me-lo-va-a-prohibir.mp3" },
                { text: "¡No me simpatizas!", audio: "https://www.myinstants.com/media/sounds/quico-no-me-simpátizas.mp3" },
                { text: "¡No te burles de mis cachetes!", audio: "https://www.myinstants.com/media/sounds/quico-cállate-cállate-que-me-enojo.mp3" },
                { text: "¡Cállate, cállate, que me enojo!", audio: "https://www.myinstants.com/media/sounds/quico-cállate-cállate-que-me-enojo.mp3" }
            ],
            x: 700,
            y: 50,
            speed: 20
        },
        donRamon: {
            element: document.getElementById('don-ramon'),
            speech: document.getElementById('don-ramon-speech'),
            phrases: [
                { text: "¡Tengo mucha hambre!", audio: "https://www.myinstants.com/media/sounds/don-ramon-tengo-mucha-hambre.mp3" },
                { text: "¡Regálame aunque sea un taco!", audio: "https://www.myinstants.com/media/sounds/don-ramon-regálame-aunque-sea-un-taco.mp3" },
                { text: "¡No me da la gana!", audio: "https://www.myinstants.com/media/sounds/don-ramon-no-me-da-la-gana.mp3" },
                { text: "¡Ay, vecina, no sea tan dura!", audio: "https://www.myinstants.com/media/sounds/don-ramon-ay-vecina-no-sea-tan-dura.mp3" }
            ],
            x: 400,
            y: 150,
            speed: 20
        }
        // ELIMINAR CHILINDRINA DEL OBJETO
    };

    // Posiciones iniciales - MODIFICAR
    function setInitialPositions() {
        characters.chavo.x = 100;
        characters.chavo.y = 50;
        characters.quico.x = 700;
        characters.quico.y = 50;
        characters.donRamon.x = 400;
        characters.donRamon.y = 150;
        // ELIMINAR LA LÍNEA DE CHILINDRINA
        
        updateCharacterPositions();
    }

    // Función para interacción entre personajes - MODIFICAR
    function interact() {
        // Mover todos los personajes al centro
        characters.chavo.x = 300;
        characters.chavo.y = 50;
        characters.quico.x = 500;
        characters.quico.y = 50;
        characters.donRamon.x = 400;
        characters.donRamon.y = 150;
        // ELIMINAR LA LÍNEA DE CHILINDRINA
        
        updateCharacterPositions();
        
        // Mostrar diálogos secuencialmente con voces - MODIFICAR
        setTimeout(() => showSpeech('chavo'), 500);
        setTimeout(() => showSpeech('quico'), 3000);
        setTimeout(() => showSpeech('donRamon'), 5500);
        // ELIMINAR EL TIMEOUT DE CHILINDRINA
    }

    // Posiciones iniciales
    function setInitialPositions() {
        characters.chavo.x = 100;
        characters.chavo.y = 50;
        characters.quico.x = 700;
        characters.quico.y = 50;
        characters.donRamon.x = 400;
        characters.donRamon.y = 150;
        characters.chilindrina.x = 300;
        characters.chilindrina.y = 200;
        
        updateCharacterPositions();
    }

    // Actualizar posiciones en pantalla
    function updateCharacterPositions() {
        for (const key in characters) {
            const character = characters[key];
            character.element.style.left = `${character.x}px`;
            character.element.style.bottom = `${character.y}px`;
        }
    }

    // Función para reproducir audio
    function playAudio(audioUrl) {
        const audio = new Audio(audioUrl);
        audio.play().catch(e => console.log("Error reproduciendo audio:", e));
    }

    // Función para mover personajes
    function moveCharacter(characterName, direction) {
        const character = characters[characterName];
        const sceneWidth = document.querySelector('.scene').offsetWidth;
        const sceneHeight = document.querySelector('.scene').offsetHeight;
        
        let dx = 0, dy = 0;
        
        switch(direction) {
            case 'up': dy = character.speed; break;
            case 'down': dy = -character.speed; break;
            case 'left': dx = -character.speed; break;
            case 'right': dx = character.speed; break;
        }
        
        // Calcular nueva posición
        let newX = character.x + dx;
        let newY = character.y + dy;
        
        // Limitar movimiento dentro de la escena
        if (newX >= 0 && newX <= sceneWidth - 120) {
            character.x = newX;
        }
        if (newY >= 0 && newY <= sceneHeight - 180) {
            character.y = newY;
        }
        
        updateCharacterPositions();
    }

    // Función para mostrar diálogo con voz
    function showSpeech(characterName) {
        const character = characters[characterName];
        const randomPhrase = character.phrases[Math.floor(Math.random() * character.phrases.length)];
        
        character.speech.textContent = randomPhrase.text;
        character.speech.classList.add('show');
        
        // Reproducir audio
        playAudio(randomPhrase.audio);
        
        // Ocultar después de 3 segundos
        setTimeout(() => {
            character.speech.classList.remove('show');
        }, 3000);
    }

    // Función para interacción entre personajes
    function interact() {
        // Mover todos los personajes al centro
        characters.chavo.x = 300;
        characters.chavo.y = 50;
        characters.quico.x = 500;
        characters.quico.y = 50;
        characters.donRamon.x = 400;
        characters.donRamon.y = 150;
        characters.chilindrina.x = 400;
        characters.chilindrina.y = 250;
        
        updateCharacterPositions();
        
        // Mostrar diálogos secuencialmente con voces
        setTimeout(() => showSpeech('chavo'), 500);
        setTimeout(() => showSpeech('quico'), 3000);
        setTimeout(() => showSpeech('donRamon'), 5500);
        setTimeout(() => showSpeech('chilindrina'), 8000);
    }

    // Función para movimiento aleatorio
    function randomMove() {
        for (const characterName in characters) {
            const directions = ['up', 'down', 'left', 'right'];
            const randomDirection = directions[Math.floor(Math.random() * directions.length)];
            moveCharacter(characterName, randomDirection);
        }
    }

    // Event listeners para botones de movimiento
    document.querySelectorAll('.move-btn').forEach(button => {
        button.addEventListener('click', function() {
            const character = this.getAttribute('data-character');
            const direction = this.getAttribute('data-direction');
            moveCharacter(character, direction);
        });
    });

    // Event listeners para botones de hablar
    document.querySelectorAll('.talk-btn').forEach(button => {
        button.addEventListener('click', function() {
            const character = this.getAttribute('data-character');
            showSpeech(character);
        });
    });

    // Event listeners para controles globales
    document.getElementById('interact').addEventListener('click', interact);
    document.getElementById('reset-positions').addEventListener('click', setInitialPositions);
    document.getElementById('random-move').addEventListener('click', randomMove);

    // Establecer posiciones iniciales
    setInitialPositions();
});