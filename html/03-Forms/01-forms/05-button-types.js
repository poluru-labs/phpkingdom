document.getElementById("ping").onclick = () => {
  document.getElementById("out").textContent = "type=button did not submit the form";
};
document.getElementById("demo-form").onsubmit = (e) => {
  e.preventDefault();
  document.getElementById("out").textContent = "Submitted (prevented for demo)";
};
