const sentences = [
    '오늘도 조금씩 나아지고 있어요!',
    '내일은 더 나가 있을겁니다.',
    '우리가 모여 즐거운 힘이 됩니다.'
];

let currentIndex = 0;
const titleElement = document.getElementById('main-title');
const nextBtn = document.getElementById('next-btn');
const container = document.querySelector('.container');

// Golf elements
const maleGolfer = document.querySelector('.male-golfer');
const femaleGolfer = document.querySelector('.female-golfer');
const golfBall = document.querySelector('.golf-ball');

let golferToggle = true; // true for male, false for female

nextBtn.addEventListener('click', () => {
    // 1. Trigger Golf Animation
    const currentGolfer = golferToggle ? maleGolfer : femaleGolfer;
    const fromClass = golferToggle ? 'from-male' : 'from-female';
    golferToggle = !golferToggle;

    // Reset animations
    [maleGolfer, femaleGolfer, golfBall, container].forEach(el => {
        el.classList.remove('animate-swing', 'animate-ball', 'from-male', 'from-female', 'shake-impact');
        // Force reflow
        void el.offsetWidth;
    });

    // Start swing
    currentGolfer.classList.add('animate-swing');
    golfBall.classList.add('animate-ball', fromClass);

    // 2. Sync Impact (around 0.6s into animation)
    setTimeout(() => {
        // Trigger Screen Shake
        container.classList.add('shake-impact');

        // Trigger Text Change
        titleElement.style.opacity = '0';
        titleElement.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % sentences.length;
            titleElement.textContent = sentences[currentIndex];
            titleElement.style.opacity = '1';
            titleElement.style.transform = 'translateY(0)';
        }, 400);
    }, 600); 
});

// Initial styles for transition
titleElement.style.transition = 'all 0.5s ease-in-out';
