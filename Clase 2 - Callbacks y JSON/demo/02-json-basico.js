// ============================================================
// DEMO 2 — JSON: parse y stringify
// ============================================================
// Objetivo: ver el puente entre texto (JSON) y objetos (JS).
// ============================================================

// ------------------------------------------------------------
// 1) JSON.stringify — de objeto JS a texto JSON
// ------------------------------------------------------------
const usuario = {
  id: 1,
  nombre: "Luna",
  edad: 22,
  activo: true,
  hobbies: ["leer", "correr", "código"],
  direccion: {
    ciudad: "Guadalajara",
    pais: "México",
  },
};

const textoJSON = JSON.stringify(usuario);
console.log("Como string JSON:");
console.log(textoJSON);
console.log("Tipo:", typeof textoJSON); // string

// Bonus: versión "bonita" (indentada) para debug
console.log("\nBonito:");
console.log(JSON.stringify(usuario, null, 2));


// ------------------------------------------------------------
// 2) JSON.parse — de texto JSON a objeto JS
// ------------------------------------------------------------
const respuestaServidor = '{"id":42,"nombre":"Carlos","activo":false}';

const obj = JSON.parse(respuestaServidor);
console.log("\nComo objeto JS:");
console.log(obj);
console.log("Tipo:", typeof obj);       // object
console.log("Nombre:", obj.nombre);     // Carlos
console.log("Activo:", obj.activo);     // false


// ------------------------------------------------------------
// 3) OJO — JSON ≠ objeto JS (aunque se parezcan)
// ------------------------------------------------------------
// REGLAS de JSON:
//  - Claves SIEMPRE entre comillas dobles "".
//  - Sin comentarios.
//  - Sin funciones.
//  - Sin undefined.
//  - Sin comas finales.

const malFormado = "{ nombre: 'Ana' }"; // comillas simples + sin comillas en clave
try {
  JSON.parse(malFormado);
} catch (err) {
  console.log("\n❌ Error al parsear JSON inválido:", err.message);
}


// ------------------------------------------------------------
// 4) Flujo real: guardar y recuperar desde "storage"
// ------------------------------------------------------------
const tareas = [
  { id: 1, texto: "Estudiar callbacks", hecha: true },
  { id: 2, texto: "Practicar JSON", hecha: false },
];

// Simulamos guardar en localStorage / archivo: se guarda como string.
const guardado = JSON.stringify(tareas);
console.log("\n💾 Guardado:", guardado);

// Al recuperar, lo parseamos para volver a trabajar con objetos.
const recuperado = JSON.parse(guardado);
console.log("📤 Recuperado (0):", recuperado[0].texto);
