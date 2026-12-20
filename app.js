// =====================================================
// 1. WEB AUDIO SFX (KHÔNG CẦN FILE MP3)
// =====================================================
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(freq, duration = 0.08, type = 'sine', volume = 0.06) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(volume, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

// =====================================================
// 2. GLOBAL HUD: SOUL GEM & GRIEF SEED (VĨNH VIỄN ∞)
// =====================================================
let corruption = Number(localStorage.getItem('madoka_corruption')) || 0;

const corruptionVal = document.getElementById('corruptionVal');
const corruptionBar = document.getElementById('corruptionBar');
const gemState = document.getElementById('gemState');
const griefSeedBtn = document.getElementById('griefSeedBtn');
const soulStatusBox = document.querySelector('.soul-status');
const soulGemIcon = document.getElementById('soulGemIcon');
const mainContainer = document.getElementById('mainContainer');

const tabButtons = document.querySelectorAll('.tab-btn');
tabButtons.forEach(btn => btn.dataset.orig = btn.textContent);

function toRuneText(str) {
  const map = {
    a:'ᚨ', b:'ᛒ', c:'ᚲ', d:'ᛞ', e:'ᛖ', f:'ᚠ', g:'ᚷ', h:'ᚺ', i:'ᛁ',
    j:'ᛃ', k:'ᚴ', l:'ᛚ', m:'ᛗ', n:'ᚾ', o:'ᛟ', p:'ᛈ', q:'ᛩ', r:'ᚱ',
    s:'ᛊ', t:'ᛏ', u:'ᚢ', v:'ᚡ', w:'ᚹ', x:'ᛪ', y:'ᛦ', z:'ᛉ'
  };
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .split('').map(c => map[c] || c).join('');
}

function updateSoulGem(delta) {
  corruption = Math.max(0, Math.min(100, corruption + delta));
  localStorage.setItem('madoka_corruption', corruption);

  corruptionVal.textContent = `${corruption}%`;
  corruptionBar.style.width = `${corruption}%`;
  griefSeedBtn.textContent = '✦ Grief Seed (∞)';

  document.body.classList.remove('witch-mode', 'high-corruption');
  soulStatusBox.classList.remove('danger');

  if (corruption >= 100) {
    document.body.classList.add('witch-mode', 'high-corruption');
    gemState.textContent = '(WITCH CURSE!)';
    corruptionBar.style.background = '#111';
    soulGemIcon.style.filter = 'grayscale(1) brightness(0.4)';
    tabButtons.forEach(btn => btn.textContent = toRuneText(btn.dataset.orig));
  } else {
    tabButtons.forEach(btn => btn.textContent = btn.dataset.orig);

    if (corruption >= 80) {
      document.body.classList.add('high-corruption');
      soulStatusBox.classList.add('danger');
      gemState.textContent = '(Nguy kịch!)';
      corruptionBar.style.background = '#ff2a55';
      soulGemIcon.style.filter = 'brightness(0.5)';
    } else if (corruption >= 40) {
      gemState.textContent = '(Vẩn đục)';
      corruptionBar.style.background = '#6b21a8';
      soulGemIcon.style.filter = 'brightness(0.75)';
    } else {
      gemState.textContent = '(Tinh khiết)';
      corruptionBar.style.background = 'var(--gem)';
      soulGemIcon.style.filter = 'brightness(1.2)';
    }
  }
}

soulGemIcon.addEventListener('click', () => updateSoulGem(15));

griefSeedBtn.addEventListener('click', () => {
  updateSoulGem(-50);
  playTone(660, 0.15, 'sine', 0.08);
  setTimeout(() => playTone(880, 0.25, 'sine', 0.06), 90);
});

updateSoulGem(0);

// =====================================================
// 3. CHUYỂN TAB CHÍNH (+ TỰ NỚI RỘNG Ở TAB 4 & TAB 5)
// =====================================================
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn, .tab-panel').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');

    if (btn.dataset.tab === 'calc' || btn.dataset.tab === 'kioku') {
      mainContainer.classList.add('wide-mode');
    } else {
      mainContainer.classList.remove('wide-mode');
    }
  });
});

// =====================================================
// 4. TAB 1: HOLY QUINTET THEME SWITCHER (+ LƯU MÀU)
// =====================================================
const themeCards = document.querySelectorAll('.theme-card');

function applyTheme(themeName) {
  document.body.setAttribute('data-theme', themeName);
  localStorage.setItem('madoka_theme', themeName);
  themeCards.forEach(c => c.classList.toggle('selected', c.dataset.themePick === themeName));
}

const savedTheme = localStorage.getItem('madoka_theme') || 'madoka';
applyTheme(savedTheme);

themeCards.forEach(card => {
  card.addEventListener('click', () => {
    applyTheme(card.dataset.themePick);
    playTone(580, 0.08, 'triangle', 0.06);
  });
});

// =====================================================
// 5. TAB 2: BỘ DỊCH RUNE & THẺ PHÙ THỦY
// =====================================================
const runeMap = {
  a:'ᚨ', b:'ᛒ', c:'ᚲ', d:'ᛞ', e:'ᛖ', f:'ᚠ', g:'ᚷ', h:'ᚺ', i:'ᛁ',
  j:'ᛃ', k:'ᚴ', l:'ᛚ', m:'ᛗ', n:'ᚾ', o:'ᛟ', p:'ᛈ', q:'ᛩ', r:'ᚱ',
  s:'ᛊ', t:'ᛏ', u:'ᚢ', v:'ᚡ', w:'ᚹ', x:'ᛪ', y:'ᛦ', z:'ᛉ'
};
const runeInput = document.getElementById('runeInput');
const runeOutput = document.getElementById('runeOutput');

runeInput.addEventListener('input', (e) => {
  const translated = e.target.value.toLowerCase().split('').map(ch => runeMap[ch] || ch).join('');
  runeOutput.textContent = translated || '✧ ✦ ✧';
  if (e.target.value.length > 0 && e.target.value.length % 5 === 0) updateSoulGem(5);
});

document.getElementById('copyRuneBtn').addEventListener('click', () => {
  navigator.clipboard.writeText(runeOutput.textContent);
  const btn = document.getElementById('copyRuneBtn');
  btn.textContent = 'Đã chép!';
  setTimeout(() => btn.textContent = 'Copy', 1200);
});

document.querySelectorAll('.witch-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('revealed');
    updateSoulGem(3);
  });
});

// =====================================================
// 6. TAB 3: TRẮC NGHIỆM KHẾ ƯỚC KYUBEY
// =====================================================
const quizProfiles = {
  madoka: {
    name: 'Madoka Kaname',
    weapon: 'Cung Ánh Sáng',
    desc: 'Bạn mang năng lượng hy vọng lớn, luôn ưu tiên che chở và gắn kết mọi người xung quanh.'
  },
  homura: {
    name: 'Homura Akemi',
    weapon: 'Khiên Thời Gian',
    desc: 'Bạn kiên định, kín đáo và sẵn sàng âm thầm gánh vác mọi thứ vì mục tiêu quan trọng nhất.'
  },
  mami: {
    name: 'Mami Tomoe',
    weapon: 'Súng Hỏa Mai & Ruy-băng',
    desc: 'Bạn chín chắn, tinh tế và thích giữ mọi thứ trong tầm kiểm soát một cách chỉn chu.'
  },
  sayaka: {
    name: 'Sayaka Miki',
    weapon: 'Thanh Kiếm Hiệp Sĩ',
    desc: 'Bạn nhiệt thành, thẳng thắn và luôn sẵn sàng đứng ra bảo vệ những gì mình tin là đúng.'
  },
  kyoko: {
    name: 'Kyoko Sakura',
    weapon: 'Ngọn Giáo Xích',
    desc: 'Bạn thực tế, độc lập và cực kỳ quyết đoán — đã chọn làm gì là làm tới cùng.'
  }
};

document.getElementById('submitQuizBtn')?.addEventListener('click', () => {
  const answers = ['q1', 'q2', 'q3'].map(name => document.querySelector(`input[name="${name}"]:checked`)?.value);
  const resultBox = document.getElementById('quizResult');

  if (answers.includes(undefined)) {
    resultBox.style.display = 'block';
    resultBox.innerHTML = `<p style="color:#ff7aa2">⚠ Bạn hãy chọn đủ cả 3 câu hỏi trước khi xem kết quả nhé!</p>`;
    return;
  }

  const counts = {};
  answers.forEach(a => counts[a] = (counts[a] || 0) + 1);
  const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  const profile = quizProfiles[winner];

  resultBox.style.display = 'block';
  resultBox.innerHTML = `
    <p><strong>✦ Kết quả khế ước:</strong> Bạn giống <strong style="color:var(--accent)">${profile.name}</strong>!</p>
    <p>• <strong>Vũ khí:</strong> ${profile.weapon}</p>
    <p>• ${profile.desc}</p>
    <button id="applyQuizThemeBtn" style="margin-top:0.5rem;">Đổi sang giao diện ${profile.name}</button>
  `;

  document.getElementById('applyQuizThemeBtn')?.addEventListener('click', () => {
    applyTheme(winner);
    playTone(660, 0.12, 'sine', 0.07);
  });
  updateSoulGem(5);
});

// =====================================================
// 7. TAB 4: MAGIA EXEDRA WIKI
// =====================================================
document.getElementById('wikiSearchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = document.getElementById('wikiQuery').value.trim();
  if (!q) return;
  window.open(`https://exedra.wiki/w/index.php?search=${encodeURIComponent(q)}`, '_blank', 'noopener');
});

// =====================================================
// 8. DRAGGABLE SPOTIFY MINI WINDOW (+ LƯU VỊ TRÍ)
// =====================================================
const spotifyDock = document.getElementById('spotifyDock');
const spotifyBar = document.getElementById('spotifyBar');
const toggleSpotifyBtn = document.getElementById('toggleSpotifyBtn');

const savedSpotifyPos = JSON.parse(localStorage.getItem('spotify_pos'));
if (savedSpotifyPos) {
  const maxX = Math.max(0, window.innerWidth - spotifyDock.offsetWidth);
  const maxY = Math.max(0, window.innerHeight - spotifyDock.offsetHeight);
  spotifyDock.style.left = `${Math.max(0, Math.min(savedSpotifyPos.left, maxX))}px`;
  spotifyDock.style.top = `${Math.max(0, Math.min(savedSpotifyPos.top, maxY))}px`;
  spotifyDock.style.right = 'auto';
  spotifyDock.style.bottom = 'auto';
}

if (localStorage.getItem('spotify_minimized') === 'true') {
  spotifyDock.classList.add('minimized');
  toggleSpotifyBtn.textContent = '▢';
}

toggleSpotifyBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  spotifyDock.classList.toggle('minimized');
  const isMin = spotifyDock.classList.contains('minimized');
  toggleSpotifyBtn.textContent = isMin ? '▢' : '_';
  localStorage.setItem('spotify_minimized', isMin);
});

let isDragging = false;
let startX = 0;
let startY = 0;
let initialLeft = 0;
let initialTop = 0;

spotifyBar.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button')) return;

  isDragging = true;
  spotifyDock.classList.add('dragging');
  spotifyBar.setPointerCapture(e.pointerId);

  const rect = spotifyDock.getBoundingClientRect();
  initialLeft = rect.left;
  initialTop = rect.top;
  startX = e.clientX;
  startY = e.clientY;

  spotifyDock.style.left = `${initialLeft}px`;
  spotifyDock.style.top = `${initialTop}px`;
  spotifyDock.style.right = 'auto';
  spotifyDock.style.bottom = 'auto';
});

spotifyBar.addEventListener('pointermove', (e) => {
  if (!isDragging) return;

  const dx = e.clientX - startX;
  const dy = e.clientY - startY;

  const maxX = Math.max(0, window.innerWidth - spotifyDock.offsetWidth);
  const maxY = Math.max(0, window.innerHeight - spotifyDock.offsetHeight);

  spotifyDock.style.left = `${Math.max(0, Math.min(initialLeft + dx, maxX))}px`;
  spotifyDock.style.top = `${Math.max(0, Math.min(initialTop + dy, maxY))}px`;
});

const stopDrag = (e) => {
  if (!isDragging) return;
  isDragging = false;
  spotifyDock.classList.remove('dragging');
  if (spotifyBar.hasPointerCapture(e.pointerId)) {
    spotifyBar.releasePointerCapture(e.pointerId);
  }

  const rect = spotifyDock.getBoundingClientRect();
  localStorage.setItem('spotify_pos', JSON.stringify({
    left: rect.left,
    top: rect.top
  }));
};

spotifyBar.addEventListener('pointerup', stopDrag);
spotifyBar.addEventListener('pointercancel', stopDrag);

// =====================================================
// 9. NÚT RESET DỮ LIỆU
// =====================================================
document.getElementById('resetAllBtn')?.addEventListener('click', () => {
  if (!confirm('Xóa toàn bộ màu giao diện, trạng thái Soul Gem và vị trí hộp Spotify về mặc định?')) return;
  localStorage.removeItem('madoka_corruption');
  localStorage.removeItem('madoka_theme');
  localStorage.removeItem('spotify_pos');
  localStorage.removeItem('spotify_minimized');
  location.reload();
});
