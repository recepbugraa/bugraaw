// --- 1. CANVAS VE EKRAN AYARI ---
const canvas = document.getElementById('snowCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

let width, height;
function resize() {
    if (!canvas) return;
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

// --- 2. MODERN KAR TANELERİ ---
const particles = [];
const particleCount = 110;

class SnowFlake {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * -height;
        this.size = Math.random() * 2.5 + 0.8;
        this.speed = Math.random() * 0.8 + 0.3;
        this.velX = Math.random() * 0.4 - 0.2;
        this.opacity = Math.random() * 0.6 + 0.2;
    }

    update() {
        this.y += this.speed;
        this.x += this.velX;

        if (this.y > height) {
            this.reset();
            this.y = 0;
        }
    }

    draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.shadowBlur = this.size > 2 ? 8 : 0;
        ctx.shadowColor = 'rgba(168, 85, 247, 0.5)';
        ctx.fill();
    }
}

if (canvas) {
    for (let i = 0; i < particleCount; i++) {
        particles.push(new SnowFlake());
    }
}

// --- 3. UZUN VE YAVAŞ ERİYEN MOUSE İZİ ---
let trailPoints = [];
const maxPoints = 40;

window.addEventListener('mousemove', (e) => {
    trailPoints.push({
        x: e.clientX,
        y: e.clientY,
        life: 1.0
    });

    if (trailPoints.length > maxPoints) {
        trailPoints.shift();
    }
});

function drawMouseTrail() {
    if (!ctx || trailPoints.length < 2) return;

    for (let i = 0; i < trailPoints.length; i++) {
        trailPoints[i].life -= 0.02;
    }

    trailPoints = trailPoints.filter(p => p.life > 0);

    if (trailPoints.length < 2) return;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(trailPoints[0].x, trailPoints[0].y);

    for (let i = 1; i < trailPoints.length; i++) {
        const xc = (trailPoints[i].x + trailPoints[i - 1].x) / 2;
        const yc = (trailPoints[i].y + trailPoints[i - 1].y) / 2;
        ctx.quadraticCurveTo(trailPoints[i - 1].x, trailPoints[i - 1].y, xc, yc);
    }

    const lastPoint = trailPoints[trailPoints.length - 1];
    let gradient = ctx.createLinearGradient(
        trailPoints[0].x, trailPoints[0].y,
        lastPoint.x, lastPoint.y
    );
    gradient.addColorStop(0, 'rgba(99, 102, 241, 0)');
    gradient.addColorStop(1, `rgba(168, 85, 247, ${lastPoint.life})`);

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowBlur = 14 * lastPoint.life;
    ctx.shadowColor = '#a855f7';
    ctx.stroke();
    ctx.restore();
}

// --- 4. ANA ANİMASYON DÖNGÜSÜ ---
function mainLoop() {
    if (ctx) {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        drawMouseTrail();
    }

    requestAnimationFrame(mainLoop);
}

mainLoop();

// --- 5. LOGIN KARTI TİLT EFEKTİ ---
const card = document.getElementById('loginCard');
if (card) {
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.clientX) / 45;
        const yAxis = (window.innerHeight / 2 - e.clientY) / 45;
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    document.addEventListener('mouseleave', () => {
        card.style.transform = `rotateY(0deg) rotateX(0deg)`;
    });
}

// --- 6. LOGIN VE ÇIKIŞ MANTIĞI ---
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const usernameInput = document.getElementById('username').value.trim();
        const passwordInput = document.getElementById('password').value;
        const errorMsg = document.getElementById('errorMessage');
        const loginBtn = document.getElementById('loginBtn');

        loginBtn.textContent = "Kontrol ediliyor...";
        loginBtn.disabled = true;

        setTimeout(() => {
            if (usernameInput === "admin" && passwordInput === "123456") {
                errorMsg.style.color = "#10b981";
                errorMsg.textContent = "Giriş başarılı!";
                sessionStorage.setItem('isLoggedIn', 'true');
                setTimeout(() => { window.location.href = "main.html"; }, 800);
            } else {
                errorMsg.style.color = "#ef4444";
                errorMsg.textContent = "Kullanıcı adı veya şifre hatalı!";
                loginBtn.textContent = "Giriş Yap";
                loginBtn.disabled = false;
            }
        }, 800);
    });
}

// Çıkış Yap Butonu Mantığı
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('isLoggedIn');
        window.location.href = "index.html";
    });
}