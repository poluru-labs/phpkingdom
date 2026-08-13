const t = document.createElement("template");
t.innerHTML = "<span>A</span><span>B</span>";
document.getElementById("out").textContent =
  "childElementCount=" + t.content.childElementCount;
