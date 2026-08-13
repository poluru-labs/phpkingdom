document.getElementById("item").onclick = function () {
      document.getElementById("out").textContent =
        "ID: " + this.dataset.id + ", Name: " + this.dataset.name;
    };
