// =============================================
// RETOS EXTRA (para los que terminan rápido)
// =============================================
// Retos más abiertos. No hay solución única.
// =============================================

const API = "https://jsonplaceholder.typicode.com";

// ---------------------------------------------
// RETO 1 — Dos fetch en paralelo
// ---------------------------------------------
// Usando Promise.all, pide /users/1 y /posts/1 AL MISMO TIEMPO
// y, cuando ambas respondan, imprime el nombre del usuario y
// el título del post.
//
// ¿Por qué Promise.all es más rápido que encadenar .then?

// Promise.all([
//   fetch(`${API}/users/1`).then((r) => r.json()),
//   fetch(`${API}/posts/1`).then((r) => r.json()),
// ]).then(([usuario, post]) => {
//   // TODO
// });


// ---------------------------------------------
// RETO 2 — Medir tiempo de respuesta
// ---------------------------------------------
// Usa Date.now() antes y después del fetch para calcular
// cuántos milisegundos tardó la API en responder.
// Imprime: "La API tardó XXX ms"

// const inicio = Date.now();
// fetch(`${API}/users`)
//   .then((res) => res.json())
//   .then(() => {
//     const ms = Date.now() - inicio;
//     console.log(`La API tardó ${ms} ms`);
//   });


// ---------------------------------------------
// RETO 3 — POST con fetch
// ---------------------------------------------
// Envía un POST a /posts con este body:
//   { title: "Mi post", body: "Hola mundo", userId: 1 }
// Imprime la respuesta del servidor (debería devolver el mismo
// objeto con un id nuevo asignado).
// Pista:
//   fetch(url, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ ... })
//   })


// ---------------------------------------------
// RETO 4 — Buscar posts por palabra
// ---------------------------------------------
// Pide /posts, filtra los que incluyen la palabra "qui" en el
// title, e imprime cuántos encontraste y sus títulos.


// ---------------------------------------------
// RETO 5 — Tu propia API
// ---------------------------------------------
// Busca una API pública distinta (sugerencias: pokeapi.co,
// api.github.com, api.chucknorris.io) y haz una petición.
// Comparte con el grupo qué encontraste.
