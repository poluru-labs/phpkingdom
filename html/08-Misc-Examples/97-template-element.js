const tpl = document.getElementById("card-template");
    const node = tpl.content.cloneNode(true);
    node.querySelector(".title").textContent = "From template";
    node.querySelector(".body").textContent = "Cloned and inserted with JS.";
    document.getElementById("mount").appendChild(node);
