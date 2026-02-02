const img = document.getElementById("Hogwarts");

let left = 0;
let right = 0;
let hover = 0;
let keyPress = 0;
let gPress = 0;

// Clic esquerre
img.addEventListener("click", () => {
    left++;
    document.getElementById("leftClicks").textContent = left;
});

// Evitar menú contextual + clic dret
img.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    right++;
    document.getElementById("rightClicks").textContent = right;
});

// Mouse over
img.addEventListener("mouseenter", () => {
    hover++;
    document.getElementById("hoverCount").textContent = hover;
});

// Teclat
document.addEventListener("keydown", (e) => {
    keyPress++;
    document.getElementById("keyCount").textContent = keyPress;
    document.getElementById("lastKey").textContent = e.key;

    if (e.key.toLowerCase() === "g") {
        gPress++;
        document.getElementById("gCount").textContent = gPress;
    }
});
