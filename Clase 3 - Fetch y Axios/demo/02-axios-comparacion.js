// =============================================
// DEMO 2 — fetch vs axios (comparación)
// =============================================
// Objetivo: ver lado a lado la misma petición con las
// dos herramientas y notar las diferencias de sintaxis.
//
// Cómo correrlo:
//   1) npm init -y
//   2) npm install axios
//   3) node 02-axios-comparacion.js
// =============================================

const axios = require("axios");
const URL = "https://jsonplaceholder.typicode.com/posts/1";

// --- Con fetch (nativo) ---
// Necesitamos 2 .then: uno para la Response, otro para el JSON.
// Además, fetch NO lanza error con status 4xx/5xx, hay que revisar response.ok.
fetch(URL)
  .then((res) => {
    if (!res.ok) {
      throw new Error("Error HTTP: " + res.status);
    }
    return res.json();
  })
  .then((post) => {
    console.log("[fetch] Título:", post.title);
  })
  .catch((err) => console.error("[fetch] Falló:", err.message));

// --- Con axios (librería) ---
// Un solo .then, el JSON ya viene parseado en res.data.
// Axios SÍ lanza error con status 4xx/5xx automáticamente.
axios
  .get(URL)
  .then((res) => {
    console.log("[axios] Título:", res.data.title);
  })
  .catch((err) => console.error("[axios] Falló:", err.message));

// Pregunta para el aula: ¿cuál sintaxis les parece más limpia?
