// 08-retos.js
// Retos extra para quien termine rápido.
// Más difíciles; requieren combinar lo visto en clase.
//
// Corre: node 08-retos.js

// =============================================================
// RETO 1 — delay(ms): tu propia función "sleep"
// =============================================================
// Implementa una función `delay(ms)` que devuelva una Promise que
// se resuelva después de `ms` milisegundos.
// Úsala dentro de un async function para simular un cronómetro
// que imprime "tick" cada segundo, 5 veces.
function delay(ms) {
  // TODO
}

// =============================================================
// RETO 2 — Promise.race: el más rápido gana
// =============================================================
// Tienes 3 servidores imaginarios. Usa Promise.race para quedarte
// con el primero que responda. Imprime qué servidor ganó.
function servidor(nombre, ms) {
  return new Promise((resolve) =>
    setTimeout(() => resolve(`respuesta de ${nombre}`), ms)
  );
}

async function reto2() {
  // TODO: const ganador = await Promise.race([...]);
  //       console.log(ganador);
}

// =============================================================
// RETO 3 — reintentar(fn, veces): retry automático
// =============================================================
// Escribe una función async `reintentar(fn, veces)` que:
//   - llama a fn() (una función que devuelve una Promise)
//   - si falla, la vuelve a llamar hasta `veces` veces
//   - si todas fallan, lanza el último error
//
// Pruébala con `tareaInestable` que falla aleatoriamente.
function tareaInestable() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.7) reject(new Error("falla aleatoria"));
      else resolve("éxito!");
    }, 200);
  });
}

async function reintentar(fn, veces) {
  // TODO
}

// =============================================================
// RETO 4 — Promise.allSettled: las que aguanten
// =============================================================
// A diferencia de Promise.all, `allSettled` espera a TODAS y te
// devuelve un arreglo con { status, value } o { status, reason }.
// Úsalo para correr 3 tareas donde 1 falla y muestra el resumen:
//   "OK: 2 | FAIL: 1".
async function reto4() {
  // TODO
}

// =============================================================
// RETO 5 — promisify: de callback a promesa
// =============================================================
// Dada esta función al estilo callback, escribe `promisify(fn)` que
// devuelva la misma función pero devolviendo una Promise.
function sumarConCallback(a, b, callback) {
  setTimeout(() => {
    if (typeof a !== "number" || typeof b !== "number") {
      return callback(new Error("argumentos inválidos"));
    }
    callback(null, a + b);
  }, 200);
}

function promisify(fn) {
  // TODO: devuelve una función que envuelva fn en una Promise
}

// --- Runner ---
(async () => {
  console.log("\n--- RETO 1 ---");
  // TODO: invocar tu cronómetro

  console.log("\n--- RETO 2 ---");
  await reto2();

  console.log("\n--- RETO 3 ---");
  try {
    const r = await reintentar(tareaInestable, 5);
    console.log("resultado con retry:", r);
  } catch (err) {
    console.log("falló tras 5 intentos:", err.message);
  }

  console.log("\n--- RETO 4 ---");
  await reto4();

  console.log("\n--- RETO 5 ---");
  const sumarPromesa = promisify(sumarConCallback);
  if (sumarPromesa) {
    try {
      console.log("2+3 =", await sumarPromesa(2, 3));
      await sumarPromesa("a", "b"); // debe ir al catch
    } catch (err) {
      console.log("atrapado:", err.message);
    }
  }
})();
