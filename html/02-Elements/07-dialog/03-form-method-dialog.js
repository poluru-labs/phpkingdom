const dlg = document.getElementById("confirm");
document.getElementById("open").onclick = () => dlg.showModal();
dlg.addEventListener("close", () => {
  document.getElementById("out").textContent = "returnValue: " + dlg.returnValue;
});
