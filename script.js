let score = new Decimal(0);



function update() {
    score = score.add(0.05);

    
    document.getElementById("score").innerHTML = score.trunc();
    
}


console.log("Script Loaded.")
update();
let updateTimer = setInterval(update, 50);



