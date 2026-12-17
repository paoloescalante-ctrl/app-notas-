function agregar() {
  const texto = document.getElementById("nota").value;
  const item = document.createElement("li");
  item.textContent = texto;
  document.getElementById("lista").appendChild(item);
}