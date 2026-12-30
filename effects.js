/* =====================================================
   MITAKIHARA TERMINAL — EFFECTS.JS (V2)
   Hạt bụi phép thuật (MPTN) & tro tàn rơi (Witch Mode)
   ===================================================== */
(() => {
  const old = document.getElementById('magicParticles');
  if (old) old.remove();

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

  const count = window.innerWidth <= 768 ? 24 : 50;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.6 + 1.1,
    vx: (Math.random() - 0.5) * 0.45,
    vy: Math.random() * 0.65 + 0.3,
    alpha: Math.random() * 0.6 + 0.35,
    phase: Math.random() * Math.PI * 2
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);

    const isWitch = document.body.classList.contains('witch-mode');
    const accent = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#ff7aa2';

    particles.forEach((p) => {
      p.phase += 0.025;
      p.x += p.vx + Math.sin(p.phase) * 0.2;
      p.y += isWitch ? p.vy * 1.2 : -p.vy * 0.8;

      if (p.y < -12) {
        p.y = height + 12;
        p.x = Math.random() * width;
      } else if (p.y > height + 12) {
        p.y = -12;
        p.x = Math.random() * width;
      }
      if (p.x < -12) p.x = width + 12;
      if (p.x > width + 12) p.x = -12;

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

    requestAnimationFrame(animate);
  }

  animate();
})();
