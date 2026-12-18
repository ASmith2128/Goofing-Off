let ts = new Decimal(20);
let score = new Decimal(0);
let su = [new Decimal(0),new Decimal(0),new Decimal(0),new Decimal(0),new Decimal(0)];
let suma = [new Decimal(10000),new Decimal(10000),new Decimal(10000),new Decimal(10000),new Decimal(10000)];
let upgr = [];

function start() {
    upgr.push(new upgrade(1,"+1 Base Score Gain"));
    upgr.push(new upgrade(2,"+100% Score Gain"));
    upgr.push(new upgrade(3,"x2 Score Gain"));
    upgr.push(new upgrade(4,"+^1.01 Score Gain"));
    upgr.push(new upgrade(5,"x10 Score Gain"));



    let updateTimer = setInterval(update, 1000/ts);
}

function update() {
    score = score.plus((su[0].plus(new Decimal(1)).mul(su[1].plus(new Decimal(1))).mul(new Decimal(2).pow(su[2])).mul(new Decimal(10).pow(su[4])).pow(su[3].div(new Decimal(100)).plus(new Decimal(1)))).div(ts));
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
            
            if (score.gte(su[0].plus(new Decimal(1)).mul(new Decimal(10)).mul(new Decimal(1.1).pow(su[0])).trunc()) && su[0].lt(suma[0])) {
                score = score.sub(su[0].plus(new Decimal(1)).mul(new Decimal(10)).mul(new Decimal(1.1).pow(su[0])).trunc());
                su[0] = su[0].plus(new Decimal(1));
            }
        }
        element.addEventListener("click", this.upclicked);


        this.upgrate = function() {
            cost.innerHTML = "Cost: " + su[0].plus(new Decimal(1)).mul(new Decimal(10)).mul(new Decimal(1.1).pow(su[0])).trunc();
            amount.innerHTML = su[0] + "/" + suma[0];
        }

        
    }

    if (id == 2) {
        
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
            
            if (score.gte(new Decimal(3).pow(su[id-1]).mul(new Decimal(100)).trunc()) && su[id-1].lt(suma[id-1])) {
                score = score.sub(new Decimal(3).pow(su[id-1]).mul(new Decimal(100)).trunc());
                su[id-1] = su[id-1].plus(new Decimal(1));
            }
        }
        element.addEventListener("click", this.upclicked);

        this.upgrate = function() {
            cost.innerHTML = "Cost: " + new Decimal(3).pow(su[id-1]).mul(new Decimal(100)).trunc();
            amount.innerHTML = su[id-1] + "/" + suma[id-1];
        }

        
    }

    if (id == 3) {
        let loss = 0;
        let element = document.createElement("supgrade");
        document.getElementById("SUHolder").appendChild(element);
        let title = document.createElement("h4");
        let cost = document.createElement("h5");
        let amount = document.createElement("p");
        title.innerHTML = desc;
        element.appendChild(title);
        element.appendChild(cost);
        element.appendChild(amount);

        function updateCost() {
            loss = new Decimal(2).pow(2).pow(su[id-1]).mul(new Decimal(1000)).trunc();
        }
        this.upclicked = function() {
            updateCost();
            if (score.gte(loss) && su[id-1].lt(suma[id-1])) {
                score = score.sub(loss);
                su[id-1] = su[id-1].plus(new Decimal(1));
            }
        }
        element.addEventListener("click", this.upclicked);

        this.upgrate = function() {
            updateCost();
            cost.innerHTML = "Cost: " + loss;
            amount.innerHTML = su[id-1] + "/" + suma[id-1];
        }

        
    }
    if (id == 4) {
        let loss = 0;
        let element = document.createElement("supgrade");
        document.getElementById("SUHolder").appendChild(element);
        let title = document.createElement("h4");
        let cost = document.createElement("h5");
        let amount = document.createElement("p");
        title.innerHTML = desc;
        element.appendChild(title);
        element.appendChild(cost);
        element.appendChild(amount);

        function updateCost() {
            loss = new Decimal(3).pow(3).pow(su[id-1]).mul(new Decimal(10000)).mul(new Decimal(1.1).tetrate(su[3],new Decimal(1), true)).trunc();
        }
        this.upclicked = function() {
            updateCost();
            if (score.gte(loss) && su[id-1].lt(suma[id-1])) {
                score = score.sub(loss);
                su[id-1] = su[id-1].plus(new Decimal(1));
            }
        }
        element.addEventListener("click", this.upclicked);

        this.upgrate = function() {
            updateCost();
            cost.innerHTML = "Cost: " + loss;
            amount.innerHTML = su[id-1] + "/" + suma[id-1];
        }

        
    }
    if (id == 5) {
        let loss = 0;
        let element = document.createElement("supgrade");
        document.getElementById("SUHolder").appendChild(element);
        let title = document.createElement("h4");
        let cost = document.createElement("h5");
        let amount = document.createElement("p");
        title.innerHTML = desc;
        element.appendChild(title);
        element.appendChild(cost);
        element.appendChild(amount);

        function updateCost() {
            loss = new Decimal(3).pow(3).pow(su[id-1]).mul(new Decimal(1000000)).mul(new Decimal(1.2).tetrate(su[4],new Decimal(1), true)).trunc();
        }
        this.upclicked = function() {
            updateCost();
            if (score.gte(loss) && su[id-1].lt(suma[id-1])) {
                score = score.sub(loss);
                su[id-1] = su[id-1].plus(new Decimal(1));
            }
        }
        element.addEventListener("click", this.upclicked);

        this.upgrate = function() {
            updateCost();
            cost.innerHTML = "Cost: " + loss;
            amount.innerHTML = su[id-1] + "/" + suma[id-1];
        }

        
    }
}
start();
console.log("Script Loaded.");





