const d = document.getElementById("d");
const mode = document.getElementById("mode");
document.getElementById("modal").onclick = () => { mode.textContent = "modal"; d.showModal(); };
document.getElementById("modeless").onclick = () => { mode.textContent = "non-modal"; d.show(); };
