customElements.whenDefined("late-hello").then(() => {
  document.getElementById("out").textContent = "late-hello is ready";
  document.body.appendChild(document.createElement("late-hello"));
});
setTimeout(() => {
  customElements.define("late-hello", class extends HTMLElement {
    connectedCallback() { this.textContent = "Late hello"; }
  });
}, 300);
