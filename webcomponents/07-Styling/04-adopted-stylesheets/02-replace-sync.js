const s = new CSSStyleSheet();
s.replaceSync("p{color:red}");
document.getElementById("out").textContent = "rules: " + s.cssRules.length;
