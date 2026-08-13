customElements.define("attr-box", class extends HTMLElement {
  connectedCallback() {
    document.getElementById("out").textContent =
      "has open: " + this.hasAttribute("open") +
      "\nget: " + this.getAttribute("open");
  }
});
