// Demo 07 — 5 ejercicios incrementales.
// Haz los 5, verifica con el HTML, y pregunta lo que no entiendas.

// ─────────────────────────────────────────────
// 1. Leer un input en consola
// ─────────────────────────────────────────────
// TODO:
//  - Selecciona #form1.
//  - Escucha el evento submit.
//  - preventDefault.
//  - Lee #input1 y haz console.log.

const form1 = document.getElementById("form1");
form1.addEventListener("submit", (event) => {
  event.preventDefault();
  const valor = document.getElementById("input1").value;
  console.log("Ejercicio 1 →", valor);
});

// ─────────────────────────────────────────────
// 2. Mostrar el nombre en el DOM
// ─────────────────────────────────────────────
// TODO: pon el valor en el <span id="salida2">

const form2 = document.getElementById("form2");
form2.addEventListener("submit", (event) => {
  event.preventDefault();
  const nombre = document.getElementById("input2").value;
  // ⬇️ completa esta línea
  document.getElementById("salida2").textContent = nombre;
});

// ─────────────────────────────────────────────
// 3. Validar campo vacío
// ─────────────────────────────────────────────
// TODO: si está vacío, muestra "Campo obligatorio" en #error3.
//       Si tiene texto, limpia el error y haz un console.log.

const form3 = document.getElementById("form3");
form3.addEventListener("submit", (event) => {
  event.preventDefault();
  const error  = document.getElementById("error3");
  const ciudad = document.getElementById("input3").value.trim();

  if (ciudad === "") {
    error.textContent = "Campo obligatorio";
    return;
  }
  error.textContent = "";
  console.log("Ejercicio 3 → ciudad válida:", ciudad);
});

// ─────────────────────────────────────────────
// 4. Validar email con @ y .
// ─────────────────────────────────────────────
// TODO: muestra "Email inválido" si falta @ o .

const form4 = document.getElementById("form4");
form4.addEventListener("submit", (event) => {
  event.preventDefault();
  const error = document.getElementById("error4");
  const email = document.getElementById("input4").value.trim();

  if (!email.includes("@") || !email.includes(".")) {
    error.textContent = "Email inválido";
    return;
  }
  error.textContent = "";
  console.log("Ejercicio 4 → email válido:", email);
});

// ─────────────────────────────────────────────
// 5. Borrar una tarjeta
// ─────────────────────────────────────────────
// TODO:
//  - Cada submit agrega un <li> al #lista5 con el nombre y un botón "x".
//  - Al hacer click en "x", el <li> se elimina.

const form5  = document.getElementById("form5");
const lista5 = document.getElementById("lista5");

form5.addEventListener("submit", (event) => {
  event.preventDefault();
  const nombre = document.getElementById("input5").value.trim();
  if (nombre === "") return;

  const li = document.createElement("li");
  li.textContent = nombre;

  const btn = document.createElement("button");
  btn.textContent = "x";
  btn.addEventListener("click", () => li.remove());

  li.appendChild(btn);
  lista5.appendChild(li);

  form5.reset();
});
