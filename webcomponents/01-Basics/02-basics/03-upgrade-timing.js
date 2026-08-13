const el = document.getElementById("late");
document.getElementById("out").textContent = "before define: " + el.textContent;
customElements.define("late-el", class extends HTMLElement {
  connectedCallback() { this.textContent = "upgraded!"; }
});
setTimeout(() => {
  document.getElementById("out").textContent += "\nafter: " + el.textContent;
}, 0);
