function click() {
    let frame = document.createElement("iframe");
    frame.width = "400";
    frame.height = "400";
    frame.src = "index.html";
    document.body.appendChild(frame);

}