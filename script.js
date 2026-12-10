const Splashes = ["Now with 50% more game!",
    "I ate a cheeseburger once.",
    "Big pharma doesn't want you knowing this simple trick!",
    "Joe doesn't exsist.",
    "Egg is coming in the next update.",
    "We removed 'the button that bricks your device' for your convinience.",
    "Yellow compliments black, no one can tell me otherwise.",
    "John code.",
    "99% of gamers can't solve this!",
    "Responsible for 0 fatalities!",
    "Fits in your pocket!"
]


function hello() {
    document.getElementById("splash").innerHTML = Splashes[Math.floor(Math.random()*Splashes.length)];
}
if (document.getElementById("splash") != null) {
    hello();
}

