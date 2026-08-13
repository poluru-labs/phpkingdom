const sheet = new CSSStyleSheet();
sheet.replaceSync("span { color: #0e7490; font-weight: bold; }");
function make(tag) {
  customElements.define(tag, class extends HTMLElement {
    constructor() {
      super();
      const r = this.attachShadow({ mode: "open" });
      r.adoptedStyleSheets = [sheet];
      r.innerHTML = "<span>" + tag + "</span>";
    }
  });
}
make("sheet-a");
make("sheet-b");
document.getElementById("out").textContent = "shared stylesheet instances: 1";
