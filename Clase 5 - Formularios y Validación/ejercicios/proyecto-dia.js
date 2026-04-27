// ─────────────────────────────────────────────
// Proyecto del día · Clase 5
// Libro de mensajes dinámico
// ─────────────────────────────────────────────
//
// Objetivos:
//   1. Capturar nombre, email y mensaje al hacer submit.
//   2. Validar:
//        - ningún campo vacío
//        - email con @ y punto
//        - mensaje de mínimo 5 caracteres
//   3. Si falla → pintar el error junto al input y frenar.
//   4. Si pasa → agregar una tarjeta al DOM, limpiar el form y enfocar el primer input.
//
// Bonus (si terminas rápido):
//   - Guardar los mensajes en localStorage para que persistan al refrescar.
//   - Botón "borrar" en cada tarjeta.
//   - Contador de mensajes visible en el encabezado.
//
// ─────────────────────────────────────────────

// PASO 1 · Selecciona el form y la lista
const form  = document.getElementById("miForm");
const lista = document.getElementById("lista");
const inputNombre = document.getElementById("nombre");

// PASO 2 · Escucha el submit
form.addEventListener("submit", (event) => {
  // PASO 3 · Detén la recarga de la página
  event.preventDefault();

  // PASO 4 · Limpia errores previos
  limpiarErrores();

  // PASO 5 · Lee los valores
  const nombre  = document.getElementById("nombre").value.trim();
  const email   = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  // PASO 6 · Valida — una regla a la vez, con early return
  if (nombre === "") {
    mostrarError("errorNombre", "El nombre es obligatorio");
    return;
  }

  if (email === "") {
    mostrarError("errorEmail", "El email es obligatorio");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    mostrarError("errorEmail", "Email inválido (falta @ o .)");
    return;
  }

  if (mensaje.length < 5) {
    mostrarError("errorMensaje", "El mensaje debe tener al menos 5 caracteres");
    return;
  }

  // PASO 7 · Todo OK → agrega la tarjeta
  agregarTarjeta({ nombre, email, mensaje });

  // PASO 8 · Limpia el form y enfoca el primer input
  form.reset();
  inputNombre.focus();
});

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function agregarTarjeta({ nombre, email, mensaje }) {
  // Si es la primera tarjeta, quita el placeholder "(los mensajes aparecerán aquí)"
  const vacio = lista.querySelector(".vacio");
  if (vacio) vacio.remove();

  const li = document.createElement("li");
  li.className = "tarjeta";

  const titulo = document.createElement("h3");
  titulo.textContent = nombre;

  const correo = document.createElement("small");
  correo.textContent = email;

  const parrafo = document.createElement("p");
  parrafo.textContent = mensaje;

  li.appendChild(titulo);
  li.appendChild(correo);
  li.appendChild(parrafo);

  // Lo nuevo arriba
  lista.prepend(li);
}

function mostrarError(id, texto) {
  document.getElementById(id).textContent = texto;
}

function limpiarErrores() {
  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
}
