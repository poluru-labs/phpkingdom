document.getElementById("out").textContent =
  "customElements: " + ("customElements" in window) +
  "\nattachShadow: " + ("attachShadow" in Element.prototype);
