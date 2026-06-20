// ═══════════════════════════
//   JUEGO DEL AHORCADO - Script Principal Mejorado
// ═══════════════════════════

// ────┼─────────────────────
//   CONFIGURACIÓN
// ────┼─────────────────────

const CONFIG = {
    // 30 palabras para 3 niveles (10 palabras por nivel)
    words: [
        // Nivel 1: Palabras cortas (índices 0-9)
        'nave', 'tanque', 'aeronave', 'moto', 'bici', 'coche', 'valla', 'malla', 'avion', 'tren',
        // Nivel 2: Animales (índices 10-19)
        'elefante', 'cocodrilo', 'delfin', 'ballena', 'tiburon', 'pinguino', 'jirafa', 'tigre',
        'caballo', 'leon',
        // Nivel 3: Tecnología (índices 20-29)
        'computadora', 'televisor', 'aeroplanos', 'semifondo', 'telegrafista', 'antropologia',
        'programacion', 'celular', 'tableta', 'auriculares', 'teclado'
    ],
    maxMistakes: 6,
    levels: 3,
    bodyParts: [
        'head',    // Cabeza
        'body',    // Cuerpo
        'left-arm', // Brazo izquierdo
        'right-arm', // Brazo derecho
        'left-leg', // Pierna izquierda
        'right-leg'  // Pierna derecha
    ],
    bodyLabels: {
        head: 'Cabeza',
        body: 'Cuerpo',
        'left-arm': 'Brazo izquierdo',
        'right-arm': 'Brazo derecho',
        'left-leg': 'Pierna izquierda',
        'right-leg': 'Pierna derecha'
    },
    // Estado para mostrar/ocultar palabra
    wordVisible: false
};

// ────┼─────────────────────
//   ESTADO DEL JUEGO
// ────┼─────────────────────

let gameState = {
    currentWord: '',
    guessedLetters: new Set(),
    mistakes: 0,
    level: 1,
    isPlaying: false,
    wordIndex: 0,
    bodyPartsRevealed: 0, // Contador de partes del cuerpo reveladas
    wordVisible: CONFIG.wordVisible // Estado para mostrar/ocultar palabra
};

// ────┼─────────────────────
//   ELEMENTOS DEL DOM
// ────┼─────────────────────

const elements = {
    wordDisplay: document.getElementById('word-display'),
    keyboard: document.getElementById('keyboard'),
    hearts: document.getElementById('hearts-container'),
    mistakesCount: document.getElementById('mistakes-count'),
    level: document.getElementById('level'),
    message: document.getElementById('message'),
    restartBtn: document.getElementById('restart-btn'),
    gallowsParts: Array.from(document.querySelectorAll('.gallows-part')),
    gallowsContainer: document.getElementById('gallows-container')
};

// Guardrail: Verificar que los elementos críticos existen
function verifyElements() {
    const criticalElements = [
        'wordDisplay', 'keyboard', 'hearts',
        'mistakesCount', 'level', 'message', 'gallowsContainer'
    ];

    const missing = criticalElements.filter(el => !elements[el]);

    if (missing.length > 0) {
        console.error('Elementos del DOM faltantes:', missing);
        alert('Error: Algunos elementos del DOM no existen. Verifica el HTML.');
        return false;
    }

    return true;
}

// ────┼─────────────────────
//   INICIALIZACIÓN DEL JUEGO
// ────┼─────────────────────

function initGame() {
    // Guardrail: Verificar elementos del DOM
    if (!verifyElements()) {
        return;
    }

    // Generar el teclado completo
    createKeyboard();
    // Configurar eventos
    setupEventListeners();
    // Iniciar el primer nivel (crea los slots correctos)
    startLevel();
}

// ────┼─────────────────────
//   CREAR EL TECLADO
// ────┼─────────────────────

function createKeyboard() {
    // Guardrail: Verificar que el contenedor existe
    if (!elements.keyboard) return;

    const letters = 'abcdefghijklmnopqrstuvwxyzñ';

    letters.split('').forEach(letter => {
        const btn = document.createElement('button');
        btn.className = 'key-btn';
        btn.textContent = letter;
        btn.dataset.letter = letter;

        btn.addEventListener('click', () => handleKeyPress(letter));

        elements.keyboard.appendChild(btn);
    });
}

// ────┼─────────────────────
//   CREAR LOS SLOTS DE LA PALABRA (vacíos)
// ────┼─────────────────────

function createEmptySlots(wordLength) {
    // Guardrail: Verificar que el contenedor existe
    if (!elements.wordDisplay) return;

    elements.wordDisplay.innerHTML = '';
    // Limpiar clases previas del contenedor
    elements.wordDisplay.className = 'word-display';

    const length = wordLength || 10; // Default si no hay palabra definida

    for (let i = 0; i < length; i++) {
        const slot = document.createElement('div');
        slot.className = 'letter-slot';
        slot.dataset.index = i;
        elements.wordDisplay.appendChild(slot);
    }
}

// ────┼─────────────────────
//   INICIAR UN NUEVO NIVEL
// ────┼─────────────────────

function startLevel() {
    // Guardrail: Verificar si hay niveles restantes
    if (gameState.level > CONFIG.levels) {
        gameState.isPlaying = false;
        showMessage('🏆 ¡Juego Completado!', 'Has completado todas las rondas!', 'victory');
        return;
    }

    // Seleccionar palabra por nivel (10 palabras por nivel)
    const wordIndex = (gameState.level - 1) * 10;
    const word = CONFIG.words[wordIndex];

    // Guardrail: Verificar que la palabra existe
    if (!word) {
        // Fallback si no hay palabra definida para este nivel
        gameState.isPlaying = false;
        showMessage('🏆 ¡Juego Completado!', 'Has completado todas las palabras!', 'victory');
        return;
    }

    // Calcular longitud de la palabra (sin espacios)
    const wordLength = word.replace(/\s/g, '').length;

    gameState.currentWord = word;
    gameState.mistakes = 0;
    gameState.guessedLetters.clear();
    gameState.bodyPartsRevealed = 0; // Resetear partes del cuerpo
    gameState.isPlaying = true;

    // Resetear slots con la longitud correcta
    createEmptySlots(wordLength);

    updateStats();
    renderWord();

    // Limpiar mensaje anterior
    showMessage('¡Nivel ' + gameState.level + '!', 'Adivina la palabra sin verla', 'info');
}

// ────┼─────────────────────
//   ACTUALIZAR LAS ESTADÍSTICAS
// ────┼─────────────────────

function updateStats() {
    // Guardrail: Verificar que los elementos existen
    if (!elements.hearts || !elements.mistakesCount) return;

    // Actualizar corazones (se apagan según los errores)
    elements.hearts.innerHTML = '';

    for (let i = 0; i < CONFIG.maxMistakes; i++) {
        const heart = document.createElement('span');
        heart.className = 'heart' + (i < CONFIG.maxMistakes - gameState.mistakes ? '' : ' lost');
        heart.textContent = i < CONFIG.maxMistakes - gameState.mistakes ? '❤️' : '💔';
        elements.hearts.appendChild(heart);
    }

    // Actualizar contador de errores
    elements.mistakesCount.textContent = `${gameState.mistakes}/${CONFIG.maxMistakes}`;

    // Actualizar nivel (formato "1/3")
    if (elements.level) {
        elements.level.textContent = `${gameState.level}/${CONFIG.levels}`;
    }
}

// ────┼─────────────────────
//   RENDERIZAR LA PALABRA
// ────┼─────────────────────

function renderWord() {
    // Guardrail: Verificar que existe una palabra
    if (!gameState.currentWord) return;

    const slots = document.querySelectorAll('.letter-slot');
    let lettersFound = 0; // Contador local para este render

    // Limpiar clases previas
    elements.wordDisplay.className = 'word-display';

    // Decidir si mostrar u ocultar la palabra
    const shouldShowWord = gameState.wordVisible;

    slots.forEach((slot, index) => {
        const letter = gameState.currentWord[index];

        if (!letter) {
            // Slot sin letra correspondiente
            slot.textContent = '';
            slot.className = 'letter-slot';
            return;
        }

        // Comparación case-insensitive
        const letterLower = letter.toLowerCase();
        const isGuessed = gameState.guessedLetters.has(letterLower);

        if (shouldShowWord) {
            // Mostrar la palabra (aunque no adivinada) - NO cuenta como letra adivinada
            slot.textContent = letter.toUpperCase();
            slot.className = 'letter-slot guessed';

            // Solo añadimos la clase 'correct' si la letra fue realmente adivinada
            if (isGuessed) {
                slot.classList.add('correct');
                lettersFound++;
            } else {
                // Clases visuales para letras visibles pero no adivinadas
                slot.classList.add('visible');
            }
        } else if (isGuessed) {
            // Solo mostrar letras adivinadas (modo oculto)
            slot.textContent = letter.toUpperCase();
            slot.className = 'letter-slot guessed';
            slot.classList.add('correct');
            lettersFound++;
        } else {
            // No mostrar ni letras adivinadas ni letras ocultas
            slot.textContent = '';
            slot.className = 'letter-slot';
        }
    });

    // Verificar victoria usando el contador local (solo letras realmente adivinadas)
    const wordLength = gameState.currentWord.replace(/\s/g, '').length;
    if (lettersFound === wordLength && gameState.isPlaying) {
        gameWin();
    }
}

// ────┼─────────────────────
//   MANEJAR TECLA PRESIONADA
// ────┼─────────────────────

function handleKeyPress(letter) {
    // Guardrail: Verificar que se puede jugar (bloquea input durante transiciones)
    if (!gameState.isPlaying) return;

    // Guardrail: Bloquea input durante transición de nivel
    if (gameState.transitioning) return;

    // Normalizar letra a minúscula
    const normalizedLetter = letter.toLowerCase();

    // Verificar si ya fue adivinada
    if (gameState.guessedLetters.has(normalizedLetter)) return;

    // Guardrail: Verificar que exista una palabra actual
    if (!gameState.currentWord) return;

    // Marcar como adivinada (guardar normalizada)
    gameState.guessedLetters.add(normalizedLetter);

    // Comparación case-insensitive
    const wordLower = gameState.currentWord.toLowerCase();

    // Determinar si es correcta o incorrecta
    if (wordLower.includes(normalizedLetter)) {
        // Letra correcta
        renderWord();

        // Deshabilitar el botón
        disableButton(normalizedLetter);
    } else {
        // Letra incorrecta
        gameState.mistakes++;
        updateStats();

        // Mostrar parte del ahorcado (persona)
        showBodyPart(gameState.mistakes);

        // Deshabilitar el botón
        disableButton(normalizedLetter);

        // Verificar derrota
        if (gameState.mistakes >= CONFIG.maxMistakes) {
            gameLoss();
        }
    }
}

// ────┼─────────────────────
//   DESEABILITAR BOTÓN
// ────┼─────────────────────

function disableButton(letter) {
    const btn = document.querySelector(`.key-btn[data-letter="${letter.toLowerCase()}"]`);
    if (btn) {
        btn.disabled = true;

        // Comparación case-insensitive para verificar si la letra está en la palabra
        const letterLower = letter.toLowerCase();
        const wordLower = gameState.currentWord.toLowerCase();

        if (wordLower.includes(letterLower)) {
            btn.classList.add('guessed-correct');
        } else {
            btn.classList.add('guessed-wrong');
        }
    }
}

// ────┼─────────────────────
//   MOSTRAR PARTE DEL AHORCADO (PERSONA)
// ────┼─────────────────────

function showBodyPart(partNumber) {
    // Guardrail: Verificar que las partes del cuerpo existen
    if (!elements.gallowsParts || elements.gallowsParts.length === 0) return;

    if (partNumber <= CONFIG.maxMistakes && elements.gallowsParts[partNumber - 1]) {
        elements.gallowsParts[partNumber - 1].style.display = 'block';
        gameState.bodyPartsRevealed++;
    }
}

// ────┼─────────────────────
//   VICTORIA EN EL NIVEL
// ────┼─────────────────────

function gameWin() {
    // Mostrar mensaje de victoria usando la palabra actual (sin mostrar undefined)
    showMessage(
        '🎉 ¡Excelente!',
        `Has adivinado la palabra y la palabra se revela: ${gameState.currentWord}`,
        'victory'
    );

    // Bloquear input durante transición
    gameState.transitioning = true;

    // Esperar un poco y pasar al siguiente nivel
    setTimeout(() => {
        gameState.transitioning = false;
        if (gameState.level < CONFIG.levels) {
            gameState.level++;
            startLevel();
        } else {
            // Juego completado - guardrail para evitar errores
            gameState.currentWord = '';
            showMessage(
                '🏆 ¡Juego Completado!',
                '¡Has ganado todas las rondas!',
                'victory'
            );
        }
    }, 3000);
}

// ────┼─────────────────────
//   DERROTA
// ────┼─────────────────────

function gameLoss() {
    // Mostrar mensaje de derrota usando la palabra actual (sin mostrar undefined)
    showMessage(
        '💔 ¡Perdiste!',
        `La palabra era: ${gameState.currentWord || '????'}`,
        'defeat'
    );

    setTimeout(() => {
        // Al perder, reinicia el mismo nivel (reintento)
        gameState.mistakes = 0;
        gameState.guessedLetters.clear();
        gameState.bodyPartsRevealed = 0;
        gameState.currentWord = '';
        gameState.isPlaying = true;

        resetUI();
        startLevel();
    }, 3000);
}

// ────┼─────────────────────
//   MOSTRAR MENSAJE
// ────┼─────────────────────

function showMessage(title, subtitle, type) {
    // Guardrail: Verificar que el elemento existe
    if (!elements.message) return;

    elements.message.className = 'message ' + type;

    // Sanitizar contenido para prevenir XSS
    const safeTitle = String(title).replace(/[<>]/g, '');
    const safeSubtitle = String(subtitle || '').replace(/[<>]/g, '');

    elements.message.innerHTML = `
        <div class="message-title">${safeTitle}</div>
        ${safeSubtitle ? `<div class="message-subtitle">${safeSubtitle}</div>` : ''}
    `;
}

// ────┼─────────────────────
//   CONFIGURAR EVENT LISTENERS
// ────┼─────────────────────

function setupEventListeners() {
    // Guardrail: Verificar que el botón de reiniciar existe
    if (elements.restartBtn) {
        elements.restartBtn.addEventListener('click', restartGame);
    } else {
        console.warn('Botón de reiniciar no encontrado');
    }

    // Guardrail: Verificar que el botón toggle existe
    const toggleBtn = document.getElementById('toggle-word-btn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            // Alternar el estado de visibilidad de la palabra
            gameState.wordVisible = !gameState.wordVisible;
            // Actualizar texto del botón
            toggleBtn.textContent = gameState.wordVisible ? '👁️ Ocultar Palabra' : '👁️ Mostrar Palabra';
            showMessage(
                '👁️ Palabra ' + (gameState.wordVisible ? 'Visible' : 'Oculta'),
                'Has ' + (gameState.wordVisible ? 'mostrado' : 'ocultado') + ' la palabra.',
                'info'
            );
            // Re-renderizar la palabra con el nuevo estado
            renderWord();
        });
    } else {
        console.warn('Botón toggle de palabra no encontrado');
    }

    // Eventos de teclado físico
    document.addEventListener('keydown', (e) => {
        const key = e.key.toLowerCase();

        // Ignorar teclas especiales
        if (key.length === 1 && /^[a-zñ]$/.test(key)) {
            handleKeyPress(key);
        }
    });
}

// ────┼─────────────────────
//   REINICIAR JUEGO
// ────┼─────────────────────

function restartGame() {
    // Resetear estado completo
    gameState.level = 1;
    gameState.mistakes = 0;
    gameState.guessedLetters.clear();
    gameState.isPlaying = true;
    gameState.bodyPartsRevealed = 0;
    gameState.currentWord = '';
    gameState.wordVisible = CONFIG.wordVisible;

    // Resetear UI completa
    resetUI();
    showMessage('🔄 Juego Reiniciado', '', 'info');

    setTimeout(() => {
        startLevel();
    }, 500);
}

// Resetear toda la UI del juego
function resetUI() {
    // Guardrail: Verificar elementos antes de resetear
    if (!elements.keyboard || !elements.wordDisplay) return;

    // Resetear partes del ahorcado (ocultar todas)
    if (elements.gallowsParts) {
        elements.gallowsParts.forEach(part => {
            part.style.display = 'none';
        });
    }

    // Limpiar y regenerar teclado
    elements.keyboard.innerHTML = '';
    createKeyboard();

    // Limpiar contenedor de palabras
    elements.wordDisplay.innerHTML = '';
    elements.wordDisplay.className = 'word-display';
}

// ────┼─────────────────────
//   INICIALIZAR AL CARGAR
// ────┼─────────────────────

document.addEventListener('DOMContentLoaded', initGame);
