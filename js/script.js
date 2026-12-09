document.addEventListener('DOMContentLoaded', () => {

    // ===== Бургер =====
    const burger = document.getElementById('burger');
    const menu = document.getElementById('menu1');

    if (burger && menu) {
        burger.addEventListener('click', () => {
            const open = menu.classList.toggle('open');
            burger.classList.toggle('open', open);
            burger.setAttribute('aria-expanded', String(open));
        });

        menu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                menu.classList.remove('open');
                burger.classList.remove('open');
                burger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ===== Подменю на мобильных =====
    const dropdown = document.querySelector('.dropdown');
    if (dropdown) {
        dropdown.querySelector('a').addEventListener('click', (e) => {
            if (window.matchMedia('(max-width: 768px)').matches) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    }

    // ===== Логотип: прячем, если не загрузился =====
    const logoImg = document.getElementById('logo-img');
    if (logoImg) {
        logoImg.addEventListener('error', () => { logoImg.style.display = 'none'; });
    }

    // ===== Вспышка при загрузке =====
    const flash = document.createElement('div');
    flash.className = 'boot-flash';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 600);

    // ===== CRT-плёнка (создаём сами, в HTML ничего не надо) =====
    const crt = document.createElement('div');
    crt.className = 'crt-overlay';
    document.body.appendChild(crt);

    // ===== Светящийся след за курсором =====
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });

    // ===== Волна по клику =====
    document.addEventListener('click', (e) => {
        const wave = document.createElement('div');
        wave.className = 'click-ripple';
        wave.style.left = e.clientX + 'px';
        wave.style.top = e.clientY + 'px';
        document.body.appendChild(wave);
        setTimeout(() => wave.remove(), 650);
    });

    // ===== Печатающиеся заголовки =====
    document.querySelectorAll('section h1').forEach((h1, i) => {
        const text = h1.textContent;
        h1.textContent = '';
        h1.style.overflow = 'hidden';
        h1.style.whiteSpace = 'nowrap';
        h1.style.borderRight = '3px solid #ff2bd6';
        let n = 0;
        const t = setInterval(() => {
            n++;
            h1.textContent = text.slice(0, n);
            if (n >= text.length) {
                clearInterval(t);
                h1.style.whiteSpace = '';
                h1.style.overflow = '';
                setTimeout(() => { h1.style.borderRight = ''; }, 1500);
            }
        }, 80 + i * 10);
    });

    // ===== 3D-наклон картинок =====
    ['main', 'reklama'].forEach((id) => {
        const img = document.getElementById(id);
        if (!img) return;

        const wrap = document.createElement('div');
        wrap.className = 'tilt-wrap';
        img.parentNode.insertBefore(wrap, img);
        wrap.appendChild(img);
        img.classList.add('tilt');

        wrap.addEventListener('mousemove', (e) => {
            const r = wrap.getBoundingClientRect();
            const dx = (e.clientX - r.left) / r.width - .5;
            const dy = (e.clientY - r.top) / r.height - .5;
            img.style.transform = `rotateY(${dx * 14}deg) rotateX(${-dy * 14}deg) scale(1.03)`;
        });
        wrap.addEventListener('mouseleave', () => { img.style.transform = ''; });
    });

    // ===== Неоновые искорки =====
    const canvas = document.createElement('canvas');
    Object.assign(canvas.style, {
        position: 'fixed', inset: '0',
        pointerEvents: 'none', zIndex: '-1'
    });
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 30 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + .5,
        vy: -(Math.random() * .6 + .2),
        hue: Math.random() > .5 ? 185 : 315
    }));

    (function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.y += p.vy;
            if (p.y < -5) { p.y = canvas.height + 5; p.x = Math.random() * canvas.width; }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, .7)`;
            ctx.shadowColor = `hsl(${p.hue}, 100%, 60%)`;
            ctx.shadowBlur = 8;
            ctx.fill();
        });
        requestAnimationFrame(tick);
    })();
});

