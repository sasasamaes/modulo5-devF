// =============================================
// EJERCICIOS PARA LOS ALUMNOS
// =============================================
// Descomenta y completa uno por uno.
// Todos usan https://jsonplaceholder.typicode.com
//
// Cómo correrlo: node 06-ejercicios.js
// =============================================

const API = "https://jsonplaceholder.typicode.com";

// ---------------------------------------------
// EJERCICIO 1 — Fetch básico
// ---------------------------------------------
// Pide /todos/3 y muestra en consola:
//   - el título del TODO
//   - si está completado (true/false)
// Pista: fetch(url).then(...).then(...)

// fetch(`${API}/todos/3`)
//   .then(/* TODO */)
//   .then(/* TODO */);


// ---------------------------------------------
// EJERCICIO 2 — Manejar un 404
// ---------------------------------------------
// Pide /posts/9999 (no existe).
// Si el status no es OK, imprime "Post no encontrado".
// Si es OK, imprime el título.

// fetch(`${API}/posts/9999`)
//   .then(/* revisar res.ok */)
//   .then(/* ... */)
//   .catch(/* ... */);


// ---------------------------------------------
// EJERCICIO 3 — Listar títulos
// ---------------------------------------------
// Pide /posts y muestra SOLO los títulos de los primeros 5.
// Pista: array.slice(0, 5) y forEach

// fetch(`${API}/posts`)
//   .then((res) => res.json())
//   .then((posts) => {
//     // TODO: recorrer los primeros 5 e imprimir post.title
//   });


// ---------------------------------------------
// EJERCICIO 4 — Encadenar dos fetch
// ---------------------------------------------
// 1) Pide /users/2
// 2) Con el id del usuario, pide /posts?userId=2
// 3) Muestra cuántos posts tiene ese usuario.

// fetch(`${API}/users/2`)
//   .then(/* ... */)
//   .then((user) => {
//     return fetch(`${API}/posts?userId=${user.id}`);
//   })
//   .then(/* ... */)
//   .then((posts) => {
//     console.log("Este usuario tiene", posts.length, "posts");
//   });


// ---------------------------------------------
// EJERCICIO 5 — Versión con axios (bonus)
// ---------------------------------------------
// Requiere: npm install axios
// Reescribe el Ejercicio 1 usando axios.get().
// Nota: con axios el JSON viene en res.data.

// const axios = require("axios");
// axios.get(`${API}/todos/3`)
//   .then(/* ... */);
