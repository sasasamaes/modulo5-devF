// Demo 02 — addEventListener: JS escucha el evento submit.
//
// Regla clave: addEventListener no modifica el form, solo escucha.
// El form SIGUE recargando la página al enviarse — lo resolvemos en el demo 03.

const form = document.getElementById("miForm");

form.addEventListener("submit", (event) => {
  console.log("🎉 el form se envió");
  console.log("evento recibido:", event.type);
  console.log("elemento que lo disparó:", event.target);
  // Observa: después de este log, la página se recarga y todo se pierde.
});
