let ts = 20;
let score = new Decimal(0);
let base = new Decimal(1);
let mult = new Decimal(1);
let exp = new Decimal(1);


function update() {
    score = score.add(base/ts.mul(mult).pow(exp));

    
    document.getElementById("score").innerHTML = score.mul(100).trunc().div(100);
    
}


console.log("Script Loaded.")
update();
let updateTimer = setInterval(update, 1000/ts);



