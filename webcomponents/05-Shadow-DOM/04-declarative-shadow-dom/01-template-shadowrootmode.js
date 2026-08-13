const el = document.querySelector("decl-card");
document.getElementById("out").textContent =
  "shadowRoot? " + !!(el.shadowRoot);
