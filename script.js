let movesLeft = 10; // Upgrade 1: Increased move count to 10

// Upgrade 2: Array of funny/teasing texts for the button
const buttonTexts = [
    "Zābaks",
    "HAHAHA, netrāpīji",
    "Pērtiķis, u a a a a",
    "Neizdosies!",
    "Ha - HA",
];

const counterEl = document.getElementById('counter');
const buttonEl = document.getElementById('run-btn');
const overlayEl = document.getElementById('jumpscare-overlay');

// 1. Teleport behavior when mouse hovers over the button
function moveButton() {
    if (movesLeft > 0) {
        movesLeft--;
        counterEl.innerText = `Moves left until you catch it: ${movesLeft}`;

        // Upgrade 2: Pick a random phrase from the array and change the button text
        const randomIndex = Math.floor(Math.random() * buttonTexts.length);
        buttonEl.innerText = buttonTexts[randomIndex];

        // Generate a random position on screen, leaving some padding
        const padding = 100;
        const randomX = Math.random() * (window.innerWidth - padding * 2) + padding;
        const randomY = Math.random() * (window.innerHeight - padding * 2) + padding;

        buttonEl.style.left = `${randomX}px`;
        buttonEl.style.top = `${randomY}px`;

        // Check if that was the last move
        if (movesLeft === 0) {
            allowCatch();
        }
    }
}

// 2. Prepare the button to be clicked
function allowCatch() {
    counterEl.innerText = "You stopped it! Now click it to finish!";
    buttonEl.innerText = "Click Me! 😈"; // Final trap text
    buttonEl.classList.add('catchable');
    
    // Stop moving away when hovered
    buttonEl.removeEventListener('mouseover', moveButton);
    
    // Listen for the actual final click
    buttonEl.addEventListener('click', triggerJumpscare);
}

// 3. Reveal the jumpscare
function triggerJumpscare() {
    // Create the audio object pointing to your local file
    const scareSound = new Audio('effect.mp3');
    
    // Play it instantly
    scareSound.play().catch(error => {
        console.log("Audio playback failed:", error);
    });

    overlayEl.classList.remove('hidden');
}

// Assign the mouseover event listener to start the game loop
buttonEl.addEventListener('mouseover', moveButton);