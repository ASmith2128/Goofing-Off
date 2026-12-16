let ts = new Decimal(20);
let su = [new Decimal(0)];
let score = new Decimal(0);
let based = new Decimal(1);
let multi = new Decimal(1);
let exp = new Decimal(1);


function update() {
    score = score.plus(based.mul(multi).pow(exp).div(ts));

    
    document.getElementById("score").innerHTML = score;
    
}

function sup1() {
    let needed = new Decimal(su[0].add(1).mul(10).pow(1.1))
    if (score.gte(needed)) {
        su[0].plus(1);
        based.plus(1);
        score.sub(needed);
        console.log("bought");
    }
    console.log("clicked");
}

document.getElementById("su1").addEventListener("click", sup1);

console.log("Script Loaded.")
update();
let updateTimer = setInterval(update, 1000/ts);



