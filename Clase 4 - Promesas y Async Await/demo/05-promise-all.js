// 05-promise-all.js
// Meta: ver la diferencia de tiempo entre correr promesas en SERIE vs
//       en PARALELO con Promise.all.
//
// Corre: node 05-promise-all.js

function tareaLenta(nombre, ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`  ✓ ${nombre} (${ms}ms)`);
      resolve(nombre);
    }, ms);
  });
}

// --- Secuencial: cada tarea espera a la anterior ---
async function enSerie() {
  console.log("\n--- en SERIE (mal cuando son independientes) ---");
  console.time("serie");
  const a = await tareaLenta("A", 1000);
  const b = await tareaLenta("B", 1000);
  const c = await tareaLenta("C", 1000);
  console.timeEnd("serie"); // ~3000ms
  return [a, b, c];
}

// --- Paralelo: las lanzamos todas y esperamos a la más lenta ---
async function enParalelo() {
  console.log("\n--- en PARALELO con Promise.all ---");
  console.time("paralelo");
  const [a, b, c] = await Promise.all([
    tareaLenta("A", 1000),
    tareaLenta("B", 1000),
    tareaLenta("C", 1000),
  ]);
  console.timeEnd("paralelo"); // ~1000ms
  return [a, b, c];
}

// --- Cuidado: si una falla, Promise.all rechaza TODO ---
async function casoDeFalla() {
  console.log("\n--- una falla, Promise.all aborta ---");
  try {
    await Promise.all([
      tareaLenta("OK-1", 500),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("falló la 2")), 700)
      ),
      tareaLenta("OK-3", 1500),
    ]);
  } catch (err) {
    console.error("  Promise.all rechazó:", err.message);
    console.log("  (tip: usa Promise.allSettled si quieres que TODAS terminen)");
  }
}

(async () => {
  await enSerie();
  await enParalelo();
  await casoDeFalla();
})();
