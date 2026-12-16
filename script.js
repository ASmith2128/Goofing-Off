let ts = new Decimal(20);
let su = [new Decimal(0)];
let suma = [new Decimal(100)];
let score = new Decimal(0);
let based = new Decimal(1);
let multi = new Decimal(1);
let exp = new Decimal(1);

let supe1 = document.getElementById("su1")
let supe1s = Array.from(supe1.children);
function update() {
    score = score.plus(based.mul(multi).pow(exp).div(ts));


    supe1s[1].innerHTML = "Cost: " + new Decimal(su[0].add(1).mul(10).pow(1.1).trunc());
    supe1s[2].innerHTML = su[0] + "/" + suma[0];
    document.getElementById("score").innerHTML = score.mul(100).trunc().div(100);
    
}

function sup1() {
    let needed = new Decimal(su[0].add(1).mul(10).pow(1.1).trunc())
    if (score.gte(needed) && su[0].lte(suma[0])) {
        su[0] = su[0].plus(new Decimal(1));
        based = based.plus(new Decimal(1));
        score = score.minus(needed);
        console.log("bought");
    }
    console.log("clicked");
}

supe1.addEventListener("click", sup1);

console.log("Script Loaded.")
update();
let updateTimer = setInterval(update, 1000/ts);



