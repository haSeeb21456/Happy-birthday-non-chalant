document.addEventListener('DOMContentLoaded', () => {
    const splashScreen = document.getElementById('splashScreen');
    const mainContent = document.getElementById('mainContent');
    const bgMusic = document.getElementById('bgMusic');

    function startRosePetals(canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const ctx = canvas.getContext('2d');
        const petals = [];
        
        for (let i = 0; i < 50; i++) {
            petals.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 15 + 8,
                speedY: Math.random() * 2 + 1,
                speedX: Math.random() * 1 - 0.5,
                opacity: Math.random() * 0.6 + 0.3,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 3 - 1.5
            });
        }
        
        function drawPetals() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            for (let p of petals) {
                p.y += p.speedY;
                p.x += p.speedX;
                p.rotation += p.rotationSpeed;
                
                if (p.y > canvas.height) {
                    p.y = -20;
                    p.x = Math.random() * canvas.width;
                }
                if (p.x > canvas.width) p.x = 0;
                if (p.x < 0) p.x = canvas.width;
                
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation * Math.PI / 180);
                ctx.globalAlpha = p.opacity;
                
                ctx.beginPath();
                ctx.moveTo(0, -p.size/2);
                ctx.quadraticCurveTo(p.size/2, -p.size/4, 0, p.size/2);
                ctx.quadraticCurveTo(-p.size/2, -p.size/4, 0, -p.size/2);
                ctx.fillStyle = `rgba(200, 60, 80, ${p.opacity})`;
                ctx.fill();
                ctx.restore();
            }
            
            requestAnimationFrame(drawPetals);
        }
        
        drawPetals();
        
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }
    
    startRosePetals('petalCanvas');
    
    // ===== FIXED MUSIC PLAYER FOR MOBILE =====
    let musicStarted = false;
    
    function startMusic() {
        if (!bgMusic) {
            console.log('Audio element not found');
            return;
        }
        
        if (musicStarted) {
            console.log('Music already playing');
            return;
        }
        
        bgMusic.volume = 0.3;
        
        const playPromise = bgMusic.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                musicStarted = true;
                console.log('✅ Music started successfully!');
            }).catch(error => {
                console.log('❌ Auto-play blocked:', error);
                document.body.addEventListener('click', function retryMusic() {
                    bgMusic.play().then(() => {
                        musicStarted = true;
                        console.log('✅ Music started on retry!');
                        document.body.removeEventListener('click', retryMusic);
                    }).catch(e => console.log('Still blocked:', e));
                }, { once: true });
            });
        }
    }
    
    function revealWebsite() {
        if (!splashScreen || !mainContent) return;
        
        startMusic();
        
        splashScreen.style.opacity = '0';
        
        setTimeout(() => {
            splashScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            setTimeout(() => {
                mainContent.classList.add('visible');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                startRosePetals('heroPetalCanvas');
            }, 50);
        }, 800);
    }
    
    splashScreen.addEventListener('click', revealWebsite);
    splashScreen.addEventListener('touchstart', revealWebsite);
    
    window.addEventListener('load', () => {
        if (bgMusic) {
            bgMusic.load();
        }
    });
});