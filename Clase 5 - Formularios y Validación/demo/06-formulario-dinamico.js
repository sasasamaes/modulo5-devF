// Demo 06 — Formulario dinámico: flujo completo.
//
// submit → preventDefault → leer → validar → crear tarjeta → reset → focus

const form   = document.getElementById("miForm");
const lista  = document.getElementById("lista");
const inputNombre = document.getElementById("nombre");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  limpiarErrores();

  const nombre  = inputNombre.value.trim();
  const email   = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  // Validación
  if (nombre === "") {
    mostrarError("errorNombre", "El nombre es obligatorio");
    return;
  }
  if (!email.includes("@") || !email.includes(".")) {
    mostrarError("errorEmail", "Email inválido");
    return;
  }
  if (mensaje.length < 5) {
    mostrarError("errorMensaje", "El mensaje debe tener al menos 5 caracteres");
    return;
  }

  // Crear tarjeta
  agregarTarjeta({ nombre, email, mensaje });

  // Limpiar y enfocar
  form.reset();
  inputNombre.focus();
});

function agregarTarjeta({ nombre, email, mensaje }) {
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

  // prepend: lo nuevo arriba
  lista.prepend(li);
}

function mostrarError(id, mensaje) {
  document.getElementById(id).textContent = mensaje;
}

function limpiarErrores() {
  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
}
