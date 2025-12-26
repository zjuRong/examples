// ============================================
// 全局变量和初始化
// ============================================

// Canvas元素
const particleCanvas = document.getElementById('particleCanvas');
const particleCtx = particleCanvas.getContext('2d');
const fireworksCanvas = document.getElementById('fireworksCanvas');
const fireworksCtx = fireworksCanvas.getContext('2d');

// 设置Canvas尺寸
function resizeCanvas() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// ============================================
// 粒子背景系统
// ============================================

class Particle {
    constructor() {
        this.x = Math.random() * particleCanvas.width;
        this.y = Math.random() * particleCanvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.color = this.getRandomColor();
    }

    getRandomColor() {
        const colors = [
            'rgba(255, 0, 128, 0.8)',
            'rgba(255, 140, 0, 0.8)',
            'rgba(64, 224, 208, 0.8)',
            'rgba(148, 0, 211, 0.8)',
            'rgba(255, 215, 0, 0.8)'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > particleCanvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > particleCanvas.height) this.speedY *= -1;
    }

    draw() {
        particleCtx.fillStyle = this.color;
        particleCtx.beginPath();
        particleCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        particleCtx.fill();
    }
}

// 创建粒子数组
const particles = [];
for (let i = 0; i < 100; i++) {
    particles.push(new Particle());
}

// 粒子动画循环
function animateParticles() {
    particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    // 绘制连线
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                particleCtx.strokeStyle = `rgba(255, 255, 255, ${0.2 * (1 - distance / 100)})`;
                particleCtx.lineWidth = 1;
                particleCtx.beginPath();
                particleCtx.moveTo(particles[i].x, particles[i].y);
                particleCtx.lineTo(particles[j].x, particles[j].y);
                particleCtx.stroke();
            }
        }
    }

    requestAnimationFrame(animateParticles);
}

animateParticles();

// ============================================
// 烟花系统
// ============================================

class Firework {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.particles = [];
        this.createParticles();
    }

    createParticles() {
        const particleCount = 50;
        const colors = [
            '#ff0080', '#ff8c00', '#40e0d0', '#9400d3', '#ff1493',
            '#ffd700', '#00ced1', '#ff69b4', '#7fff00', '#ff4500'
        ];

        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = Math.random() * 5 + 2;
            this.particles.push({
                x: this.x,
                y: this.y,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                life: 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 3 + 2
            });
        }
    }

    update() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.1; // 重力效果
            particle.life -= 0.01;
            particle.size *= 0.98;
        });

        this.particles = this.particles.filter(p => p.life > 0);
    }

    draw() {
        this.particles.forEach(particle => {
            fireworksCtx.save();
            fireworksCtx.globalAlpha = particle.life;
            fireworksCtx.fillStyle = particle.color;
            fireworksCtx.shadowBlur = 10;
            fireworksCtx.shadowColor = particle.color;
            fireworksCtx.beginPath();
            fireworksCtx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            fireworksCtx.fill();
            fireworksCtx.restore();
        });
    }

    isDead() {
        return this.particles.length === 0;
    }
}

const fireworks = [];

function launchFirework(x, y) {
    fireworks.push(new Firework(x, y));
}

function animateFireworks() {
    fireworksCtx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    fireworksCtx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

    fireworks.forEach((firework, index) => {
        firework.update();
        firework.draw();

        if (firework.isDead()) {
            fireworks.splice(index, 1);
        }
    });

    requestAnimationFrame(animateFireworks);
}

animateFireworks();

// 自动发射烟花
setInterval(() => {
    const x = Math.random() * fireworksCanvas.width;
    const y = Math.random() * (fireworksCanvas.height * 0.5);
    launchFirework(x, y);
}, 2000);

// 按钮点击发射烟花
document.getElementById('launchFirework').addEventListener('click', function() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const x = Math.random() * fireworksCanvas.width;
            const y = Math.random() * (fireworksCanvas.height * 0.5);
            launchFirework(x, y);
        }, i * 200);
    }
});

// 鼠标点击发射烟花
fireworksCanvas.addEventListener('click', function(e) {
    launchFirework(e.clientX, e.clientY);
});

// ============================================
// 倒计时功能
// ============================================

function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();
    let newYear = new Date(currentYear + 1, 0, 1, 0, 0, 0);

    // 如果已经过了新年，计算到下一个新年
    if (now > newYear) {
        newYear = new Date(currentYear + 2, 0, 1, 0, 0, 0);
    }

    const diff = newYear - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ============================================
// 飘落元素（金币、福字等）
// ============================================

function createFallingElement() {
    const elements = ['🧧', '💰', '福', '🎊', '✨', '⭐'];
    const element = document.createElement('div');
    element.className = 'falling-element';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * 100 + '%';
    element.style.animationDuration = (Math.random() * 3 + 4) + 's';

    document.getElementById('fallingElements').appendChild(element);

    setTimeout(() => {
        element.remove();
    }, 7000);
}

// 每隔一段时间创建飘落元素
setInterval(createFallingElement, 500);

// ============================================
// 祝福卡片点击效果
// ============================================

const blessingCards = document.querySelectorAll('.blessing-card');
blessingCards.forEach(card => {
    card.addEventListener('click', function() {
        // 创建小型烟花效果
        const rect = this.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        launchFirework(x, y);

        // 添加脉冲动画
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'float 3s ease-in-out infinite';
        }, 10);
    });
});

// ============================================
// 鼠标跟随效果
// ============================================

document.addEventListener('mousemove', function(e) {
    if (Math.random() > 0.9) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.fontSize = '20px';
        sparkle.textContent = '✨';
        sparkle.style.zIndex = '100';
        sparkle.style.animation = 'fall 1s linear';
        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
});

// ============================================
// 页面加载完成提示
// ============================================

window.addEventListener('load', function() {
    console.log('🎊 新年快乐！炫彩UI已加载完成！');
    console.log('✨ 点击页面任意位置或按钮放烟花吧！');
});
