const input = document.getElementById("code");
const form = document.getElementById("f");
input.addEventListener("input", () => {
  if (input.value && input.value !== "html5") {
    input.setCustomValidity("Enter the code: html5");
  } else {
    input.setCustomValidity("");
  }
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("out").textContent = form.checkValidity() ? "OK" : "Invalid";
});
