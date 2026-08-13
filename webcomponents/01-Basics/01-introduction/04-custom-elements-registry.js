class IntroRegistry extends HTMLElement {
  connectedCallback() {
    this.textContent = "defined";
    document.getElementById("out").textContent = String(!!customElements.get("intro-registry"));
  }
}
customElements.define("intro-registry", IntroRegistry);
