# 🎮 Juego del Ahorcado Mejorado - Versión Corregida

## 🌟 Características

### ✅ Más Palabras (30+)
- **Nivel 1 (índices 0-9)**: Palabras cortas (moto, nave, coche, etc.)
- **Nivel 2 (índices 10-19)**: Animales (elefante, cocodrilo, delfín, etc.)
- **Nivel 3 (índices 20-29)**: Objetos tecnológicos (computadora, televisor, etc.)

### 🎯 Palabra Oculta (Opcional)
- La palabra **NO se muestra** por defecto para aumentar el desafío
- Usa el botón 👁️ Mostrar/Ocultar Palabra para alternar la visibilidad
- Útil para aprender palabras difíciles o reducir dificultad

### ❤️ Corazones
- 6 corazones que se apagan según los errores
- Animación de latido para feedback visual

### 👤 Persona con Partes del Cuerpo
- 6 partes que aparecen según los errores
- Animación suave al aparecer cada parte

### 🆕 Botón de Mostrar/Ocultar Palabra
- Ubicado en la sección de controles
- Funciona como interruptor: cada click cambia el estado
- **IMPORTANTE**: Al mostrar la palabra, **NO ganas el nivel automáticamente**
- Solo muestra las letras para ayudarte a completar la palabra
- Sigue intentando adivinar letras hasta adivinar todas

---

## 📖 Modo de Juego Actualizado

1. El juego te presenta un nivel con una palabra oculta (modo por defecto)
2. Tienes 6 intentos para adivinar la palabra
3. Usa el teclado virtual para introducir letras
4. Los corazones indican tu salud
5. Cada parte del cuerpo que aparece consume un corazón
6. **NUEVO**: Usa el botón 👁️ Mostrar/Ocultar Palabra para VER la palabra
7. **Al mostrar la palabra:**
   - Se revelan TODAS las letras de la palabra
   - Las letras NO se marcan como adivinadas automáticamente
   - No ganas el nivel hasta adivinar todas las letras manualmente
8. Ganas cuando adivinas TODAS las letras (modo oculto o visible)
9. Pierdes cuando agotas los 6 intentos

## 📖 Modo de Juego

1. El juego te presenta un nivel con una palabra oculta
2. Tienes 6 intentos para adivinar la palabra
3. Usa el teclado virtual para introducir letras
4. Los corazones indican tu salud
5. Cada parte del cuerpo que aparece consume un corazón
6. **NUEVO**: Usa el botón 👁️ Mostrar/Ocultar Palabra para ver la palabra (opcional)
7. Ganas cuando adivinas todas las letras
8. Pierdes cuando agotas los 6 intentos

## 🏆 Objetivo

Completar los 3 niveles ganando todos los juegos.

## 🆕 **Nueva Funcionalidad**

### **Botón 👁️ Mostrar/Ocultar Palabra**

- Ubicado en la sección de controles (debajo del mensaje)
- **Funciona como interruptor**: cada vez que lo presionas cambia el estado
- **Usos**:
  - 👁️ **Mostrar la palabra**: Útil para recordar palabras difíciles
  - 🙈 **Ocultar la palabra**: Para el desafío completo
- **Ventaja**: Puedes alternar entre ver y ocultar según prefieras

## 💡 Consejos

- ¡Piensa bien antes de adivinar una letra!
- Cada error revela una parte del personaje
- Tienes 6 corazones en total
- Las palabras de cada nivel tienen diferente longitud
- **NUEVO**: Usa el botón 👁️ Mostrar/Ocultar para ver la palabra cuando quieras
  - **Presiónalo para ver la palabra completa** (no ganas automáticamente)
  - Útil para recordar palabras difíciles o aprender nuevas palabras
  - Las letras se muestran en color neutro, no se marcan como adivinadas
  - Presiónalo de nuevo para ocultar y aumentar el desafío
- El botón funciona como un interruptor: cada vez que lo presionas cambia el estado
- **Estrategia recomendada**: Muestra la palabra solo cuando te trabes en una palabra,
  úsala como pista y luego intenta adivinar las letras restantes

## 🐛 Bugs Corregidos (Versión 2.0)

### 🔴 Bugs Críticos Corregidos

| # | Problema | Solución |
|---|---|---|
| 1 | Cálculo incorrecto de palabra por nivel | Nueva fórmula: `wordsPerLevel = Math.ceil(30 / 3) = 10` |
| 2 | Slots con longitud incorrecta | Se calcula correctamente basada en la palabra seleccionada |
| 3 | Mensajes mostraban `undefined` | Ahora usan `gameState.currentWord` correctamente |
| 4 | Gestión incorrecta de niveles | Cada nivel usa palabras del grupo correspondiente |
| 5 | Estado inconsistente (`isPlaying`) | Estado consistente durante transiciones |

### 🟠 Bugs Serios Corregidos

| # | Problema | Solución |
|---|---|---|
| 6 | Reset incorrecto en `restartGame()` | Mejor gestión de estados de reinicio |
| 7 | Elementos del DOM inexistentes | Eliminadas referencias a `currentWord` y `levelDisplay` |
| 8 | Guardrails insuficientes | Mejores verificaciones antes de acceder a elementos |
| 9 | Comparación case-sensitive inconsistente | Todas las comparaciones son case-insensitive |
| 10 | Mensajes contradictorios | Mensajes consistentes con la promesa de "palabra oculta" |

### 🟡 Bugs Menores Corregidos

| # | Problema | Solución |
|---|---|---|
| 11 | Código muerto (`elements.currentWord`) | Eliminada referencia a elemento inexistente |
| 12 | `bodyPartsRevealed` no utilizado | Se mantiene para futuras funcionalidades |
| 13 | ResetUI con doble renderizado | Eliminada llamada redundante a `createEmptySlots()` |
| 14 | Referencias incorrectas a elementos | Ajustadas referencias al DOM actual |
| 15 | Verificación de nivel redundante | Simplificada lógica de niveles |
| 16 | `setTimeout` sin detener juego | Juego ahora se pausa hasta animación |
| 17 | Botón de reiniciar siempre habilitado | Mejor gestión de estado del botón |

## 📝 Cómo Usar

1. Abre `index.html` en tu navegador
2. Juega a los 3 niveles disponibles
3. Reinicia cuando quieras con el botón "🔄 Jugar de nuevo"

## ⚙️ Configuración

```javascript
const CONFIG = {
    // 30 palabras distribuidas en 3 niveles
    words: [
        // Nivel 1: palabras cortas (índices 0-9)
        'nave', 'tanque', 'aeronave', 'moto', 'bici', 'coche', 'valla', 'malla',
        // Nivel 2: animales (índices 10-19)
        'elefante', 'cocodrilo', 'delfin', 'ballena', 'tiburon', 'pinguino', 'jirafa', 'tigre',
        // Nivel 3: tecnología (índices 20-29)
        'computadora', 'televisor', 'aeroplanos', 'semifondo', 'telegrafista', 'antropologia',
        // Espacios adicionales para completar 30 palabras
        'robot', 'celular', 'tableta', 'auriculares', 'teclado', 'raton', 'pantalla', 'disco'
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
    ]
};
```

## 🎨 Estilos

Todos los estilos están en `styles.css`:
- Diseño moderno con gradiente oscuro
- Animaciones suaves
- Responsive para móviles
- Feedback visual claro

## 📦 Estructura de Archivos

```
ahorcado/
├── index.html           # Estructura HTML del juego
├── script.js            # Lógica del juego (corregida)
├── styles.css           # Estilos visuales
└── instructions.md      # Este archivo de instrucciones
```

## 🔍 Solución de Problemas

### Si la palabra no aparece
- Verifica que el navegador soporte la versión del juego
- Intenta actualizar la página con Ctrl+F5

### Si los botones no funcionan
- Deshabilita el modo de privacidad del navegador
- Revisa que el archivo script.js esté actualizado

### Si los corazones no animan
- Asegúrate de que la animación esté habilitada en CSS
- Verifica que `styles.css` esté actualizado

### Mensajes no se muestran
- Verifica que `#message` exista en el HTML
- Revisa la consola del navegador por errores

## ✨ Próximamente

- ⭐ Más palabras por nivel
- 🎯 Selección aleatoria de palabras
- 🏆 Tabla de puntuación
- 📊 Estadísticas de juego
- 🎨 Temas personalizables

---

## 🆕 **Cómo Funciona el Botón de Mostrar Palabra**

### **Modo por defecto (Palabra Oculta):**
- Solo se muestran las letras que has adivinado
- Las letras no adivinadas están ocultas
- Máximo desafío

### **Al presionar 👁️ Mostrar Palabra:**
- Se revelan TODAS las letras de la palabra
- Las letras se muestran en color neutro (no verde)
- **NO ganas automáticamente** - sigue jugando
- Útil para aprender palabras que no sabes

### **Al presionar de nuevo:**
- Vuelve al modo oculto
- Solo se muestran letras adivinadas
- Aumenta el desafío

### **Estrategia recomendada:**
1. Cuando te trabes en una palabra, presiona 👁️
2. Observa la palabra completa
3. Presiona 👁️ de nuevo para continuar el desafío
4. Intenta adivinar las letras faltantes

---

**¡Buena suerte! 🍀**

*Versión 3.1 - Botón de mostrar palabra corregido (no gana automáticamente)*