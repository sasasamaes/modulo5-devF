// 03-then-vs-async-await.js
// Meta: ver el MISMO flujo escrito con .then y con async/await,
//       lado a lado, para notar que son equivalentes.
//
// Corre: node 03-then-vs-async-await.js

// Promesa que simula traerse un usuario
function traerUsuario(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id, nombre: `Usuario ${id}` }), 400);
  });
}

// Promesa que simula traerse los posts de ese usuario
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

// --- Versión con .then (clase pasada) ---
function versionConThen() {
  console.log("\n--- versión .then ---");
  return traerUsuario(7)
    .then((usuario) => {
      console.log("usuario:", usuario);
      return traerPostsDe(usuario);
    })
    .then((posts) => {
      console.log("posts:", posts);
    })
    .catch((err) => {
      console.error("error:", err.message);
    });
}

// --- Versión con async/await (clase de hoy) ---
async function versionConAsyncAwait() {
  console.log("\n--- versión async/await ---");
  try {
    const usuario = await traerUsuario(7);
    console.log("usuario:", usuario);
    const posts = await traerPostsDe(usuario);
    console.log("posts:", posts);
  } catch (err) {
    console.error("error:", err.message);
  }
}

// Corremos las dos, una después de otra, para comparar output
(async () => {
  await versionConThen();
  await versionConAsyncAwait();
  console.log("\n✅ Mismo resultado, dos estilos.");
})();
