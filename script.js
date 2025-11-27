// Elements
const body = document.body;
const generateBtn = document.querySelector("#generateBtn");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const downloadBtn = document.querySelector("#downloadBtn");
const cssCode = document.querySelector("#cssCode");

// State: history of gradients
let gradients = [];
let currentIndex = -1;

// Helper: random hex color
function getRandomHex() {
    const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
    return `#${hex}`;
}

// Apply gradient to page
function applyGradient(angleDeg, colors) {
    const gradientStr = `linear-gradient(${angleDeg}deg, ${colors[0]}, ${colors[1]})`;
    body.style.backgroundImage = gradientStr;
    cssCode.textContent = `background:\n${gradientStr};`;
}

// Generate new gradient
generateBtn.addEventListener("click", () => {
    const color1 = getRandomHex();
    const color2 = getRandomHex();
    const angleDeg = 45;

    // Push new gradient into history
    gradients = gradients.slice(0, currentIndex + 1); // discard "forward" history
    gradients.push({ angleDeg, colors: [color1, color2] });
    currentIndex = gradients.length - 1;

    applyGradient(angleDeg, [color1, color2]);
});

// Go to previous gradient
prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        const g = gradients[currentIndex];
        applyGradient(g.angleDeg, g.colors);
    }
});

// Go to next gradient
nextBtn.addEventListener("click", () => {
    if (currentIndex < gradients.length - 1) {
        currentIndex++;
        const g = gradients[currentIndex];
        applyGradient(g.angleDeg, g.colors);
    }
});

// Download current gradient as PNG
downloadBtn.addEventListener("click", () => {
    if (currentIndex < 0) {
        alert("Generate a gradient first!");
        return;
    }

    const g = gradients[currentIndex];
    const canvas = document.createElement("canvas");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext("2d");

    const grd = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grd.addColorStop(0, g.colors[0]);
    grd.addColorStop(1, g.colors[1]);
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const link = document.createElement("a");
    link.download = "gradient.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
});
