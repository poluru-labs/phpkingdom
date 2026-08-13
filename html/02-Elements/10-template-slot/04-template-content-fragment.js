const frag = document.getElementById("t").content;
document.getElementById("out").textContent =
  "childElementCount=" + frag.childElementCount + " (fragment, not in document)";
