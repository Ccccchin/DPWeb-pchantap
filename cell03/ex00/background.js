const colorBtn = document.getElementById("colorBtn");

function getRandomHexColor() {
  const randomNum = Math.floor(Math.random() * 16777215);
  return "#" + randomNum.toString(16).padStart(6, "0");
}

colorBtn.addEventListener("click", () => {
  document.body.style.backgroundColor = getRandomHexColor();
});