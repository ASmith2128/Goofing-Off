function click() {
    let frame = document.createElement("iframe");
    frame.style.width = "200px";
    frame.style.height = "200px";
    frame.src = "index.html";
    document.body.appendChild(frame);

}