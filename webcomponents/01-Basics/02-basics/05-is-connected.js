class ConnProbe extends HTMLElement {
  connectedCallback() {
    document.getElementById("out").textContent = "isConnected=" + this.isConnected;
  }
}
customElements.define("conn-probe", ConnProbe);
document.getElementById("go").onclick = () => {
  document.getElementById("host").appendChild(document.createElement("conn-probe"));
};
