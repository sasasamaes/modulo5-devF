// ============================================================
// DEMO 1 — Callback básico: la función como argumento
// ============================================================
// Objetivo: ver cómo una función se pasa como parámetro y se
// ejecuta dentro de otra función "cuando toque".
// ============================================================

// Un callback síncrono: se ejecuta en el momento, sin esperas.
function saludar(nombre, callback) {
  console.log("Hola, " + nombre + "!");
  callback(); // aquí llamamos al callback
}

function despedir() {
  console.log("Hasta luego 👋");
}

function obtenerUsuario() {
  fetch("https://jsonplaceholder.typicode.com/users/1")
    .then((response) => response.json())
    .then((data) => console.log(data))
}

saludar("Ana", obtenerUsuario());

despedir()

// Salida:
//   Hola, Ana!
//   Hasta luego 👋
// data fetch


// ------------------------------------------------------------
// Callback con datos: la función callback recibe argumentos.
// ------------------------------------------------------------
function procesarNumero(num, callback) {
  const resultado = num * 2;
  callback(resultado);
}

procesarNumero(5, function (valor) {
  console.log("El doble es:", valor); // El doble es: 10
});

// También con arrow function
procesarNumero(10, (valor) => console.log("El doble es:", valor));


// ------------------------------------------------------------
// Callback asíncrono con setTimeout
// ------------------------------------------------------------
console.log("Inicio");

setTimeout(function () {
  console.log("Esto se imprime después de 1 segundo (callback async)");
}, 1000);

console.log("Fin");

// Pregunta de aula:
// ¿En qué orden van a salir los console.log? ¿Por qué "Fin"
// sale antes que el mensaje del setTimeout?
