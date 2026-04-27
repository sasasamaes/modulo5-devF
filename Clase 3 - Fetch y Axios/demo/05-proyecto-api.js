// =============================================
// PROYECTO DEL DÍA — App que consulta una API
// =============================================
// Objetivo: construir una mini app de consola que:
//   1) consulta una API pública (JSONPlaceholder)
//   2) lista los primeros 5 usuarios
//   3) para cada usuario, muestra cuántos posts tiene
//   4) maneja errores si algo falla
//
// Se puede hacer con fetch o axios. Aquí va con fetch
// para que quede 100% estándar sin dependencias.
//
// Cómo correrlo: node 05-proyecto-api.js
// =============================================

const API = "https://jsonplaceholder.typicode.com";

function obtenerUsuarios() {
  return fetch(`${API}/users`)
    .then((res) => {
      if (!res.ok) throw new Error("No se pudo obtener usuarios");
      return res.json();
    });
}

function obtenerPostsDeUsuario(userId) {
  return fetch(`${API}/posts?userId=${userId}`)
    .then((res) => {
      if (!res.ok) throw new Error(`Posts del user ${userId} falló`);
      return res.json();
    });
}

console.log("Cargando usuarios desde la API...\n");

obtenerUsuarios()
  .then((usuarios) => {
    // tomamos solo los primeros 5 para no saturar la consola
    const primeros = usuarios.slice(0, 5);

    // para cada usuario pedimos sus posts en paralelo con Promise.all
    const promesas = primeros.map((u) =>
      obtenerPostsDeUsuario(u.id).then((posts) => ({
        nombre: u.name,
        email: u.email,
        cantidadPosts: posts.length,
      }))
    );

    return Promise.all(promesas);
  })
  .then((resumen) => {
    console.log("=== Resumen de usuarios ===");
    resumen.forEach((u, i) => {
      console.log(`${i + 1}. ${u.nombre}`);
      console.log(`   ${u.email}`);
      console.log(`   Posts publicados: ${u.cantidadPosts}`);
      console.log("");
    });
  })
  .catch((err) => {
    console.error("ERROR:", err.message);
  });
