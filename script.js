const button = document.getElementById("surpriseButton");
const message = document.getElementById("surpriseMessage");

button.addEventListener("click", () => {
  message.classList.add("visible");
  button.textContent = "A little reminder, whenever you need it ♡";
  button.disabled = true;
});
