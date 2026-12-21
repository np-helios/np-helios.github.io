document.getElementById("year").textContent = new Date().getFullYear();
const matrix = document.querySelector(".matrix");
if (matrix) {
  for (let i = 0; i < 63; i++) {
    const cell = document.createElement("span");
    cell.style.animationDelay = (i % 9) * 0.09 + "s";
    matrix.appendChild(cell);
  }
}
