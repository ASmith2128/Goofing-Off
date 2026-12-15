let Splashes = ["Now with 50% more game!",
    "I ate a cheeseburger once.",
    "Big pharma doesn't want you knowing this simple trick!",
    "Joe doesn't exsist.",
    "Egg is coming in the next update.",
    "We removed 'the button that bricks your device' for your convinience.",
    "Yellow compliments black, no one can tell me otherwise.",
    "John code.",
    "99% of gamers can't solve this!",
    "Responsible for 0 fatalities!",
    "Fits in your pocket!",
    "Pocket sand!",
    "Generational losses beyond your imagination!",
    "100% off!",
    "Gusmart Exclusive!",
    "The funky burger",
    "What even happens here? I dunno.",
    "Local math class concludes they have found x, local pirates furious!",
    "We removed joe.",
    "9/10 Doctors Recommend!",
    "Best served warm.",
    "No, you can't put this in your microwave",
    "Can't get this from an egg!",
    "You can get hit by a space rock at any given moment."
]


function hello() {
    document.getElementById("splash").innerHTML = Splashes[Math.floor(Math.random()*Splashes.length)];
}

hello();

console.log("Script Loaded.")

// what am i even doin
git clone git://github.com/Patashu/break_eternity.js.git
cd break_infinity.js

npm ci

npm run build