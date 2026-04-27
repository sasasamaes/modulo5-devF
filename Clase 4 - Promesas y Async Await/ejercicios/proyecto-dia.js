// proyecto-dia.js
// 🛠 Proyecto del día — Clase 4
//
// ABAJO hay una app escrita con .then y .catch. Funciona perfectamente,
// pero se lee fea. Tu reto es CONVERTIRLA a async/await + try/catch
// sin cambiar su comportamiento.
//
// Reglas:
//   1. No modifiques las funciones auxiliares (traerUsuario, traerPostsDe,
//      traerComentariosDe) — esas representan la "librería" externa.
//   2. Reescribe `mostrarResumen` usando async/await.
//   3. Reemplaza el .catch final por un try/catch.
//   4. El output debe ser IDÉNTICO al que produce la versión original.
//   5. BONUS: `traerPostsDe` y `traerComentariosDe` son INDEPENDIENTES
//      entre sí. Una vez convertida, lánzalas con Promise.all y mide
//      cuánto tiempo ahorras con console.time().
//
// Corre:
//   node proyecto-dia.js

// --- Librería simulada: NO tocar ---
function traerUsuario(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id < 1) return reject(new Error(`id inválido: ${id}`));
      resolve({ id, nombre: `Usuario ${id}` });
    }, 300);
  });
}

function traerPostsDe(usuario) {
  return new Promise((resolve) => {
    setTimeout(
      () =>
        resolve([
          { titulo: `Post 1 de ${usuario.nombre}` },
          { titulo: `Post 2 de ${usuario.nombre}` },
        ]),
      500
    );
  });
}

function traerComentariosDe(usuario) {
  return new Promise((resolve) => {
    setTimeout(
      () =>
        resolve([
          { texto: `Comentario 1 de ${usuario.nombre}` },
          { texto: `Comentario 2 de ${usuario.nombre}` },
          { texto: `Comentario 3 de ${usuario.nombre}` },
        ]),
      500
    );
  });
}

// --- Versión original con .then/.catch ---
// TODO: CONVIÉRTELA a async/await con try/catch.
function mostrarResumen(id) {
  console.time("total");
  return traerUsuario(id)
    .then((usuario) => {
      console.log("👤 usuario:", usuario.nombre);
      return traerPostsDe(usuario).then((posts) => ({ usuario, posts }));
    })
    .then(({ usuario, posts }) => {
      return traerComentariosDe(usuario).then((comentarios) => ({
        usuario,
        posts,
        comentarios,
      }));
    })
    .then((resumen) => {
      console.log(`📝 ${resumen.posts.length} posts`);
      console.log(`💬 ${resumen.comentarios.length} comentarios`);
      console.timeEnd("total");
    })
    .catch((err) => {
      console.error("❌ error:", err.message);
      console.timeEnd("total");
    });
}

// --- Pruebas (no tocar) ---
(async () => {
  console.log("\n=== caso feliz (id=1) ===");
  await mostrarResumen(1);

  console.log("\n=== caso de error (id=-5) ===");
  await mostrarResumen(-5);
})();
