// 04-try-catch-async.js
// Meta: practicar el manejo de errores con try/catch/finally
//       dentro de una función async.
//
// Corre: node 04-try-catch-async.js

function dividir(a, b) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (b === 0) {
        reject(new Error("no se puede dividir entre cero"));
      } else {
        resolve(a / b);
      }
    }, 300);
  });
}

async function calcular(a, b) {
  console.log(`\nintentando ${a} / ${b}`);
  try {
    const resultado = await dividir(a, b);
    console.log("resultado:", resultado);
    return resultado;
  } catch (err) {
    // Este catch es EL MISMO que usarías en código síncrono.
    console.error("atrapado en el catch:", err.message);
    return null; // valor por defecto cuando falla
  } finally {
    // finally corre SIEMPRE — ideal para cerrar conexiones, limpiar, loggear.
    console.log("(finally) terminamos el intento");
  }
}

(async () => {
  await calcular(10, 2); // caso feliz
  await calcular(10, 0); // dispara el catch
  await calcular(42, 7); // otro caso feliz
})();
