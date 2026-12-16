let ts = new Decimal(20);
let su = [new Decimal(0)];
let score = new Decimal(0);
let base = new Decimal(1);
let multi = new Decimal(1);
let exp = new Decimal(1);


function update() {
    score = score.add((base.div(ts)).mult(multi).pow(exp));

    
    document.getElementById("score").innerHTML = score;
    
}

function sup1() {
    let needed = su[0].add(1).mult(10).pow(1.1)
    if (score.gte_tolerance(needed,0.1)) {
        su[0].add(1);
        base.add(1);
    }
}

document.getElementById("su1").addEventListener("click", sup1);

console.log("Script Loaded.")
update();
let updateTimer = setInterval(update, 1000/ts);



