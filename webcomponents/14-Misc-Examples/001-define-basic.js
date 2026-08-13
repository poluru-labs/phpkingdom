if (!customElements.get("misc-el")) {
  customElements.define("misc-el", class extends HTMLElement {
    connectedCallback(){ this.textContent = "ok"; }
  });
}
document.body.insertAdjacentHTML("beforeend", "<misc-el></misc-el>");
document.getElementById("out").textContent = "defined";
