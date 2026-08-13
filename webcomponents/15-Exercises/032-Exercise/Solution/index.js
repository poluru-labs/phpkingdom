customElements.define("ex032-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'delegatesFocus';
  }
});
document.getElementById("demo").innerHTML = "<ex032-el></ex032-el>";
document.getElementById("out").textContent = 'Focus an inner input via host focus.';
