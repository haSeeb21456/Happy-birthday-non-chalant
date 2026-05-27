document.addEventListener('DOMContentLoaded', () => {
    // ===== CAROUSEL / SLIDER =====
    const track = document.getElementById('carouselTrack');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    
    let currentIndex = 0;
    const slideCount = slides.length;
    
    // Create dots
    for (let i = 0; i < slideCount; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    
    const dots = document.querySelectorAll('.dot');
    
    function updateDots() {
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
    
    function goToSlide(index) {
        if (index < 0) index = slideCount - 1;
        if (index >= slideCount) index = 0;
        currentIndex = index;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        updateDots();
    }
    
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }
    
    function prevSlide() {
        goToSlide(currentIndex - 1);
    }
    
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    const carouselContainer = document.querySelector('.carousel-track-container');
    
    if (carouselContainer) {
        carouselContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        carouselContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            if (touchStartX - touchEndX > 50) nextSlide();
            if (touchEndX - touchStartX > 50) prevSlide();
        });
    }
    
    // ===== NOVEL CARDS CLICK EFFECT =====
    const novelCards = document.querySelectorAll('.novel-card');
    novelCards.forEach(card => {
        card.addEventListener('click', () => {
            const line = card.querySelector('.novel-line').innerText;
            showFloatingMessage(`✨ Beautiful line! ✨`);
            createFloatingHeart(card);
        });
    });
    
    // ===== WISH CARDS CLICK EFFECT =====
    const wishCards = document.querySelectorAll('.wish-card');
    wishCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').innerText;
            showFloatingMessage(`✨ ${title} always, Tiddi! ✨`);
            createFloatingHeart(card);
        });
    });
    
    // ===== PHOTO CLICK EFFECT =====
    const slidesList = document.querySelectorAll('.carousel-slide');
    slidesList.forEach((slide, idx) => {
        slide.addEventListener('click', () => {
            const messages = [
                '💖 This moment is precious! 💖',
                '🌟 You look so beautiful here! 🌟',
                '🌸 Pure happiness captured! 🌸',
                '💕 So glad to have this memory! 💕'
            ];
            showFloatingMessage(messages[idx % messages.length]);
            createFloatingHeart(slide);
        });
    });
    
    // ===== HELPER FUNCTIONS =====
    function showFloatingMessage(message) {
        const toast = document.createElement('div');
        toast.innerText = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #C2185B, #E91E63);
            color: white;
            padding: 12px 25px;
            border-radius: 50px;
            font-weight: 500;
            font-size: 0.9rem;
            z-index: 10000;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3);
            animation: slideUp 0.4s ease;
            white-space: nowrap;
            font-family: 'Montserrat', sans-serif;
        `;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = '0.3s';
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }
    
    function createFloatingHeart(element) {
        const rect = element.getBoundingClientRect();
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top + rect.height/2}px;
            font-size: 2.5rem;
            pointer-events: none;
            z-index: 10001;
            animation: floatUp 1s ease-out forwards;
        `;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }
    
    // Add animations CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideUp {
            from { opacity: 0; transform: translateX(-50%) translateY(20px); }
            to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @keyframes floatUp {
            0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -100px) scale(1.5); }
        }
    `;
    document.head.appendChild(style);
});