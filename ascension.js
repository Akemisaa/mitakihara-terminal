/* =====================================================
   MITAKIHARA TERMINAL — ASCENSION.JS (FULL V2)
   Click 5 lần vào Soul Gem của Madoka / Homura
   -> Pop-up Thần Thánh / Ác Quỷ (có icon)
   -> Thay đổi toàn bộ web, tên web & favicon theo nhân vật
   ===================================================== */
(() => {
  const STORAGE_KEY = 'mitakihara_ascension_v2';
  const REQUIRED_CLICKS = 5;
  const RESET_DELAY_MS = 4500;
  const ORIGINAL_TITLE = document.title;

  /* Lưu lại favicon gốc để khôi phục khi thoát */
  const faviconLink = document.querySelector('link[rel~="icon"]');
  const ORIGINAL_FAVICON = faviconLink ? faviconLink.href : null;

  /* ---------------------------------------------------
     CẤU HÌNH ẢNH & NỘI DUNG (Chỉnh đuôi .png/.jpg tại đây nếu khác .webp)
     --------------------------------------------------- */
  const ASCENSION_DATA = {
    madoka: {
      mode: 'madoka',
      pageTitle: 'Law Of Cycles Terminal',
      webTitle: 'LAW OF CYCLES TERMINAL',
      webSubtitle: 'Vòng Tuần Hoàn Hy Vọng',
      exitLabel: '✦ Trở về Mitakihara Terminal',
      badge: 'Thực Thể Tối Thượng • Thần Thánh',
      charName: 'Ultimate Madoka',
      jpName: 'アルティメットまどか • 円環の理 (Kaname Madoka)',
      icon: 'images/law-of-cycles.png',
      fullImage: 'images/full-madokami.webp',
      quote: '“Tôi sẽ xóa tan mọi ma nữ trước khi họ kịp sinh ra. Dù ở quá khứ hay tương lai, xin đừng tuyệt vọng — tôi luôn ở ngay bên cạnh các bạn.”',
      modalKicker: '✦ ĐỊNH LUẬT VÒNG TUẦN HOÀN ✦',
      modalTitle: 'Kaname Madoka',
      modalSub: 'Ultimate Madoka • Dạng Thần Thánh',
      modalQuestion: 'Bạn có muốn đánh bỏ mọi thứ để đến thần thánh không?',
      confirmText: 'Đánh bỏ mọi thứ',
      cancelText: 'Quay lại thực tại',
      info: [
        { label: 'Bản thể', value: 'Định Luật Vòng Tuần Hoàn (Law of Cycles)' },
        { label: 'Điều ước tối hậu', value: 'Thanh tẩy mọi ma nữ trong mọi dòng thời gian' },
        { label: 'Tầm ảnh hưởng', value: 'Tồn tại ngoài không–thời gian, viết lại luật vũ trụ' },
        { label: 'Biểu tượng', value: 'Đôi cánh ánh sáng, cung tên sao trời & sắc hồng vàng' }
      ],
      footerNote: 'Khu vực dành riêng cho Ultimate Madoka — sẽ tiếp tục cập nhật tiểu sử sau.'
    },
    homura: {
      mode: 'homura',
      pageTitle: 'Devil Lizard Terminal',
      webTitle: 'DEVIL LIZARD TERMINAL',
      webSubtitle: 'Ác Quỷ Phá Vỡ Định Luật',
      exitLabel: '✕ Trở về Mitakihara Terminal',
      badge: 'Thực Thể Tối Thượng • Ác Quỷ',
      charName: 'Devil Homura',
      jpName: '悪魔ほむら (Akemi Homura)',
      icon: 'images/devil-lizard.png',
      fullImage: 'images/full-akumura.webp',
      quote: '“Nếu điều đó có nghĩa là tôi phải chống lại cả thế giới… không, đây còn sâu sắc hơn cả hy vọng và nóng bỏng hơn cả tuyệt vọng. Chính là tình yêu.”',
      modalKicker: '✕ PHẢN NGHỊCH ĐỊNH LUẬT ✕',
      modalTitle: 'Akemi Homura',
      modalSub: 'Devil Homura • Dạng Ác Quỷ',
      modalQuestion: 'Bạn có muốn đánh bỏ mọi thứ để đến ác quỷ không?',
      confirmText: 'Đánh bỏ mọi thứ',
      cancelText: 'Từ chối',
      info: [
        { label: 'Bản thể', value: 'Ác Quỷ (Akuma) • Kẻ cướp đoạt trật tự của thần' },
        { label: 'Nguồn sức mạnh', value: 'Hắc Ngọc (Dark Orb) kết tinh từ tình yêu & chấp niệm' },
        { label: 'Tầm ảnh hưởng', value: 'Xé đôi Vòng Tuần Hoàn, giam giữ cả vũ trụ theo ý mình' },
        { label: 'Biểu tượng', value: 'Đôi cánh đen, ruy-băng đỏ thẫm & ấn ký thằn lằn vỡ' }
      ],
      footerNote: 'Khu vực dành riêng cho Devil Homura — sẽ tiếp tục cập nhật tiểu sử sau.'
    }
  };

  /* ---------------------------------------------------
     1. NHẬN DIỆN NHÂN VẬT & CLICK SOUL GEM TRONG HỒ SƠ
     --------------------------------------------------- */
  function getCurrentCharacterKey() {
    // Ưu tiên đọc đúng data-theme-pick của thẻ đang được chọn
    const selectedCard = document.querySelector('.theme-card.selected');
    const pick = (selectedCard?.dataset?.themePick || '').toLowerCase();
    if (pick === 'homura') return 'homura';
    if (pick === 'madoka') return 'madoka';

    // Dự phòng: đọc tên chính trong hồ sơ (kiểm tra Homura trước để tránh dính chữ "Madoka" trong điều ước)
    const group = document.querySelector('#handbookContainer .hb-title-group');
    const nameEl = group?.querySelector('h1, h2, h3, h4, .hb-name, strong');
    const rawName = (nameEl?.textContent || '').toLowerCase();

    if (rawName.includes('homura') || rawName.includes('ほむら') || rawName.includes('暁美')) return 'homura';
    if (rawName.includes('madoka') || rawName.includes('まどか') || rawName.includes('鹿目')) return 'madoka';
    return null;
  }

  function isHandbookSoulGem(target) {
    const card = target.closest('.handbook-card');
    if (!card) return false;
    if (target.closest('.hb-avatar-wrap, .hb-avatar, .hb-full-img')) return false;

    const matched = target.closest('[class*="gem" i], [id*="gem" i], [class*="soul" i], [id*="soul" i], [data-gem]');
    if (matched && card.contains(matched)) return true;

    const img = target.closest('img');
    if (img) {
      const meta = `${img.src} ${img.alt} ${img.className} ${img.title}`.toLowerCase();
      if (meta.includes('gem') || meta.includes('soul')) return true;
    }

    // Dự phòng: ô Soul Gem nằm bên phải header hồ sơ cạnh .hb-title-group
    const titleGroup = card.querySelector('.hb-title-group');
    if (titleGroup && titleGroup.parentElement) {
      const header = titleGroup.parentElement;
      if (header.contains(target) && !titleGroup.contains(target)) {
        if (target.closest('button, img, [class*="icon"], [class*="badge"], [class*="box"]') || target.tagName === 'IMG') {
          return true;
        }
      }
    }
    return false;
  }

  function getFallbackImages() {
    const avatarEl = document.querySelector('#handbookContainer .hb-avatar');
    const fullEl = document.querySelector('#handbookContainer .hb-full-img');
    return {
      icon: avatarEl?.src || '',
      full: fullEl?.src || avatarEl?.src || ''
    };
  }

  function spawnChargeRipple(target, charKey, step) {
    const el = target.closest('button, img, [class*="gem" i], [class*="soul" i]') || target;
    const rect = el.getBoundingClientRect();
    const ring = document.createElement('span');
    ring.className = `asc-charge-fx ${charKey}`;
    ring.style.left = `${rect.left + rect.width / 2}px`;
    ring.style.top = `${rect.top + rect.height / 2}px`;
    ring.style.setProperty('--asc-scale', String(0.75 + step * 0.16));
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 680);
  }

  function bindImageWithFallback(imgEl, fallbackSrc, onFinalFail) {
    let triedFallback = false;
    imgEl.addEventListener('error', () => {
      if (!triedFallback && fallbackSrc && imgEl.src !== fallbackSrc) {
        triedFallback = true;
        imgEl.src = fallbackSrc;
      } else if (typeof onFinalFail === 'function') {
        onFinalFail();
      }
    });
  }

  let clickCount = 0;
  let lastChar = null;
  let resetTimer = null;

  document.addEventListener('click', (e) => {
    if (document.body.dataset.ascension) return;
    if (document.getElementById('ascensionModal')) return;
    if (!isHandbookSoulGem(e.target)) return;

    const charKey = getCurrentCharacterKey();
    if (!charKey) return;

    if (charKey !== lastChar) {
      clickCount = 0;
      lastChar = charKey;
    }

    clickCount += 1;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      clickCount = 0;
    }, RESET_DELAY_MS);

    spawnChargeRipple(e.target, charKey, clickCount);

    if (clickCount >= REQUIRED_CLICKS) {
      clickCount = 0;
      clearTimeout(resetTimer);
      openConfirmModal(charKey, getFallbackImages());
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('ascensionModal');
      if (modal) modal.remove();
    }
  });

  /* ---------------------------------------------------
     2. POP-UP XÁC NHẬN (CÓ ICON)
     --------------------------------------------------- */
  function openConfirmModal(charKey, fallbacks) {
    const old = document.getElementById('ascensionModal');
    if (old) old.remove();

    const data = ASCENSION_DATA[charKey];
    const modal = document.createElement('div');
    modal.id = 'ascensionModal';

    const backdrop = document.createElement('div');
    backdrop.className = `asc-modal-backdrop ${charKey}`;

    const card = document.createElement('div');
    card.className = `asc-modal-card ${charKey}`;
    card.innerHTML = `
      <div class="asc-modal-icon-wrap">
        <img class="asc-modal-icon" src="${data.icon}" alt="${data.charName}" />
      </div>
      <div class="asc-modal-kicker">${data.modalKicker}</div>
      <h2 class="asc-modal-title">${data.modalTitle}</h2>
      <div class="asc-modal-sub">${data.modalSub}</div>
      <p class="asc-modal-question">${data.modalQuestion}</p>
      <div class="asc-modal-actions">
        <button type="button" class="asc-btn-confirm ${charKey}">${data.confirmText}</button>
        <button type="button" class="asc-btn-cancel ${charKey}">${data.cancelText}</button>
      </div>
    `;

    const iconEl = card.querySelector('.asc-modal-icon');
    const iconWrap = card.querySelector('.asc-modal-icon-wrap');
    bindImageWithFallback(iconEl, fallbacks.icon, () => {
      iconWrap.style.display = 'none';
    });

    const closeModal = () => modal.remove();
    backdrop.addEventListener('click', closeModal);
    card.querySelector('.asc-btn-cancel').addEventListener('click', closeModal);
    card.querySelector('.asc-btn-confirm').addEventListener('click', () => {
      triggerAscension(charKey, fallbacks);
    });

    modal.appendChild(backdrop);
    modal.appendChild(card);
    document.body.appendChild(modal);
  }

  /* ---------------------------------------------------
     3. HIỆU ỨNG HẠT & FAVICON
     --------------------------------------------------- */
  let particleRaf = null;
  let activeResizeHandler = null;

  function applyFavicon(url) {
    if (!url) return;
    const probe = new Image();
    probe.onload = () => {
      let link = document.querySelector('link[rel~="icon"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = url;
    };
    probe.src = url;
  }

  function restoreFavicon() {
    const link = document.querySelector('link[rel~="icon"]');
    if (!link) return;
    if (ORIGINAL_FAVICON) link.href = ORIGINAL_FAVICON;
    else link.remove();
  }

  function stopAscensionParticles() {
    if (particleRaf) {
      cancelAnimationFrame(particleRaf);
      particleRaf = null;
    }
    if (activeResizeHandler) {
      window.removeEventListener('resize', activeResizeHandler);
      activeResizeHandler = null;
    }
    const old = document.getElementById('ascensionCanvas');
    if (old) old.remove();
  }

  function startAscensionParticles(charKey) {
    stopAscensionParticles();
    const canvas = document.createElement('canvas');
    canvas.id = 'ascensionCanvas';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;

    activeResizeHandler = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', activeResizeHandler);
    activeResizeHandler();

    const isMobile = window.innerWidth <= 768;
    const count = isMobile ? 28 : 62;
    const isMadoka = charKey === 'madoka';

    const items = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: isMadoka ? Math.random() * 3.8 + 1.4 : Math.random() * 4.5 + 1.5,
      vx: (Math.random() - 0.5) * (isMadoka ? 0.4 : 0.7),
      vy: Math.random() * 0.7 + 0.25,
      alpha: Math.random() * 0.55 + 0.25,
      phase: Math.random() * Math.PI * 2,
      color: isMadoka
        ? (Math.random() > 0.42 ? '#ffd985' : '#f29bc5')
        : (Math.random() > 0.35 ? '#ff1e42' : '#7b2cbf')
    }));

    function draw() {
      if (!document.body.dataset.ascension) return;
      ctx.clearRect(0, 0, width, height);

      items.forEach((p) => {
        p.phase += 0.025;
        p.x += p.vx + Math.sin(p.phase) * 0.22;
        p.y += isMadoka ? -p.vy * 0.85 : p.vy * 1.15;

        if (p.y < -14) { p.y = height + 14; p.x = Math.random() * width; }
        else if (p.y > height + 14) { p.y = -14; p.x = Math.random() * width; }
        if (p.x < -14) p.x = width + 14;
        else if (p.x > width + 14) p.x = -14;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.5));
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = isMadoka ? 12 : 10;

        if (isMadoka) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.rotate(p.phase * 0.6);
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 1.3);
          ctx.lineTo(p.size * 0.75, 0);
          ctx.lineTo(0, p.size * 1.3);
          ctx.lineTo(-p.size * 0.75, 0);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      });

      particleRaf = requestAnimationFrame(draw);
    }

    draw();
  }

  function buildFallbackEmblemSVG(charKey) {
    const expectedPath = ASCENSION_DATA[charKey].fullImage;
    if (charKey === 'madoka') {
      return `
        <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
          <circle cx="60" cy="60" r="46" fill="none" stroke="#c99732" stroke-width="2" stroke-dasharray="6 4"/>
          <path d="M60 16 L70 50 L104 60 L70 70 L60 104 L50 70 L16 60 L50 50 Z" fill="rgba(242,155,197,0.45)" stroke="#c99732" stroke-width="2"/>
          <circle cx="60" cy="60" r="10" fill="#ffd985"/>
        </svg>
        <div style="font-size:13px;opacity:0.75;">Đặt ảnh vào <b>${expectedPath}</b></div>
      `;
    }
    return `
      <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
        <polygon points="60,12 104,60 60,108 16,60" fill="rgba(255,30,66,0.16)" stroke="#ff1e42" stroke-width="2"/>
        <circle cx="60" cy="60" r="22" fill="#090108" stroke="#9d4edd" stroke-width="2"/>
        <path d="M60 32 L68 60 L60 88 L52 60 Z" fill="#ff1e42"/>
      </svg>
      <div style="font-size:13px;opacity:0.75;">Đặt ảnh vào <b>${expectedPath}</b></div>
    `;
  }

  /* ---------------------------------------------------
     4. DỰNG GIAO DIỆN ĐỘC QUYỀN
     --------------------------------------------------- */
  function renderAscensionPage(charKey, fallbacks = {}) {
    const oldRoot = document.getElementById('ascensionRoot');
    if (oldRoot) oldRoot.remove();

    const data = ASCENSION_DATA[charKey];
    document.body.dataset.ascension = charKey;
    document.title = data.pageTitle;
    applyFavicon(data.icon);

    const root = document.createElement('div');
    root.id = 'ascensionRoot';
    root.className = charKey;

    const metaHTML = data.info
      .map(
        (item) => `
        <div class="asc-meta-item">
          <span class="asc-meta-label">${item.label}</span>
          <div class="asc-meta-value">${item.value}</div>
        </div>`
      )
      .join('');

    root.innerHTML = `
      <div class="asc-inner">
        <header class="asc-header">
          <div class="asc-brand-group">
            <div class="asc-header-icon-wrap">
              <img class="asc-header-icon" src="${data.icon}" alt="${data.charName}" />
            </div>
            <div>
              <h1 class="asc-brand-title">${data.webTitle}</h1>
              <p class="asc-brand-sub">${data.webSubtitle}</p>
            </div>
          </div>
          <button type="button" class="asc-exit-btn">${data.exitLabel}</button>
        </header>

        <main class="asc-hero">
          <section class="asc-visual-stage">
            <div class="asc-aura-ring" aria-hidden="true"></div>
            <div class="asc-art-frame">
              <img class="asc-hero-img" src="${data.fullImage}" alt="${data.charName}" />
              <div class="asc-img-fallback">${buildFallbackEmblemSVG(charKey)}</div>
            </div>
          </section>

          <section class="asc-info-panel">
            <span class="asc-badge">${data.badge}</span>
            <h2 class="asc-char-name">${data.charName}</h2>
            <p class="asc-char-jp">${data.jpName}</p>
            <blockquote class="asc-quote">${data.quote}</blockquote>
            <div class="asc-meta-grid">${metaHTML}</div>
          </section>
        </main>

        <footer class="asc-future-note">${data.footerNote}</footer>
      </div>
    `;

    const headerIconEl = root.querySelector('.asc-header-icon');
    const headerIconWrap = root.querySelector('.asc-header-icon-wrap');
    bindImageWithFallback(headerIconEl, fallbacks.icon, () => {
      headerIconWrap.style.display = 'none';
    });

    const imgEl = root.querySelector('.asc-hero-img');
    const fallbackEl = root.querySelector('.asc-img-fallback');
    bindImageWithFallback(imgEl, fallbacks.full, () => {
      imgEl.style.display = 'none';
      fallbackEl.style.display = 'flex';
    });

    root.querySelector('.asc-exit-btn').addEventListener('click', exitAscension);

    document.body.appendChild(root);
    startAscensionParticles(charKey);
    window.scrollTo(0, 0);
  }

  function triggerAscension(charKey, fallbacks) {
    const oldTrans = document.getElementById('ascensionTransition');
    if (oldTrans) oldTrans.remove();

    const trans = document.createElement('div');
    trans.id = 'ascensionTransition';
    trans.className = charKey;
    document.body.appendChild(trans);

    const swapDelay = charKey === 'madoka' ? 480 : 340;
    const endDelay = charKey === 'madoka' ? 1400 : 1100;

    setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ mode: charKey, fallbacks: fallbacks || {} })
        );
      } catch (_) {}
      const modal = document.getElementById('ascensionModal');
      if (modal) modal.remove();
      renderAscensionPage(charKey, fallbacks);
    }, swapDelay);

    setTimeout(() => trans.remove(), endDelay);
  }

  function exitAscension() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
    stopAscensionParticles();
    const root = document.getElementById('ascensionRoot');
    if (root) root.remove();
    delete document.body.dataset.ascension;
    document.title = ORIGINAL_TITLE;
    restoreFavicon();
  }

  /* Khôi phục trạng thái nếu F5 khi đang ở dạng Tối Thượng */
  try {
    const savedRaw = localStorage.getItem(STORAGE_KEY);
    if (savedRaw) {
      const saved = JSON.parse(savedRaw);
      if (saved?.mode === 'madoka' || saved?.mode === 'homura') {
        renderAscensionPage(saved.mode, saved.fallbacks || {});
      }
    }
  } catch (_) {}
})();