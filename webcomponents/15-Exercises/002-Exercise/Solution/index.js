try { customElements.define("nope", class extends HTMLElement {}); }
catch (e) { document.getElementById("out").textContent = e.message; }
