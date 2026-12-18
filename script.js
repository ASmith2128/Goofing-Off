let ts = new Decimal(20);
let score = new Decimal(0);
let su = [new Decimal(0)];
let suma = [new Decimal(100)];
let upgr = [];

function start() {
    upgr.push(new upgrade(1,"+1 Base Score"));



    let updateTimer = setInterval(update, 1000/ts);
}

function update() {
    score = score.plus((su[0].plus(new Decimal(1))).div(ts));
    document.getElementById("score").innerHTML = score.mul(100).trunc().div(100);
    for (let i = 0; i < upgr.length; i++) {
        upgr[i].upgrate();
    }
    
}

function upgrade(id,desc) {
    if (id == 1) {
        
        let element = document.createElement("supgrade");
        document.getElementById("SUHolder").appendChild(element);
        let title = document.createElement("h4");
        let cost = document.createElement("h5");
        let amount = document.createElement("p");
        title.innerHTML = desc;
        element.appendChild(title);
        element.appendChild(cost);
        element.appendChild(amount);
        this.upclicked = function() {
            console.log("clicked")
            if (score.gte(su[0].plus(new Decimal(1)).mul(new Decimal(10)).pow(new Decimal(1.1)).trunc()) && su[0].lt(suma[0])) {
                score = score.sub(su[0].plus(new Decimal(1)).mul(new Decimal(10)).pow(new Decimal(1.1)).trunc());
                su[0] = su[0].plus(new Decimal(1));
            }
        }
        element.addEventListener("click", this.upclicked);

        this.upgrate = function() {
            cost.innerHTML = "Cost: " + su[0].plus(new Decimal(1)).mul(new Decimal(10)).pow(new Decimal(1.1)).trunc();
            amount.innerHTML = su[0] + "/" + suma[0];
        }

        
    }
}
start();
console.log("Script Loaded.");





