// Demo 05 — Validaciones manuales con if/else.
//
// Estrategia:
//  1. Limpiar errores previos al inicio de cada submit.
//  2. Probar cada regla. Si falla, mostrar error y return.
//  3. Si todas pasan, procesar.

const form      = document.getElementById("miForm");
const exitoEl   = document.getElementById("exito");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  limpiarErrores();
  exitoEl.textContent = "";

  const nombre   = document.getElementById("nombre").value.trim();
  const email    = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  // Regla 1: nombre no vacío
  if (nombre === "") {
    mostrarError("errorNombre", "El nombre es obligatorio");
    return;
  }

  // Regla 2: nombre con al menos 3 letras
  if (nombre.length < 3) {
    mostrarError("errorNombre", "Mínimo 3 caracteres");
    return;
  }

  // Regla 3: email con @ y punto
  if (!email.includes("@") || !email.includes(".")) {
    mostrarError("errorEmail", "Email inválido (falta @ o .)");
    return;
  }

  // Regla 4: password de 8+
  if (password.length < 8) {
    mostrarError("errorPassword", "Mínimo 8 caracteres");
    return;
  }

  // ✓ todo pasó
  console.log("✅ datos válidos:", { nombre, email });
  exitoEl.textContent = `✓ Bienvenido, ${nombre}`;
  form.reset();
});

function mostrarError(id, mensaje) {
  document.getElementById(id).textContent = mensaje;
}

function limpiarErrores() {
  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
}
