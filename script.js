let button = document.createElement("button");
button.setAttribute("class","clickable");
button.setAttribute("id","main_button");
button.innerHTML = "click this one pal";
button.setAttribute("onclick","increment()")
document.getElementById("holds").appendChild(button);
let text = document.createElement("h1");
text.setAttribute("id","scoreHolder");
document.getElementById("holds").appendChild(text);

let button2 = document.createElement("button");
button2.setAttribute("class","clickable");
button2.setAttribute("id","reset_button");
button2.innerHTML = "reset";
button2.setAttribute("onclick","reset")
document.getElementById("holds").appendChild(button2);

let number = 0;

function increment() {
    number+=1;
    localStorage.setItem("score",number);

    display();
}

function reset() {
    number=0;
    localStorage.setItem("score",number);

    display();
}

function display() {
    text.innerHTML = number;
}

function loadData() {
    const stored = parseInt(localStorage.getItem("score"),10);
    if (stored) {
        number = stored;
    }
    display();
}

window.onload = loadData;