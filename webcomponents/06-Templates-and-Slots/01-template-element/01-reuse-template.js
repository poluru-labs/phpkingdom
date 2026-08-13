const t = document.getElementById("row");
for (let i = 0; i < 3; i++) {
  document.getElementById("rows").append(t.content.cloneNode(true));
}
