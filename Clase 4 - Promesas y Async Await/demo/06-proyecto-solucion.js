// 06-proyecto-solucion.js
// Solución de referencia del proyecto del día.
// Muestra:
//   (a) la versión original con .then/.catch
//   (b) la versión convertida a async/await + try/catch
//   (c) la versión con Promise.all (bonus)
//
// Corre: node 06-proyecto-solucion.js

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
      400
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
      400
    );
  });
}

// --- (a) Original con .then ---
function conThen(id) {
  console.log("\n--- versión .then ---");
  return traerUsuario(id)
    .then((usuario) => {
      console.log("usuario:", usuario.nombre);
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
      console.log(
        `  → ${resumen.posts.length} posts, ${resumen.comentarios.length} comentarios`
      );
    })
    .catch((err) => console.error("error:", err.message));
}

// --- (b) Convertido a async/await ---
async function conAsyncAwait(id) {
  console.log("\n--- versión async/await ---");
  try {
    const usuario = await traerUsuario(id);
    console.log("usuario:", usuario.nombre);
    const posts = await traerPostsDe(usuario);
    const comentarios = await traerComentariosDe(usuario);
    console.log(
      `  → ${posts.length} posts, ${comentarios.length} comentarios`
    );
  } catch (err) {
    console.error("error:", err.message);
  }
}

// --- (c) Bonus: posts y comentarios son independientes → Promise.all ---
async function conPromiseAll(id) {
  console.log("\n--- versión con Promise.all (bonus) ---");
  console.time("con paralelismo");
  try {
    const usuario = await traerUsuario(id);
    console.log("usuario:", usuario.nombre);
    // posts y comentarios no dependen entre sí: van en paralelo
    const [posts, comentarios] = await Promise.all([
      traerPostsDe(usuario),
      traerComentariosDe(usuario),
    ]);
    console.log(
      `  → ${posts.length} posts, ${comentarios.length} comentarios`
    );
  } catch (err) {
    console.error("error:", err.message);
  }
  console.timeEnd("con paralelismo");
}

(async () => {
  await conThen(1);
  await conAsyncAwait(1);
  await conPromiseAll(1);
  await conAsyncAwait(-5); // dispara el catch
})();
