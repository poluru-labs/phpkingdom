document.getElementById("buy").addEventListener("click", function () {
      const d = this.dataset;
      alert("Product " + d.productId + " costs $" + d.price);
    });
