let ts = new Decimal(20);
let score = new Decimal(0);
let su = [new Decimal(0)];
let suma = [new Decimal(100)];

function start() {




    let updateTimer = setInterval(update, 1000/ts);
}

function update() {
    score = score.plus((su[0].plus(new Decimal(1))).div(ts));
    document.getElementById("score").innerHTML = score.mul(100).trunc().div(100);
    
}


start();
console.log("Script Loaded.");





