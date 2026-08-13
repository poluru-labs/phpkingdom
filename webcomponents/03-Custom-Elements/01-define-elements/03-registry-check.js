function defineOnce(name, Ctor) {
  if (!customElements.get(name)) customElements.define(name, Ctor);
}
defineOnce("guard-el", class extends HTMLElement {});
defineOnce("guard-el", class extends HTMLElement {});
document.getElementById("out").textContent = "ok: " + !!customElements.get("guard-el");
