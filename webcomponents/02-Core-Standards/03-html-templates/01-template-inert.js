const t = document.getElementById("t");
document.getElementById("out").textContent =
  "children in DOM before clone: " + document.querySelectorAll("#list li").length;
document.getElementById("list").append(t.content.cloneNode(true));
