const el = document.createElement("div");
el.attachShadow({mode:"open"}).textContent = "shadow";
document.getElementById("out").textContent = el.shadowRoot.textContent;
