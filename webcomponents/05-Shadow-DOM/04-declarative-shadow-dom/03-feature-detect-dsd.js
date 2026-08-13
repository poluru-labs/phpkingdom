const ok = HTMLElement.prototype.hasOwnProperty("attachShadow");
document.getElementById("out").textContent =
  "attachShadow: " + ok + " (check DSD separately in your browsers)";
