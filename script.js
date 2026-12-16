let ts = new Decimal(20);
let score = new Decimal(0);
let based = new Decimal(1);
let multi = new Decimal(1);
let exp = new Decimal(1);

function start() {




    let updateTimer = setInterval(update, 1000/ts);
}

function update() {
    score = score.plus(based.mul(multi).pow(exp).div(ts));
    document.getElementById("score").innerHTML = score.mul(100).trunc().div(100);
    
}


start();
console.log("Script Loaded.")





