const b = document.getElementById("t"), p = document.getElementById("p");
b.onclick = () => {
  const open = b.getAttribute("aria-expanded") === "true";
  b.setAttribute("aria-expanded", String(!open));
  p.hidden = open;
};
