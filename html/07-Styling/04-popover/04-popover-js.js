const pop = document.getElementById("pop");
document.getElementById("open").onclick = () => {
  if (pop.showPopover) pop.showPopover();
  else pop.textContent = "Popover API not supported in this browser";
};
