// 01-promesa-basica.js
// Meta: ver cómo se construye una Promise desde cero y cómo
//       fluyen los 3 estados (pending → fulfilled).
//
// Corre: node 01-promesa-basica.js
// Tip para clase: ANTES de correr, pregunta al grupo qué imprime primero:
//                 ¿"fin" o "pizza lista"? La respuesta sorprende.

console.log("inicio");

const pedirPizza = new Promise((resolve, reject) => {
  // Simulamos una tarea que tarda 1500ms (como si fuera una API, un archivo, etc.)
  setTimeout(() => {
    const exito = true; // cambia a false para ver el otro camino
    if (exito) {
      resolve("🍕 pizza lista");
    } else {
      reject(new Error("se quemó la pizza"));
    }
  }, 1500);
});

// pending en este punto
console.log("estado justo después de crear:", pedirPizza);

pedirPizza
  .then((mensaje) => {
    // fulfilled
    console.log("llegó el pedido:", mensaje);
  })
  .catch((error) => {
    // rejected
    console.error("algo falló:", error.message);
  });

console.log("fin"); // imprime ANTES que "llegó el pedido" — promesa es asíncrona
