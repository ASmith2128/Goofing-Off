let score = new Decimal(0);



function update() {
    score = score.add(1);

    
    document.getElementById("score").innerHTML = score;
    
}


console.log("Script Loaded.")
update();
let updateTimer = setInterval(update, 50);



