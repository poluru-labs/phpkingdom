const btn = document.getElementById("buy");
document.getElementById("out").textContent =
  "id=" + btn.dataset.productId + " price=" + btn.dataset.price;
