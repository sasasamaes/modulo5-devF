// Demo 04 — Capturar valores con .value
//
// Reglas:
//  1. .value siempre es STRING, aunque el input sea type="number".
//  2. Léelo SIEMPRE dentro del handler: fuera, recibes el estado viejo.
//  3. form.reset() limpia todos los campos de un golpe.

const form   = document.getElementById("miForm");
const salida = document.getElementById("salida");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // 1. Por id
  const nombre = document.getElementById("nombre").value;

  // 2. Por name usando form.elements
  const email = form.elements.email.value;

  // 3. Por FormData (útil con muchos campos)
  const datos = new FormData(form);
  const edad  = Number(datos.get("edad")); // conversión explícita a número

  const objeto = { nombre, email, edad };
  console.log("datos capturados:", objeto);

  salida.textContent = JSON.stringify(objeto, null, 2);

  form.reset(); // limpia los inputs
});
