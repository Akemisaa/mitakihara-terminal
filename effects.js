/* =====================================================
   MITAKIHARA TERMINAL — EFFECTS.JS (FULL V3)
   Bụi phép thuật • Chớp Witch • Sóng Grief Seed • Tilt 3D
   Đuôi sao chuột • Ripple • Magic Circle • Giải mã Rune • Equalizer
   ===================================================== */
(() => {
  const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768;

  /* 1. HẠT BỤI PHÉP THUẬT (MPTN) & TRO TÀN RƠI (WITCH MODE) */
  const oldCanvas = document.getElementById('magicParticles');
  if (oldCanvas) oldCanvas.remove();

  const canvas = document.createElement('canvas');
  canvas.id = 'magicParticles';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const count = isTouch ? 24 : 50;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.5 + 1.1,
    vx: (Math.random() - 0.5) * 0.45,
    vy: Math.random() * 0.65 + 0.3,
    alpha: Math.random() * 0.6 + 0.35,
    phase: Math.random() * Math.PI * 2
  }));

  function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    const isWitch = document.body.classList.contains('witch-mode');
    const accent = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#ff7aa2';

    particles.forEach((p) => {
      p.phase += 0.025;
      p.x += p.vx + Math.sin(p.phase) * 0.2;
      p.y += isWitch ? p.vy * 1.2 : -p.vy * 0.8;

      if (p.y < -12) { p.y = height + 12; p.x = Math.random() * width; }
      else if (p.y > height + 12) { p.y = -12; p.x = Math.random() * width; }
      if (p.x < -12) p.x = width + 12;
      else if (p.x > width + 12) p.x = -12;

      const twinkle = 0.65 + 0.35 * Math.sin(p.phase * 1.5);
      ctx.save();
      ctx.globalAlpha = p.alpha * twinkle;
      ctx.fillStyle = isWitch ? '#ff2a55' : accent;
      ctx.shadowColor = isWitch ? '#ff2a55' : accent;
      ctx.shadowBlur = isWitch ? 8 : 12;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* 2. CHỚP MÀN HÌNH & RUNG KHI VỪA CHẠM 100% WITCH MODE */
  let wasWitch = document.body.classList.contains('witch-mode');
  const bodyObserver = new MutationObserver(() => {
    const isWitchNow = document.body.classList.contains('witch-mode');
    if (isWitchNow && !wasWitch) {
      const flash = document.createElement('div');
      flash.className = 'witch-flash-overlay';
      document.body.appendChild(flash);
      document.body.classList.remove('witch-shaking');
      void document.body.offsetWidth;
      document.body.classList.add('witch-shaking');
      setTimeout(() => {
        flash.remove();
        document.body.classList.remove('witch-shaking');
      }, 520);
    }
    wasWitch = isWitchNow;
  });
  bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

  /* 3. SÓNG THANH TẨY KHI BẤM GRIEF SEED */
  document.addEventListener('click', (e) => {
    const griefBtn = e.target.closest('#griefSeedBtn');
    if (griefBtn) {
      const rect = griefBtn.getBoundingClientRect();
      const wave = document.createElement('div');
      wave.className = 'grief-wave-ring';
      wave.style.left = `${rect.left + rect.width / 2}px`;
      wave.style.top = `${rect.top + rect.height / 2}px`;
      document.body.appendChild(wave);
      setTimeout(() => wave.remove(), 780);
    }

    /* Đổi nhân vật: nháy sáng & trượt nhẹ khung hồ sơ */
    if (e.target.closest('.theme-card')) {
      const card = document.querySelector('.handbook-card');
      if (card) {
        card.classList.remove('fx-switching');
        void card.offsetWidth;
        card.classList.add('fx-switching');
      }
    }

    /* Gợn sóng Ripple khi bấm nút */
    const btn = e.target.closest('.tab-btn, .quiz-option-btn, #griefSeedBtn, .rune-key');
    if (btn) {
      btn.classList.add('fx-ripple-host');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 0.6;
      const ripple = document.createElement('span');
      ripple.className = 'fx-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 580);
    }
  });

  /* 4. ĐUÔI BỤI SAO THEO CHUỘT & NGHIÊNG THẺ 3D (CHỈ TRÊN PC) */
  if (!isTouch) {
    let lastSpark = 0;
    document.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - lastSpark > 48) {
        lastSpark = now;
        const spark = document.createElement('span');
        spark.className = 'cursor-spark';
        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 560);
      }

      const tiltTarget = e.target.closest('.theme-card, .hb-full-img');
      if (tiltTarget) {
        const rect = tiltTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const maxTilt = tiltTarget.classList.contains('hb-full-img') ? 6 : 10;
        tiltTarget.classList.add('fx-tilting');
        tiltTarget.style.transform = `perspective(700px) rotateX(${(-y * maxTilt).toFixed(2)}deg) rotateY(${(x * maxTilt).toFixed(2)}deg) scale(1.03)`;
      }
    });

    document.addEventListener('pointerout', (e) => {
      const tiltTarget = e.target.closest('.theme-card, .hb-full-img');
      if (tiltTarget && !tiltTarget.contains(e.relatedTarget)) {
        tiltTarget.classList.remove('fx-tilting');
        tiltTarget.style.transform = '';
      }
    });
  }

  /* 5. VÒNG TRÒN MA PHÁP XOAY MỜ PHÍA SAU AVATAR */
  function attachMagicCircle() {
    const group = document.querySelector('#handbookContainer .hb-title-group');
    if (group && !group.querySelector('.magic-circle-bg')) {
      const circle = document.createElement('span');
      circle.className = 'magic-circle-bg';
      group.prepend(circle);
    }
  }
  const hbContainer = document.getElementById('handbookContainer');
  if (hbContainer) {
    attachMagicCircle();
    new MutationObserver(attachMagicCircle).observe(hbContainer, { childList: true, subtree: true });
  }

  /* 6. GIẢI MÃ CHỮ KIỂU RUNE KHI MỞ THẺ PHÙ THỦY */
  const runeGlyphs = 'ᚨᛒᚲᛞᛖᚠᚷᚺᛁᛃᚴᛚᛗᚾᛟᛈᛩᚱᛊᛏᚢᚡᚹᛪᛦᛉ';
  function scrambleDecode(el) {
    if (!el || el.dataset.decoding === '1') return;
    const finalText = el.dataset.finalText || el.textContent;
    el.dataset.finalText = finalText;
    el.dataset.decoding = '1';
    let frame = 0;
    const totalFrames = 14;

    const timer = setInterval(() => {
      frame++;
      el.textContent = finalText
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < (frame / totalFrames) * finalText.length) return ch;
          return runeGlyphs[Math.floor(Math.random() * runeGlyphs.length)];
        })
        .join('');
      if (frame >= totalFrames) {
        clearInterval(timer);
        el.textContent = finalText;
        el.dataset.decoding = '0';
      }
    }, 32);
  }

  document.addEventListener('click', (e) => {
    const witchCard = e.target.closest('.witch-card');
    if (witchCard) {
      setTimeout(() => {
        if (witchCard.classList.contains('revealed')) {
          scrambleDecode(witchCard.querySelector('.witch-info strong'));
        }
      }, 20);
    }
  });

  /* 7. THANH ĐIỂM QUIZ TỰ CHẠY TỪ 0% LÊN ĐIỂM THẬT */
  const quizResult = document.getElementById('quizResult');
  if (quizResult) {
    new MutationObserver(() => {
      const bars = quizResult.querySelectorAll('.score-bar-fill');
      bars.forEach((bar) => {
        const target = bar.style.width;
        if (!target || bar.dataset.animated === '1') return;
        bar.dataset.animated = '1';
        bar.style.width = '0%';
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            bar.style.width = target;
          });
        });
      });
    }).observe(quizResult, { childList: true });
  }

  /* 8. CỘT SÓNG NHẠC EQUALIZER NHỎ Ở THANH SPOTIFY */
  const spotifyBar = document.getElementById('spotifyBar');
  if (spotifyBar && !spotifyBar.querySelector('.fx-eq')) {
    const eq = document.createElement('span');
    eq.className = 'fx-eq';
    eq.innerHTML = '<i></i><i></i><i></i><i></i>';
    spotifyBar.prepend(eq);
  }
})();
