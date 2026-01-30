const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const question = document.getElementById('question');
const music = document.getElementById('bgMusic');

// --- BUTTON MECHANICS ---

function moveButton() {
    const maxWidth = window.innerWidth - noBtn.offsetWidth;
    const maxHeight = window.innerHeight - noBtn.offsetHeight;
    const randomX = Math.random() * (maxWidth - 50);
    const randomY = Math.random() * (maxHeight - 50);

    // Switch to fixed position to break out of the grid
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); moveButton(); });

yesBtn.addEventListener('click', () => {
    music.volume = 0.5;
    music.play().catch(e => console.log("Audio error:", e));
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);

    document.querySelector('.btn-group').style.display = 'none';
    question.innerHTML = "Love you to infinty & beyond ❤️<br><span style='font-size:1.5rem; color:#333; display:block; margin-top:15px;'>Forever & Always</span>";
    
    // Intensify hearts on click
    createHearts(40);
});

// --- NEW BACKGROUND HEART GENERATOR ---

function createHearts(count) {
    const container = document.querySelector('.hearts-container');
    // A list of different heart emojis to choose from
    const heartEmojis = ['❤️', '💖', '💕', '💓', '💗', '💞', ];

    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        // Pick a random emoji
        heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        // Random positioning and speed
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = Math.random() * 3 + 5 + "s"; // Slower: 5-8s
        
        // Random size variation for depth
        const size = Math.random() * 20 + 15; // Size between 15px and 35px
        heart.style.fontSize = size + "px";

        container.appendChild(heart);
        
        // Cleanup
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }
}

// Start the background loop (fewer hearts more often for smoother flow)
setInterval(() => {
    createHearts(2);
}, 400);
