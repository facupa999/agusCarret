# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Architecture

El juego del Ahorcado consiste en dos implementaciones principales:

### `ahorcado/script.js`
Archivo principal que define toda la lógica del juego. Contiene:
- Estado del juego en `gameState`
- Configuración en `CONFIG` con palabras, máximo de errores y niveles
- Funciones para manejar teclas, renderizar palabras, mostrar ahorcado
- Manejo de condiciones de victoria y derrota

### `ahorcado/game.js`
Archivo legacy que contiene una implementación diferente del mismo juego con:
- Variables globales `currentWordIndex`, `guessedLetters`, `mistakes`
- Funciones `showWord()`, `handleGuess()`, `isWordComplete()`
- Elementos del DOM con ID `word-display`, `keyboard`, `lives`, `mistakes`

**Nota:** Hay duplicación de lógica. Ambos archivos pueden coexistir temporalmente.

### `ahorcado/index.html`
Estructura HTML con elementos del DOM que ambos scripts acceden:
- `#word-display`: Contenedor de slots de letras
- `#keyboard`: Contenedor de botones del teclado virtual
- `#message`: Elemento para mostrar mensajes al jugador
- `#hearts-container`: Corazones de intentos restantes
- `#mistakes-count`: Contador de errores

### `ahorcado/styles.css`
Estilos para `game-container` (contenedor principal).

### `ahorcado/style.css`
Estilos adicionales (replican estilos de `styles.css` en parte).

## Estructura de archivos

```
ahorcado/
├── index.html      # Estructura HTML del juego
├── styles.css      # Estilos CSS principales
├── script.js       # Lógica principal del juego (usado por index.html)
├── game.js         # Implementación legacy (usar con precaución)
└── instructions.md # Documentación del usuario
```

## Conceptos clave

- **Palabras:** `['nave', 'tanque', 'aeronave']`
- **Errores máximos:** 6 (se muestran con corazones ❤️/💔)
- **Niveles:** 3 progresivos, seleccionando palabras de forma secuencial
- **Ahorcado:** SVG con 6 partes que aparecen según los errores

## Funciones principales en script.js

| Función | Descripción |
|---------|-------------|
| `initGame()` | Inicializa el juego |
| `createEmptySlots()` | Crea los slots vacíos para la palabra |
| `startLevel()` | Inicia un nuevo nivel con palabra seleccionada |
| `handleKeyPress(letter)` | Maneja intento de letra |
| `renderWord()` | Renderiza la palabra actual |
| `gameWin()` | Maneja victoria en nivel |
| `gameLoss()` | Maneja derrota |
| `restartGame()` | Reinicia el juego completo |

## Guardrails implementados

El código incluye verificaciones de estado:
- `gameState.isPlaying` para evitar acciones cuando no se puede jugar
- Verificación de palabras existentes antes de seleccionar
- Guardrails en `gameWin()` y `gameLoss()` para cuando se completan todos los niveles

## Uso con Ruflo MCP

Este proyecto puede integrar Ruflo para:
- Guardar progreso de juego
- Analizar estadísticas de partidas
- Reconocer patrones de juego

## Correcciones recientes

- Unificación de selección de palabras (todas las palabras en un array largo)
- Corrección de referencias a elementos del DOM (`hearts-container` vs `hearts`)
- Guardrails para evitar errores cuando no hay flujo de datos
- Manejo de condiciones de fin de juego
