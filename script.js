let score = new Decimal(0);



function update() {
    score = score.add(0.05);

    
    document.getElementById("score").innerHTML = score.mul(100).trunc().div(100);
    
}


console.log("Script Loaded.")
update();
let updateTimer = setInterval(update, 50);



