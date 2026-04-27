# 📚 Recursos — Clase 4: Promesas y async/await

Material curado para profundizar después de clase. Ordenado de menos a más denso: empieza por los primeros y baja a las especificaciones si quieres la letra chica.

---

## 🎯 Documentación oficial (la fuente de verdad)

- **MDN · `Promise`** — referencia completa del objeto y sus métodos.
  https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Promise
- **MDN · Guía de "Usar promesas"** — tutorial paso a paso con ejemplos.
  https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Using_promises
- **MDN · `async function`** — cómo declarar funciones async y qué devuelven.
  https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/async_function
- **MDN · operador `await`** — la regla "await solo dentro de async" y top-level await.
  https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/await
- **MDN · `try...catch`** — cómo aplica el mismo try/catch de siempre al código async.
  https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/try...catch

---

## 🎥 Videos recomendados (en español)

- **Midudev · "async/await en JavaScript"** — 20 min, conversión en vivo de .then a async/await.
  https://www.youtube.com/watch?v=l0lKD6T_mtg
- **Fazt · "Promesas en JavaScript desde cero"** — 30 min, construye promesas con `new Promise`.
  https://www.youtube.com/watch?v=jFsqVa16Xj4
- **Carlos Azaustre · "Callbacks, Promises y async/await"** — 25 min, comparación directa de los 3 estilos.
  https://www.youtube.com/watch?v=glAMZvP2H_Y

## 🎥 Videos recomendados (en inglés)

- **Fireship · "JavaScript Promise in 100 Seconds"** — 1:40 min, resumen visual perfecto.
  https://www.youtube.com/watch?v=RvYYCGs45L4
- **Jake Archibald · "In The Loop" (JSConf Asia)** — 34 min, el event loop explicado con microtasks y promesas. Oro puro.
  https://www.youtube.com/watch?v=cCOL7MC4Pl0

---

## 📝 Artículos para leer

- **javascript.info · "Promise"** — capítulo entero, el más didáctico en la web.
  https://es.javascript.info/promise-basics
- **javascript.info · "Async/await"** — continuación natural del anterior.
  https://es.javascript.info/async-await
- **javascript.info · "Promise API"** — explica `Promise.all`, `allSettled`, `race`, `any`.
  https://es.javascript.info/promise-api
- **web.dev · "Promises: an introduction"** (Jake Archibald) — clásico indispensable.
  https://web.dev/articles/promises?hl=es

---

## 🧪 Playgrounds para practicar

- **JSFiddle** — corre JS en el navegador sin instalar nada.
  https://jsfiddle.net/
- **CodeSandbox** — proyectos node.js completos con `package.json`.
  https://codesandbox.io/
- **Replit** — ideal para ejecutar los demos de esta clase sin instalar Node.
  https://replit.com/
- **Promise Visualizer** — ve una promesa cambiar de estado en vivo.
  https://bevacqua.github.io/promisees/

---

## 🌐 APIs públicas para practicar en casa

- **JSONPlaceholder** — posts, usuarios, comentarios falsos (la que usamos en Clase 3).
  https://jsonplaceholder.typicode.com/
- **PokéAPI** — todos los pokémon, gratis, sin auth.
  https://pokeapi.co/
- **Rick and Morty API** — personajes, episodios, ubicaciones.
  https://rickandmortyapi.com/
- **Dog CEO** — fotos aleatorias de perros por raza (perfecta para demos).
  https://dog.ceo/dog-api/
- **Open-Meteo** — clima actual y pronóstico, sin API key.
  https://open-meteo.com/
- **ExchangeRate API** — tipo de cambio de divisas.
  https://www.exchangerate-api.com/

---

## 🛠 Herramientas útiles

- **Node.js docs · Promise API** — cómo trabajan las promesas en Node específicamente.
  https://nodejs.org/api/globals.html#promise
- **`util.promisify`** — convierte funciones callback-based de Node a promesas.
  https://nodejs.org/api/util.html#utilpromisifyoriginal
- **Can I Use · top-level await** — soporte en navegadores y Node.
  https://caniuse.com/mdn-javascript_operators_await_top_level

---

## 🧠 Para la siguiente clase (adelanto)

Si quieres llegar con ventaja al próximo tema (`setTimeout`, `setInterval` y el event loop por dentro):

- **MDN · `setTimeout`** — https://developer.mozilla.org/es/docs/Web/API/setTimeout
- **MDN · "The event loop"** — https://developer.mozilla.org/es/docs/Web/JavaScript/Event_loop
- **Philip Roberts · "What the heck is the event loop anyway?"** — charla clásica, 26 min, explicado con animaciones.
  https://www.youtube.com/watch?v=8aGhZQkoFbQ

---

## ✅ Checklist personal de la clase

Márcate cada punto a medida que te sientas cómodo con él:

- [ ] Puedo explicar con mis palabras qué es una Promise y sus 3 estados.
- [ ] Sé cuándo usar `.then()` y cuándo `.catch()`.
- [ ] Puedo convertir una función con `.then` a `async/await` sin pensarlo mucho.
- [ ] Entiendo por qué `await` solo funciona dentro de `async`.
- [ ] Sé que una función `async` SIEMPRE devuelve una Promise.
- [ ] Manejo errores con `try/catch` dentro de código async.
- [ ] Sé cuándo conviene `Promise.all` y cuándo NO (cuando una tarea depende de otra).
- [ ] Ya sé qué es `UnhandledPromiseRejection` y cómo evitarlo.
