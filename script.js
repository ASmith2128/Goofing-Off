let score = new Decimal(0);



function update() {
    document.getElementById("score").innerHTML = score;
    score = add(score,1);
}


console.log("Script Loaded.")
update();
let updateTimer = setInterval(update, 50);



