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
const faviconLink = document.querySelector('link[rel="icon"]');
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
    if (soulGemIcon) {
      soulGemIcon.src = 'images/exedra-icon.png';
      soulGemIcon.style.filter = 'drop-shadow(0 0 10px #ff2a55)';
    }
    if (faviconLink) faviconLink.href = 'images/exedra-icon.png';
    tabButtons.forEach(btn => btn.textContent = toRuneText(btn.dataset.orig));
  } else {
    if (soulGemIcon) soulGemIcon.src = 'images/crystalis.png';
    if (faviconLink) faviconLink.href = 'images/crystalis.png?v=3';
    tabButtons.forEach(btn => btn.textContent = btn.dataset.orig);

    if (corruption >= 80) {
      document.body.classList.add('high-corruption');
      soulStatusBox.classList.add('danger');
      gemState.textContent = '(Nguy kịch!)';
      corruptionBar.style.background = '#ff2a55';
      if (soulGemIcon) soulGemIcon.style.filter = 'brightness(0.5)';
    } else if (corruption >= 40) {
      gemState.textContent = '(Vẩn đục)';
      corruptionBar.style.background = '#6b21a8';
      if (soulGemIcon) soulGemIcon.style.filter = 'brightness(0.75)';
    } else {
      gemState.textContent = '(Tinh khiết)';
      corruptionBar.style.background = 'var(--gem)';
      if (soulGemIcon) soulGemIcon.style.filter = 'drop-shadow(0 0 10px var(--gem))';
    }
  }

  const activeTheme = document.body.getAttribute('data-theme') || 'madoka';
  if (typeof renderHandbook === 'function') renderHandbook(activeTheme);
}

if (soulGemIcon) {
  soulGemIcon.addEventListener('click', () => updateSoulGem(15));
}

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
// 4. TAB 1: HOLY QUINTET THEME SWITCHER & HANDBOOK
// =====================================================
const handbookData = {
  madoka: {
    name: 'Madoka Kaname (鹿目 まどか)',
    role: 'Điều ước: "Xóa bỏ mọi Phù thủy trước khi chúng được sinh ra, ở mọi vũ trụ quá khứ và tương lai."',
    age: '14 tuổi (Học sinh lớp 8 / năm 2 Trung học cơ sở)',
    school: 'Trường Trung học Mitakihara • Thành phố Mitakihara',
    soulGem: 'Hình giọt nước màu hồng phấn đính hoa nhỏ ở chóp, khi biến hình nằm trên cổ áo / ngực trước.',
    personality: 'Hiền lành, giàu lòng trắc ẩn, luôn đặt cảm xúc và sự an toàn của người khác lên trước. Ban đầu hơi thiếu tự tin nhưng sở hữu trái tim kiên cường đáng kinh ngạc.',
    variants: [
      'Magical Girl (Dạng gốc — Cung hoa hồng)',
      'Ultimate Madoka / Goddess Madoka (Định luật Luân hồi — Law of Cycles)',
      'Kriemhild Gretchen (Hình thái Phù thủy Cứu Rỗi)'
    ],
    combat: 'Dùng Cung Ánh Sáng bắn mưa tên phép thuật diện rộng (Squall of Arrows). Trong mọi vòng lặp thời gian của Homura, tiềm năng ma lực của Madoka cộng dồn đến mức trở thành Ma pháp thiếu nữ mạnh nhất.',
    relations: [
      'Homura Akemi: Người bạn bí ẩn luôn bảo vệ cô bằng mọi giá; về sau trở thành sợi dây gắn kết sâu sắc nhất.',
      'Sayaka Miki: Bạn thân từ nhỏ, luôn thấu hiểu và đồng hành cùng nhau ở trường.',
      'Mami Tomoe: Tiền bối đáng kính mà Madoka rất ngưỡng mộ.',
      'Kyoko Sakura: Ban đầu có chút dè dặt nhưng nhanh chóng tin tưởng khi thấy sự chân thành của Kyoko.'
    ]
  },
  homura: {
    name: 'Homura Akemi (暁美 ほむら)',
    role: 'Điều ước: "Gặp lại Madoka một lần nữa và trở thành người bảo vệ cậu ấy."',
    age: '14 tuổi (Học sinh lớp 8, thực tế đã lặp qua hàng chục vòng lặp thời gian)',
    school: 'Trường Trung học Mitakihara • Thành phố Mitakihara',
    soulGem: 'Hình thoi màu tím đậm viền bạc, nằm trên mu bàn tay trái (chuyển thành hình dải ruy-băng đen / vòng cổ ở dạng khác).',
    personality: 'Lạnh lùng, ít nói, thực tế và cực kỳ lý trí ở bề ngoài; nhưng sâu bên trong lại là người sống tình cảm, kiên định và sẵn sàng âm thầm gánh hết nỗi đau để bảo vệ Madoka.',
    variants: [
      'Moemura (Dạng gốc đeo kính, tóc bím, dùng bom tự chế)',
      'Coolmura (Dạng quen thuộc — Khiên Thời Gian & Kho Vũ Khí quân sự)',
      'Akuma Homura / Devil Homura (Xuất hiện trong Rebellion)',
      'Homulilly (Hình thái Phù thủy Quả Hạch)'
    ],
    combat: 'Không có phép thuật tấn công bẩm sinh mạnh, bù lại Khiên Thời Gian cho phép ngưng đọng thời gian và không gian lưu trữ vô hạn (súng ống, lựu đạn, tên lửa, bom C4). Khả năng chiến đấu một mình cực kỳ đáng gờm.',
    relations: [
      'Madoka Kaname: Lý do duy nhất khiến Homura lặp lại thời gian không ngừng nghỉ.',
      'Mami Tomoe: Thường xuyên bất đồng quan điểm chiến đấu nhưng vẫn tôn trọng thực lực của nhau.',
      'Sayaka Miki: Luôn đối đầu gay gắt về lý tưởng và sự tin tưởng.',
      'Kyoko Sakura: Đồng minh thực dụng tốt nhất — cả hai dễ hợp tác vì đều nhìn thẳng vào sự thật.'
    ]
  },
  mami: {
    name: 'Mami Tomoe (巴 マミ)',
    role: 'Điều ước: "Cứu lấy mạng sống của chính mình!" (sau vụ tai nạn xe hơi cùng gia đình)',
    age: '15 tuổi (Học sinh lớp 9 / năm 3 Trung học cơ sở)',
    school: 'Trường Trung học Mitakihara • Thành phố Mitakihara',
    soulGem: 'Hình bông hoa màu vàng hổ phách, gắn ngay trên kẹp tóc bên phải.',
    personality: 'Chín chắn, lịch thiệp, tốt bụng và luôn cố tỏ ra mạnh mẽ như một người chị đáng tin cậy. Tuy nhiên, sâu bên trong Mami rất sợ sự cô độc và dễ tổn thương khi phải chiến đấu một mình.',
    variants: [
      'Magical Girl (Dạng gốc — Súng hỏa mai & Ruy-băng vàng)',
      'Holy Mami (Dạng bị dung hợp với Rumor trong Magia Record)',
      'Candeloro (Hình thái Phù thủy Đón Tiếp)'
    ],
    combat: 'Kỹ năng chiến đấu điêu luyện nhất nhóm: triệu hồi hàng loạt súng hỏa mai (Flintlock), tạo ruy-băng trói mục tiêu và tung đòn kết liễu Tiro Finale cực mạnh.',
    relations: [
      'Madoka & Sayaka: Rất yêu quý và nhiệt tình dẫn dắt cả hai như những hậu bối thân thiết.',
      'Homura Akemi: Cảnh giác và từng xem Homura là mối đe dọa do không hiểu rõ mục đích.',
      'Kyoko Sakura: Từng là tiền bối — hậu bối rất thân thiết trước khi cả hai rạn nứt vì khác biệt quan điểm săn Phù thủy.'
    ]
  },
  sayaka: {
    name: 'Sayaka Miki (美樹 さやか)',
    role: 'Điều ước: "Chữa lành hoàn toàn bàn tay của Kamijo Kyosuke để cậu ấy có thể chơi violin trở lại."',
    age: '14 tuổi (Học sinh lớp 8 / năm 2 Trung học cơ sở)',
    school: 'Trường Trung học Mitakihara • Thành phố Mitakihara',
    soulGem: 'Hình lưỡi liềm / chữ C màu xanh biển sáng, nằm ở vùng rốn / thắt lưng.',
    personality: 'Thẳng thắn, năng nổ, trọng nghĩa khí và ghét sự bất công. Sayaka sống trọn vẹn bằng trái tim, đôi khi nóng vội và tự áp đặt lý tưởng quá khắt khe lên bản thân.',
    variants: [
      'Magical Girl (Dạng gốc — Thanh kiếm hiệp sĩ)',
      'Oktavia von Seckendorff (Hình thái Phù thủy Nhân Ngư — có thể tự triệu hồi trong Rebellion)'
    ],
    combat: 'Chuyên cận chiến tốc độ cao với vô số thanh kiếm có thể triệu hồi liên tục. Do điều ước gắn liền với việc chữa lành, Sayaka sở hữu khả năng hồi phục cơ thể nhanh vượt trội.',
    relations: [
      'Madoka Kaname: Bạn thân nhất, luôn bảo vệ Madoka hết mình.',
      'Mami Tomoe: Rất kính trọng phong thái chính nghĩa của tiền bối.',
      'Kyoko Sakura: Từ kẻ thù không đội trời chung trở thành cặp bạn thân thấu hiểu nhau sâu sắc.',
      'Homura Akemi: Thường xuyên nghi ngờ và va chạm gay gắt.'
    ]
  },
  kyoko: {
    name: 'Kyoko Sakura (佐倉 杏子)',
    role: 'Điều ước: "Khiến mọi người chịu lắng nghe những lời giảng đạo của cha mình."',
    age: '14–15 tuổi (Bỏ học giữa chừng, sống tự lập)',
    school: 'Từng sống tại thành phố Kazamino • Sau đó đến Mitakihara',
    soulGem: 'Hình giọt nước / ngọn lửa đỏ thẫm, gắn ở chính giữa ngực áo.',
    personality: 'Bộc trực, độc lập, hơi ngang tàng và ghét sự lãng phí (đặc biệt là đồ ăn). Vẻ ngoài bất cần nhưng thực chất rất giàu tình cảm và trung thành khi đã mở lòng với ai đó.',
    variants: [
      'Magical Girl (Dạng gốc — Ngọn giáo xích)',
      'Rosso Fantasma (Phép ảo ảnh phân thân trước khi tự phong ấn)',
      'Ophelia (Hình thái Phù thủy Vũ Công)'
    ],
    combat: 'Sức tấn công cận chiến và tầm trung linh hoạt bằng ngọn giáo xích có thể kéo dài, phân đốt và tạo rào chắn phép thuật. Kinh nghiệm thực chiến dày dạn bậc nhất.',
    relations: [
      'Sayaka Miki: Người bạn đặc biệt nhất khiến Kyoko thay đổi cách nhìn về thế giới.',
      'Mami Tomoe: Từng là đồng đội gắn bó nhất thuở mới làm Ma pháp thiếu nữ.',
      'Homura Akemi: Hợp tác ăn ý và tôn trọng sự thực tế của nhau.',
      'Madoka Kaname: Thấy Madoka hơi ngây thơ nhưng vẫn đối xử rất tốt.'
    ]
  }
};

// DỮ LIỆU CẨM NANG PHÙ THỦY (HIỆN KHI WITCH CURSE 100%)
const witchHandbookData = {
  madoka: {
    name: 'Kriemhild Gretchen (救済の魔女)',
    role: 'Phù thủy của sự Cứu Rỗi (Witch of Salvation)',
    nature: 'Từ bi / Lòng trắc ẩn tuyệt đối (Mercy)',
    danger: 'Cấp Độ: THẢM HỌA HÀNH TINH — Có khả năng hấp thụ toàn bộ sự sống và tuyệt vọng trên Trái Đất chỉ trong 10 ngày để tạo ra "thiên đường" không còn đau khổ.',
    cause: 'Sinh ra khi gánh nặng tuyệt vọng và tiềm năng ma lực cộng dồn từ hàng chục vòng lặp thời gian của Homura vượt quá giới hạn chịu đựng của Soul Gem.',
    power: 'Hấp thụ mọi sinh linh, nỗi đau và xung đột vào kết giới khổng lồ như một mái vòm cứu rỗi. Bản thân Phù thủy không tấn công bằng ác ý mà muốn xóa bỏ hoàn toàn khái niệm "bất hạnh".',
    defeat: [
      'Gần như không thể bị đánh bại bằng vũ lực thông thường nếu đã đạt dạng hoàn chỉnh.',
      'Cách duy nhất được biết đến là sử dụng điều ước tối hậu (Ultimate Madoka / Định luật Luân hồi) để tự thanh tẩy và xóa bỏ sự tồn tại của chính Phù thủy trước khi nó ra đời.',
      'Phòng ngừa bằng cách ngăn chặn Madoka ký khế ước trong các vòng lặp thời gian.'
    ]
  },
  homura: {
    name: 'Homulilly (くるみ割りの魔女)',
    role: 'Phù thủy của sự Tự Phủ Định (Witch of Self-sufficiency)',
    nature: 'Tự phủ định / Cô độc (Self-sufficiency)',
    danger: 'Cấp Độ: ĐẶC BIỆT NGUY HIỂM — Tạo ra một mê cung thực tại khép kín (như một sân khấu bi kịch) có khả năng giam giữ cả Ma pháp thiếu nữ lẫn Phù thủy khác bên trong.',
    cause: 'Ra đời khi Homura chìm sâu vào tuyệt vọng, tự trách bản thân và mất đi lý do để tiếp tục chiến đấu bên trong lồng giam tâm trí do Kyubey dựng nên (trong Rebellion).',
    power: 'Triệu hồi đội quân lính bù nhìn (Clara Dolls) mang 14 cảm xúc tiêu cực khác nhau, thao túng không gian thành đoàn rước đám tang vĩnh cửu và sử dụng máy chém khổng lồ.',
    defeat: [
      'Phải phá vỡ lồng giam kết giới từ bên trong bằng sự phối hợp của toàn bộ đồng đội (như cách Madoka và các Ma pháp thiếu nữ đã làm).',
      'Xâm nhập qua hàng phòng ngự dày đặc của Clara Dolls để tiếp cận lõi Phù thủy đang nằm trong cỗ quan tài/sân khấu.',
      'Đánh thức lại ý chí và ký ức thật của Homura trước khi nghi lễ kết thúc.'
    ]
  },
  mami: {
    name: 'Candeloro (お招きの魔女)',
    role: 'Phù thủy của sự Đón Tiếp (Witch of Invitation)',
    nature: 'Tốt bụng đến mức cố chấp / Cô độc (Goodwill)',
    danger: 'Cấp Độ: TRUNG BÌNH – CAO — Kết giới không quá hiếu chiến lúc đầu, nhưng sẽ giam giữ vĩnh viễn bất kỳ ai bước vào để không bao giờ phải ở một mình nữa.',
    cause: 'Sinh ra từ nỗi sợ cô độc tột cùng của Mami khi phải gánh vác mọi thứ một mình, luôn tỏ ra mạnh mẽ dù sâu bên trong rất yếu đuối và dễ sụp đổ.',
    power: 'Tạo ra một không gian tiệc trà xa hoa và những tách trà/hình nhân đồng hành bằng ruy-băng. Mọi kẻ xâm nhập đều bị "mời" ở lại vĩnh viễn trong buổi tiệc không có hồi kết.',
    defeat: [
      'Không bị phân tâm bởi ảo ảnh tiệc trà và lời mời gọi ấm áp trong kết giới.',
      'Cắt đứt các dải ruy-băng điều khiển xung quanh bàn tiệc để làm suy yếu khả năng trói buộc của Phù thủy.',
      'Tấn công dứt điểm vào lõi Phù thủy nằm ở trung tâm phòng trà trước khi bị bao vây.'
    ]
  },
  sayaka: {
    name: 'Oktavia von Seckendorff (人魚の魔女)',
    role: 'Phù thủy của sự Lụy Tình (Witch of Love)',
    nature: 'Si tình / Tuyệt vọng vì tình yêu (Love)',
    danger: 'Cấp Độ: CAO — Cơ thể khổng lồ bọc giáp hiệp sĩ với sức tấn công cận chiến cực mạnh, liên tục tạo ra vô số thanh kiếm và âm thanh xé tai trong kết giới.',
    cause: 'Sinh ra khi Sayaka kiệt quệ vì không thể chấp nhận sự thật về bản chất của Soul Gem, cộng với nỗi đau khi người mình yêu không hướng về mình và cảm giác phản bội chính lý tưởng công lý.',
    power: 'Biến kết giới thành một khán phòng hòa nhạc ngập tràn giai điệu violin buồn bã. Tấn công bằng mưa kiếm khổng lồ, sóng âm và có lớp giáp sắt dày bảo vệ toàn thân.',
    defeat: [
      'Tiến qua hàng loạt tay kiếm và nhạc công bóng tối (Holger) bảo vệ phía trước sân khấu.',
      'Tập trung hỏa lực xuyên phá lớp giáp ngực/lõi Phù thủy — điểm yếu chí mạng nằm ở phần thân người cá phía trên.',
      'Giữ vững tinh thần vì giai điệu trong kết giới có thể làm suy giảm ý chí chiến đấu của đối phương.'
    ]
  },
  kyoko: {
    name: 'Ophelia (舞踏の魔女)',
    role: 'Phù thủy của sự Tự Mâu Thuẫn (Witch of Self-denial)',
    nature: 'Trống rỗng / Tự chối bỏ bản thân (Emptiness)',
    danger: 'Cấp Độ: CAO — Sở hữu tốc độ di chuyển cực nhanh, kỹ năng dùng thương điêu luyện và các đòn tấn công liên hoàn gần như không có kẽ hở.',
    cause: 'Xuất hiện (trong dòng thời gian phụ / Portable) khi Kyoko rơi vào tuyệt vọng sâu sắc sau bi kịch gia đình và cảm thấy mọi nỗ lực hay niềm tin của mình đều vô nghĩa.',
    power: 'Chiến đấu với phong thái vũ điệu rực lửa cùng ngọn giáo dài và ngựa chiến (trong một số phiên bản). Kết giới mang dáng vẻ giáo đường đổ nát chìm trong ngọn lửa đỏ.',
    defeat: [
      'Duy trì khoảng cách an toàn vì phạm vi quét thương của Ophelia rất rộng.',
      'Tận dụng khoảnh khắc ngay sau khi Phù thủy tung đòn kết liễu liên hoàn để phản công vào vùng ngực.',
      'Phá hủy các ảo ảnh phân thân xung quanh trước khi dồn sát thương vào bản thể chính.'
    ]
  }
};

function renderHandbook(themeKey) {
  const box = document.getElementById('handbookContainer');
  const isWitch = corruption >= 100;

  if (isWitch) {
    const w = witchHandbookData[themeKey];
    if (!box || !w) return;
    const defeatHtml = w.defeat.map(item => `<li>${item}</li>`).join('');

    box.innerHTML = `
      <div class="hb-header">
        <div class="hb-title-group">
          <img src="images/${themeKey}.jpg" alt="${w.name}" class="hb-avatar" style="filter: grayscale(0.8) contrast(1.2);" onerror="this.style.display='none';" />
          <div>
            <h3>${w.name}</h3>
            <small>${w.role}</small>
          </div>
        </div>
        <img src="images/exedra-icon.png" alt="Grief Seed" class="hb-soulgem-img" title="Grief Seed" onerror="this.style.display='none';" />
      </div>

      <div class="hb-main-layout">
        <div class="hb-info-left">
          <div class="hb-box">
            <h4>Bản chất & Phân loại</h4>
            <p>• <strong>Bản chất:</strong> ${w.nature}</p>
            <p>• <strong>Trạng thái:</strong> Đã hóa Phù thủy (Witch)</p>
          </div>

          <div class="hb-box">
            <h4>Độ nguy hiểm</h4>
            <p>${w.danger}</p>
          </div>

          <div class="hb-box">
            <h4>Nguyên nhân hóa Witch</h4>
            <p>${w.cause}</p>
          </div>

          <div class="hb-box">
            <h4>Sức mạnh & Chức năng</h4>
            <p>${w.power}</p>
          </div>
        </div>

        <div class="hb-char-right">
          <img src="images/${themeKey}-witch.webp" alt="Phù thủy ${w.name}" class="hb-full-img" onerror="this.style.display='none';" />
        </div>
      </div>

      <div class="hb-box hb-relations">
        <h4>Cách đánh bại & Khắc chế</h4>
        <ul>${defeatHtml}</ul>
      </div>
    `;
    return;
  }

  // CHẾ ĐỘ BÌNH THƯỜNG (MA PHÁP THIẾU NỮ)
  const d = handbookData[themeKey];
  if (!box || !d) return;

  const variantsHtml = d.variants.map(v => `<li>${v}</li>`).join('');
  const relationsHtml = d.relations.map(r => `<li>${r}</li>`).join('');

  box.innerHTML = `
    <div class="hb-header">
      <div class="hb-title-group">
        <img src="images/${themeKey}.jpg" alt="${d.name}" class="hb-avatar" onerror="this.style.display='none';" />
        <div>
          <h3>${d.name}</h3>
          <small>${d.role}</small>
        </div>
      </div>
      <img src="images/soulgem-${themeKey}.png" alt="Soul Gem ${themeKey}" class="hb-soulgem-img" title="Soul Gem của ${d.name}" onerror="this.style.display='none';" />
    </div>

    <div class="hb-main-layout">
      <div class="hb-info-left">
        <div class="hb-box">
          <h4>Thông tin cơ bản</h4>
          <p>• <strong>Tuổi:</strong> ${d.age}</p>
          <p>• <strong>Trường / Thành phố:</strong> ${d.school}</p>
          <p>• <strong>Soul Gem:</strong> ${d.soulGem}</p>
        </div>

        <div class="hb-box">
          <h4>Tính cách</h4>
          <p>${d.personality}</p>
        </div>

        <div class="hb-box">
          <h4>Các biến thể & Hình thái</h4>
          <ul>${variantsHtml}</ul>
        </div>

        <div class="hb-box">
          <h4>Sức mạnh thực chiến</h4>
          <p>${d.combat}</p>
        </div>
      </div>

      <div class="hb-char-right">
        <img src="images/full-${themeKey}.webp" alt="Minh họa ${d.name}" class="hb-full-img" onerror="this.style.display='none';" />
      </div>
    </div>

    <div class="hb-box hb-relations">
      <h4>Mối quan hệ trong Holy Quintet</h4>
      <ul>${relationsHtml}</ul>
    </div>
  `;
}

const themeCards = document.querySelectorAll('.theme-card');

function applyTheme(themeName) {
  document.body.setAttribute('data-theme', themeName);
  localStorage.setItem('madoka_theme', themeName);
  themeCards.forEach(c => c.classList.toggle('selected', c.dataset.themePick === themeName));
  renderHandbook(themeName);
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
// 5. TAB 2: BỘ DỊCH RUNE 2 CHIỀU, BẢNG A-Z & WITCH ARCHIVE
// =====================================================
const runeMap = {
  a:'ᚨ', b:'ᛒ', c:'ᚲ', d:'ᛞ', e:'ᛖ', f:'ᚠ', g:'ᚷ', h:'ᚺ', i:'ᛁ',
  j:'ᛃ', k:'ᚴ', l:'ᛚ', m:'ᛗ', n:'ᚾ', o:'ᛟ', p:'ᛈ', q:'ᛩ', r:'ᚱ',
  s:'ᛊ', t:'ᛏ', u:'ᚢ', v:'ᚡ', w:'ᚹ', x:'ᛪ', y:'ᛦ', z:'ᛉ'
};
const reverseRuneMap = Object.fromEntries(Object.entries(runeMap).map(([k, v]) => [v, k]));

let runeMode = 'encode';
const runeInput = document.getElementById('runeInput');
const runeOutput = document.getElementById('runeOutput');
const runeHint = document.getElementById('runeHint');
const modeEncodeBtn = document.getElementById('modeEncodeBtn');
const modeDecodeBtn = document.getElementById('modeDecodeBtn');

function convertRuneText(text) {
  if (!text) return '✧ ✦ ✧';
  if (runeMode === 'encode') {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .split('').map(ch => runeMap[ch] || ch).join('');
  }
  return text.split('').map(ch => reverseRuneMap[ch] || ch).join('');
}

function setRuneMode(mode) {
  runeMode = mode;
  modeEncodeBtn.classList.toggle('active', mode === 'encode');
  modeDecodeBtn.classList.toggle('active', mode === 'decode');

  if (mode === 'encode') {
    runeInput.placeholder = 'Nhập văn bản tiếng Việt không dấu hoặc tiếng Anh...';
    runeHint.textContent = '* Chế độ: Chữ thường ➔ Rune cổ • Mỗi 5 ký tự làm Soul Gem đục +5%';
  } else {
    runeInput.placeholder = 'Dán chuỗi chữ Rune vào đây để giải mã...';
    runeHint.textContent = '* Chế độ: Rune cổ ➔ Chữ thường';
  }
  runeOutput.textContent = convertRuneText(runeInput.value);
}

modeEncodeBtn.addEventListener('click', () => setRuneMode('encode'));
modeDecodeBtn.addEventListener('click', () => setRuneMode('decode'));

runeInput.addEventListener('input', (e) => {
  runeOutput.textContent = convertRuneText(e.target.value);
  if (runeMode === 'encode' && e.target.value.length > 0 && e.target.value.length % 5 === 0) {
    updateSoulGem(5);
  }
});

document.getElementById('copyRuneBtn').addEventListener('click', () => {
  navigator.clipboard.writeText(runeOutput.textContent);
  const btn = document.getElementById('copyRuneBtn');
  btn.textContent = 'Đã chép!';
  setTimeout(() => btn.textContent = 'Copy', 1200);
});

document.getElementById('clearRuneBtn').addEventListener('click', () => {
  runeInput.value = '';
  runeOutput.textContent = '✧ ✦ ✧';
});

const runeDictGrid = document.getElementById('runeDictGrid');
if (runeDictGrid) {
  Object.entries(runeMap).forEach(([latin, rune]) => {
    const btn = document.createElement('button');
    btn.className = 'rune-key';
    btn.type = 'button';
    btn.title = `Bấm để chèn ký tự ${latin.toUpperCase()} / ${rune}`;
    btn.innerHTML = `<span class="r-char">${rune}</span><span class="l-char">${latin}</span>`;
    btn.addEventListener('click', () => {
      runeInput.value += (runeMode === 'encode' ? latin : rune);
      runeOutput.textContent = convertRuneText(runeInput.value);
      playTone(500, 0.04, 'sine', 0.04);
    });
    runeDictGrid.appendChild(btn);
  });
}

const witchData = [
  {
    rune: 'ᚷᛖᚱᛏᚱᚢᛞ',
    name: 'GERTRUD',
    title: 'Phù thủy Vườn Hồng',
    nature: 'Hoài nghi (Distrust)',
    desc: 'Rất coi trọng khu vườn hoa hồng của mình và luôn nghi ngờ những kẻ xâm nhập kết giới.'
  },
  {
    rune: 'ᚲᚺᚨᚱᛚᛟᛏᛏᛖ',
    name: 'CHARLOTTE',
    title: 'Phù thủy Đồ Ngọt',
    nature: 'Cố chấp (Tenacity)',
    desc: 'Ẩn sau hình dáng búp bê dễ thương là một sinh vật tham lam bánh kẹo và không bao giờ bỏ cuộc.'
  },
  {
    rune: 'ᛟᚴᛏᚨᚡᛁᚨ',
    name: 'OKTAVIA VON SECKENDORFF',
    title: 'Phù thủy Nhân Ngư',
    nature: 'Lụy tình (Love)',
    desc: 'Hình thái phù thủy của Sayaka Miki. Kết giới là một khán phòng hòa nhạc ngập tràn giai điệu violin.'
  },
  {
    rune: 'ᚹᚨᛚᛈᚢᚱᚷᛁᛊ',
    name: 'WALPURGISNACHT',
    title: 'Phù thủy Sân Khấu',
    nature: 'Vô định (Helplessness)',
    desc: 'Bão phù thủy khổng lồ xoay vòng trên bầu trời Mitakihara, tượng trưng cho bi kịch lặp đi lặp lại.'
  },
  {
    rune: 'ᚴᚱᛁᛖᛗᚺᛁᛚᛞ',
    name: 'KRIEMHILD GRETCHEN',
    title: 'Phù thủy Cứu Rỗi',
    nature: 'Từ bi (Mercy)',
    desc: 'Hình thái phù thủy mang sức mạnh đủ để hấp thụ toàn bộ tuyệt vọng của nhân loại trên Trái Đất.'
  },
  {
    rune: 'ᚺᛟᛗᚢᛚᛁᛚᛚᛦ',
    name: 'HOMULILLY',
    title: 'Phù thủy Quả Hạch',
    nature: 'Tự phủ định (Self-sufficiency)',
    desc: 'Phù thủy xuất hiện trong Rebellion, gắn liền với ký ức, nỗi cô độc và vòng lặp thời gian của Homura.'
  }
];

const witchGrid = document.getElementById('witchGrid');
const witchSearch = document.getElementById('witchSearch');

function renderWitches(filter = '') {
  const q = filter.trim().toLowerCase();
  const list = witchData.filter(w =>
    w.name.toLowerCase().includes(q) ||
    w.title.toLowerCase().includes(q) ||
    w.nature.toLowerCase().includes(q) ||
    w.desc.toLowerCase().includes(q)
  );

  witchGrid.innerHTML = '';
  if (list.length === 0) {
    witchGrid.innerHTML = `<p style="color:#9e95b0; grid-column:1/-1;">Không tìm thấy phù thủy nào khớp với "${filter}".</p>`;
    return;
  }

  list.forEach(w => {
    const card = document.createElement('div');
    card.className = 'witch-card';
    card.innerHTML = `
      <div class="witch-front">
        <div class="witch-rune">${w.rune}</div>
        <div class="witch-sub-hint">Bấm để giải mã hồ sơ</div>
      </div>
      <div class="witch-info">
        <span class="witch-tag">${w.nature}</span>
        <strong>${w.name}</strong>
        <span><em>${w.title}</em></span>
        <span style="color:#d8d1e6;">${w.desc}</span>
      </div>
    `;
    card.addEventListener('click', () => {
      card.classList.toggle('revealed');
      playTone(460, 0.06, 'sine', 0.05);
      updateSoulGem(3);
    });
    witchGrid.appendChild(card);
  });
}

witchSearch.addEventListener('input', (e) => renderWitches(e.target.value));
renderWitches();

// =====================================================
// 6. TAB 3: BẠN SẼ LÀ AI TRONG MADOKA MAGICA? (25 CÂU)
// =====================================================
const quizProfiles = {
  madoka: {
    name: 'Madoka Kaname',
    color: '#ff7aa2',
    title: 'Biểu Tượng Của Hy Vọng',
    weapon: 'Cung Ánh Sáng',
    witch: 'Kriemhild Gretchen (Phù thủy Cứu Rỗi)',
    desc: 'Bạn tốt bụng, giàu lòng trắc ẩn và luôn tìm thấy tia sáng giữa tuyệt vọng. Sức mạnh lớn nhất của bạn không nằm ở sự lạnh lùng, mà ở khả năng thấu hiểu và gắn kết mọi người.'
  },
  homura: {
    name: 'Homura Akemi',
    color: '#9d65ff',
    title: 'Người Canh Giữ Thời Gian',
    weapon: 'Khiên Thời Gian & Kho Vũ Khí',
    witch: 'Homulilly (Phù thủy Quả Hạch)',
    desc: 'Bạn sống nội tâm, kiên định và cực kỳ thực tế. Khi đã đặt ra một mục tiêu hoặc quyết định bảo vệ ai đó, bạn sẵn sàng âm thầm gánh hết khó khăn mà không cần ai biết.'
  },
  mami: {
    name: 'Mami Tomoe',
    color: '#ffd166',
    title: 'Tiền Bối Thanh Lịch',
    weapon: 'Súng Hỏa Mai & Ruy-băng Vàng',
    witch: 'Candeloro (Phù thủy Đón Tiếp)',
    desc: 'Bạn chín chắn, chu đáo và có phong thái đáng tin cậy. Tuy bề ngoài luôn mạnh mẽ và kiểm soát tốt mọi thứ, sâu bên trong bạn lại rất trân trọng sự đồng hành ấm áp.'
  },
  sayaka: {
    name: 'Sayaka Miki',
    color: '#4cc9f0',
    title: 'Hiệp Sĩ Công Lý',
    weapon: 'Thanh Kiếm Hiệp Sĩ',
    witch: 'Oktavia von Seckendorff (Phù thủy Nhân Ngư)',
    desc: 'Bạn thẳng thắn, nhiệt huyết và sống trọn vẹn theo trái tim mình. Bạn ghét sự bất công và luôn sẵn sàng lao vào giúp người mình yêu quý trước khi nghĩ tới bản thân.'
  },
  kyoko: {
    name: 'Kyoko Sakura',
    color: '#ff4d6d',
    title: 'Sói Cô Độc Độc Lập',
    weapon: 'Ngọn Giáo Xích',
    witch: 'Ophelia (Phù thủy Vũ Công)',
    desc: 'Bạn độc lập, bộc trực và không thích phụ thuộc vào ai. Bạn ghét sự lãng phí và giả tạo, nhưng khi đã thật sự coi ai là bạn, bạn sẽ trung thành đến cùng.'
  }
};

const quizQuestions = [
  {
    q: 'Nếu Kyubey cho bạn 1 điều ước đổi lấy việc làm Ma pháp thiếu nữ, bạn sẽ ước:',
    opts: [
      { k: 'madoka', t: 'Xóa bỏ mọi nỗi đau và tuyệt vọng của tất cả mọi người.' },
      { k: 'homura', t: 'Quay ngược thời gian để sửa lại một sai lầm không thể quên.' },
      { k: 'mami', t: 'Được sống tiếp bình yên và không còn cô độc nữa.' },
      { k: 'sayaka', t: 'Chữa lành / thực hiện ước mơ cho người mình quan tâm nhất.' },
      { k: 'kyoko', t: 'Giúp gia đình có một cuộc sống tốt hơn và người khác lắng nghe họ.' }
    ]
  },
  {
    q: 'Trong một nhóm bạn, vai trò tự nhiên của bạn thường là gì?',
    opts: [
      { k: 'madoka', t: 'Người lắng nghe và hòa giải khi cả nhóm cãi nhau.' },
      { k: 'homura', t: 'Người ít nói nhưng âm thầm để ý từng chi tiết và lo hậu phương.' },
      { k: 'mami', t: 'Người dẫn dắt, lên kế hoạch và nhắc nhở mọi người.' },
      { k: 'sayaka', t: 'Người khuấy động không khí và bênh vực bạn bè hết mình.' },
      { k: 'kyoko', t: 'Người độc lập, thẳng tính và giải quyết nhanh gọn phần việc của mình.' }
    ]
  },
  {
    q: 'Vũ khí nào khiến bạn thấy hợp với mình nhất?',
    opts: [
      { k: 'madoka', t: 'Cung tên ánh sáng — thanh thoát và bao quát.' },
      { k: 'homura', t: 'Khiên điều khiển thời gian + vũ khí hiện đại.' },
      { k: 'mami', t: 'Súng hỏa mai & dải ruy-băng trói buộc.' },
      { k: 'sayaka', t: 'Thanh kiếm sắc bén đánh cận chiến.' },
      { k: 'kyoko', t: 'Ngọn giáo xích có thể kéo dài và chia nhánh.' }
    ]
  },
  {
    q: 'Khi gặp một vấn đề cực kỳ khó giải quyết, bạn sẽ làm gì đầu tiên?',
    opts: [
      { k: 'madoka', t: 'Tin rằng vẫn còn cách khác tốt đẹp hơn nếu mọi người cùng cố gắng.' },
      { k: 'homura', t: 'Bình tĩnh phân tích rủi ro và lặp lại thử nghiệm cho tới khi thành công.' },
      { k: 'mami', t: 'Giữ vẻ ngoài điềm tĩnh để mọi người xung quanh không hoang mang.' },
      { k: 'sayaka', t: 'Hành động ngay lập tức vì đứng yên chờ đợi khiến mình phát điên.' },
      { k: 'kyoko', t: 'Cân nhắc xem việc đó có đáng để mình tốn sức hay không.' }
    ]
  },
  {
    q: 'Buổi chiều cuối tuần lý tưởng của bạn là:',
    opts: [
      { k: 'madoka', t: 'Trò chuyện cùng gia đình hoặc đi dạo nhẹ nhàng với bạn thân.' },
      { k: 'homura', t: 'Ở một mình trong phòng, nghe nhạc và đọc sách/lướt web.' },
      { k: 'mami', t: 'Pha một tách trà nóng, ăn bánh ngọt thật thư thái.' },
      { k: 'sayaka', t: 'Nghe nhạc sôi động hoặc đi chơi ngoài trời cùng nhóm bạn.' },
      { k: 'kyoko', t: 'Đi ăn món mình thích và tự do lang thang không ai quản.' }
    ]
  },
  {
    q: 'Điều gì khiến bạn dễ mất bình tĩnh hoặc buồn nhất?',
    opts: [
      { k: 'madoka', t: 'Nhìn thấy người thân thiết với mình phải chịu tổn thương.' },
      { k: 'homura', t: 'Mọi nỗ lực âm thầm của mình đều đổ sông đổ bể.' },
      { k: 'mami', t: 'Cảm giác bị bỏ rơi hoặc không ai thật sự hiểu mình.' },
      { k: 'sayaka', t: 'Bị phản bội hoặc chứng kiến chuyện bất công ngay trước mắt.' },
      { k: 'kyoko', t: 'Sự giả tạo, lên mặt dạy đời hoặc lãng phí đồ ăn/công sức.' }
    ]
  },
  {
    q: 'Nếu phát hiện một người bạn đang giấu chuyện buồn, bạn sẽ:',
    opts: [
      { k: 'madoka', t: 'Nhẹ nhàng ở bên cạnh hỏi han để họ thấy an tâm.' },
      { k: 'homura', t: 'Không ép họ nói, nhưng âm thầm giải quyết vấn đề giúp họ từ xa.' },
      { k: 'mami', t: 'Mời họ đi uống trà/ăn uống rồi khéo léo cho lời khuyên.' },
      { k: 'sayaka', t: 'Hỏi thẳng mặt và sẵn sàng đứng ra bảo vệ họ ngay.' },
      { k: 'kyoko', t: 'Đưa cho họ đồ ăn ngon rồi bảo: "Kể đi nếu thấy muốn".' }
    ]
  },
  {
    q: 'Màu sắc nào bạn hay chọn nhất khi phối đồ hoặc chỉnh theme?',
    opts: [
      { k: 'madoka', t: 'Hồng phấn / Trắng sáng' },
      { k: 'homura', t: 'Tím đậm / Đen' },
      { k: 'mami', t: 'Vàng ấm / Nâu kem' },
      { k: 'sayaka', t: 'Xanh dương / Xanh ngọc' },
      { k: 'kyoko', t: 'Đỏ thẫm / Đỏ rượu' }
    ]
  },
  {
    q: 'Phong cách chơi game của bạn thường là:',
    opts: [
      { k: 'madoka', t: 'Support / Healer hoặc DPS tầm xa an toàn.' },
      { k: 'homura', t: 'Sát thủ / Debuffer / Kiểm soát nhịp trận đấu.' },
      { k: 'mami', t: 'Khống chế diện rộng, combo đẹp mắt và đúng timing.' },
      { k: 'sayaka', t: 'Đấu sĩ / Tanker lao thẳng lên tuyến đầu.' },
      { k: 'kyoko', t: 'Burst damage cao, đánh nhanh thắng nhanh.' }
    ]
  },
  {
    q: 'Bạn nghĩ sao về câu nói "Cho đi mà không cần nhận lại"?',
    opts: [
      { k: 'madoka', t: 'Mình tin điều đó, chỉ cần người khác vui là đủ.' },
      { k: 'homura', t: 'Chỉ áp dụng với đúng 1–2 người thật sự quan trọng.' },
      { k: 'mami', t: 'Nghe đẹp nhưng đôi khi người cho đi cũng rất cần được quan tâm.' },
      { k: 'sayaka', t: 'Lúc đầu mình sẽ nghĩ vậy, nhưng nếu bị vô tâm quá thì sẽ rất đau.' },
      { k: 'kyoko', t: 'Không thực tế, làm gì cũng phải tự bảo vệ lợi ích của mình trước.' }
    ]
  },
  {
    q: 'Khi bị người khác hiểu lầm, bạn sẽ phản ứng ra sao?',
    opts: [
      { k: 'madoka', t: 'Buồn một chút nhưng vẫn cố giải thích nhẹ nhàng.' },
      { k: 'homura', t: 'Kệ đi, không cần tốn thời gian thanh minh.' },
      { k: 'mami', t: 'Cố gắng cư xử thật lịch sự để không làm mất hình tượng.' },
      { k: 'sayaka', t: 'Phản bác ngay lập tức vì không chịu được sự oan ức.' },
      { k: 'kyoko', t: 'Cười nhạt bỏ qua, ai hiểu được thì hiểu.' }
    ]
  },
  {
    q: 'Trong cuộc sống, điều bạn coi trọng nhất là:',
    opts: [
      { k: 'madoka', t: 'Sự đồng cảm và kết nối giữa người với người.' },
      { k: 'homura', t: 'Sự kiên trì và lời hứa đã đặt ra.' },
      { k: 'mami', t: 'Sự tôn trọng, phẩm giá và bình yên.' },
      { k: 'sayaka', t: 'Lẽ phải và tình bạn chân thành.' },
      { k: 'kyoko', t: 'Sự tự do và tính thực tế.' }
    ]
  },
  {
    q: 'Khi bước vào một kết giới Phù thủy mới tinh, bạn sẽ:',
    opts: [
      { k: 'madoka', t: 'Quan sát cẩn thận và tìm cách bảo vệ đồng đội đi cùng.' },
      { k: 'homura', t: 'Tính sẵn đường lui và chuẩn bị vũ khí trước khi bước vào.' },
      { k: 'mami', t: 'Hóa thân gọn gàng và tiến vào với phong thái tự tin.' },
      { k: 'sayaka', t: 'Xông vào tìm mục tiêu ngay không chần chừ.' },
      { k: 'kyoko', t: 'Kiểm tra xem có Grief Seed xịn không rồi mới tính tiếp.' }
    ]
  },
  {
    q: 'Thứ nào mô tả đúng nhất điểm yếu của bạn?',
    opts: [
      { k: 'madoka', t: 'Đôi khi thiếu tự tin vào chính bản thân mình.' },
      { k: 'homura', t: 'Quá khép kín và tự ôm mọi gánh nặng một mình.' },
      { k: 'mami', t: 'Dễ sụp đổ khi áp lực vượt quá sức chịu đựng.' },
      { k: 'sayaka', t: 'Hành động nóng vội theo cảm xúc nhất thời.' },
      { k: 'kyoko', t: 'Cứng đầu và khó mở lòng tin tưởng người khác.' }
    ]
  },
  {
    q: 'Nếu được chọn một món ăn ăn ngay lúc này:',
    opts: [
      { k: 'madoka', t: 'Bánh ngọt dễ thương hoặc đồ uống dâu.' },
      { k: 'homura', t: 'Cà phê đen / đồ uống ít ngọt gọn lẹ.' },
      { k: 'mami', t: 'Trà chiều kèm bánh quy bơ thơm lừng.' },
      { k: 'sayaka', t: 'Mì ramen nóng hổi hoặc đồ ăn nhanh.' },
      { k: 'kyoko', t: 'Táo, snack hoặc đồ ăn vặt cầm tay.' }
    ]
  },
  {
    q: 'Bạn có thường xuyên giữ bí mật cho riêng mình không?',
    opts: [
      { k: 'madoka', t: 'Không lắm, mình thích tâm sự với người tin tưởng.' },
      { k: 'homura', t: 'Rất thường xuyên, gần như không bao giờ kể hết.' },
      { k: 'mami', t: 'Có, đặc biệt là những chuyện yếu lòng của bản thân.' },
      { k: 'sayaka', t: 'Khó giấu lắm, có chuyện gì là hiện hết lên mặt.' },
      { k: 'kyoko', t: 'Chuyện quá khứ của mình thì chẳng liên quan tới ai.' }
    ]
  },
  {
    q: 'Nếu có cỗ máy thời gian, bạn sẽ làm gì?',
    opts: [
      { k: 'madoka', t: 'Không dùng đâu, vì hiện tại mới là thứ quý giá nhất.' },
      { k: 'homura', t: 'Dùng ngay lập tức để quay lại thay đổi kết cục.' },
      { k: 'mami', t: 'Quay lại một ngày bình yên hạnh phúc nhất để sống lại lần nữa.' },
      { k: 'sayaka', t: 'Quay lại lúc mình đưa ra quyết định sai để chọn lại.' },
      { k: 'kyoko', t: 'Chẳng muốn quay lại quá khứ, cứ sống cho hôm nay thôi.' }
    ]
  },
  {
    q: 'Khi nghe một bản nhạc OST, điều gì chạm tới bạn nhất?',
    opts: [
      { k: 'madoka', t: 'Giai điệu trong trẻo, ấm áp và đầy hy vọng.' },
      { k: 'homura', t: 'Nhạc trầm buồn, da diết, có tiếng đồng hồ hoặc piano.' },
      { k: 'mami', t: 'Nhạc cổ điển sang trọng, hào hùng và chỉn chu.' },
      { k: 'sayaka', t: 'Nhạc violin / rock giàu cảm xúc và bùng nổ.' },
      { k: 'kyoko', t: 'Nhạc mạnh mẽ, dứt khoát và nhịp nhanh.' }
    ]
  },
  {
    q: 'Thái độ của bạn với các quy tắc và luật lệ:',
    opts: [
      { k: 'madoka', t: 'Tôn trọng quy tắc nếu nó giúp mọi người an toàn.' },
      { k: 'homura', t: 'Sẵn sàng phá luật nếu điều đó đạt được mục tiêu quan trọng nhất.' },
      { k: 'mami', t: 'Rất coi trọng kỷ luật và làm đúng chuẩn mực.' },
      { k: 'sayaka', t: 'Tuân theo lương tâm hơn là quy tắc cứng nhắc.' },
      { k: 'kyoko', t: 'Luật lệ do mình tự đặt ra cho bản thân.' }
    ]
  },
  {
    q: 'Khi một dự án nhóm bị trễ deadline, bạn sẽ:',
    opts: [
      { k: 'madoka', t: 'Động viên mọi người bình tĩnh và chia lại việc hợp lý.' },
      { k: 'homura', t: 'Tự thức đêm làm luôn phần còn thiếu cho xong.' },
      { k: 'mami', t: 'Đứng ra điều phối từng người để chốt kịp giờ.' },
      { k: 'sayaka', t: 'Hơi bực nhưng vẫn cày hết sức cùng cả nhóm.' },
      { k: 'kyoko', t: 'Làm xong thật nhanh phần của mình rồi giục mấy đứa kia.' }
    ]
  },
  {
    q: 'Nếu gặp Kyubey ngoài đường, phản ứng đầu tiên của bạn là:',
    opts: [
      { k: 'madoka', t: 'Thấy nó dễ thương và tò mò nghe nó nói.' },
      { k: 'homura', t: 'Cảnh giác ngay lập tức và tránh xa (hoặc đuổi đi).' },
      { k: 'mami', t: 'Giữ khoảng cách lịch sự và hỏi rõ mục đích của nó.' },
      { k: 'sayaka', t: 'Hỏi dồn dập xem nó là sinh vật gì mà biết nói.' },
      { k: 'kyoko', t: 'Lơ đẹp đi nếu nó không mang lại lợi ích gì.' }
    ]
  },
  {
    q: 'Điều gì mô tả đúng nhất phong cách làm việc của bạn?',
    opts: [
      { k: 'madoka', t: 'Cẩn thận, chu đáo và quan tâm tới cảm nhận của mọi người.' },
      { k: 'homura', t: 'Tập trung cao độ, im lặng và cực kỳ chính xác.' },
      { k: 'mami', t: 'Bài bản, gọn gàng và có tính thẩm mỹ cao.' },
      { k: 'sayaka', t: 'Năng nổ, nhiệt tình và thích làm việc theo cảm hứng.' },
      { k: 'kyoko', t: 'Nhanh gọn, tối giản và hiệu quả là trên hết.' }
    ]
  },
  {
    q: 'Bạn thích kết thúc của một câu chuyện như thế nào?',
    opts: [
      { k: 'madoka', t: 'Mọi người đều được cứu rỗi và tìm thấy bình yên.' },
      { k: 'homura', t: 'Dù phải trả giá đắt, người quan trọng nhất vẫn an toàn.' },
      { k: 'mami', t: 'Một cái kết đẹp, sâu lắng và để lại nhiều dư âm.' },
      { k: 'sayaka', t: 'Công lý được thực thi, cái thiện chiến thắng.' },
      { k: 'kyoko', t: 'Thực tế, không sến súa và mở ra tự do mới.' }
    ]
  },
  {
    q: 'Câu nói nào giống suy nghĩ của bạn nhất?',
    opts: [
      { k: 'madoka', t: '"Nếu có thể mang lại hy vọng cho ai đó, mình sẽ không hối hận."' },
      { k: 'homura', t: '"Dù có phải lặp lại bao nhiêu lần, mình vẫn sẽ bảo vệ điều đó."' },
      { k: 'mami', t: '"Chỉ cần không còn một mình, chẳng có gì đáng sợ nữa."' },
      { k: 'sayaka', t: '"Điều kỳ diệu là có thật, và mình sẽ không quay đầu lại."' },
      { k: 'kyoko', t: '"Đừng chiến đấu vì kẻ khác, hãy sống cho chính mình trước đi."' }
    ]
  },
  {
    q: 'Cuối cùng: Nếu Soul Gem của bạn sáng rực ngay lúc này, bạn muốn nó dùng để làm gì?',
    opts: [
      { k: 'madoka', t: 'Xua tan bóng tối và chữa lành mọi vết thương.' },
      { k: 'homura', t: 'Ngưng đọng thời gian để có thêm cơ hội.' },
      { k: 'mami', t: 'Tạo nên một màn trình diễn phép thuật hoàn hảo.' },
      { k: 'sayaka', t: 'Bảo vệ người mình trân trọng dù phải đánh đổi tất cả.' },
      { k: 'kyoko', t: 'Phá vỡ mọi rào cản đang kìm hãm bản thân.' }
    ]
  }
];

let currentQIndex = 0;
let quizAnswers = new Array(quizQuestions.length).fill(null);

const quizCounter = document.getElementById('quizCounter');
const quizProgressBar = document.getElementById('quizProgressBar');
const quizQuestionText = document.getElementById('quizQuestionText');
const quizOptions = document.getElementById('quizOptions');
const quizPrevBtn = document.getElementById('quizPrevBtn');
const quizRestartBtn = document.getElementById('quizRestartBtn');
const quizCard = document.getElementById('quizCard');
const quizResult = document.getElementById('quizResult');

function renderQuizQuestion() {
  const total = quizQuestions.length;
  const item = quizQuestions[currentQIndex];

  quizCounter.textContent = `Câu ${currentQIndex + 1} / ${total}`;
  quizProgressBar.style.width = `${((currentQIndex) / total) * 100}%`;
  quizQuestionText.textContent = item.q;
  quizPrevBtn.disabled = currentQIndex === 0;

  quizOptions.innerHTML = '';
  item.opts.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    if (quizAnswers[currentQIndex] === opt.k) btn.classList.add('selected');
    btn.textContent = opt.t;
    btn.addEventListener('click', () => {
      quizAnswers[currentQIndex] = opt.k;
      playTone(540 + (currentQIndex * 8), 0.05, 'triangle', 0.05);

      if (currentQIndex < total - 1) {
        currentQIndex++;
        renderQuizQuestion();
      } else {
        showQuizResult();
      }
    });
    quizOptions.appendChild(btn);
  });
}

function showQuizResult() {
  const total = quizQuestions.length;
  quizProgressBar.style.width = '100%';
  quizCounter.textContent = `Hoàn thành ${total} / ${total}`;
  quizCard.style.display = 'none';
  quizResult.style.display = 'block';

  const counts = { madoka: 0, homura: 0, mami: 0, sayaka: 0, kyoko: 0 };
  quizAnswers.forEach(ans => {
    if (ans && counts[ans] !== undefined) counts[ans]++;
  });

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const winnerKey = sorted[0][0];
  const winner = quizProfiles[winnerKey];
  const winnerPct = Math.round((sorted[0][1] / total) * 100);

  const breakdownHtml = sorted.map(([key, count]) => {
    const p = quizProfiles[key];
    const pct = Math.round((count / total) * 100);
    return `
      <div class="score-row">
        <span>${p.name.split(' ')[0]}</span>
        <div class="score-bar-bg">
          <div class="score-bar-fill" style="width:${pct}%; background:${p.color};"></div>
        </div>
        <strong style="text-align:right;">${pct}%</strong>
      </div>
    `;
  }).join('');

  quizResult.innerHTML = `
    <div class="result-banner" style="border-left-color:${winner.color};">
      <img src="images/${winnerKey}.jpg" alt="${winner.name}" class="result-avatar" style="border-color:${winner.color};" onerror="this.style.display='none';" />
      <div>
        <small>✦ Kết quả khế ước (${winnerPct}% tương đồng)</small>
        <h3 style="color:${winner.color};">${winner.name} — ${winner.title}</h3>
      </div>
    </div>
    <p>• <strong>Vũ khí:</strong> ${winner.weapon}</p>
    <p>• <strong>Phù thủy tương ứng:</strong> ${winner.witch}</p>
    <p>• ${winner.desc}</p>

    <hr class="divider" />
    <strong>Phân tích mức độ tương đồng:</strong>
    <div class="score-breakdown">${breakdownHtml}</div>

    <div class="result-actions">
      <button id="applyQuizThemeBtn">Đổi sang giao diện ${winner.name.split(' ')[0]}</button>
      <button id="retakeQuizBtn">↻ Làm lại bài trắc nghiệm</button>
    </div>
  `;

  playTone(660, 0.14, 'sine', 0.08);
  setTimeout(() => playTone(880, 0.22, 'sine', 0.06), 110);
  updateSoulGem(10);

  document.getElementById('applyQuizThemeBtn').addEventListener('click', () => {
    applyTheme(winnerKey);
    playTone(580, 0.08, 'triangle', 0.06);
  });

  document.getElementById('retakeQuizBtn').addEventListener('click', restartQuiz);
}

function restartQuiz() {
  currentQIndex = 0;
  quizAnswers = new Array(quizQuestions.length).fill(null);
  quizResult.style.display = 'none';
  quizCard.style.display = 'block';
  renderQuizQuestion();
}

quizPrevBtn.addEventListener('click', () => {
  if (currentQIndex > 0) {
    currentQIndex--;
    renderQuizQuestion();
  }
});

quizRestartBtn.addEventListener('click', restartQuiz);

renderQuizQuestion();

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
// 8. DRAGGABLE & RESIZABLE SPOTIFY MINI WINDOW
// =====================================================
const spotifyDock = document.getElementById('spotifyDock');
const spotifyBar = document.getElementById('spotifyBar');
const toggleSpotifyBtn = document.getElementById('toggleSpotifyBtn');
const spotifyResizeHandle = document.getElementById('spotifyResizeHandle');

const savedSpotifySize = JSON.parse(localStorage.getItem('spotify_size'));
if (savedSpotifySize) {
  spotifyDock.style.width = `${Math.max(250, Math.min(savedSpotifySize.width, window.innerWidth * 0.92))}px`;
  spotifyDock.style.height = `${Math.max(120, Math.min(savedSpotifySize.height, window.innerHeight * 0.82))}px`;
}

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

let isResizing = false;
let rStartX = 0;
let rStartY = 0;
let initialWidth = 0;
let initialHeight = 0;

spotifyResizeHandle.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  isResizing = true;
  spotifyDock.classList.add('resizing');
  spotifyResizeHandle.setPointerCapture(e.pointerId);

  const rect = spotifyDock.getBoundingClientRect();
  initialWidth = rect.width;
  initialHeight = rect.height;
  rStartX = e.clientX;
  rStartY = e.clientY;

  spotifyDock.style.left = `${rect.left}px`;
  spotifyDock.style.top = `${rect.top}px`;
  spotifyDock.style.right = 'auto';
  spotifyDock.style.bottom = 'auto';
});

spotifyResizeHandle.addEventListener('pointermove', (e) => {
  if (!isResizing) return;

  const dw = e.clientX - rStartX;
  const dh = e.clientY - rStartY;

  const maxW = window.innerWidth * 0.92;
  const maxH = window.innerHeight * 0.82;

  const newW = Math.max(250, Math.min(initialWidth + dw, maxW));
  const newH = Math.max(120, Math.min(initialHeight + dh, maxH));

  spotifyDock.style.width = `${newW}px`;
  spotifyDock.style.height = `${newH}px`;
});

const stopResize = (e) => {
  if (!isResizing) return;
  isResizing = false;
  spotifyDock.classList.remove('resizing');
  if (spotifyResizeHandle.hasPointerCapture(e.pointerId)) {
    spotifyResizeHandle.releasePointerCapture(e.pointerId);
  }

  localStorage.setItem('spotify_size', JSON.stringify({
    width: spotifyDock.offsetWidth,
    height: spotifyDock.offsetHeight
  }));
};

spotifyResizeHandle.addEventListener('pointerup', stopResize);
spotifyResizeHandle.addEventListener('pointercancel', stopResize);

// =====================================================
// 9. NÚT RESET DỮ LIỆU
// =====================================================
document.getElementById('resetAllBtn')?.addEventListener('click', () => {
  if (!confirm('Xóa toàn bộ màu giao diện, trạng thái Soul Gem và vị trí/kích thước hộp Spotify về mặc định?')) return;
  localStorage.removeItem('madoka_corruption');
  localStorage.removeItem('madoka_theme');
  localStorage.removeItem('spotify_pos');
  localStorage.removeItem('spotify_size');
  localStorage.removeItem('spotify_minimized');
  location.reload();
});
