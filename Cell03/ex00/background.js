const btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  const number = Math.floor(Math.random() * 16777216);
  const color = "#" + number.toString(16).padStart(6, "0");
  document.body.style.backgroundColor = color;
});
