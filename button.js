document.getElementById("addButton").onclick = function () {
    const btn = document.createElement("div");
    btn.textContent = user.name;
    document.getElementById("container").appendChild(btn);
};