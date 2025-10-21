// Botón que cambia el color de fondo aleatoriamente
const btnColor = document.getElementById("btnColor");

btnColor.addEventListener("click", () => {
  const colores = ["#f8f1e7", "#e8d8c3", "#d5c1a1", "#fff5e1"];
  const randomColor = colores[Math.floor(Math.random() * colores.length)];
  document.body.style.backgroundColor = randomColor;
});
