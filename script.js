// Configuration - Easy to customize
const CONFIG = {
    herName: 'Ende Kadal Kanniyae', // Change this to her name
    messages: [
        "You are my sunshine and the light of my world. Your smile makes every day brighter and more beautiful. ☀️",
        "I love you more than words can say. My heart belongs to you forever, and I fall in love with you more every single day. 💗",
        "Every day with you is a blessing. I am so grateful to have you in my life because you are truly my everything. 💫",
        "You make every moment feel magical. Being with you is like watching my most beautiful dream finally come true. ✨🌙",
        "To the most beautiful person I know: your love is the greatest gift, and my feelings for you grow stronger every day. 🌹",
        "You are my everything, and we are together forever and always. You light up my life in the most wonderful ways. 💑🌟"
    ],
    numberOfRoses: 6
};

// Initialize the page
document.addEventListener('DOMContentLoaded', function () {
    // Set her name
    const nameElement = document.getElementById('herName');
    if (nameElement) {
        nameElement.textContent = CONFIG.herName;
    }

    // Create roses
    createRoses();

    // Setup message overlay
    setupMessageOverlay();

    // Add dynamic petals
    createDynamicPetals();
});

// Create interactive roses
function createRoses() {
    const container = document.getElementById('rosesContainer');
    if (!container) return;

    // Shuffle messages for variety
    const shuffledMessages = [...CONFIG.messages].sort(() => Math.random() - 0.5);

    for (let i = 0; i < CONFIG.numberOfRoses; i++) {
        const rose = document.createElement('div');
        rose.className = 'rose';
        rose.innerHTML = '🌹';
        rose.setAttribute('data-index', i);

        // Assign a random message to each rose
        const messageIndex = i % shuffledMessages.length;
        rose.setAttribute('data-message', shuffledMessages[messageIndex]);

        // Add click event
        rose.addEventListener('click', function () {
            showMessage(this.getAttribute('data-message'));
        });

        // Add staggered animation delay
        rose.style.animationDelay = `${i * 0.1}s`;

        container.appendChild(rose);
    }
}

// Show message overlay
function showMessage(message) {
    const overlay = document.getElementById('messageOverlay');
    const messageText = document.getElementById('messageText');

    if (!overlay || !messageText) return;

    messageText.textContent = message;
    overlay.classList.add('active');

    // Prevent body scroll when overlay is open
    document.body.style.overflow = 'hidden';
}

// Setup message overlay close functionality
function setupMessageOverlay() {
    const overlay = document.getElementById('messageOverlay');
    const closeBtn = document.getElementById('closeBtn');

    if (!overlay) return;

    // Close button click
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMessage);
    }

    // Click outside to close
    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) {
            closeMessage();
        }
    });

    // ESC key to close
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('active')) {
            closeMessage();
        }
    });
}

// Close message overlay
function closeMessage() {
    const overlay = document.getElementById('messageOverlay');
    if (!overlay) return;

    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Create additional dynamic floating petals
function createDynamicPetals() {
    const petalsContainer = document.querySelector('.petals-container');
    if (!petalsContainer) return;

    // Add more petals dynamically for a richer effect
    const petalEmojis = ['🌹', '🌷', '🌺', '🌸', '💐'];

    function createPetal() {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (10 + Math.random() * 10) + 's';
        petal.style.animationDelay = Math.random() * 5 + 's';
        petal.style.fontSize = (1.5 + Math.random() * 1) + 'rem';
        petal.style.opacity = 0.4 + Math.random() * 0.3;

        petalsContainer.appendChild(petal);

        // Remove petal after animation completes
        setTimeout(() => {
            if (petal.parentNode) {
                petal.remove();
            }
        }, 20000);
    }

    // Create initial petals
    for (let i = 0; i < 5; i++) {
        setTimeout(() => createPetal(), i * 2000);
    }

    // Continuously create new petals
    setInterval(() => {
        if (petalsContainer.children.length < 15) {
            createPetal();
        }
    }, 3000);
}

// Add smooth scroll behavior for any future sections
function smoothScrollTo(element) {
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add touch support for mobile devices
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function (e) {
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

document.addEventListener('touchend', function (e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const overlay = document.getElementById('messageOverlay');
    if (overlay && overlay.classList.contains('active')) {
        // Close message on swipe down
        if (touchEndY > touchStartY + 50) {
            closeMessage();
        }
    }
}

// Add parallax effect on scroll (if content extends)
let lastScrollTop = 0;
window.addEventListener('scroll', function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const petals = document.querySelectorAll('.petal');

    petals.forEach((petal, index) => {
        const speed = 0.5 + (index % 3) * 0.2;
        petal.style.transform = `translateY(${scrollTop * speed}px)`;
    });

    lastScrollTop = scrollTop;
}, { passive: true });
