const data = ["Links", "Images", "Tables"];
const tpl = document.getElementById("item");
const list = document.getElementById("list");
for (const label of data) {
  const li = tpl.content.cloneNode(true);
  li.querySelector("li").textContent = label;
  list.appendChild(li);
}
