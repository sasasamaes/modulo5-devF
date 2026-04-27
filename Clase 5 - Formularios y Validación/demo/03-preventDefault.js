// Demo 03 — preventDefault: JS toma el control del envío.
//
// Sin preventDefault: el navegador envía el form y recarga la página.
// Con preventDefault: el evento se detiene y nosotros decidimos qué hacer.

const form = document.getElementById("miForm");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // ← la línea clave
  console.log("✋ el navegador quería recargar, lo detuvimos");
  console.log("ahora JS controla el flujo");
});

// Ejercicio en vivo:
// 1. Comenta la línea event.preventDefault() y envía → la página salta a Google.
// 2. Descoméntala y envía → se queda aquí y aparecen los logs.
