# 🎤 Guion completo de la clase
**Módulo 5 · Clase 2 — Callbacks y JSON (180 min)**

---

## 🟢 Bloque 0 — Apertura (5 min) · Slides 1-2

### Slide 1 — Portada
> **"¡Bienvenidos a la Clase 2! Si en la clase pasada entendimos POR QUÉ JavaScript puede hacer cosas 'al mismo tiempo' siendo single-threaded, hoy vamos a ver CÓMO lo hace: con callbacks. Y como vamos a recibir datos de otros lados, también vamos a hablar el idioma estándar de la web: JSON."**

- Pregunta de repaso: *"¿Alguien se acuerda qué pasaba con el `setTimeout(fn, 0)` la clase pasada? ¿Por qué no se ejecutaba inmediatamente?"*
- Pregunta de calentamiento: *"¿Quién ya ha visto algo que se llame JSON en alguna página o herramienta?"*

### Slide 2 — Tu sensei
> **"Rápido como la clase pasada, me presento de nuevo para los que llegan nuevos…"**

- 30 segundos máximo. No repitas toda la historia.
- Invita a seguir en LinkedIn/web para los que no lo hicieron.

---

## 🎯 Bloque 1 — Objetivos y mapa (5 min) · Slides 3-5

> **"Hoy tenemos 3 grandes bloques. Los callbacks son una técnica. JSON es un formato. Y al final los juntamos en un mini proyecto."**

- Slide 3: lee los objetivos por bloque.
- Slide 4: versión resumida — *"esto es lo que se tienen que llevar clavado"*.
- Slide 5: *"Lecturas del día"* → son los 3 conceptos NO negociables.

> **"Si al final de la clase me pueden explicar qué es un callback y qué es JSON con sus propias palabras, sin buscar en Google, misión cumplida."**

---

## 🧠 Bloque 2 — Callbacks en JavaScript (50-60 min) · Slides 6-7

### Slide 6 — ¿Qué es un callback?

> **"Un callback es algo que suena raro al principio pero en realidad ya lo han estado usando sin saberlo. Es simplemente: una función que le das a otra función para que la ejecute DESPUÉS."**

**Dibuja en pizarrón:**

```
  funcionA(dato, funcionB)
     │
     │  (dentro de A, en algún momento…)
     ▼
  funcionB(resultado)   ← esto es el callback
```

**Explica los 3 puntos clave:**
1. Una función se puede **pasar como argumento** — son "ciudadanos de primera clase".
2. La función que la recibe decide **cuándo llamarla**.
3. Pueden ser **síncronos** (ejecutan ya) o **asíncronos** (ejecutan después).

> **Pregunta:** *"¿Dónde creen que ya han usado callbacks sin darse cuenta?"*
> Respuestas esperadas: `addEventListener`, `setTimeout`, `.then()`, `.map()`, `.forEach()`, `.filter()`.

### Slide 7 — Analogía de la pizza 🍕

> **"Imaginen que piden una pizza a domicilio."**

- Ustedes = código principal (sigue corriendo).
- Repartidor = tarea asíncrona.
- Tu número de teléfono = el callback.
- Cuando llega la pizza → te llaman → **tú reaccionas**.

**No te quedas parado en la puerta esperando.** Eso sería síncrono y bloqueante.

**🎬 DEMO EN VIVO — `demo/01-callback-basico.js`:**

1. Antes de correrlo: lee con ellos las 3 secciones.
2. Pregunta: *"¿En qué orden salen los logs?"*
3. Anota 2-3 predicciones en pizarrón.
4. Corre `node 01-callback-basico.js`.
5. Destaca por qué "Fin" sale antes que el mensaje del setTimeout → conexión con Event Loop de la clase pasada.

**Cierre del bloque:**
> *"Callback = función que se ejecuta cuando algo termina. Esa es toda la magia."*

---

## 📦 Bloque 3 — JSON (40-50 min) · Slides 8-9

> **"Ya saben pasar funciones. Ahora necesitamos pasar DATOS. Y para eso, la web entera se puso de acuerdo en usar un formato: JSON."**

### Slide 8 — JSON: el idioma estándar

**Dibuja en pizarrón la comparación lado a lado:**

```
   OBJETO JS                  JSON (string)
  ─────────────              ─────────────────
   {                         '{
     nombre: "Ana",             "nombre": "Ana",
     edad: 22,                  "edad": 22,
     activo: true              "activo": true
   }                           }'
```

**Reglas de JSON que NO son opcionales:**
- Claves SIEMPRE entre `"comillas dobles"`.
- NO hay comillas simples.
- NO hay funciones.
- NO hay `undefined`.
- NO hay comentarios.
- NO hay coma final colgando.

> **Analogía (la del slide):** *"JSON es como un menú escrito en un restaurante. No importa qué idioma hable el cocinero ni el cliente — el menú es el mismo para todos."*

### Slide 9 — `JSON.parse` y `JSON.stringify`

**Dibuja en pizarrón:**

```
                  JSON.parse
   TEXTO  ─────────────────────▶  OBJETO JS
   (string)                        (.propiedades, .métodos)
          ◀──────────────────── 
                JSON.stringify
```

**Explica cuándo usas cada uno:**
- `JSON.parse()` — al RECIBIR datos (de un `fetch`, de un archivo, de localStorage).
- `JSON.stringify()` — al ENVIAR datos (al hacer POST, guardar en localStorage, escribir archivo).

**🎬 DEMO EN VIVO — `demo/02-json-basico.js`:**

1. Muestra la salida de `JSON.stringify` — destaca que ahora es **string**.
2. Muestra `JSON.stringify(obj, null, 2)` — la versión "bonita".
3. Muestra `JSON.parse` con la respuesta simulada del servidor.
4. **Muy importante:** muéstrales el caso del JSON mal formado y el `try/catch`.

**Preguntas de aula:**
- *"¿Por qué `typeof textoJSON` da 'string'?"*
- *"Si el servidor devuelve un JSON roto, ¿qué pasa si no pongo try/catch?"* → Crash.

> **Cierre del bloque:** *"JSON es el pasaporte de los datos. Cuando cruzas una frontera — red, disco, localStorage — los datos se convierten en string JSON. Cuando regresan a casa, se parsean."*

---

## 😈 Bloque 4 — Callback Hell (20-25 min) · Slide 10

> **"Los callbacks son buenos... hasta que empiezan a anidarse. Ahí es donde la cosa se vuelve fea."**

### Slide 10 — Pyramid of Doom

**🎬 DEMO EN VIVO — `demo/03-callback-hell.js`:**

1. Abre el archivo y **haz zoom**. No corras nada todavía.
2. Pide al aula: *"Miren la FORMA del código. ¿Qué ven?"*
3. Espera a que alguien diga "una pirámide" / "escalera" / "zigzag".
4. Ahora corre el archivo. Deja que vean los logs en orden.
5. Pregunta: *"¿Qué pasaría si tuviera que agregar un paso 5? ¿Y uno 6?"*

**Señala los 4 síntomas del callback hell:**
1. Indentación creciente hacia la derecha.
2. Manejo de errores duplicado (`if (err) return` en cada nivel).
3. Difícil de reordenar pasos.
4. Casi imposible de depurar en producción.

> **Spoiler:** *"La próxima clase vamos a ver Promises y async/await, que existen literalmente para resolver este problema. Pero necesitan sufrir callback hell primero para apreciarlas."*

---

## 🛠️ Bloque 5 — Proyecto del día (30-40 min) · Slide 11

> **"Hora de juntar todo. Tenemos `usuarios.json` con 5 usuarios. Vamos a leerlo, procesarlo con callbacks y mostrarlo bonito en consola."**

**🎬 Guía paso a paso con `demo/04-proyecto-callbacks-json.js`:**

1. Abre `usuarios.json` primero y muéstrales los datos.
2. Abre el archivo `04-proyecto-callbacks-json.js` sin correrlo.
3. Lee con ellos las 3 secciones:
   - `leerUsuarios` → envuelve `fs.readFile` + `JSON.parse`.
   - `soloActivos` / `mostrarEnConsola` → callbacks propios para procesar.
   - La llamada final que lo une todo.
4. Corre: `node 04-proyecto-callbacks-json.js`.
5. Muéstrales que se creó `usuarios-activos.json` — *"acabamos de usar stringify sin darse cuenta"*.

**Ahora abren `05-ejercicios.js`:**
- 5 ejercicios. Tienen **15-20 minutos**.
- Recorre el aula. Detecta confusiones típicas:
  - *"¿Cómo paso una función como argumento?"*
  - *"¿Por qué mi JSON.parse revienta?"*
  - *"¿Qué es el `null` en `callback(null, datos)`?"* → convención Node: primer argumento es el error.

**Para los rápidos:** `06-retos.js`.

---

## 🎁 Bloque 6 — Cierre (10 min) · Slides 12-13

### Recap
1. **Callback** = función que se ejecuta cuando algo termina.
2. **JSON** = formato de texto estándar para datos. `.parse` al recibir, `.stringify` al enviar.
3. **Callback hell** = la pirámide que hay que evitar. La próxima clase la resolvemos con Promises.

> **Pregunta abierta:** *"¿Qué se llevan que no sabían al entrar? ¿Qué les costó más?"*

### Tarea
- Terminar `05-ejercicios.js`.
- Hacer al menos 2 de los `06-retos.js`.
- **Bonus:** buscar en la consola de su navegador favorito (Instagram, YouTube) en pestaña Network un archivo JSON real y mostrarlo en clase.

> **Próxima clase:** *"Vamos a reemplazar callbacks por Promises y async/await. Al final van a escribir código asíncrono que se lea como síncrono — mágico."*

**Despídete con energía. 5 min para preguntas 1-a-1.**

---

## 🆘 Plan B (si algo falla)

| Problema | Solución rápida |
|---|---|
| No se carga `usuarios.json` | Mueve el archivo al mismo directorio o usa ruta absoluta. Muestra el error real de Node — es didáctico. |
| El grupo no capta callbacks | Vuelve a la analogía de la pizza. Dibújala de nuevo. Haz que alguien la explique al aula. |
| Sobra tiempo | Que implementen `06-retos.js` Reto 3 (refactor del callback hell con named functions). |
| Falta tiempo | Salta `03-callback-hell.js` (muéstralo 30 segundos sin correr) y ve directo al proyecto. |
| JSON.parse no da error donde lo esperas | Recuerda: comillas simples no son JSON. Muéstrales un linter online de JSON (jsonlint.com). |

---

## 💡 Consejos didácticos (del brief)

- ✅ Comienza con un ejercicio SIMPLE de función con callback (Slide 6 + Demo 1).
- ✅ Demuestra `JSON.parse` y `JSON.stringify` EN VIVO con consola.
- ✅ Usa ejemplos reales: usuarios, tareas, formularios.
- ✅ Conecta con la clase anterior: *"el callback del setTimeout ES un callback, ya lo usaron."*
- ✅ Refuerza visualmente el callback hell — no lo digas, HAZLO en pantalla.
- ✅ Haz que los alumnos creen su propio objeto y lo stringifiquen en consola.
