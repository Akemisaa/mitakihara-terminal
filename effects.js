/* =====================================================
   MITAKIHARA TERMINAL — EFFECTS.JS
   Hạt bụi phép thuật (MPTN) & tro tàn rơi (Witch Mode)
   ===================================================== */
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'magicParticles';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const count = window.innerWidth <= 768 ? 22 : 46;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.2 + 0.8,
    vx: (Math.random() - 0.5) * 0.45,
    vy: Math.random() * 0.55 + 0.25,
    alpha: Math.random() * 0.65 + 0.2,
    phase: Math.random() * Math.PI * 2
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);

    const isWitch = document.body.classList.contains('witch-mode');
    const accent = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#ff7aa2';

    particles.forEach((p) => {
      p.phase += 0.025;
      p.x += p.vx + Math.sin(p.phase) * 0.18;
      // MPTN bay lên, Witch Mode rơi xuống như tro tàn
      p.y += isWitch ? p.vy * 1.15 : -p.vy * 0.75;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      } else if (p.y > height + 10) {
        p.y = -10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const twinkle = 0.65 + 0.35 * Math.sin(p.phase * 1.5);
      ctx.save();
      ctx.globalAlpha = p.alpha * twinkle;
      ctx.fillStyle = isWitch ? '#ff2a55' : accent;
      ctx.shadowColor = isWitch ? '#ff2a55' : accent;
      ctx.shadowBlur = isWitch ? 6 : 10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(animate);
  }

  animate();
})();