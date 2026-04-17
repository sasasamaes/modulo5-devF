# 📚 Clase 1 — Módulo 5 · Materiales del profesor

Carpeta con todos los recursos para impartir la clase de **Event Loop + Cliente-Servidor + Postman**.

---

## 📦 Contenido

| Archivo | Para qué sirve | Cuándo usarlo |
|---|---|---|
| `01-event-loop.js` | Demo mínima del orden sync → microtask → macrotask | Bloque 1 (Asincronía), tras explicar el Event Loop |
| `02-fetch-async.js` | Demo combinando fetch + setTimeout + Promise | Bloque 1, después de la analogía de la cocina |
| `03-reto-alumnos.js` | Reto para que los alumnos PREDIGAN el output | Bloque 4 (Proyecto del día) |
| `guion-postman.md` | Guion paso a paso de la demo en vivo de Postman | Bloque 3 (Postman) |

---

## ⚙️ Requisitos

- **Node.js 18+** (para `fetch` nativo en `02-fetch-async.js`).
- **Postman** (escritorio o web).
- Navegador con internet para JSONPlaceholder.

```bash
node --version    # debe ser >= 18
```

---

## ▶️ Cómo correr las demos

```bash
cd demo
node 01-event-loop.js
node 02-fetch-async.js
node 03-reto-alumnos.js
```

---

## 🕒 Sugerencia de ritmo (180 min total)

| Tiempo | Bloque | Material |
|---|---|---|
| 0:00 – 0:05 | Bienvenida + presentación del sensei | Slides 1-2 |
| 0:05 – 0:15 | Objetivos y agenda | Slides 3-4 |
| 0:15 – 0:55 | **Asincronía + Event Loop** | Slides 5-6 + `01-event-loop.js` + `02-fetch-async.js` |
| 0:55 – 1:20 | **Cliente-Servidor** | Slide 7 |
| 1:20 – 1:45 | **Postman demo en vivo** | Slides 8-9 + `guion-postman.md` |
| 1:45 – 2:15 | **Proyecto del día** (manos a la obra) | Slide 10 + `03-reto-alumnos.js` |
| 2:15 – 2:30 | Recap + tarea + Q&A | Slides 11-12 |

---

## 💡 Tips finales

- **Habla menos, demuestra más.** Cada concepto abstracto debe tener una demo o un dibujo en pizarrón.
- **Pregunta antes de revelar.** Cuando muestres un `console.log`, primero pregunta qué creen que va a imprimir.
- **Si pierdes al grupo**, vuelve a la analogía de la cocina (slide 6). Funciona siempre.
- **Recurso visual extra:** [latentflip.com/loupe](http://latentflip.com/loupe) — visualizador interactivo del Event Loop.
