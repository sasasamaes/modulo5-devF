// 07-ejercicios.js
// 5 ejercicios incrementales para practicar promesas y async/await.
// Resuelve cada uno reemplazando el TODO por el código que se pide.
//
// Corre: node 07-ejercicios.js
//
// Cada ejercicio está aislado; puedes comentar los demás mientras trabajas
// en uno en particular.

// =============================================================
// EJERCICIO 1 — Crear una promesa que resuelva
// =============================================================
// Devuelve una Promise que resuelva con el string "hola mundo"
// después de 500ms.
function ejercicio1() {
  // TODO: retorna una new Promise((resolve, reject) => { ... })
}

// =============================================================
// EJERCICIO 2 — Consumir con .then
// =============================================================
// Usa ejercicio1() y con .then imprime el valor en consola.
function ejercicio2() {
  // TODO: ejercicio1().then(...)
}

// =============================================================
// EJERCICIO 3 — Reescribir con async/await
// =============================================================
// Declara una función async que llame a ejercicio1() con await
// y guarde el resultado en una variable antes de imprimirlo.
async function ejercicio3() {
  // TODO
}

// =============================================================
// EJERCICIO 4 — Manejar un error con try/catch
// =============================================================
// La siguiente promesa SIEMPRE falla. Envuélvela en try/catch
// y loguea "atrapado: <mensaje>".
function promesaQueFalla() {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error("boom")), 200)
  );
}

async function ejercicio4() {
  // TODO: try { await promesaQueFalla() } catch (e) { ... }
}

// =============================================================
// EJERCICIO 5 — Promise.all con 3 tareas
// =============================================================
// Lanza las 3 tareas en PARALELO con Promise.all y suma los
// resultados. Debe imprimir 9 (2+3+4) en ~300ms, no en ~900ms.
function tarea(valor) {
  return new Promise((resolve) => setTimeout(() => resolve(valor), 300));
}

async function ejercicio5() {
  // TODO: const [a, b, c] = await Promise.all([...]);
  //       console.log("suma:", a + b + c);
}

// --- Runner ---
(async () => {
  console.log("EJ1:", await ejercicio1());
  await ejercicio2();
  await ejercicio3();
  await ejercicio4();
  await ejercicio5();
})();
