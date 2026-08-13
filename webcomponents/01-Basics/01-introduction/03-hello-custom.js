class HelloPeek extends HTMLElement {
  connectedCallback() {
    this.textContent = "Hello from <hello-peek>";
    document.getElementById("out").textContent = "registered: " + customElements.get("hello-peek").name;
  }
}
customElements.define("hello-peek", HelloPeek);
