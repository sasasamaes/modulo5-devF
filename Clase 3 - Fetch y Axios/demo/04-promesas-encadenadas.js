// =============================================
// DEMO 4 — Promesas encadenadas
// =============================================
// Objetivo: mostrar cómo UN fetch puede disparar OTRO,
// y cómo .then(...) se lee como una receta paso a paso.
//
// Caso real: obtener un post, y después el autor del post.
//
// Cómo correrlo: node 04-promesas-encadenadas.js
// =============================================

const API = "https://jsonplaceholder.typicode.com";

fetch(`${API}/posts/1`)
  .then((res) => res.json())
  .then((post) => {
    console.log("1. Título del post:", post.title);
    // devolvemos OTRA Promise → el siguiente .then la espera
    return fetch(`${API}/users/${post.userId}`);
  })
  .then((res) => res.json())
  .then((autor) => {
    console.log("2. Autor del post :", autor.name);
    // otra cadena: ahora los comentarios del post
    return fetch(`${API}/posts/1/comments`);
  })
  .then((res) => res.json())
  .then((comentarios) => {
    console.log("3. Comentarios    :", comentarios.length);
  })
  .catch((err) => {
    // UN solo catch al final atrapa cualquier error de la cadena
    console.error("Algo falló en la cadena:", err.message);
  });

// Observación clave:
// - Cada .then puede devolver un valor O una Promise.
// - Si devuelves Promise, la cadena "espera" a que resuelva.
// - En la siguiente clase veremos cómo escribir esto MUCHO más
//   limpio con async/await.
