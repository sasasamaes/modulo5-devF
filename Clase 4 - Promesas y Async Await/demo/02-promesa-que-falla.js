// 02-promesa-que-falla.js
// Meta: ver qué pasa cuando una promesa es rechazada y qué ocurre
//       si NO se pone .catch (UnhandledPromiseRejection).
//
// Corre: node 02-promesa-que-falla.js

function buscarUsuario(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1) {
        resolve({ id: 1, nombre: "Fran" });
      } else {
        reject(new Error(`usuario ${id} no existe`));
      }
    }, 800);
  });
}

// 1) Caso feliz — el .then lo atrapa
buscarUsuario(1)
  .then((usuario) => console.log("OK:", usuario))
  .catch((err) => console.error("ERROR:", err.message));

// 2) Caso de error — SÍ tiene .catch
buscarUsuario(99)
  .then((usuario) => console.log("OK:", usuario))

// 3) Caso peligroso — SIN .catch. Descoméntalo en clase para mostrar
//    el warning que Node lanza:
//      UnhandledPromiseRejection: This error originated either by throwing...
//
// buscarUsuario(42).then((u) => console.log(u));
