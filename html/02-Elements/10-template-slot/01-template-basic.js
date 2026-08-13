const tpl = document.getElementById("card");
document.getElementById("add").onclick = () => {
  const node = tpl.content.cloneNode(true);
  node.querySelector("h2").textContent = "Cloned card";
  node.querySelector("p").textContent = "From <template> content.";
  document.getElementById("host").appendChild(node);
};
