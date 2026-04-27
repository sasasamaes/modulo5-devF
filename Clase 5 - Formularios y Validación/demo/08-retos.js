// Demo 08 — Retos avanzados.
// Cada reto es opcional. Si alguno te traba, pide pista o brinca al siguiente.

// ─────────────────────────────────────────────
// Reto 1 · localStorage persistente
// Reto 2 · contador en vivo
// ─────────────────────────────────────────────
const form1     = document.getElementById("form1");
const input1    = document.getElementById("input1");
const lista1    = document.getElementById("lista1");
const contador1 = document.getElementById("contador1");

const STORAGE_KEY = "clase5:tareas";

function cargarTareas() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function guardarTareas(tareas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
}

let tareas = cargarTareas();
renderLista();

form1.addEventListener("submit", (event) => {
  event.preventDefault();
  const texto = input1.value.trim();
  if (texto === "") return;
  tareas.push(texto);
  guardarTareas(tareas);
  renderLista();
  form1.reset();
});

function renderLista() {
  lista1.innerHTML = "";
  tareas.forEach((texto, i) => {
    const li = document.createElement("li");
    li.textContent = texto;

    const btn = document.createElement("button");
    btn.textContent = "x";
    btn.addEventListener("click", () => {
      tareas.splice(i, 1);
      guardarTareas(tareas);
      renderLista();
    });

    li.appendChild(btn);
    lista1.appendChild(li);
  });
  contador1.textContent = tareas.length;
}

// ─────────────────────────────────────────────
// Reto 3 · Regex para email
// ─────────────────────────────────────────────
// La regex cubre: algo@algo.algo sin espacios.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const form3  = document.getElementById("form3");
const input3 = document.getElementById("input3");
const error3 = document.getElementById("error3");

form3.addEventListener("submit", (event) => {
  event.preventDefault();
  const valor = input3.value.trim();

  if (!EMAIL_REGEX.test(valor)) {
    error3.textContent = "Formato inválido — debe ser algo@dominio.com";
    return;
  }
  error3.textContent = "";
  console.log("Reto 3 → email válido:", valor);
});

// ─────────────────────────────────────────────
// Reto 4 · Validar mientras escribes (evento "input")
// ─────────────────────────────────────────────
const form4     = document.getElementById("form4");
const input4    = document.getElementById("input4");
const feedback4 = document.getElementById("feedback4");

input4.addEventListener("input", () => {
  const valor = input4.value;
  if (valor.length < 5) {
    feedback4.textContent = `Faltan ${5 - valor.length} caracteres`;
    feedback4.style.color = "#c0392b";
  } else {
    feedback4.textContent = "✓ válido";
    feedback4.style.color = "#2ecc71";
  }
});

form4.addEventListener("submit", (event) => {
  event.preventDefault();
  if (input4.value.length < 5) return;
  console.log("Reto 4 → enviado:", input4.value);
  form4.reset();
  feedback4.textContent = "";
});
