// =====================================================
// 1. GLOBAL HUD: SOUL GEM & GRIEF SEED (VĨNH VIỄN ∞)
// =====================================================
let corruption = Number(localStorage.getItem('madoka_corruption')) || 0;
let round = 1;
let hope = 50;
let loopCount = 1;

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

// Dùng Grief Seed thoải mái không giới hạn
griefSeedBtn.addEventListener('click', () => {
  updateSoulGem(-50);
});

updateSoulGem(0);

// =====================================================
// 2. CHUYỂN TAB CHÍNH (+ TỰ NỚI RỘNG Ở TAB 4 & TAB 5)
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
// 3. TAB 1: TIMELINE SWITCHER
// =====================================================
const timelines = [
  { theme: 'madoka', text: 'Timeline 1: Khởi đầu tại bệnh viện Mitakihara. Madoka cứu Homura khỏi Walpurgisnacht.' },
  { theme: 'mami', text: 'Timeline 2: Mami phát hiện sự thật về Soul Gem và mất kiểm soát trước trận chiến.' },
  { theme: 'sayaka', text: 'Timeline 3: Sayaka gục ngã trong tuyệt vọng và hóa thành phù thủy Oktavia.' },
  { theme: 'homura', text: 'Timeline Cuối: Homura gánh toàn bộ ký ức vòng lặp, một mình đối đầu Walpurgisnacht.' }
];
document.querySelectorAll('.loop-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const data = timelines[btn.dataset.loop];
    document.body.setAttribute('data-theme', data.theme);
    document.getElementById('timelineDesc').textContent = data.text;
    updateSoulGem(5);
  });
});

// =====================================================
// 4. TAB 2: BỘ DỊCH RUNE & THẺ PHÙ THỦY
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
// 5. TAB 3: SOLO ROGUELIKE 10 VÒNG (GRIEF SEED ∞)
// =====================================================
const eventsPool = [
  { text: "Đụng độ Phù thủy Charlotte trong kết giới bánh ngọt!", hope: +12, corrupt: +18 },
  { text: "Khuyên nhủ Sayaka tránh xa cuộc chiến vô nghĩa.", hope: +15, corrupt: +10 },
  { text: "Mami phát hiện bí mật của Soul Gem và hoảng loạn!", hope: -15, corrupt: +20 },
  { text: "Săn lùng Familiar ban đêm cùng Kyoko.", hope: +8, corrupt: +12 },
  { text: "Kyubey dụ dỗ Madoka lập khế ước! Bạn phải can thiệp gấp.", hope: -10, corrupt: +25 },
  { text: "Thu thập được Grief Seed từ một kết giới vô danh.", hope: +5, corrupt: +10 }
];

const playTurnBtn = document.getElementById('playTurnBtn');
const rewindBtn = document.getElementById('rewindBtn');
const eventLog = document.getElementById('eventLog');

function renderGameStats() {
  document.getElementById('roundNum').textContent = `${round} / 10`;
  document.getElementById('hopeVal').textContent = hope;
  document.getElementById('seedCount').textContent = '∞';
  document.getElementById('loopCount').textContent = `Lần lặp thứ: ${loopCount}`;
}

renderGameStats();

playTurnBtn.addEventListener('click', () => {
  if (corruption >= 100) {
    eventLog.innerHTML = `<p style="color:#ff2a55"><strong>⚠ BẠN ĐÃ HÓA PHÙ THỦY!</strong> Soul Gem chạm 100% vẩn đục. Hãy dùng Grief Seed hoặc xoay khiên lặp lại vòng thời gian.</p>`;
    rewindBtn.style.display = 'inline-block';
    return;
  }

  const ev = eventsPool[Math.floor(Math.random() * eventsPool.length)];
  hope = Math.max(0, Math.min(100, hope + ev.hope));
  updateSoulGem(ev.corrupt);

  if (corruption >= 100) {
    eventLog.innerHTML = `<p><strong>Vòng ${round}:</strong> ${ev.text}</p>
      <p style="color:#ff2a55">✖ Soul Gem vỡ vụn vì quá tải! Không thể tiếp tục vòng lặp này.</p>`;
    playTurnBtn.style.display = 'none';
    rewindBtn.style.display = 'inline-block';
  } else if (round < 10) {
    eventLog.innerHTML = `
      <p><strong>[Vòng ${round}]</strong> ${ev.text}</p>
      <p>• Hy vọng: <strong>${ev.hope >= 0 ? '+' : ''}${ev.hope}</strong> | Vẩn đục: <strong>+${ev.corrupt}%</strong></p>
    `;
    round++;
  } else {
    const win = hope >= 75;
    eventLog.innerHTML = win
      ? `<p style="color:#4cc9f0"><strong>★ ĐẠI THẮNG WALPURGISNACHT!</strong> Với ${hope} điểm Hy vọng, bạn đã phá vỡ định mệnh và cứu sống Madoka ở lần lặp thứ ${loopCount}!</p>`
      : `<p style="color:#ff7aa2"><strong>✖ THẤT BẠI TRƯỚC WALPURGISNACHT:</strong> Chỉ có ${hope}/75 điểm Hy vọng. Thành phố Mitakihara sụp đổ...</p>`;
    playTurnBtn.style.display = 'none';
    rewindBtn.style.display = 'inline-block';
  }
  renderGameStats();
});

document.getElementById('useStoredSeedBtn').addEventListener('click', () => {
  updateSoulGem(-40);
  renderGameStats();
  eventLog.innerHTML += `<p style="color:#ffd166">✦ Đã dùng Grief Seed (∞), thanh tẩy -40% độ vẩn đục!</p>`;
});

rewindBtn.addEventListener('click', () => {
  loopCount++;
  round = 1;
  hope = 50;
  updateSoulGem(-100);
  playTurnBtn.style.display = 'inline-block';
  rewindBtn.style.display = 'none';
  renderGameStats();
  eventLog.innerHTML = `<p><strong>↺ Xoay Khiên Thời Gian (Lần lặp ${loopCount}):</strong> Quay lại ngày đầu tiên tại bệnh viện Mitakihara...</p>`;
});

// =====================================================
// 6. TAB 4: MAGIA EXEDRA WIKI
// =====================================================
document.getElementById('wikiSearchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = document.getElementById('wikiQuery').value.trim();
  if (!q) return;
  window.open(`https://exedra.wiki/w/index.php?search=${encodeURIComponent(q)}`, '_blank', 'noopener');
});

// =====================================================
// 7. DRAGGABLE SPOTIFY MINI WINDOW (+ LƯU VỊ TRÍ)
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
// 8. WEB AUDIO SFX & NÚT RESET DỮ LIỆU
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

document.querySelectorAll('.loop-btn, #playTurnBtn, #rewindBtn').forEach(btn => {
  btn.addEventListener('click', () => {
    playTone(520, 0.06, 'triangle', 0.07);
    setTimeout(() => playTone(390, 0.08, 'triangle', 0.05), 60);
  });
});

document.getElementById('griefSeedBtn')?.addEventListener('click', () => {
  playTone(660, 0.15, 'sine', 0.08);
  setTimeout(() => playTone(880, 0.25, 'sine', 0.06), 90);
});

document.getElementById('resetAllBtn')?.addEventListener('click', () => {
  if (!confirm('Xóa toàn bộ trạng thái Soul Gem và vị trí hộp Spotify về mặc định?')) return;
  localStorage.removeItem('madoka_corruption');
  localStorage.removeItem('madoka_hud_seeds');
  localStorage.removeItem('spotify_pos');
  localStorage.removeItem('spotify_minimized');
  location.reload();
});