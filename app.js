let corruption = 0;

const handbookData = {
  madoka: {
    name: 'Madoka Kaname (鹿目・まどか)',
    role: 'Điều ước: "Xóa bỏ mọi Phù thủy trước khi chúng được sinh ra..."',
    age: '14 tuổi (Học sinh lớp 8)',
    school: 'Trường Trung học Mitakihara',
    soulGem: 'Hồng phấn — Hình giọt nước (vòng cổ/ngực)',
    personality: 'Hiền lành, tốt bụng, nhạy cảm và luôn đặt hạnh phúc của người khác lên trên bản thân. Dù đôi lúc tự ti và do dự, cô sở hữu ý chí và lòng trắc ẩn phi thường.',
    variants: [
      'Dạng Ma Pháp Thiếu Nữ: Váy hồng bồng bềnh xếp tầng viền ren trắng, vũ khí là cung hoa anh đào.',
      'Ultimate Madoka (Madokami): Quy luật của Vòng lặp (Law of Cycles), mang đôi cánh ánh sáng và quyền năng tái lập vũ trụ.'
    ],
    combat: 'Chuyên tấn công tầm xa bằng cung tên ánh sáng. Sức mạnh tiềm ẩn tăng vọt theo mỗi vòng lặp thời gian mà Homura quay lại.',
    relations: [
      'Homura Akemi: Người bạn quan trọng nhất luôn chiến đấu xuyên thời gian để bảo vệ cô.',
      'Sayaka Miki: Bạn thân từ thuở nhỏ.',
      'Mami Tomoe: Đàn chị hướng dẫn cô bước vào thế giới Ma Pháp Thiếu Nữ.',
      'Kyoko Sakura: Đồng đội sát cánh ở giai đoạn sau.'
    ]
  },
  homura: {
    name: 'Homura Akemi (暁美・ほむら)',
    role: 'Điều ước: "Gặp lại Kaname-san và lần này trở thành người bảo vệ cô ấy"',
    age: '14 tuổi (Lặp vô số vòng thời gian)',
    school: 'Trường Trung học Mitakihara',
    soulGem: 'Tím thẫm — Nằm ở mu bàn tay trái',
    personality: 'Trầm tĩnh, lạnh lùng, thực tế và mang vẻ ngoài khó gần. Đằng sau lớp mặt nạ cứng rắn ấy là tình cảm và sự ám ảnh sâu sắc dành cho Madoka.',
    variants: [
      'Moemura (Bản gốc): Đeo kính, tóc tết bím, nhút nhát và dùng bom ống tự chế.',
      'Cool Homura: Đôi mắt sắc lạnh, sử dụng khiên ngưng đọng thời gian và kho vũ khí quân sự hiện đại.',
      'Akuma Homura (Homucifer): Dạng Ác Quỷ tách rời phần người của Madoka khỏi Law of Cycles.'
    ],
    combat: 'Điều khiển và ngưng đọng thời gian nhờ chiếc khiên trên tay trái; chiến đấu bằng súng trường, lựu đạn, RPG và chất nổ dự trữ bên trong không gian khiên.',
    relations: [
      'Madoka Kaname: Mục tiêu sống duy nhất và lý do cho toàn bộ vòng lặp thời gian.',
      'Sayaka Miki, Mami Tomoe, Kyoko Sakura: Giữ khoảng cách ở đầu mạch truyện nhưng dần hợp tác chặt chẽ ở các timeline sau.'
    ]
  },
  mami: {
    name: 'Mami Tomoe (巴・マミ)',
    role: 'Điều ước: "Gắn kết với sự sống" (sau tai nạn giao thông cùng gia đình)',
    age: '15 tuổi (Học sinh lớp 9)',
    school: 'Trường Trung học Mitakihara',
    soulGem: 'Vàng rực — Nằm ở kẹp tóc hình hoa bên phải',
    personality: 'Chín chắn, thanh lịch, thích uống trà chiều và luôn cố giữ vẻ điềm tĩnh của một đàn chị mẫu mực. Thực tế cô lại rất cô đơn và dễ sụp đổ khi biết sự thật tàn khốc về Soul Gem.',
    variants: [
      'Dạng Ma Pháp Thiếu Nữ: Trang phục mang phong cách cổ điển phương Tây với mũ nồi và ruy-băng vàng.',
      'Holy Mami (Magia Record): Biến thể được truyền sức mạnh Uwasa.'
    ],
    combat: 'Triệu hồi vô số khẩu súng hỏa mai cổ (flintlock) và ruy-băng vàng để trói giữ đối thủ. Tuyệt chiêu nổi tiếng nhất là Tiro Finale.',
    relations: [
      'Madoka Kaname & Sayaka Miki: Đàn chị tận tâm dẫn dắt hai người trong giai đoạn đầu.',
      'Nagisa Momoe (Bebe): Sống chung và chăm sóc như em gái trong Rebellion.',
      'Kyoko Sakura: Từng là đồng đội thân thiết trước khi bất đồng quan điểm.',
      'Homura Akemi: Cảnh giác và từng giao chiến trực diện với nhau.'
    ]
  },
  sayaka: {
    name: 'Sayaka Miki (美樹・さやか)',
    role: 'Điều ước: "Chữa lành đôi tay cho Kyosuke Kamijou"',
    age: '14 tuổi (Học sinh lớp 8)',
    school: 'Trường Trung học Mitakihara',
    soulGem: 'Xanh dương — Nằm ở vùng bụng/đai lưng',
    personality: 'Năng động, bộc trực, giàu tinh thần công lý và hết lòng vì bạn bè. Tuy nhiên sự lý tưởng hóa quá mức khiến cô dễ rơi vào tuyệt vọng khi thực tế phũ phàng.',
    variants: [
      'Dạng Ma Pháp Thiếu Nữ: Áo choàng trắng viền xanh dương, chiến đấu bằng thanh kiếm mảnh.',
      'Sứ giả Law of Cycles (Rebellion): Tự do điều khiển sức mạnh Phù thủy Oktavia von Seckendorff.'
    ],
    combat: 'Sở hữu tốc độ hồi phục cơ thể cực nhanh nhờ điều ước chữa lành; tấn công cận chiến linh hoạt bằng nhiều thanh kiếm tạo ra liên tục.',
    relations: [
      'Madoka Kaname: Bạn thân nhất.',
      'Kyoko Sakura: Từ đối đầu gay gắt trở thành đồng đội cực kỳ ăn ý và thấu hiểu.',
      'Homura Akemi: Ban đầu nghi ngờ và bất hòa, sau này đồng hành cùng nhóm Madoka.',
      'Mami Tomoe: Tôn trọng như đàn chị.'
    ]
  },
  kyoko: {
    name: 'Kyoko Sakura (佐倉・杏子)',
    role: 'Điều ước: "Mọi người sẽ lắng nghe những lời cha cô rao giảng"',
    age: '14–15 tuổi',
    school: 'Không rõ (Đến từ Kazamino)',
    soulGem: 'Đỏ thẫm — Nằm ở ngực trước',
    personality: 'Bộc trực, hơi cộc cằn, luôn ăn vặt và tỏ ra thực dụng, chỉ sống cho bản thân. Thực chất cô có trái tim ấm áp và từng trải qua nỗi đau mất mát gia đình sâu sắc.',
    variants: [
      'Dạng Ma Pháp Thiếu Nữ: Váy đỏ dài, tóc đuôi ngựa cao, vũ khí là cây giáo đa khớp.',
      'Doppel Ophelia: Hình thái giải phóng sức mạnh Phù thủy trong Magia Record.'
    ],
    combat: 'Chiến đấu tầm trung bằng cây giáo có thể tách rời thành nhiều đoạn xích sắc bén, kèm ảo ảnh phân thân (Rosso Fantasma).',
    relations: [
      'Sayaka Miki: Người khiến cô thay đổi cách sống và sẵn sàng hy sinh cùng.',
      'Mami Tomoe: Từng là đàn chị/đồng đội cũ trước khi tách ra.',
      'Homura Akemi: Hợp tác hiệu quả vì mục tiêu chung.',
      'Madoka Kaname: Quan tâm và bảo vệ trong những trận chiến lớn.'
    ]
  },
  nagisa: {
    name: 'Nagisa Momoe (百江・なぎさ)',
    role: 'Điều ước: "Ăn một miếng bánh phô mai cùng mẹ lần cuối" (bản Rebellion / Movie 3)',
    age: 'Khoảng 9–10 tuổi (Học sinh tiểu học)',
    school: 'Không rõ (Chủ yếu ở cùng Mami Tomoe)',
    soulGem: 'Trắng / Vàng kem — Nằm ở ngực (bản gốc) hoặc ẩn dưới lớp áo',
    personality: 'Thường ngày trẻ con, lém lỉnh, vui vẻ, hay pha trò nhưng thực ra lại rất tinh tế và sâu sắc hơn vẻ ngoài; cách nói chuyện khá lưu loát, trịnh trọng. Khi ở dạng Bebe lại càng năng động, thích nhảy nhót và dễ hoảng loạn khi nghĩ đến chuyện bị biến thành phô mai. Ở cả hai dạng đều giàu năng lượng, nói nhiều và đôi khi hơi đãng trí, ngơ ngác.',
    variants: [
      'Thường phục (Walpurgisnacht Rising): Tóc giữ 2 chùm nhỏ, nửa dưới buộc 2 đuôi ngựa lớn bằng dây hạt. Mặc váy mini hai dây (kiểu yếm) có chấm bi phía dưới, thắt nơ ở eo, khoác ngoài áo sơ mi trắng tay dài, đi quần tất nâu ngang gối và giày đỏ trơn.',
      'Dạng Ma Pháp Thiếu Nữ (Walpurgisnacht Rising): Bỏ 2 chùm nhỏ, chia tóc thành 4 đuôi ngựa (2 chùm sau dài buộc 1 dây, 2 chùm trước dạng bong bóng chia 4 đoạn với 3 dây buộc và 1 chiếc nơ ở giữa). Mũ bỏ tua rua/quả bông; áo choàng ngắn bớt phía sau và có hàng cúc trước ngực; váy cam 2 lớp có 1 sọc nâu mảnh và bèo trắng; tất dài có 2 nơ trắng nhỏ mỗi bên, đi bốt nâu cổ thấp viền lông.'
    ],
    combat: 'Sau khi gia nhập Quy luật của Vòng lặp (Law of Cycles), Nagisa có thể tự do chuyển đổi giữa dạng Phù thủy và dạng con người. Cô sử dụng kèn trumpet để bắn ra các bong bóng cực mạnh, đủ sức làm nứt cả Kết giới (Labyrinth) của Phù thủy, đồng thời có thể triệu hồi hai thuộc hạ (Familiars) là Pyotr và Polina. Bản thân chiếc kèn trumpet cũng mang ý nghĩa giúp Nagisa trở nên "quyết đoán và tham lam hơn", xuất phát từ sự hối hận khi trước đây cô chỉ ước một miếng bánh phô mai duy nhất.',
    relations: [
      'Mami Tomoe: Sống chung và được Mami chăm sóc như em gái; thường đi cùng nhau trong cả sinh hoạt lẫn chiến đấu.',
      'Madoka Kaname (Ultimate Madoka): Được Madoka giải thoát khỏi số phận Phù thủy và làm sứ giả hỗ trợ trong Rebellion.',
      'Sayaka Miki: Cùng đóng vai trò trợ thủ cho Madoka trong thế giới Labyrinth của Homura.'
    ]
  },
  selema: {
    name: 'Selema Terez (セルマ・テレーゼ)',
    role: 'Điều ước: "..."',
    age: '',
    school: '',
    soulGem: '',
    personality: '',
    variants: [],
    combat: '',
    relations: ['Không có dữ liệu cụ thể']
  },
  chouka: {
    name: 'Shi Chouka / Zi Ding Xiang (紫・丁香 / し・ちょうか)',
    role: 'Điều ước: "..."',
    age: '',
    school: '',
    soulGem: '',
    personality: '',
    variants: [],
    combat: '',
    relations: ['Không có dữ liệu cụ thể']
  },
  wasu: {
    name: 'Wasu / Marguerite (ワス / マルグリート)',
    role: 'Điều ước: "..."',
    age: '',
    school: '',
    soulGem: '',
    personality: '',
    variants: [],
    combat: '',
    relations: ['Không có dữ liệu cụ thể']
  },
  kyubey: {
    name: 'Kyubey (キュゥべえ)',
    role: 'Incubator',
    age: '',
    school: '',
    soulGem: '',
    personality: '',
    variants: [],
    combat: '',
    relations: ['Không có dữ liệu cụ thể']
  }
};

const witchHandbookData = {
  madoka: {
    name: 'Kriemhild Gretchen',
    role: 'Phù thủy của Cứu Rỗi (Witch of Salvation)',
    nature: 'Cứu rỗi nhân loại bằng cách nuốt chửng mọi đau khổ và sự sống trên hành tinh.',
    danger: 'Cấp độ Thảm họa Toàn cầu (có thể phá hủy Trái Đất chỉ trong 10 ngày).',
    cause: 'Tuyệt vọng tích tụ qua vô số vòng lặp thời gian của Homura.',
    power: 'Kết giới bao phủ toàn bộ địa cầu, hấp thụ mọi nỗi buồn và sự tồn tại.',
    defeat: ['Không thể bị đánh bại bằng lực lượng Ma Pháp Thiếu Nữ thông thường.']
  },
  homura: {
    name: 'Homulilly',
    role: 'Phù thủy của Hồ Đồ (Nutcracker Witch)',
    nature: 'Tự dày vò và trừng phạt bản thân trong vòng lặp vô tận của ký ức.',
    danger: 'Rất cao — giam giữ toàn bộ thành phố Mitakihara giả lập.',
    cause: 'Sự bất lực và mong muốn bảo vệ Madoka vượt quá giới hạn của Soul Gem.',
    power: 'Triệu hồi hàng loạt thuộc hạ (Clara Dolls) và kiểm soát toàn bộ Labyrinth nội tại.',
    defeat: ['Phá vỡ phong ấn từ bên ngoài nhờ sự phối hợp của Holy Quintet.']
  },
  mami: {
    name: 'Candeloro',
    role: 'Phù thủy của Mời Chào (Dress-up Witch)',
    nature: 'Mơ ước giữ lại những người bạn mãi mãi bên cạnh mình trong buổi tiệc trà.',
    danger: 'Cao đối với những ai bị mắc kẹt trong kết giới tiệc trà.',
    cause: 'Nỗi cô đơn sâu sắc và sợ bị bỏ lại một mình.',
    power: 'Ruy-băng vàng và búp bê thuộc hạ trói giữ mục tiêu.',
    defeat: ['Tấn công trực diện vào cơ thể chính bên trong nhà hát tiệc trà.']
  },
  sayaka: {
    name: 'Oktavia von Seckendorff',
    role: 'Phù thủy của Nàng Tiên Cá (Mermaid Witch)',
    nature: 'Đắm chìm trong nỗi nhớ về âm nhạc và tình yêu không được đáp lại.',
    danger: 'Cao — phòng thủ tốt và tấn công mạnh bằng thanh kiếm khổng lồ.',
    cause: 'Sụp đổ tinh thần vì không thể bảo vệ điều mình tin tưởng.',
    power: 'Tạo ra vô số bánh xe, nốt nhạc và kiếm khổng lồ tấn công trên sân khấu hòa nhạc.',
    defeat: ['Kết hợp sức mạnh tầm xa và đột kích thẳng vào lõi.']
  },
  kyoko: {
    name: 'Ophelia',
    role: 'Phù thủy của Võ Sĩ Đạo (Martial Witch)',
    nature: 'Liên tục lang thang tìm kiếm thứ gì đó đã mất trong ảo ảnh sương mù.',
    danger: 'Cao — tốc độ di chuyển và tấn công tầm trung rất nhanh.',
    cause: 'Tuyệt vọng vì sự mất mát của quá khứ và cảm giác trống rỗng.',
    power: 'Sử dụng giáo dài và ảo ảnh sương mù đánh lừa đối thủ.',
    defeat: ['Gây choáng và phản đòn vào khoảng hở sau đòn lao.']
  },
  nagisa: {
    name: 'Charlotte / Bebe',
    role: 'Phù thủy của Đồ Ngọt (Dessert Witch)',
    nature: 'Khao khát mãnh liệt mọi thứ ngọt ngào và phô mai, mang bản chất cố chấp trẻ con.',
    danger: 'Cao — chuyển đổi bất ngờ giữa hai hình thái (Bebe / Charlotte khổng lồ).',
    cause: 'Hối hận vì chỉ ước một miếng bánh phô mai duy nhất thay vì điều ước cho mẹ.',
    power: 'Chuyển đổi giữa Form 1 (búp bê nhỏ dễ thương) và Form 2 (thực thể sâu bướm khổng lồ).',
    defeat: ['Không chủ quan khi thấy hình thái nhỏ đầu tiên; tấn công vào phần lõi bên trong.']
  },
  selema: { name: 'Selema Terez (Witch)', role: 'Phù thủy của ...', nature: '', danger: '', cause: '', power: '', defeat: [] },
  chouka: { name: 'Shi Chouka (Witch)', role: 'Phù thủy của ...', nature: '', danger: '', cause: '', power: '', defeat: [] },
  wasu:   { name: 'Wasu / Marguerite (Witch)', role: 'Phù thủy của ...', nature: '', danger: '', cause: '', power: '', defeat: [] },
  kyubey: { name: 'Kyubey', role: 'Incubator', nature: '', danger: '', cause: '', power: '', defeat: [] }
};

const themeCardMeta = {
  madoka: { normalName: 'Madoka Kaname', normalSub: 'Hồng Tinh Khiết', witchName: 'Kriemhild Gretchen', witchSub: 'Hồng Hủy Diệt' },
  homura: { normalName: 'Homura Akemi', normalSub: 'Tím Bóng Đêm', witchName: 'Homulilly', witchSub: 'Tím Tuyệt Vọng' },
  mami:   { normalName: 'Mami Tomoe', normalSub: 'Vàng Hoàng Kim', witchName: 'Candeloro', witchSub: 'Vàng Cô Độc' },
  sayaka: { normalName: 'Sayaka Miki', normalSub: 'Xanh Hải Lưu', witchName: 'Oktavia', witchSub: 'Xanh U Sầu' },
  kyoko:  { normalName: 'Kyoko Sakura', normalSub: 'Đỏ Nhiệt Huyết', witchName: 'Ophelia', witchSub: 'Đỏ Lang Thang' },
  nagisa: { normalName: 'Nagisa Momoe', normalSub: 'Cam San Hô', witchName: 'Charlotte / Bebe', witchSub: 'Cam Cố Chấp' },
  selema: { normalName: 'Selema Terez', normalSub: 'Vàng Nghệ', witchName: 'Selema Terez', witchSub: 'Vàng Nghệ' },
  chouka: { normalName: 'Zi Ding Xiang', normalSub: 'Xanh Rêu', witchName: 'Zi Ding Xiang', witchSub: 'Xanh Rêu' },
  wasu:   { normalName: 'Wasu / Marguerite', normalSub: 'Tím Hồng – Cam Đào', witchName: 'Wasu / Marguerite', witchSub: 'Tím Hồng – Cam Đào' },
  kyubey: { normalName: 'Kyubey', normalSub: 'Trắng Khế Ước', witchName: 'Kyubey', witchSub: 'Trắng Khế Ước' }
};

function renderHandbook(themeKey) {
  const box = document.getElementById('handbookDetail');
  if (!box) return;

  const isWitchMode = corruption >= 100;

  if (isWitchMode) {
    const w = witchHandbookData[themeKey];
    if (!w) return;

    const isNagisaWitch = themeKey === 'nagisa';
    const witchImgHtml = isNagisaWitch
      ? `
        <div class="witch-flip-wrap" id="nagisaWitchFlip" title="Bấm để chuyển đổi Form 1 / Form 2">
          <img src="images/nagisa-witch-1.webp" alt="Charlotte Form 1" class="hb-full-img" id="nagisaWitchImg" data-form="1" />
          <small class="witch-flip-hint">↻ Bấm vào hình để đổi Form (1 / 2)</small>
        </div>
      `
      : `<img src="images/${themeKey}-witch.webp" alt="Phù thủy ${w.name}" class="hb-full-img" onerror="this.onerror=null; this.src='images/sorry-madoka.webp';" />`;

    box.innerHTML = `
      <div class="hb-header">
        <div class="hb-title-group">
          <img src="images/doppel-${themeKey}.png" alt="${w.name}" class="hb-avatar" onerror="this.style.display='none';" />
          <div><h3>${w.name}</h3><small>${w.role}</small></div>
        </div>
      </div>
      <div class="hb-main-layout">
        <div class="hb-info-left">
          <div class="hb-box"><h4>Bản chất &amp; Mức độ nguy hiểm</h4><p><strong>Bản chất:</strong> ${w.nature}</p><p><strong>Độ nguy hiểm:</strong> ${w.danger}</p></div>
          <div class="hb-box"><h4>Nguyên nhân biến đổi</h4><p>${w.cause}</p></div>
          <div class="hb-box"><h4>Sức mạnh &amp; Kết giới (Labyrinth)</h4><p>${w.power}</p></div>
          <div class="hb-box"><h4>Cách đánh bại</h4><ul>${w.defeat.map(item => `<li>${item}</li>`).join('')}</ul></div>
        </div>
        <div class="hb-char-right">${witchImgHtml}</div>
      </div>
    `;

    const flipWrap = document.getElementById('nagisaWitchFlip');
    if (flipWrap) {
      flipWrap.addEventListener('click', () => {
        const img = document.getElementById('nagisaWitchImg');
        const hint = flipWrap.querySelector('.witch-flip-hint');
        const isForm1 = img.getAttribute('data-form') === '1';

        flipWrap.classList.add('flipping');
        setTimeout(() => {
          img.src = isForm1 ? 'images/nagisa-witch-2.webp' : 'images/nagisa-witch-1.webp';
          img.setAttribute('data-form', isForm1 ? '2' : '1');
          if (hint) {
            hint.textContent = isForm1
              ? '↻ Bấm vào hình để đổi Form (2 / 2)'
              : '↻ Bấm vào hình để đổi Form (1 / 2)';
          }
          flipWrap.classList.remove('flipping');
        }, 150);
      });
    }
    return;
  }

  const d = handbookData[themeKey];
  if (!d) return;

  box.innerHTML = `
    <div class="hb-header">
      <div class="hb-title-group">
        <img src="images/${themeKey}.jpg" alt="${d.name}" class="hb-avatar" onerror="this.style.display='none';" />
        <div><h3>${d.name}</h3><small>${d.role}</small></div>
      </div>
      <img src="images/soulgem-${themeKey}.png" alt="Soul Gem ${themeKey}" class="hb-soulgem-img" title="Soul Gem của ${d.name}" onerror="this.onerror=null; this.src='images/sorry-madoka.webp'; this.title='Chưa có dữ liệu Soul Gem';" />
    </div>
    <div class="hb-main-layout">
      <div class="hb-info-left">
        <div class="hb-box"><h4>Thông tin cơ bản</h4><p>• <strong>Tuổi:</strong> ${d.age}</p><p>• <strong>Trường / Thành phố:</strong> ${d.school}</p><p>• <strong>Soul Gem:</strong> ${d.soulGem}</p></div>
        <div class="hb-box"><h4>Tính cách</h4><p>${d.personality}</p></div>
        <div class="hb-box"><h4>Các biến thể &amp; Hình thái</h4><ul>${d.variants.map(v => `<li>${v}</li>`).join('')}</ul></div>
        <div class="hb-box"><h4>Sức mạnh thực chiến</h4><p>${d.combat}</p></div>
      </div>
      <div class="hb-char-right"><img src="images/full-${themeKey}.webp" alt="Minh họa ${d.name}" class="hb-full-img" onerror="this.onerror=null; this.src='images/sorry-madoka.webp';" /></div>
    </div>
    <div class="hb-box hb-relations"><h4>Mối quan hệ đối với Holy Quintet</h4><ul>${d.relations.map(r => `<li>${r}</li>`).join('')}</ul></div>
  `;
}

function updateThemeCardsMeta() {
  const isWitch = corruption >= 100;
  document.querySelectorAll('.theme-card').forEach(btn => {
    const key = btn.getAttribute('data-theme-pick');
    const meta = themeCardMeta[key];
    if (!meta) return;
    const strong = btn.querySelector('strong');
    const small = btn.querySelector('small');
    const img = btn.querySelector('.theme-avatar');
    if (strong) strong.textContent = isWitch ? meta.witchName : meta.normalName;
    if (small) small.textContent = isWitch ? meta.witchSub : meta.normalSub;
    if (img) {
      img.style.display = 'block';
      img.src = isWitch ? `images/doppel-${key}.png` : `images/${key}.jpg`;
    }
  });
}

function applyTheme(themeKey) {
  document.body.setAttribute('data-theme', themeKey);
  localStorage.setItem('mitakihara_theme', themeKey);
  document.querySelectorAll('.theme-card').forEach(btn => {
    btn.classList.toggle('selected', btn.getAttribute('data-theme-pick') === themeKey);
  });
  renderHandbook(themeKey);
}

function updateSoulGem(delta) {
  corruption = Math.max(0, Math.min(100, corruption + delta));

  const valEl = document.getElementById('corruptionVal');
  const statusEl = document.getElementById('gemStatus');
  const fillEl = document.getElementById('gemFill');

  if (valEl) valEl.textContent = `${corruption}%`;
  if (fillEl) fillEl.style.width = `${corruption}%`;

  if (statusEl) {
    if (corruption >= 100) statusEl.textContent = '(Witch Curse!)';
    else if (corruption >= 60) statusEl.textContent = '(Vẩn đục nặng)';
    else if (corruption >= 30) statusEl.textContent = '(Hơi vẩn đục)';
    else statusEl.textContent = '(Tinh khiết)';
  }

  document.body.classList.toggle('witch-mode', corruption >= 100);
  updateThemeCardsMeta();

  const spotifyNormalUrl = 'https://open.spotify.com/embed/playlist/2YrDFrNBtIQKAYjRc0DCKs?utm_source=generator&theme=0';
  const spotifyWitchUrl  = 'https://open.spotify.com/embed/playlist/5m6YBv06XRGByqt0q2IsIK?utm_source=generator&theme=0';
  const targetSpotifyUrl = corruption >= 100 ? spotifyWitchUrl : spotifyNormalUrl;

  document.querySelectorAll('#spotifyFrame, #spotifyTab iframe').forEach(frame => {
    if (frame.src !== targetSpotifyUrl) {
      frame.src = targetSpotifyUrl;
    }
  });

  const spotifyTabLink = document.querySelector('#spotifyTab .ext-link');
  if (spotifyTabLink) {
    spotifyTabLink.href = corruption >= 100
      ? 'https://open.spotify.com/playlist/5m6YBv06XRGByqt0q2IsIK'
      : 'https://open.spotify.com/playlist/2YrDFrNBtIQKAYjRc0DCKs';
  }

  renderHandbook(document.body.getAttribute('data-theme') || 'madoka');
}

document.addEventListener('DOMContentLoaded', () => {
  // Khôi phục theme đã lưu
  const savedTheme = localStorage.getItem('mitakihara_theme') || 'madoka';
  applyTheme(savedTheme);

  // Chuyển tab
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  // Chọn nhân vật
  document.querySelectorAll('.theme-card').forEach(btn => {
    btn.addEventListener('click', () => {
      applyTheme(btn.getAttribute('data-theme-pick'));
    });
  });

  // Nút Soul Gem
  const btnMagic = document.getElementById('btnUseMagic');
  const btnSeed = document.getElementById('btnGriefSeed');
  if (btnMagic) btnMagic.addEventListener('click', () => updateSoulGem(20));
  if (btnSeed) btnSeed.addEventListener('click', () => updateSoulGem(-100));

  // Thu gọn Spotify Dock
  const spotifyDock = document.getElementById('spotifyDock');
  const spotifyToggle = document.getElementById('spotifyToggle');
  if (spotifyToggle && spotifyDock) {
    spotifyToggle.addEventListener('click', () => {
      spotifyDock.classList.toggle('collapsed');
    });
  }

  // Dịch Rune đơn giản
  const runeInput = document.getElementById('runeInput');
  const runeOutput = document.getElementById('runeOutput');
  if (runeInput && runeOutput) {
    const runeMap = {
      a: 'ᚨ', b: 'ᛒ', c: 'ᚲ', d: 'ᛞ', e: 'ᛖ', f: 'ᚠ', g: 'ᚷ',
      h: 'ᚺ', i: 'ᛁ', j: 'ᛃ', k: 'ᚲ', l: 'ᛚ', m: 'ᛗ', n: 'ᚾ',
      o: 'ᛟ', p: 'ᛈ', q: 'ᛩ', r: 'ᚱ', s: 'ᛊ', t: 'ᛏ', u: 'ᚢ',
      v: 'ᚹ', w: 'ᚹ', x: 'ᛪ', y: 'ᛇ', z: 'ᛉ'
    };
    runeInput.addEventListener('input', () => {
      const txt = runeInput.value.toLowerCase();
      if (!txt.trim()) {
        runeOutput.textContent = 'Nhập chữ ở ô bên trái để xem bản dịch...';
        return;
      }
      runeOutput.textContent = [...txt].map(ch => runeMap[ch] || ch).join('');
    });
  }

  // Exedra Calc
  const btnCalc = document.getElementById('btnCalcDmg');
  const calcRes = document.getElementById('calcResult');
  if (btnCalc && calcRes) {
    btnCalc.addEventListener('click', () => {
      const atk = Number(document.getElementById('calcAtk')?.value || 0);
      const skill = Number(document.getElementById('calcSkill')?.value || 0) / 100;
      const crit = Number(document.getElementById('calcCrit')?.value || 100) / 100;
      const def = Number(document.getElementById('calcDef')?.value || 0);
      const base = Math.max(100, atk * skill - def * 0.45);
      calcRes.textContent = `Sát thương ước tính: ~${Math.round(base).toLocaleString()} (Crit: ~${Math.round(base * crit).toLocaleString()})`;
    });
  }
});
