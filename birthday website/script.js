// Music functionality
const musicToggle = document.getElementById('musicToggle');
const birthdayMusic = document.getElementById('birthdayMusic');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        birthdayMusic.pause();
        musicToggle.textContent = '🎵';
        musicToggle.classList.remove('playing');
        isPlaying = false;
    } else {
        birthdayMusic.play().catch(e => {
            console.log('Audio play failed:', e);
        });
        musicToggle.textContent = '⏸️';
        musicToggle.classList.add('playing');
        isPlaying = true;
    }
});

// Smooth scrolling for navigation (if needed)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add more floating hearts dynamically
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'absolute';
    heart.style.fontSize = Math.random() * 20 + 15 + 'px';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '100%';
    heart.style.zIndex = '1';
    heart.style.pointerEvents = 'none';
    heart.style.animation = `float ${Math.random() * 3 + 4}s linear forwards`;
    
    document.querySelector('.floating-hearts').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 2000);

// Add more confetti
function createConfetti() {
    const confetti = document.createElement('div');
    const confettiTypes = ['🎊', '🎉', '✨', '🎈'];
    confetti.innerHTML = confettiTypes[Math.floor(Math.random() * confettiTypes.length)];
    confetti.style.position = 'absolute';
    confetti.style.fontSize = Math.random() * 15 + 10 + 'px';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-50px';
    confetti.style.zIndex = '1';
    confetti.style.pointerEvents = 'none';
    confetti.style.animation = `confetti-fall ${Math.random() * 2 + 3}s linear forwards`;
    
    document.querySelector('.confetti').appendChild(confetti);
    
    setTimeout(() => {
        confetti.remove();
    }, 5000);
}

// Create confetti periodically
setInterval(createConfetti, 1500);

// Add sparkles to special message section
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'absolute';
    sparkle.style.fontSize = Math.random() * 10 + 15 + 'px';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.zIndex = '1';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.animation = `sparkle ${Math.random() * 2 + 2}s ease-in-out forwards`;
    
    document.querySelector('.sparkles').appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 4000);
}

// Create sparkles periodically
setInterval(createSparkle, 1000);

// Add entrance animations when sections come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for entrance animations
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
});

// Add click effect to photo cards
document.querySelectorAll('.photo-card').forEach(card => {
    card.addEventListener('click', () => {
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);
    });
});

// Add click effect to wish cards
document.querySelectorAll('.wish-card').forEach(card => {
    card.addEventListener('click', () => {
        card.style.transform = 'translateY(-5px) scale(1.02)';
        setTimeout(() => {
            card.style.transform = '';
        }, 200);
    });
});

// Add typing effect to the main title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const mainTitle = document.querySelector('.main-title');
    const originalText = mainTitle.textContent;
    typeWriter(mainTitle, originalText, 150);
});

// Add random color changes to balloons
function animateBalloons() {
    const balloons = document.querySelectorAll('.balloon');
    const colors = ['#FF69B4', '#87CEEB', '#98FB98', '#DDA0DD', '#FFB6C1', '#F0E68C'];
    
    balloons.forEach(balloon => {
        setInterval(() => {
            balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
        }, 3000);
    });
}

// Initialize balloon animation
animateBalloons();

// Add celebration effect when clicking the main title
document.querySelector('.main-title').addEventListener('click', () => {
    // Create burst of hearts
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createFloatingHeart();
            createConfetti();
        }, i * 100);
    }
});

console.log('🎉 Birthday website loaded successfully! 💖');