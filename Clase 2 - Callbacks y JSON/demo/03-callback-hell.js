// ============================================================
// DEMO 3 — Callback Hell (la pirámide de la muerte)
// ============================================================
// Objetivo: ver VISUALMENTE cómo los callbacks anidados
// convierten el código en un zigzag difícil de leer.
// ============================================================

// Simulamos 4 operaciones asíncronas encadenadas:
//   1) login → 2) obtener perfil → 3) obtener posts → 4) obtener comentarios

function login(usuario, callback) {
  setTimeout(() => {
    console.log("✅ Login de", usuario);
    callback(null, { userId: 1, token: "abc123" });
  }, 500);
}

function obtenerPerfil(userId, callback) {
  setTimeout(() => {
    console.log("✅ Perfil del userId", userId);
    callback(null, { nombre: "Ana", edad: 28 });
  }, 500);
}

function obtenerPosts(userId, callback) {
  setTimeout(() => {
    console.log("✅ Posts del userId", userId);
    callback(null, [{ id: 10, titulo: "Hola mundo" }]);
  }, 500);
}

function obtenerComentarios(postId, callback) {
  setTimeout(() => {
    console.log("✅ Comentarios del post", postId);
    callback(null, ["Gran post!", "Muy útil"]);
  }, 500);
}


// ------------------------------------------------------------
// 🔻 CALLBACK HELL — fíjate cómo la indentación crece hacia la derecha
// ------------------------------------------------------------
login("ana@mail.com", function (err, sesion) {
  if (err) return console.error(err);
  obtenerPerfil(sesion.userId, function (err, perfil) {
    if (err) return console.error(err);
    obtenerPosts(sesion.userId, function (err, posts) {
      if (err) return console.error(err);
      obtenerComentarios(posts[0].id, function (err, comentarios) {
        if (err) return console.error(err);
        console.log("\n🎉 Todo listo:");
        console.log("   Usuario:", perfil.nombre);
        console.log("   Post:", posts[0].titulo);
        console.log("   Comentarios:", comentarios);
      });
    });
  });
});

// ============================================================
// 🧠 Observaciones didácticas:
//   1) El código se "va escalonando" → pyramid of doom.
//   2) Cada nivel obliga a repetir manejo de errores (if err).
//   3) Si necesitas cambiar el orden o añadir un paso, es un dolor.
//   4) Por esto existen las Promises y async/await (próxima clase).
// ============================================================
