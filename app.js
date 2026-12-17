const formulario = document.getElementById("formulario");
const campo = document.getElementById("nota");
const agregar = document.getElementById("agregar");
const mensaje = document.getElementById("mensaje");
const deshacer = document.getElementById("deshacer");
const lista = document.getElementById("lista");
const vacio = document.getElementById("vacio");

let eliminada = null;

function actualizarVacio() {
  vacio.hidden = lista.children.length > 0;
}

campo.addEventListener("input", function () {
  agregar.disabled = campo.value.trim() === "";
});

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const texto = campo.value.trim();
  if (texto === "") return;

  const item = document.createElement("li");
  const contenido = document.createElement("span");
  const titulo = document.getElementById("titulo").value.trim();
  const categoria = document.getElementById("categoria").value;
  const fecha = document.getElementById("fecha").value.split("-").reverse().join("/");
  const detalle = fecha ? categoria + " · " + fecha : categoria;
  contenido.textContent = [titulo, texto, detalle].filter(Boolean).join("\n");

  const eliminar = document.createElement("button");
  eliminar.type = "button";
  eliminar.className = "eliminar";
  eliminar.textContent = "Eliminar";
  eliminar.setAttribute("aria-label", "Eliminar nota: " + texto);

  eliminar.addEventListener("click", function () {
    eliminada = { item: item, siguiente: item.nextSibling };
    item.remove();
    actualizarVacio();
    mensaje.textContent = "Nota eliminada.";
    deshacer.hidden = false;
    deshacer.focus();
  });

  item.append(contenido, eliminar);
  lista.appendChild(item);

  formulario.reset();
  agregar.disabled = true;
  eliminada = null;
  deshacer.hidden = true;
  mensaje.textContent = "Nota agregada.";
  actualizarVacio();
  campo.focus();
});

deshacer.addEventListener("click", function () {
  if (!eliminada) return;
  lista.insertBefore(eliminada.item, eliminada.siguiente);
  eliminada = null;
  deshacer.hidden = true;
  mensaje.textContent = "Nota recuperada.";
  actualizarVacio();
  campo.focus();
});