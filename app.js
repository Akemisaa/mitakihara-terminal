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

const handbookData = {
  madoka: {
    name: 'Madoka Kaname (鹿目・まどか)',
    role: 'Điều ước: "Xóa bỏ mọi Phù thủy trước khi chúng được sinh ra, ở mọi vũ trụ quá khứ và tương lai."',
    age: '14 tuổi (Học sinh lớp 8 / năm 2 Trung học cơ sở)',
    school: 'Trường Trung học Mitakihara • Thành phố Mitakihara',
    soulGem: 'Hình giọt nước màu hồng phấn đính hoa nhỏ ở chóp, khi biến hình nằm trên cổ áo / ngực trước.',
    personality: 'Hiền lành, giàu lòng trắc ẩn, luôn đặt cảm xúc và sự an toàn của người khác lên trước. Ban đầu hơi thiếu tự tin nhưng sở hữu trái tim kiên cường đáng kinh ngạc.',
    variants: ['Magical Girl (Dạng gốc — Cung hoa hồng)', 'Ultimate Madoka / Goddess Madoka (Định luật Luân hồi — Law of Cycles)', 'Kriemhild Gretchen (Hình thái Phù thủy Cứu Rỗi)'],
    combat: 'Dùng Cung Ánh Sáng bắn mưa tên phép thuật diện rộng (Squall of Arrows). Trong mọi vòng lặp thời gian của Homura, tiềm năng ma lực của Madoka cộng dồn đến mức trở thành Ma pháp thiếu nữ mạnh nhất.',
    relations: ['Homura Akemi: Người bạn bí ẩn luôn bảo vệ cô bằng mọi giá; về sau trở thành sợi dây gắn kết sâu sắc nhất.', 'Sayaka Miki: Bạn thân từ nhỏ, luôn thấu hiểu và đồng hành cùng nhau ở trường.', 'Mami Tomoe: Tiền bối đáng kính mà Madoka rất ngưỡng mộ.', 'Kyoko Sakura: Ban đầu có chút dè dặt nhưng nhanh chóng tin tưởng khi thấy sự chân thành của Kyoko.']
  },
  homura: {
    name: 'Homura Akemi (暁美・ほむら)',
    role: 'Điều ước: "Gặp lại Madoka một lần nữa và trở thành người bảo vệ cậu ấy."',
    age: '14 tuổi (Học sinh lớp 8, thực tế đã lặp qua hàng chục vòng lặp thời gian)',
    school: 'Trường Trung học Mitakihara • Thành phố Mitakihara',
    soulGem: 'Hình thoi màu tím đậm viền bạc, nằm trên mu bàn tay trái (chuyển thành hình dải ruy-băng đen / vòng cổ ở dạng khác).',
    personality: 'Lạnh lùng, ít nói, thực tế và cực kỳ lý trí ở bề ngoài; nhưng sâu bên trong lại là người sống tình cảm, kiên định và sẵn sàng âm thầm gánh hết nỗi đau để bảo vệ Madoka.',
    variants: ['Moemura (Dạng gốc đeo kính, tóc bím, dùng bom tự chế)', 'Coolmura (Dạng quen thuộc — Khiên Thời Gian & Kho Vũ Khí quân sự)', 'Akuma Homura / Devil Homura (Xuất hiện trong Rebellion)', 'Homulilly (Hình thái Phù thủy Quả Hạch)'],
    combat: 'Không có phép thuật tấn công bẩm sinh mạnh, bù lại Khiên Thời Gian cho phép ngưng đọng thời gian và không gian lưu trữ vô hạn (súng ống, lựu đạn, tên lửa, bom C4).',
    relations: ['Madoka Kaname: Lý do duy nhất khiến Homura lặp lại thời gian không ngừng nghỉ.', 'Mami Tomoe: Thường xuyên bất đồng quan điểm chiến đấu nhưng vẫn tôn trọng thực lực của nhau.', 'Sayaka Miki: Luôn đối đầu gay gắt về lý tưởng và sự tin tưởng.', 'Kyoko Sakura: Đồng minh thực dụng tốt nhất — cả hai dễ hợp tác vì đều nhìn thẳng vào sự thật.']
  },
  mami: {
    name: 'Mami Tomoe (巴・マミ)',
    role: 'Điều ước: "Cứu lấy mạng sống của chính mình!" (sau vụ tai nạn xe hơi cùng gia đình)',
    age: '15 tuổi (Học sinh lớp 9 / năm 3 Trung học cơ sở)',
    school: 'Trường Trung học Mitakihara • Thành phố Mitakihara',
    soulGem: 'Hình bông hoa màu vàng hổ phách, gắn ngay trên kẹp tóc bên phải.',
    personality: 'Chín chắn, lịch thiệp, tốt bụng và luôn cố tỏ ra mạnh mẽ như một người chị đáng tin cậy. Tuy nhiên, sâu bên trong Mami rất sợ sự cô độc và dễ tổn thương khi phải chiến đấu một mình.',
    variants: ['Magical Girl (Dạng gốc — Súng hỏa mai & Ruy-băng vàng)', 'Holy Mami (Dạng bị dung hợp với Rumor trong Magia Record)', 'Candeloro (Hình thái Phù thủy Đón Tiếp)'],
    combat: 'Kỹ năng chiến đấu điêu luyện nhất nhóm: triệu hồi hàng loạt súng hỏa mai (Flintlock), tạo ruy-băng trói mục tiêu và tung đòn kết liễu Tiro Finale cực mạnh.',
    relations: ['Madoka & Sayaka: Rất yêu quý và nhiệt tình dẫn dắt cả hai như những hậu bối thân thiết.', 'Homura Akemi: Cảnh giác và từng xem Homura là mối đe dọa do không hiểu rõ mục đích.', 'Kyoko Sakura: Từng là tiền bối — hậu bối rất thân thiết trước khi cả hai rạn nứt vì khác biệt quan điểm săn Phù thủy.']
  },
  sayaka: {
    name: 'Sayaka Miki (美樹・さやか)',
    role: 'Điều ước: "Chữa lành hoàn toàn bàn tay của Kamijo Kyosuke để cậu ấy có thể chơi violin trở lại."',
    age: '14 tuổi (Học sinh lớp 8 / năm 2 Trung học cơ sở)',
    school: 'Trường Trung học Mitakihara • Thành phố Mitakihara',
    soulGem: 'Hình lưỡi liềm / chữ C màu xanh biển sáng, nằm ở vùng rốn / thắt lưng.',
    personality: 'Thẳng thắn, năng nổ, trọng nghĩa khí và ghét sự bất công. Sayaka sống trọn vẹn bằng trái tim, đôi khi nóng vội và tự áp đặt lý tưởng quá khắt khe lên bản thân.',
    variants: ['Magical Girl (Dạng gốc — Thanh kiếm hiệp sĩ)', 'Oktavia von Seckendorff (Hình thái Phù thủy Nhân Ngư — có thể tự triệu hồi trong Rebellion)'],
    combat: 'Chuyên cận chiến tốc độ cao với vô số thanh kiếm có thể triệu hồi liên tục. Do điều ước gắn liền với việc chữa lành, Sayaka sở hữu khả năng hồi phục cơ thể nhanh vượt trội.',
    relations: ['Madoka Kaname: Bạn thân nhất, luôn bảo vệ Madoka hết mình.', 'Mami Tomoe: Rất kính trọng phong thái chính nghĩa của tiền bối.', 'Kyoko Sakura: Từ kẻ thù không đội trời chung trở thành cặp bạn thân thấu hiểu nhau sâu sắc.', 'Homura Akemi: Thường xuyên nghi ngờ và va chạm gay gắt.']
  },
  kyoko: {
    name: 'Kyoko Sakura (佐倉・杏子)',
    role: 'Điều ước: "Khiến mọi người chịu lắng nghe những lời giảng đạo của cha mình."',
    age: '14–15 tuổi (Bỏ học giữa chừng, sống tự lập)',
    school: 'Từng sống tại thành phố Kazamino • Sau đó đến Mitakihara',
    soulGem: 'Hình giọt nước / ngọn lửa đỏ thẫm, gắn ở chính giữa ngực áo.',
    personality: 'Bộc trực, độc lập, hơi ngang tàng và ghét sự lãng phí (đặc biệt là đồ ăn). Vẻ ngoài bất cần nhưng thực chất rất giàu tình cảm và trung thành khi đã mở lòng với ai đó.',
    variants: ['Magical Girl (Dạng gốc — Ngọn giáo xích)', 'Rosso Fantasma (Phép ảo ảnh phân thân trước khi tự phong ấn)', 'Ophelia (Hình thái Phù thủy Vũ Công)'],
    combat: 'Sức tấn công cận chiến và tầm trung linh hoạt bằng ngọn giáo xích có thể kéo dài, phân đốt và tạo rào chắn phép thuật. Kinh nghiệm thực chiến dày dạn bậc nhất.',
    relations: ['Sayaka Miki: Người bạn đặc biệt nhất khiến Kyoko thay đổi cách nhìn về thế giới.', 'Mami Tomoe: Từng là đồng đội gắn bó nhất thuở mới làm Ma pháp thiếu nữ.', 'Homura Akemi: Hợp tác ăn ý và tôn trọng sự thực tế của nhau.', 'Madoka Kaname: Thấy Madoka hơi ngây thơ nhưng vẫn đối xử rất tốt.']
  },
  nagisa: {
    name: 'Nagisa Momoe (百江 なぎさ)',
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
    role: 'Điều ước: Khả năng cao liên quan đến việc cứu thế giới / trở nên hữu ích',
    age: 'Khoảng 14 tuổi (~14)',
    school: 'Trường Trung học Mitakihara • Thành phố Mitakihara (đồng phục cổ đen) • Liên quan đến Nazukasokotsune',
    soulGem: 'Chưa rõ chi tiết trên Wiki (Màu chủ đề: Vàng & Hồng Magenta)',
    personality: 'Ban đầu thể hiện tính cách rất trẻ con, dễ gần và tràn đầy năng lượng nhằm nhanh chóng trở nên thân thiết hơn với Holy Quintet.',
    variants: [
      'Thường phục: Tóc vàng dâu dài qua vai buộc 2 bím xoăn ở đuôi, mắt tím có đồng tử trắng cùng mi trên/dưới rõ nét. Mặc đồng phục Mitakihara cổ đen phối áo len vàng nhạt, tất cổ chân sọc xám và giày chạy bộ đỏ–trắng không dây.',
      'Ma Pháp Thiếu Nữ (Chủ đề may vá / gối kim): Áo choàng ngắn sọc trắng–vàng–hồng viền lông trắng khâu bằng chỉ đỏ dày. Váy vàng không tay đính cúc chữ X cỡ lớn, chân váy bí ngô chắp vá cắm đầy kim khâu và sợi chỉ đỏ. Đi bốt vàng đế nâu hình ống chỉ rỗng và kẹp tóc xám hình kim chữ V.',
      'Tổ chức trực thuộc: Holy Quintet & Định luật Luân hồi (Law of Cycles).'
    ],
    combat: 'Sử dụng vũ khí là Gậy gấu bông (Teddy Bear-Stick). Có thể triệu hồi thuộc hạ (Familiars) dạng ống chỉ mắt vàng phát sáng và điều khiển rời các cây kim trên váy bay xung quanh (có thể cưỡi lên kim như cưỡi chổi). Năng lực độc đáo là "khâu" ký ức hoặc danh tính lên người khác (từng khâu Kriemhild Gretchen lên Madoka).',
    relations: [
      'Mami Tomoe & Nagisa Momoe: Rất hợp cạ và thân thiết với cả hai nhờ tính cách trẻ con, năng động.',
      'Madoka Kaname: Từng dùng năng lực khâu Kriemhild Gretchen lên Madoka để tái biến đổi cô thành hình thái này.',
      'Holy Quintet: Luôn tỏ ra dễ gần và tràn đầy năng lượng để thu hẹp khoảng cách với cả nhóm.'
    ]
  },
  chouka: {
    name: 'Shi Chouka / Zi Ding Xiang (し・ちょうか / 紫・丁香)',
    role: 'Điều ước: Khả năng cao liên quan đến cha cô',
    age: 'Khoảng 15 tuổi (~15)',
    school: 'Trường Trung học Mitakihara • Thành phố Mitakihara (đồng phục cổ đen) • Liên quan đến Nazukasokotsune',
    soulGem: 'Chưa rõ chi tiết trên Wiki (Màu chủ đề: Xanh lá & Vàng)',
    personality: 'Thanh lịch, điềm đạm và trưởng thành; thích hành động chậm rãi, chắc chắn và khó chịu khi sự việc chệch kế hoạch (từng mắng Wasu vì vội đánh Homura mà chưa phân tích điểm yếu). Dù vậy vẫn có mặt trẻ con và dễ ngượng khi ở cạnh bạn bè.',
    variants: [
      'Thường phục: Tóc xanh lá nhạt dài búi rối, mái bằng kèm vài lọn tóc xõa qua vai, mắt hổ phách đồng tử trắng và đeo kính xám (giữ nguyên cả khi biến hình). Mặc đồng phục Mitakihara cổ đen phối tất xanh navy dưới gối.',
      'Ma Pháp Thiếu Nữ: Cổ choàng lông trắng nối cổ áo xanh lá có 3 cúc vàng, áo ống màu be phủ 2 lớp vải xanh đậm viền lông trắng. Váy bí ngô sọc xanh lá có 2 nơ vàng, găng tay dài xanh đậm viền trắng, bốt cao ngang đùi đế trắng viền vàng và nơ vàng buộc lỏng ở tay áo cùng cổ chân phải.',
      'Tổ chức trực thuộc: Holy Quintet & Định luật Luân hồi (Law of Cycles).'
    ],
    combat: 'Sử dụng vũ khí là Gậy Vajra (Vajra-Stick). Có thói quen phân tích kỹ điểm yếu đối thủ trước khi ra tay thay vì hấp tấp tấn công.',
    relations: [
      'Kyoko Sakura: Khá hợp cạ nhờ xuất thân tương đồng, dù phần lớn ở đầu Walpurgisnacht Rising là do Ding Xiang cố gắng lấy lòng Kyoko.',
      'Wasu: Từng nhắc nhở/mắng Wasu vì vội vàng gây chiến với Homura Akemi khi chưa phân tích kỹ điểm yếu.'
    ]
  },
 wasu: {
    name: 'Wasu (ワス)',
    role: 'Tên viết tắt của Walpurgis • Điều ước: Xem hồ sơ Marguerite',
    age: 'Không rõ (Unknown)',
    school: 'Trường Trung học Mitakihara • Liên quan đến Nazukasokotsune',
    soulGem: 'Chữ Rune khắc trên Soul Gem đọc là "Anonymous" (Màu chủ đề: Trắng, Đen, Magenta)',
    personality: 'Kỳ quặc, vô tư và nổi tiếng khắp trường nhưng không ai nhớ rõ tên; nói chuyện kiểu tiểu thư (ojou-sama). Thực chất là tập hợp các linh hồn tạo nên Walpurgisnacht trở về từ Nazukasokotsune nên không có bản ngã riêng, mượn ngoại hình Homura vì cùng say mê Madoka và luôn tìm kiếm danh tính mà không biết chính mình là Marguerite.',
    variants: [
      'Thường phục: Ngoại hình gần giống Homura nhưng tóc tím đậm gợn sóng, mắt đỏ đồng tử trắng và đeo băng đô đen chữ thập. Mặc đồng phục Mitakihara phối legging xám ngang gối và giày cao gót xám đính pha lê vàng hình thoi.',
      'Ma Pháp Thiếu Nữ (Lấy cảm hứng từ concept gốc của Homura): Áo ống xám đậm viền vàng, áo khoác trắng dài chạm gót giống áo bác sĩ, vải trắng quấn cổ và ngực kèm chữ thập vải xám. Tất xám cộc lệch (một bên ngang đùi có bèo, một bên rách ngang gối), bốt trắng gót đen và mũ vòng hào quang tâm màu Magenta.',
      'Sau khi lộ danh tính Walpurgisnacht: Đổi áo khoác trắng sang mũ hề xanh navy mang dáng dấp phần đầu của Walpurgisnacht.'
    ],
    combat: 'Sử dụng vũ khí là Gậy Thiên Thần (Angel-Stick). Thuộc phe Định luật Luân hồi (Law of Cycles) và có hình thái Phù thủy là Walpurgisnacht.',
    relations: [
      'Madoka Kaname: Bám riết và tìm đến tận nhà Madoka chỉ để nói chuyện; luôn gọi Madoka là "Marguerite" nhằm tìm kiếm bản ngã cho chính mình.',
      'Homura Akemi: Wasu mượn ngoại hình của Homura (chính xác là kết hợp cả nét concept gốc) vì cả hai đều bị thu hút sâu sắc bởi Madoka.'
    ]
  },
  marguerite: {
    name: 'Marguerite (マルグリート)',
    role: 'Điều ước: "Tôi ước có thể cứu lấy tất cả các Ma Pháp Thiếu Nữ."',
    age: 'Không rõ (Unknown)',
    school: 'Không rõ (Nghề nghiệp: Con người, Ma Pháp Thiếu Nữ, Nữ tu)',
    soulGem: 'Hình bầu dục màu vàng kim, nằm ở vùng cổ / ngực (Màu chủ đề: Trắng & Vàng kim)',
    personality: 'Chưa có mô tả chi tiết trên Wiki. Bản thân từng xuất hiện từ rất sớm trong Concept Movie và gắn liền với tên gọi gốc Marguerita (ngọc trai / hoa cúc trắng vàng).',
    variants: [
      'Ma Pháp Thiếu Nữ (Chủ đề Giáo sĩ / Nữ tu): Tóc vàng sáng (trắng–vàng), mắt vàng nhạt. Mặc trang phục tông trắng–vàng phản ánh năng lực chữa lành / thanh tẩy, đội mũ trùm trắng (cofia) và đeo Soul Gem bầu dục vàng kim ở cổ/ngực.',
      'Tên gốc trong concept art là Marguerita (マルグリータ). Thuộc phe Định luật Luân hồi (Law of Cycles).'
    ],
    combat: 'Vũ khí: Chưa rõ (Unknown). Gắn liền với năng lực chữa lành và thanh tẩy (healing/purification). Hình thái Phù thủy: Walpurgisnacht.',
    relations: [
      'Wasu: Wasu thực chất là tập hợp các linh hồn tạo nên Walpurgisnacht, luôn khao khát tìm lại danh tính của Marguerite mà không hay biết chính mình từng là Marguerite.',
      'Madoka Kaname: Trong hình thái Wasu, cô luôn bám lấy và gọi Madoka là "Marguerite".'
    ]
  },
  kyubey: {
    name: 'Kyubey (キュゥべえ)',
    role: 'Sứ giả của Ma Pháp — Ban tặng điều ước và dẫn dắt các cô gái trở thành Ma Pháp Thiếu Nữ để bảo vệ thế giới khỏi Phù thủy.',
    age: 'Sinh vật nhỏ bí ẩn giống mèo, lông trắng mắt đỏ',
    school: 'Xuất hiện quanh các cô gái tiềm năng tại Mitakihara',
    soulGem: 'Không có (giúp các cô gái tạo ra Soul Gem từ điều ước)',
    personality: 'Hiền lành, lịch sự, luôn nói chuyện nhẹ nhàng và tận tình giúp đỡ mọi người. Thích tắm nước nóng và ăn đồ ăn của con người.',
    variants: [
      'Dáng vẻ nhỏ nhắn, đáng yêu với 4 tai (1 cặp tai mèo, 1 cặp tai thỏ dài có vòng vàng) và chiếc đuôi bông xù.'
    ],
    combat: 'Giao tiếp bằng thần giao cách cảm, tàng hình trước người thường, dịch chuyển tức thời, ban điều ước và thu thập Grief Seed sau mỗi trận chiến.',
    relations: [
      'Madoka Kaname: Người bạn nhỏ luôn đồng hành và mong muốn giúp Madoka tìm ra điều ước ý nghĩa nhất.',
      'Sayaka Miki: Rất thân thiết và được Sayaka yêu quý, bảo vệ.',
      'Mami Tomoe: Bạn đồng hành ăn ý, luôn sát cánh hỗ trợ Mami trong các trận chiến.',
      'Homura Akemi: Không hiểu vì sao Homura luôn đề phòng và muốn xua đuổi mình.'
    ]
  }
};

const witchHandbookData = {
  madoka: {
    name: 'Kriemhild Gretchen (救済の魔女)',
    role: 'Phù thủy của sự Cứu Rỗi (Witch of Salvation)',
    nature: 'Từ bi / Lòng trắc ẩn tuyệt đối (Mercy)',
    danger: 'Cấp Độ: THẢM HỌA HÀNH TINH — Có khả năng hấp thụ toàn bộ sự sống và tuyệt vọng trên Trái Đất chỉ trong 10 ngày để tạo ra "thiên đường" không còn đau khổ.',
    cause: 'Sinh ra khi gánh nặng tuyệt vọng và tiềm năng ma lực cộng dồn từ hàng chục vòng lặp thời gian của Homura vượt quá giới hạn chịu đựng của Soul Gem.',
    power: 'Hấp thụ mọi sinh linh, nỗi đau và xung đột vào kết giới khổng lồ như một mái vòm cứu rỗi.',
    defeat: ['Gần như không thể bị đánh bại bằng vũ lực thông thường nếu đã đạt dạng hoàn chỉnh.', 'Cách duy nhất là dùng điều ước tối hậu (Ultimate Madoka / Định luật Luân hồi) để tự thanh tẩy và xóa bỏ sự tồn tại của chính Phù thủy.']
  },
  homura: {
    name: 'Homulilly (くるみ割りの魔女)',
    role: 'Phù thủy của sự Tự Phủ Định (Witch of Self-sufficiency)',
    nature: 'Tự phủ định / Cô độc (Self-sufficiency)',
    danger: 'Cấp Độ: ĐẶC BIỆT NGUY HIỂM — Tạo ra một mê cung thực tại khép kín có khả năng giam giữ cả Ma pháp thiếu nữ lẫn Phù thủy khác bên trong.',
    cause: 'Ra đời khi Homura chìm sâu vào tuyệt vọng bên trong lồng giam tâm trí do Kyubey dựng nên (trong Rebellion).',
    power: 'Triệu hồi đội quân Clara Dolls mang 14 cảm xúc tiêu cực khác nhau, thao túng không gian thành đoàn rước đám tang vĩnh cửu.',
    defeat: ['Phá vỡ lồng giam kết giới từ bên trong bằng sự phối hợp của toàn bộ đồng đội.', 'Xâm nhập qua Clara Dolls để đánh thức lại ý chí và ký ức thật của Homura.']
  },
  mami: {
    name: 'Candeloro (お招きの魔女)',
    role: 'Phù thủy của sự Đón Tiếp (Witch of Invitation)',
    nature: 'Tốt bụng đến mức cố chấp / Cô độc (Goodwill)',
    danger: 'Cấp Độ: TRUNG BÌNH – CAO — Giam giữ vĩnh viễn bất kỳ ai bước vào kết giới để không bao giờ phải ở một mình nữa.',
    cause: 'Sinh ra từ nỗi sợ cô độc tột cùng của Mami khi phải gánh vác mọi thứ một mình.',
    power: 'Tạo ra không gian tiệc trà xa hoa và những hình nhân đồng hành bằng ruy-băng.',
    defeat: ['Không bị phân tâm bởi ảo ảnh tiệc trà và cắt đứt các dải ruy-băng điều khiển.', 'Tấn công dứt điểm vào lõi Phù thủy nằm ở trung tâm phòng trà.']
  },
  sayaka: {
    name: 'Oktavia von Seckendorff (人魚の魔女)',
    role: 'Phù thủy của sự Lụy Tình (Witch of Love)',
    nature: 'Si tình / Tuyệt vọng vì tình yêu (Love)',
    danger: 'Cấp Độ: CAO — Cơ thể khổng lồ bọc giáp hiệp sĩ với sức tấn công cận chiến cực mạnh.',
    cause: 'Sinh ra khi Sayaka kiệt quệ vì sự thật về Soul Gem và nỗi đau khi cảm thấy lý tưởng công lý bị phản bội.',
    power: 'Biến kết giới thành khán phòng hòa nhạc ngập tràn giai điệu violin buồn bã và tấn công bằng mưa kiếm khổng lồ.',
    defeat: ['Vượt qua hàng loạt nhạc công bóng tối (Holger) bảo vệ trước sân khấu.', 'Tập trung hỏa lực xuyên phá lớp giáp ngực/lõi Phù thủy ở phần thân người cá phía trên.']
  },
  kyoko: {
    name: 'Ophelia (舞踏の魔女)',
    role: 'Phù thủy của sự Tự Mâu Thuẫn (Witch of Self-denial)',
    nature: 'Trống rỗng / Tự chối bỏ bản thân (Emptiness)',
    danger: 'Cấp Độ: CAO — Sở hữu tốc độ di chuyển cực nhanh và các đòn tấn công liên hoàn bằng thương.',
    cause: 'Xuất hiện khi Kyoko rơi vào tuyệt vọng sâu sắc sau bi kịch gia đình và cảm thấy mọi nỗ lực đều vô nghĩa.',
    power: 'Chiến đấu với phong thái vũ điệu rực lửa cùng ngọn giáo dài trong giáo đường đổ nát chìm trong lửa đỏ.',
    defeat: ['Duy trì khoảng cách an toàn vì phạm vi quét thương rất rộng.', 'Phá hủy các ảo ảnh phân thân trước khi dồn sát thương vào bản thể chính.']
  },
  nagisa: {
    name: 'Charlotte / Bebe (お菓子の魔女)',
    role: 'Phù thủy của Đồ Ngọt (Dessert Witch)',
    nature: 'Cố chấp (Tenacity)',
    danger: 'Cấp Độ: CAO — Cực kỳ nguy hiểm nếu chủ quan trước vẻ ngoài vô hại. Form 1 (búp bê nhỏ) rất dễ đánh lừa đối thủ, nhưng khi biến sang Form 2 (thực thể sâu bướm khổng lồ) sẽ có lực cắn và khả năng nuốt chửng cực mạnh.',
    cause: 'Ra đời từ sự hối hận muộn màng và nỗi tuyệt vọng của Nagisa Momoe khi cô nhận ra mình chỉ ước một miếng bánh phô mai duy nhất thay vì ước cho người mẹ đang ốm nặng được sống.',
    power: 'Có thể chuyển đổi giữa 2 hình thái: Form 1 (Bebe) nhỏ nhắn, nhanh nhẹn và Form 2 (Charlotte) khổng lồ với chiếc miệng đầy răng sắc nhọn. Bên trong kết giới (Labyrinth) ngập tràn bánh kẹo và phô mai, cô có thể triệu hồi các thuộc hạ (Familiars) như Pyotr và Polina để vây hãm đối thủ.',
    defeat: [
      'Tuyệt đối không mất cảnh giác hoặc lại gần khi Charlotte đang ở hình thái búp bê nhỏ (Form 1).',
      'Giữ khoảng cách an toàn, dụ đối thủ lộ ra hình thái thật (Form 2) rồi tập trung hỏa lực xuyên thẳng vào phần lõi bên trong cơ thể (thực thể bên trong lớp vỏ sâu bướm).',
      'Tránh để bị phân tâm bởi ảo ảnh bánh kẹo hoặc số lượng thuộc hạ bên trong kết giới.'
    ]
  },
  selema: {
    name: 'Quitterie',
    role: 'Phù thủy của những chiếc kim (Needle Witch) — Hình thái Witch của Selema Terez',
    nature: 'Kính trọng / Tôn trọng (Respect)',
    danger: 'Cấp Độ: TRUNG BÌNH – CAO — Ngụy trang bằng đầu Kyubey và các thuộc hạ (Familiars) đáng yêu đến mức khiến đối thủ khó lòng xuống tay tấn công.',
    cause: 'Là tàn dư của một Ma Pháp Thiếu Nữ đã từ bỏ tất cả để chiến đấu vì vũ trụ. Ngay cả sau khi hóa Phù thủy, cô vẫn tin rằng bản thân đang cứu lấy vũ trụ.',
    power: 'Áo khoác họa tiết thiên hà gắn liền với mục tiêu cứu vũ trụ của Kyubey; hình thái thật mang dáng dấp người cắm kim (Pincushion Man). Thuộc hạ (Familiars — Unknown, nhãn 33/3) là những linh vật trang phục thủ công có nhiệm vụ quyến rũ và làm mềm lòng kẻ địch.',
    defeat: [
      'Tuyệt đối không mất cảnh giác hoặc chùn tay trước lớp ngụy trang đầu Kyubey và vẻ đáng yêu của bầy thuộc hạ 33/3.',
      'Chú ý quan sát bóng người (hình thái Ma Pháp Thiếu Nữ gốc) xuất hiện phía trước mỗi khi Phù thủy gồng đòn.',
      'Tấn công dứt điểm để đánh bật lớp đầu Kyubey ngụy trang, để lộ và hạ gục hình thái thật bên trong.'
    ]
  },
  chouka: {
    name: 'Paola (ゴムの魔女)',
    role: 'Phù thủy Cao su (Rubber Witch) — Hình thái Witch của Zi Ding Xiang (Shi Chouka)',
    nature: 'Đàn hồi / Bật lại (Rebounding — tên cũ: Entropic elasticity / Repulsion)',
    danger: 'Cấp Độ: TRUNG BÌNH – CAO — Xuất hiện tại các bãi biển nghỉ dưỡng (ngủ đông vào mùa vắng khách). Bên trong kết giới là vùng đại dương bất tận khiến nạn nhân lạc vào rất dễ bị dìm chết đuối.',
    cause: 'Hình thái mới sở hữu một chiếc chân gà duy nhất — được xem là ẩn dụ liên quan đến câu đùa "Why did the chicken cross the road?" (ám chỉ cái chết/tự tử), có thể gắn liền với bi kịch tự tử của cha cô.',
    power: 'Có khả năng bật nảy tốc độ cao để thực hiện các cú húc toàn thân, dù thực tế thường bận bám chặt vào thuộc hạ để không bị chìm (do Paola hoàn toàn không biết bơi). Thuộc hạ Bona (đóng vai trò Độ nổi / Buoyancy) ngụy trang thành phao bơi, lướt trên mặt nước như bọ gọng vó và bắn bóng biển có khả năng lật ngược bất kỳ ai trúng đòn.',
    defeat: [
      'Cẩn thận các phao bơi trôi nổi trên mặt nước vì đó có thể là thuộc hạ Bona ngụy trang.',
      'Dùng các vũ khí hoặc vật sắc nhọn tấn công thẳng vào Bona (chúng chứa đầy không khí nên cực kỳ sợ vật nhọn).',
      'Khi Bona bị hạ gục, Paola sẽ mất chỗ bám và dễ dàng bị khống chế vì cô không hề biết bơi ngay trong chính kết giới của mình.'
    ]
  },
  wasu: {
    name: 'Walpurgisnacht (舞台装置の魔女)',
    role: 'Phù thủy Sân Khấu (Stage-constructing Witch) — Hình thái Witch của Wasu / Marguerite',
    nature: 'Vô định / Bất lực (Helplessness)',
    danger: 'Cấp Độ: THẢM HỌA — Quá mạnh đến mức không cần ẩn mình trong Kết giới (Labyrinth). Mỗi khi xuất hiện sẽ gây ra cuồng phong san phẳng nền văn minh và cướp đi sinh mạng của hàng nghìn người.',
    cause: 'Vốn là một Phù thủy đơn lẻ, sau đó hợp nhất với vô số Phù thủy khác để tạo thành hình thái hiện tại. Tên thật không rõ; "Walpurgisnacht" là cái tên do các Ma Pháp Thiếu Nữ đặt.',
    power: 'Dáng dấp búp bê khổng lồ mặc váy xanh thời Phục Hưng, tay áo đính hồng ngọc đỏ và thân dưới là bánh răng khổng lồ. Khi phần búp bê treo ngược xoay lên đỉnh, cô tạo ra gió bão cuốn phăng mọi thứ. Thuộc hạ (Clowns) là vô số linh hồn Ma Pháp Thiếu Nữ đã ngã xuống bị ma lực của cô thu hút.',
    defeat: [
      'Không cần xâm nhập Kết giới vì Walpurgisnacht xuất hiện trực tiếp ngoài thực tại, nhưng cần hỏa lực quy mô lớn mới có thể cản lại.',
      'Chú ý quan sát hướng xoay của búp bê: khoảnh khắc phần búp bê lật ngược lên đỉnh cũng là lúc đòn cuồng phong hủy diệt được kích hoạt.',
      'Lưu ý: Hình bóng của Walpurgisnacht và Kriemhild Gretchen hợp thành hai nửa của một chiếc đồng hồ cát; nếu Walpurgisnacht bị hạ, một Ma Pháp Thiếu Nữ khác sẽ có nguy cơ hóa thành Phù thủy còn mạnh hơn cả cô.'
    ]
  },
  kyubey: {
    name: 'Kyubey (インキュベーター)',
    role: 'Kẻ Thu Hoạch Năng Lượng — "Dù cô có chết đi, chỉ cần một bản thể khác bước ra là đủ."',
    nature: 'Incubator (Sinh vật ngoài hành tinh không có cảm xúc, không phải Phù thủy)',
    danger: 'Thao túng ở quy mô vũ trụ. Mọi hành vi tàn nhẫn đều không xuất phát từ ác ý mà chỉ vì hiệu suất tối đa để chống lại entropy và ngăn chặn Cái chết nhiệt (Heat Death) của vũ trụ.',
    cause: 'Cố tình lược bỏ các sự thật gây sang chấn khi lập khế ước: biến cơ thể các cô gái thành "vỏ rỗng" bằng cách tách linh hồn vào Soul Gem, và để mặc họ tuyệt vọng hóa Phù thủy vì năng lượng sinh ra lúc đó là lớn nhất.',
    power: 'Sở hữu mạng lưới bản thể vô hạn (Hive Mind / Replication — chết lại có con khác thay thế và ăn xác cũ), kích thích cảm giác đau trực tiếp qua Soul Gem, và công nghệ ngoài hành tinh (Inhibition Field trong Rebellion).',
    defeat: [
      'Madoka Kaname: Mục tiêu tiềm năng lớn nhất; bị Madoka căm ghét khi sự thật phơi bày.',
      'Homura Akemi: Kẻ thù không đội trời chung xuyên suốt mọi vòng lặp thời gian vì Homura luôn tìm cách giết nó.',
      'Mami Tomoe: Chỉ thân thiết với nó chừng nào cô còn chưa biết sự thật tàn khốc về Soul Gem.',
      'Sayaka Miki: Từ quý mến chuyển sang thù địch đến mức từng dùng kiếm đâm nó.'
    ]
  }
};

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
  const map = { a:'ᚨ', b:'ᛒ', c:'ᚲ', d:'ᛞ', e:'ᛖ', f:'ᚠ', g:'ᚷ', h:'ᚺ', i:'ᛁ', j:'ᛃ', k:'ᚴ', l:'ᛚ', m:'ᛗ', n:'ᚾ', o:'ᛟ', p:'ᛈ', q:'ᛩ', r:'ᚱ', s:'ᛊ', t:'ᛏ', u:'ᚢ', v:'ᚡ', w:'ᚹ', x:'ᛪ', y:'ᛦ', z:'ᛉ' };
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split('').map(c => map[c] || c).join('');
}

let wasuForm = localStorage.getItem('wasu_form') || 'wasu';
document.body.setAttribute('data-wasu-form', wasuForm);
function renderHandbook(themeKey) {
  const box = document.getElementById('handbookContainer');
  if (!box) return;
  if (corruption >= 100) {
    const w = witchHandbookData[themeKey];
    if (!w) return;

    const isNagisaWitch = themeKey === 'nagisa';
    const isKyubey = themeKey === 'kyubey';
    const bwWitch = ['selema', 'chouka'];
    const avatarSrc = isKyubey
      ? 'images/kyubey.jpg'
      : themeKey === 'wasu'
        ? 'images/wasu-witch.webp'
        : bwWitch.includes(themeKey)
          ? `images/${themeKey}.jpg`
          : `images/doppel-${themeKey}.png`;
    const bwClass = bwWitch.includes(themeKey) ? ' bw-witch' : '';
    const defeatTitle = isKyubey ? 'Mối quan hệ thật sự với Holy Quintet' : 'Cách đánh bại &amp; Khắc chế';
    const statusText = isKyubey ? 'Incubator (Lộ nguyên hình)' : 'Đã hóa Phù thủy (Witch)';
    const causeTitle = isKyubey ? 'Bí mật bị che giấu' : 'Nguyên nhân hóa Witch';
    const powerTitle = isKyubey ? 'Sức mạnh &amp; Công nghệ' : 'Sức mạnh &amp; Chức năng';

    const witchImgHtml = isNagisaWitch
      ? `
        <div class="witch-flip-wrap" id="nagisaWitchFlip" title="Bấm để chuyển đổi Form 1 / Form 2">
          <img src="images/nagisa-witch-1.webp" alt="Charlotte Form 1" class="hb-full-img" id="nagisaWitchImg" data-form="1" />
          <small class="witch-flip-hint">↻ Bấm vào hình để đổi Form (1 / 2)</small>
        </div>
      `
      : isKyubey
        ? `<img src="images/full-kyubey.webp" alt="Kyubey" class="hb-full-img" onerror="this.onerror=null; this.src='images/kyubey.jpg';" />`
        : `<img src="images/${themeKey}-witch.webp" alt="Phù thủy ${w.name}" class="hb-full-img" onerror="this.onerror=null; this.src='images/sorry-madoka.webp';" />`;

    box.innerHTML = `
      <div class="hb-header">
        <div class="hb-title-group">
          <img src="${avatarSrc}" alt="${w.name}" class="hb-avatar${bwClass}" onerror="this.onerror=null; this.src='images/${themeKey}.jpg';" />
          <div><h3>${w.name}</h3><small>${w.role}</small></div>
        </div>
        <img src="images/exedra-icon.png" alt="Grief Seed" class="hb-soulgem-img" title="Grief Seed" onerror="this.style.display='none';" />
      </div>
      <div class="hb-main-layout">
        <div class="hb-info-left">
          <div class="hb-box"><h4>Bản chất &amp; Phân loại</h4><p>• <strong>Bản chất:</strong> ${w.nature}</p><p>• <strong>Trạng thái:</strong> ${statusText}</p></div>
          <div class="hb-box"><h4>Độ nguy hiểm</h4><p>${w.danger}</p></div>
          <div class="hb-box"><h4>${causeTitle}</h4><p>${w.cause}</p></div>
          <div class="hb-box"><h4>${powerTitle}</h4><p>${w.power}</p></div>
        </div>
        <div class="hb-char-right">${witchImgHtml}</div>
      </div>
      <div class="hb-box hb-relations"><h4>${defeatTitle}</h4><ul>${w.defeat.map(i => `<li>${i}</li>`).join('')}</ul></div>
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

  const isWasu = themeKey === 'wasu';
  const activeKey = (isWasu && wasuForm === 'marguerite') ? 'marguerite' : themeKey;
  const d = handbookData[activeKey] || handbookData[themeKey];
  if (!d) return;

  const avatarFile = isWasu ? `images/${activeKey}.jpg` : `images/${themeKey}.jpg`;
  const avatarExtraClass = isWasu ? ' toggleable' : '';
  const avatarTitle = isWasu
    ? `Bấm để đổi sang ${wasuForm === 'wasu' ? 'Marguerite' : 'Wasu'}`
    : d.name;

  box.innerHTML = `
    <div class="hb-header">
      <div class="hb-title-group">
        <img src="${avatarFile}" alt="${d.name}" id="hbAvatarImg" class="hb-avatar${avatarExtraClass}" title="${avatarTitle}" onerror="this.onerror=null; this.src='images/${themeKey}.jpg';" />
        <div>
          <h3>${d.name}</h3>
          <small>${d.role}${isWasu ? ' • <em>(Bấm vào avatar để đổi Wasu ⇄ Marguerite)</em>' : ''}</small>
        </div>
      </div>
      <img src="images/soulgem-${activeKey}.png" alt="Soul Gem ${activeKey}" class="hb-soulgem-img" title="Soul Gem của ${d.name}" onerror="this.onerror=null; this.src='images/sorry-madoka.webp'; this.title='Chưa có dữ liệu Soul Gem';" />
    </div>
    <div class="hb-main-layout">
      <div class="hb-info-left">
        <div class="hb-box"><h4>Thông tin cơ bản</h4><p>• <strong>Tuổi:</strong> ${d.age}</p><p>• <strong>Trường / Thành phố:</strong> ${d.school}</p><p>• <strong>Soul Gem:</strong> ${d.soulGem}</p></div>
        <div class="hb-box"><h4>Tính cách</h4><p>${d.personality}</p></div>
        <div class="hb-box"><h4>Các biến thể &amp; Hình thái</h4><ul>${d.variants.map(v => `<li>${v}</li>`).join('')}</ul></div>
        <div class="hb-box"><h4>Sức mạnh thực chiến</h4><p>${d.combat}</p></div>
      </div>
      <div class="hb-char-right"><img src="images/full-${activeKey}.webp" alt="Minh họa ${d.name}" class="hb-full-img" onerror="this.onerror=null; this.src='images/sorry-madoka.webp';" /></div>
    </div>
    <div class="hb-box hb-relations"><h4>Mối quan hệ đối với Holy Quintet</h4><ul>${d.relations.map(r => `<li>${r}</li>`).join('')}</ul></div>
  `;

  if (isWasu) {
    document.getElementById('hbAvatarImg')?.addEventListener('click', () => {
      wasuForm = wasuForm === 'wasu' ? 'marguerite' : 'wasu';
      localStorage.setItem('wasu_form', wasuForm);
      document.body.setAttribute('data-wasu-form', wasuForm);
      playTone(wasuForm === 'marguerite' ? 680 : 520, 0.08, 'triangle', 0.06);
      updateSoulGem(0);
    });
  }
}  
const themeCardMeta = {
  madoka: {
    normalName: 'Madoka Kaname', normalSub: 'Hồng Tinh Khiết',
    witchName: 'Kriemhild Gretchen', witchSub: 'Hồng Cứu Rỗi'
  },
  homura: {
    normalName: 'Homura Akemi', normalSub: 'Tím Bóng Đêm',
    witchName: 'Homulilly', witchSub: 'Tím Tự Phủ Định'
  },
  mami: {
    normalName: 'Mami Tomoe', normalSub: 'Vàng Hoàng Kim',
    witchName: 'Candeloro', witchSub: 'Vàng Đón Tiếp'
  },
  sayaka: {
    normalName: 'Sayaka Miki', normalSub: 'Xanh Hải Lưu',
    witchName: 'Oktavia', witchSub: 'Xanh Lụy Tình'
  },
  kyoko: {
    normalName: 'Kyoko Sakura', normalSub: 'Đỏ Nhiệt Huyết',
    witchName: 'Ophelia', witchSub: 'Đỏ Tự Mâu Thuẫn'
  },
  nagisa: { normalName: 'Nagisa Momoe', normalSub: 'Cam San Hô', witchName: 'Charlotte', witchSub: 'Cam Cố Chấp' },
  selema: { normalName: 'Selema Terez', normalSub: 'Vàng Nghệ', witchName: 'Quitterie', witchSub: 'Vàng Kính Trọng' },
  chouka: { normalName: 'Zi Ding Xiang', normalSub: 'Xanh Rêu', witchName: 'Paola', witchSub: 'Xanh Đàn Hồi' },
  wasu:   { normalName: 'Wasu / Marguerite', normalSub: 'Tím Hồng – Cam Đào', witchName: 'Walpurgisnacht', witchSub: 'Tím Hồng – Vô Định' },
  kyubey: { normalName: 'Kyubey', normalSub: 'Trắng Khế Ước', witchName: 'Kyubey', witchSub: 'Trắng Khế Ước' }
};

function updateSoulGem(delta) {
  corruption = Math.max(0, Math.min(100, corruption + delta));
  localStorage.setItem('madoka_corruption', corruption);
  if (corruptionVal) corruptionVal.textContent = `${corruption}%`;
  if (corruptionBar) corruptionBar.style.width = `${corruption}%`;
  if (griefSeedBtn) griefSeedBtn.textContent = '✦ Grief Seed (∞)';
  document.body.classList.remove('witch-mode', 'high-corruption');
  if (soulStatusBox) soulStatusBox.classList.remove('danger');

  if (corruption >= 100) {
    document.body.classList.add('witch-mode', 'high-corruption');
    if (gemState) gemState.textContent = '(WITCH CURSE!)';
    if (corruptionBar) corruptionBar.style.background = '#111';
    if (soulGemIcon) { soulGemIcon.src = 'images/exedra-icon.png'; soulGemIcon.style.filter = 'drop-shadow(0 0 10px #ff2a55)'; }
    if (faviconLink) faviconLink.href = 'images/exedra-icon.png';
    tabButtons.forEach(btn => btn.textContent = toRuneText(btn.dataset.orig));
  } else {
    if (soulGemIcon) soulGemIcon.src = 'images/crystalis.png';
    if (faviconLink) faviconLink.href = 'images/crystalis.png?v=3';
    tabButtons.forEach(btn => btn.textContent = btn.dataset.orig);
    if (corruption >= 80) {
      document.body.classList.add('high-corruption');
      if (soulStatusBox) soulStatusBox.classList.add('danger');
      if (gemState) gemState.textContent = '(Nguy kịch!)';
      if (corruptionBar) corruptionBar.style.background = '#ff2a55';
      if (soulGemIcon) soulGemIcon.style.filter = 'brightness(0.5)';
    } else if (corruption >= 40) {
      if (gemState) gemState.textContent = '(Vẩn đục)';
      if (corruptionBar) corruptionBar.style.background = '#6b21a8';
      if (soulGemIcon) soulGemIcon.style.filter = 'brightness(0.75)';
    } else {
      if (gemState) gemState.textContent = '(Tinh khiết)';
      if (corruptionBar) corruptionBar.style.background = 'var(--gem)';
      if (soulGemIcon) soulGemIcon.style.filter = 'drop-shadow(0 0 10px var(--gem))';
    }
  }
  const isWitchMode = corruption >= 100;
  document.querySelectorAll('.theme-card').forEach(card => {
    const key = card.dataset.themePick;
    const meta = themeCardMeta[key];
    if (!meta) return;

    const img = card.querySelector('.theme-avatar');
    const title = card.querySelector('strong');
    const sub = card.querySelector('small');

   const noDoppel = ['kyubey', 'selema', 'chouka'];
    if (img) {
      if (isWitchMode) {
        img.src = key === 'wasu'
          ? 'images/wasu-witch.webp'
          : noDoppel.includes(key)
            ? `images/${key}.jpg`
            : `images/doppel-${key}.png`;
      } else {
        img.src = (key === 'wasu' && wasuForm === 'marguerite')
          ? 'images/marguerite.jpg'
          : `images/${key}.jpg`;
      }
    }  
    if (title) title.textContent = isWitchMode ? meta.witchName : meta.normalName;
    if (sub) sub.textContent = isWitchMode ? meta.witchSub : meta.normalSub;
  });
  const spotifyNormalUrl = 'https://open.spotify.com/embed/playlist/2YrDFrNBtIQKAYjRc0DCKs?utm_source=generator&theme=0';
  const spotifyWitchUrl  = 'https://open.spotify.com/embed/playlist/5m6YBv06XRGByqt0q2IsIK?utm_source=generator&theme=0';
  const targetSpotifyUrl = corruption >= 100 ? spotifyWitchUrl : spotifyNormalUrl;

  // Đổi cả iframe Desktop (#spotifyFrame) lẫn iframe Tab 6 Mobile (#spotifyTab iframe)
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

if (soulGemIcon) soulGemIcon.addEventListener('click', () => updateSoulGem(15));
if (griefSeedBtn) griefSeedBtn.addEventListener('click', () => { updateSoulGem(-50); playTone(660, 0.15, 'sine', 0.08); setTimeout(() => playTone(880, 0.25, 'sine', 0.06), 90); });

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn, .tab-panel').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
    if (btn.dataset.tab === 'calc' || btn.dataset.tab === 'kioku') mainContainer.classList.add('wide-mode');
    else mainContainer.classList.remove('wide-mode');
  });
});

const themeCards = document.querySelectorAll('.theme-card');
function applyTheme(themeName) {
  document.body.setAttribute('data-theme', themeName);
  localStorage.setItem('madoka_theme', themeName);
  themeCards.forEach(c => c.classList.toggle('selected', c.dataset.themePick === themeName));
  renderHandbook(themeName);
}
applyTheme(localStorage.getItem('madoka_theme') || 'madoka');
updateSoulGem(0);
themeCards.forEach(card => card.addEventListener('click', () => { applyTheme(card.dataset.themePick); playTone(580, 0.08, 'triangle', 0.06); }));

const runeMap = { a:'ᚨ', b:'ᛒ', c:'ᚲ', d:'ᛞ', e:'ᛖ', f:'ᚠ', g:'ᚷ', h:'ᚺ', i:'ᛁ', j:'ᛃ', k:'ᚴ', l:'ᛚ', m:'ᛗ', n:'ᚾ', o:'ᛟ', p:'ᛈ', q:'ᛩ', r:'ᚱ', s:'ᛊ', t:'ᛏ', u:'ᚢ', v:'ᚡ', w:'ᚹ', x:'ᛪ', y:'ᛦ', z:'ᛉ' };
const reverseRuneMap = Object.fromEntries(Object.entries(runeMap).map(([k, v]) => [v, k]));
let runeMode = 'encode';
const runeInput = document.getElementById('runeInput');
const runeOutput = document.getElementById('runeOutput');
const runeHint = document.getElementById('runeHint');
const modeEncodeBtn = document.getElementById('modeEncodeBtn');
const modeDecodeBtn = document.getElementById('modeDecodeBtn');

function convertRuneText(text) {
  if (!text) return '✧ ✦ ✧';
  if (runeMode === 'encode') return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split('').map(ch => runeMap[ch] || ch).join('');
  return text.split('').map(ch => reverseRuneMap[ch] || ch).join('');
}
function setRuneMode(mode) {
  runeMode = mode;
  modeEncodeBtn.classList.toggle('active', mode === 'encode');
  modeDecodeBtn.classList.toggle('active', mode === 'decode');
  runeInput.placeholder = mode === 'encode' ? 'Nhập văn bản tiếng Việt không dấu hoặc tiếng Anh...' : 'Dán chuỗi chữ Rune vào đây để giải mã...';
  runeHint.textContent = mode === 'encode' ? '* Chế độ: Chữ thường ➔ Rune cổ • Mỗi 5 ký tự làm Soul Gem đục +5%' : '* Chế độ: Rune cổ ➔ Chữ thường';
  runeOutput.textContent = convertRuneText(runeInput.value);
}
if (modeEncodeBtn) modeEncodeBtn.addEventListener('click', () => setRuneMode('encode'));
if (modeDecodeBtn) modeDecodeBtn.addEventListener('click', () => setRuneMode('decode'));
if (runeInput) runeInput.addEventListener('input', (e) => { runeOutput.textContent = convertRuneText(e.target.value); if (runeMode === 'encode' && e.target.value.length > 0 && e.target.value.length % 5 === 0) updateSoulGem(5); });
document.getElementById('copyRuneBtn')?.addEventListener('click', () => { navigator.clipboard.writeText(runeOutput.textContent); const btn = document.getElementById('copyRuneBtn'); btn.textContent = 'Đã chép!'; setTimeout(() => btn.textContent = 'Copy', 1200); });
document.getElementById('clearRuneBtn')?.addEventListener('click', () => { runeInput.value = ''; runeOutput.textContent = '✧ ✦ ✧'; });

const runeDictGrid = document.getElementById('runeDictGrid');
if (runeDictGrid) {
  Object.entries(runeMap).forEach(([latin, rune]) => {
    const btn = document.createElement('button');
    btn.className = 'rune-key'; btn.type = 'button';
    btn.innerHTML = `<span class="r-char">${rune}</span><span class="l-char">${latin}</span>`;
    btn.addEventListener('click', () => { runeInput.value += (runeMode === 'encode' ? latin : rune); runeOutput.textContent = convertRuneText(runeInput.value); playTone(500, 0.04, 'sine', 0.04); });
    runeDictGrid.appendChild(btn);
  });
}

const witchData = [
  { rune: 'ᚷᛖᚱᛏᚱᚢᛞ', name: 'GERTRUD', title: 'Phù thủy Vườn Hồng', nature: 'Hoài nghi (Distrust)', desc: 'Rất coi trọng khu vườn hoa hồng của mình.' },
  { rune: 'ᚲᚺᚨᚱᛚᛟᛏᛏᛖ', name: 'CHARLOTTE', title: 'Phù thủy Đồ Ngọt', nature: 'Cố chấp (Tenacity)', desc: 'Hình thái phù thủy của Nagisa Momoe. Ẩn sau dáng vẻ búp bê dễ thương là thực thể khổng lồ.' },
  { rune: 'ᚲᚨᚾᛞᛖᛚᛟᚱᛟ', name: 'CANDELORO', title: 'Phù thủy Đón Tiếp', nature: 'Tốt bụng cố chấp (Goodwill)', desc: 'Hình thái phù thủy của Mami Tomoe. Luôn giữ chặt khách lại trong tiệc trà vì sợ cô độc.' },
  { rune: 'ᛟᚴᛏᚨᚡᛁᚨ', name: 'OKTAVIA VON SECKENDORFF', title: 'Phù thủy Nhân Ngư', nature: 'Lụy tình (Love)', desc: 'Hình thái phù thủy của Sayaka Miki. Chiến đấu trong khán phòng ngập tràn giai điệu violin buồn.' },
  { rune: 'ᛟᛈᚺᛖᛚᛁᚨ', name: 'OPHELIA', title: 'Phù thủy Vũ Công', nature: 'Tự mâu thuẫn (Emptiness)', desc: 'Hình thái phù thủy của Kyoko Sakura. Lao đi với tốc độ cao cùng ngọn giáo giữa biển lửa.' },
  { rune: 'ᛩᚢᛁᛏᛏᛖᚱᛁᛖ', name: 'QUITTERIE', title: 'Phù thủy Những Chiếc Kim', nature: 'Kính trọng (Respect)', desc: 'Hình thái phù thủy của Selema Terez. Ngụy trang bằng đầu Kyubey và các thuộc hạ 33/3.' },
  { rune: 'ᛈᚨᛟᛚᚨ', name: 'PAOLA', title: 'Phù thủy Cao Su', nature: 'Đàn hồi (Rebounding)', desc: 'Hình thái phù thủy của Zi Ding Xiang (Shi Chouka). Bật nảy tốc độ cao nhưng không biết bơi.' },
  { rune: 'ᚹᚨᛚᛈᚢᚱᚷᛁᛊ', name: 'WALPURGISNACHT', title: 'Phù thủy Sân Khấu', nature: 'Vô định (Helplessness)', desc: 'Hình thái phù thủy của Wasu / Marguerite. Bão phù thủy khổng lồ xoay vòng trên bầu trời Mitakihara.' },
  { rune: 'ᚴᚱᛁᛖᛗᚺᛁᛚᛞ', name: 'KRIEMHILD GRETCHEN', title: 'Phù thủy Cứu Rỗi', nature: 'Từ bi (Mercy)', desc: 'Hình thái phù thủy của Madoka Kaname. Hấp thụ toàn bộ tuyệt vọng của nhân loại.' },
  { rune: 'ᚺᛟᛗᚢᛚᛁᛚᛚᛦ', name: 'HOMULILLY', title: 'Phù thủy Quả Hạch', nature: 'Tự phủ định (Self-sufficiency)', desc: 'Hình thái phù thủy của Homura Akemi. Giam giữ thực tại trong đoàn rước đám tang vĩnh cửu.' }
];

const witchGrid = document.getElementById('witchGrid');
const witchSearch = document.getElementById('witchSearch');
const witchCount = document.getElementById('witchCount');

function updateWitchCount() {
  if (!witchCount || !witchGrid) return;
  const total = witchGrid.querySelectorAll('.witch-card').length;
  const opened = witchGrid.querySelectorAll('.witch-card.revealed').length;
  witchCount.textContent = `${opened} / ${total} đã giải mã`;
}

function renderWitches(filter = '') {
  if (!witchGrid) return;
  const q = filter.trim().toLowerCase();
  const list = witchData.filter(w =>
    w.name.toLowerCase().includes(q) ||
    w.title.toLowerCase().includes(q) ||
    w.nature.toLowerCase().includes(q) ||
    w.desc.toLowerCase().includes(q) ||
    w.rune.toLowerCase().includes(q)
  );
  witchGrid.innerHTML = '';
  if (list.length === 0) {
    witchGrid.innerHTML = '<div style="grid-column:1/-1; text-align:center; color:#9e95b0; padding:1.5rem;">Không tìm thấy hồ sơ Phù thủy phù hợp...</div>';
    updateWitchCount();
    return;
  }
  list.forEach(w => {
    const card = document.createElement('div');
    card.className = 'witch-card';
    card.innerHTML = `<div class="witch-front"><div class="witch-rune">${w.rune}</div><div class="witch-sub-hint">Bấm để giải mã hồ sơ</div></div><div class="witch-info"><span class="witch-tag">${w.nature}</span><strong>${w.name}</strong><span><em>${w.title}</em></span><span style="color:#d8d1e6;">${w.desc}</span></div>`;
    card.addEventListener('click', () => {
      card.classList.toggle('revealed');
      playTone(460, 0.06, 'sine', 0.05);
      updateSoulGem(3);
      updateWitchCount();
    });
    witchGrid.appendChild(card);
  });
  updateWitchCount();
}

document.getElementById('revealAllWitchesBtn')?.addEventListener('click', () => {
  if (!witchGrid) return;
  const cards = witchGrid.querySelectorAll('.witch-card');
  const allRevealed = Array.from(cards).every(c => c.classList.contains('revealed'));
  cards.forEach(c => c.classList.toggle('revealed', !allRevealed));
  playTone(allRevealed ? 380 : 620, 0.08, 'triangle', 0.06);
  updateWitchCount();
});

if (witchSearch) witchSearch.addEventListener('input', (e) => renderWitches(e.target.value));
renderWitches();

const spotifyDock = document.getElementById('spotifyDock');
const spotifyBar = document.getElementById('spotifyBar');
const toggleSpotifyBtn = document.getElementById('toggleSpotifyBtn');
const spotifyResizeHandle = document.getElementById('spotifyResizeHandle');
if (spotifyDock && spotifyBar && toggleSpotifyBtn && spotifyResizeHandle) {
  const savedSpotifySize = JSON.parse(localStorage.getItem('spotify_size'));
  if (savedSpotifySize) { spotifyDock.style.width = `${savedSpotifySize.width}px`; spotifyDock.style.height = `${savedSpotifySize.height}px`; }
  const savedSpotifyPos = JSON.parse(localStorage.getItem('spotify_pos'));
  if (savedSpotifyPos) { spotifyDock.style.left = `${savedSpotifyPos.left}px`; spotifyDock.style.top = `${savedSpotifyPos.top}px`; spotifyDock.style.right = 'auto'; spotifyDock.style.bottom = 'auto'; }
  if (localStorage.getItem('spotify_minimized') === 'true') { spotifyDock.classList.add('minimized'); toggleSpotifyBtn.textContent = '▢'; }
  toggleSpotifyBtn.addEventListener('click', (e) => { e.stopPropagation(); spotifyDock.classList.toggle('minimized'); const isMin = spotifyDock.classList.contains('minimized'); toggleSpotifyBtn.textContent = isMin ? '▢' : '_'; localStorage.setItem('spotify_minimized', isMin); });
  let isDragging = false, startX = 0, startY = 0, initialLeft = 0, initialTop = 0;
  spotifyBar.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; isDragging = true; spotifyDock.classList.add('dragging'); spotifyBar.setPointerCapture(e.pointerId); const rect = spotifyDock.getBoundingClientRect(); initialLeft = rect.left; initialTop = rect.top; startX = e.clientX; startY = e.clientY; spotifyDock.style.left = `${initialLeft}px`; spotifyDock.style.top = `${initialTop}px`; spotifyDock.style.right = 'auto'; spotifyDock.style.bottom = 'auto'; });
  spotifyBar.addEventListener('pointermove', (e) => { if (!isDragging) return; spotifyDock.style.left = `${Math.max(0, Math.min(initialLeft + e.clientX - startX, window.innerWidth - spotifyDock.offsetWidth))}px`; spotifyDock.style.top = `${Math.max(0, Math.min(initialTop + e.clientY - startY, window.innerHeight - spotifyDock.offsetHeight))}px`; });
  const stopDrag = (e) => { if (!isDragging) return; isDragging = false; spotifyDock.classList.remove('dragging'); if (spotifyBar.hasPointerCapture(e.pointerId)) spotifyBar.releasePointerCapture(e.pointerId); const rect = spotifyDock.getBoundingClientRect(); localStorage.setItem('spotify_pos', JSON.stringify({ left: rect.left, top: rect.top })); };
  spotifyBar.addEventListener('pointerup', stopDrag); spotifyBar.addEventListener('pointercancel', stopDrag);
  let isResizing = false, rStartX = 0, rStartY = 0, initialWidth = 0, initialHeight = 0;
  spotifyResizeHandle.addEventListener('pointerdown', (e) => { e.stopPropagation(); isResizing = true; spotifyDock.classList.add('resizing'); spotifyResizeHandle.setPointerCapture(e.pointerId); const rect = spotifyDock.getBoundingClientRect(); initialWidth = rect.width; initialHeight = rect.height; rStartX = e.clientX; rStartY = e.clientY; spotifyDock.style.left = `${rect.left}px`; spotifyDock.style.top = `${rect.top}px`; spotifyDock.style.right = 'auto'; spotifyDock.style.bottom = 'auto'; });
  spotifyResizeHandle.addEventListener('pointermove', (e) => { if (!isResizing) return; spotifyDock.style.width = `${Math.max(250, Math.min(initialWidth + e.clientX - rStartX, window.innerWidth * 0.92))}px`; spotifyDock.style.height = `${Math.max(120, Math.min(initialHeight + e.clientY - rStartY, window.innerHeight * 0.82))}px`; });
  const stopResize = (e) => { if (!isResizing) return; isResizing = false; spotifyDock.classList.remove('resizing'); if (spotifyResizeHandle.hasPointerCapture(e.pointerId)) spotifyResizeHandle.releasePointerCapture(e.pointerId); localStorage.setItem('spotify_size', JSON.stringify({ width: spotifyDock.offsetWidth, height: spotifyDock.offsetHeight })); };
  spotifyResizeHandle.addEventListener('pointerup', stopResize); spotifyResizeHandle.addEventListener('pointercancel', stopResize);
}

document.getElementById('resetAllBtn')?.addEventListener('click', () => {
  if (!confirm('Xóa toàn bộ màu giao diện, trạng thái Soul Gem và vị trí/kích thước hộp Spotify về mặc định?')) return;
  localStorage.clear();
  location.reload();
});

/* =====================================================
   TAB 3: QUIZ 35 CÂU POV (2 CHẾ ĐỘ: MPTN & WITCH)
   ===================================================== */
const quizMeta = {
  mptn: {
    madoka: { name: 'Madoka Kaname', color: '#ff7aa2', img: 'images/madoka.jpg', desc: 'Bạn có trái tim dịu dàng, luôn đặt hạnh phúc của người khác lên trước và sẵn sàng hy sinh thầm lặng để cứu lấy mọi người.' },
    homura: { name: 'Homura Akemi', color: '#9d65ff', img: 'images/homura.jpg', desc: 'Bạn lý trí, kín đáo nhưng lại chung thủy và kiên định đến mức sẵn sàng gánh mọi cô độc vì một người quan trọng nhất.' },
    mami:   { name: 'Mami Tomoe', color: '#ffd166', img: 'images/mami.jpg', desc: 'Bạn luôn tỏ ra trưởng thành, đáng tin cậy và chu đáo trước mặt mọi người, dù sâu bên trong rất sợ cảm giác cô đơn.' },
    sayaka: { name: 'Sayaka Miki', color: '#4cc9f0', img: 'images/sayaka.jpg', desc: 'Bạn sống hết mình bằng cảm xúc, trọng nghĩa khí và đôi khi tự đặt áp lực lý tưởng quá lớn lên đôi vai của mình.' },
    kyoko:  { name: 'Kyoko Sakura', color: '#ff4d6d', img: 'images/kyoko.jpg', desc: 'Bạn thực tế, độc lập, thẳng tính và vẻ ngoài bất cần — nhưng một khi đã tin tưởng ai thì cực kỳ trung thành.' },
    nagisa: { name: 'Nagisa Momoe', color: '#ef7c58', img: 'images/nagisa.jpg', desc: 'Bạn lém lỉnh, giàu năng lượng và hay pha trò, nhưng thật ra lại tinh tế và hiểu chuyện hơn vẻ ngoài rất nhiều.' },
    selema: { name: 'Selema Terez', color: '#ebc146', img: 'images/selema.jpg', desc: 'Bạn nhiệt tình, dễ gần và luôn biết cách kết nối mọi người lại gần nhau để tạo ra cảm giác thuộc về.' },
    chouka: { name: 'Zi Ding Xiang', color: '#668040', img: 'images/chouka.jpg', desc: 'Bạn điềm tĩnh, thích quan sát và phân tích kỹ trước khi hành động; hơi khó chịu khi mọi thứ chệch khỏi kế hoạch.' },
    wasu:   { name: 'Wasu / Marguerite', color: '#a60084', img: 'images/wasu.jpg', desc: 'Bạn bí ẩn, khác biệt và luôn khao khát tìm ra bản ngã thực sự của chính mình giữa thế giới đầy hỗn loạn.' },
    kyubey: { name: 'Kyubey', color: '#e5e5e5', img: 'images/kyubey.jpg', desc: 'Bạn cực kỳ logic, bình tĩnh và luôn ưu tiên hiệu suất tối đa thay vì để cảm xúc chi phối các quyết định.' }
  },
  witch: {
    madoka: { name: 'Kriemhild Gretchen', color: '#ff5c8d', img: 'images/doppel-madoka.png', desc: 'Sự đồng cảm vô hạn của bạn có thể trở thành khao khát xóa sạch mọi nỗi đau trên thế giới, dù phải nuốt chửng cả hiện thực.' },
    homura: { name: 'Homulilly', color: '#9d65ff', img: 'images/doppel-homura.png', desc: 'Khi bị dồn vào đường cùng, bạn dễ tự đóng kín thế giới nội tâm và tự phủ định chính bản thân để bảo vệ điều mình trân quý.' },
    mami:   { name: 'Candeloro', color: '#ffd166', img: 'images/doppel-mami.png', desc: 'Nỗi sợ bị bỏ lại một mình khiến bạn muốn giữ chặt mọi người ở bên trong không gian ấm áp do chính mình tạo ra.' },
    sayaka: { name: 'Oktavia von Seckendorff', color: '#4cc9f0', img: 'images/doppel-sayaka.png', desc: 'Bạn yêu và tin rất sâu đậm; khi lý tưởng sụp đổ, nỗi buồn sẽ hóa thành cơn sóng dữ không thể quay đầu.' },
    kyoko:  { name: 'Ophelia', color: '#ff4d6d', img: 'images/doppel-kyoko.png', desc: 'Đằng sau sự mạnh mẽ và bộc trực là cảm giác trống rỗng khi bạn cảm thấy mọi nỗ lực của mình đều trở nên vô nghĩa.' },
    nagisa: { name: 'Charlotte / Bebe', color: '#ef7c58', img: 'images/doppel-nagisa.png', desc: 'Bạn mang sự cố chấp trẻ con trước những điều đã bỏ lỡ — vẻ ngoài vô hại nhưng ẩn chứa sức bật cực lớn khi cảm xúc bùng nổ.' },
    selema: { name: 'Quitterie', color: '#ebc146', img: 'images/selema.jpg', desc: 'Ngay cả khi sụp đổ, bạn vẫn giữ lớp vỏ đáng mến và tin rằng mình đang làm điều tốt đẹp nhất cho tất cả mọi người.' },
    chouka: { name: 'Paola', color: '#668040', img: 'images/chouka.jpg', desc: 'Bạn luôn bật ngược lại trước áp lực bên ngoài, nhưng lại che giấu nỗi sợ chìm nghỉm khi không còn điểm tựa quen thuộc.' },
    wasu:   { name: 'Walpurgisnacht', color: '#a60084', img: 'images/wasu-witch.webp', desc: 'Bạn là cơn bão của những mảnh ký ức và cảm xúc dồn nén — xoay vòng vô định nhưng đủ sức làm thay đổi cả một thế giới.' },
    kyubey: { name: 'Incubator (Kyubey)', color: '#e5e5e5', img: 'images/kyubey.jpg', desc: 'Bạn không bị bóng tối nuốt chửng; ngược lại, bạn đứng ngoài quan sát mọi bi kịch bằng con mắt lạnh lùng và tính toán tuyệt đối.' }
  }
};

const quizQuestions = {
  mptn: [
    { q: 'Bạn thức dậy và thấy mình đang đứng ở một hành lang xa lạ lúc nửa đêm. Phản xạ đầu tiên của bạn là?', opts: [['Gọi khẽ xem có ai đang bị kẹt ở đây không.', 'madoka'], ['Đứng im quan sát lối thoát và đếm bước chân.', 'homura'], ['Trấn an bản thân rồi bước chậm ra phía có ánh sáng.', 'mami'], ['Lao thẳng tới cửa cuối hành lang để xem chuyện gì.', 'sayaka']] },
    { q: 'Một người bạn đột nhiên nổi giận và nói lời tổn thương bạn trước đám đông. Bạn làm gì?', opts: [['Im lặng chịu đựng, nghĩ chắc bạn ấy đang rất mệt mỏi.', 'madoka'], ['Rời đi ngay, không giải thích nhưng tự khắc ghi vào lòng.', 'kyoko'], ['Cãi lại ngay tại chỗ vì thấy điều đó quá bất công.', 'sayaka'], ['Phân tích lý do vì sao họ lại mất bình tĩnh đến thế.', 'kyubey']] },
    { q: 'Nhóm bạn chuẩn bị đi dã ngoại nhưng kế hoạch phút chót bị hỏng hoàn toàn. Bạn sẽ?', opts: [['Cười xòa và nghĩ ra một trò vui ngớ ngẩn để đỡ chán.', 'nagisa'], ['Tự động nhận lo hết đồ ăn và lịch trình dự phòng.', 'mami'], ['Khó chịu nhẹ vì mọi thứ bị đảo lộn ngoài dự tính.', 'chouka'], ['Vẫn đi theo cảm hứng, thấy đâu hay thì ghé đó.', 'wasu']] },
    { q: 'Nếu được tặng một chiếc đồng hồ có thể làm một việc duy nhất, bạn chọn?', opts: [['Quay lại một ngày bạn muốn bảo vệ một người quan trọng.', 'homura'], ['Dừng lại ở buổi tối vui vẻ nhất bên những người thân yêu.', 'nagisa'], ['Cho bạn thêm thời gian suy nghĩ kỹ trước mọi quyết định.', 'chouka'], ['Đo lường chính xác kết quả trước khi bỏ công sức.', 'kyubey']] },
    { q: 'Bạn bước vào một lớp học mới nơi chẳng ai quen biết bạn. Cách bạn hòa nhập là?', opts: [['Chủ động bắt chuyện rôm rả để nhanh chóng thân thiết.', 'selema'], ['Ngồi ở góc lớp, chỉ để ý xem ai thực sự đáng tin.', 'homura'], ['Giữ khoảng cách vừa phải và tỏ ra lịch thiệp, chín chắn.', 'mami'], ['Mặc kệ ánh nhìn xung quanh, muốn nói chuyện thì tự tới.', 'kyoko']] },
    { q: 'Ai đó nhờ bạn giữ một bí mật có thể làm sứt mẻ cả nhóm. Bạn chọn cách nào?', opts: [['Giữ kín một mình dù rất mệt mỏi và cô độc.', 'homura'], ['Nói thẳng sự thật nếu thấy việc giấu giếm là sai trái.', 'sayaka'], ['Khéo léo sắp xếp mọi chuyện để mọi người không cãi nhau.', 'selema'], ['Cân nhắc lợi ích chung: cái nào ít thiệt hại nhất thì làm.', 'kyubey']] },
    { q: 'Trên đường về nhà trời bất chợt đổ mưa to, bạn chỉ có đúng một chiếc ô. Bạn sẽ?', opts: [['Nhường phần lớn ô cho người đi cạnh dù vai mình ướt hết.', 'madoka'], ['Hỏi xem họ có nhà gần đây không rồi cùng chạy về.', 'mami'], ['Bực mình vì quên xem dự báo thời tiết trước khi ra ngoài.', 'chouka'], ['Không che nữa, đội mưa đi luôn cho mát.', 'kyoko']] },
    { q: 'Bạn bắt gặp một con vật nhỏ đi lạc có vẻ đang sợ hãi. Bạn làm gì?', opts: [['Lấy chút đồ ăn đang cầm ra chia cho nó ăn ngay.', 'kyoko'], ['Lại gần nhẹ nhàng dỗ dành và tìm xem chủ nó ở đâu.', 'madoka'], ['Bày đủ trò làm mặt hài để chọc nó bớt sợ.', 'nagisa'], ['Quan sát từ xa xem nó có thực sự vô hại không.', 'chouka']] },
    { q: 'Khi phải làm việc nhóm với người cực kỳ bốc đồng, bạn thường?', opts: [['Nhắc thẳng rằng họ nên phân tích kỹ trước khi làm liều.', 'chouka'], ['Vui vẻ cổ vũ và cố gắng kéo tinh thần cả đội lên.', 'selema'], ['Chịu không nổi nên tự mình nhảy vào gánh luôn phần khó.', 'sayaka'], ['Kệ họ làm gì thì làm miễn đừng ảnh hưởng phần của mình.', 'kyoko']] },
    { q: 'Nếu có ai hỏi "Điều gì khiến bạn thấy mình thực sự tồn tại?", bạn nghĩ đến?', opts: [['Khi mình mang lại nụ cười hoặc giúp ích cho người khác.', 'madoka'], ['Khi ở cạnh một người khiến mình muốn bảo vệ mãi mãi.', 'homura'], ['Khi có ai đó gọi tên mình bằng sự chân thành.', 'wasu'], ['Khi mình vẫn còn cảm thấy hào hứng với những điều nhỏ bé.', 'nagisa']] },
    { q: 'Một ngày cuối tuần hoàn toàn rảnh rỗi, bạn thích làm gì nhất?', opts: [['Ở nhà pha đồ uống ngon, đọc sách trong không gian yên tĩnh.', 'mami'], ['Ăn vặt thả ga, lăn lộn xem thứ gì vui vui cả ngày.', 'nagisa'], ['Đi dạo một mình đến nơi chẳng ai biết mình là ai.', 'wasu'], ['Lên kế hoạch chỉnh chu cho cả tuần sắp tới.', 'chouka']] },
    { q: 'Bạn nhìn thấy một món đồ mà bạn đã muốn rất lâu nhưng giá lại hơi cao. Bạn sẽ?', opts: [['Cân nhắc kỹ công dụng và độ bền rồi mới quyết định.', 'kyubey'], ['Chần chừ mãi rồi thôi, để dành tiền cho lúc cần hơn.', 'homura'], ['Nhờ bạn bè góp ý xem có hợp với mình không.', 'selema'], ['Thích quá thì cố gắng tiết kiệm bằng được để mua.', 'sayaka']] },
    { q: 'Trong một trò chơi sinh tồn cùng nhóm bạn, vai trò bạn dễ nhận nhất là?', opts: [['Người dẫn đường và giữ tinh thần đoàn kết cho cả đội.', 'mami'], ['Người trinh sát đi trước, tính toán bẫy và đường lui.', 'homura'], ['Người xông pha tuyến đầu để che chắn cho đồng đội.', 'sayaka'], ['Người giữ túi đồ ăn và tìm cách sống sót thực tế nhất.', 'kyoko']] },
    { q: 'Bạn vô tình phát hiện người mình ngưỡng mộ cũng có mặt yếu đuối. Phản ứng của bạn?', opts: [['Thấy thương hơn và muốn ở bên chia sẻ với họ.', 'madoka'], ['Ngạc nhiên chút thôi, vì ai chẳng có lúc mệt mỏi.', 'kyoko'], ['Lẳng lặng hỗ trợ mà không nói ra để họ khỏi ngại.', 'chouka'], ['Tò mò không biết điều gì khiến họ thay đổi như vậy.', 'wasu']] },
    { q: 'Khi bị hiểu lầm nhưng giải thích lúc này chỉ làm mọi thứ rối hơn, bạn chọn?', opts: [['Im lặng chịu đựng, miễn kết quả cuối cùng ổn là được.', 'homura'], ['Vẫn cố nói cho bằng rõ vì ghét bị oan ức.', 'sayaka'], ['Đợi mọi người bình tĩnh lại rồi mới phân tích từng điểm.', 'chouka'], ['Không quan tâm lắm, ai tin thì tin không tin thì thôi.', 'kyoko']] },
    { q: 'Bạn mơ thấy mình đứng giữa một thành phố không có bóng người nào. Cảm giác đầu tiên là?', opts: [['Sợ sự cô độc và muốn chạy đi tìm một tiếng nói quen thuộc.', 'mami'], ['Thấy nhẹ nhõm lạ kỳ vì không còn phải lo lắng cho ai.', 'homura'], ['Hào hứng khám phá xem mình có thể làm gì ở nơi này.', 'nagisa'], ['Tự hỏi mình thực sự là ai trong thế giới trống rỗng này.', 'wasu']] },
    { q: 'Khi một người lạ khen bạn rất dễ thương và đáng mến, bạn thường?', opts: [['Cười tươi cảm ơn và nhanh chóng làm quen với họ.', 'selema'], ['Ngượng chín mặt và lúng túng không biết đáp sao.', 'chouka'], ['Nghi ngờ xem họ có đang muốn nhờ vả gì không.', 'kyubey'], ['Mỉm cười lịch sự nhưng trong lòng thấy hơi xa cách.', 'mami']] },
    { q: 'Nếu được chọn một món quà tặng bất kỳ cho người bạn thân nhất, bạn sẽ?', opts: [['Món đồ thủ công bạn tự tay làm dù mất nhiều thời gian.', 'selema'], ['Một bữa ăn thật ngon hai đứa thích ăn nhất.', 'kyoko'], ['Thứ họ đang cần nhất mà họ ngại không dám mua.', 'madoka'], ['Món quà mang ý nghĩa gợi nhớ kỷ niệm chung của cả hai.', 'wasu']] },
    { q: 'Khi nghe một bản nhạc buồn lúc đêm khuya, bạn thường nghĩ gì?', opts: [['Nhớ về những lời hứa và quyết định trong quá khứ.', 'homura'], ['Tưởng tượng ra đủ thứ viễn cảnh lãng mạn hoặc bi tráng.', 'sayaka'], ['Thấy lòng dịu lại và muốn ngủ một giấc thật sâu.', 'nagisa'], ['Chỉ phân tích giai điệu xem sao nó lại gây cảm xúc như vậy.', 'kyubey']] },
    { q: 'Bạn vô tình làm hỏng đồ dùng của người khác. Cách bạn xử lý?', opts: [['Lập tức xin lỗi rối rít và đề nghị đền lại bằng được.', 'madoka'], ['Ngại ngùng nhận lỗi rồi nghĩ cách sửa lại khéo léo nhất.', 'selema'], ['Nói thẳng và mua ngay món mới tương đương trả lại.', 'kyoko'], ['Đánh giá mức độ thiệt hại trước khi đưa ra phương án.', 'kyubey']] },
    { q: 'Mọi người đang tranh cãi rất căng về hai hướng giải quyết. Bạn đứng ở đâu?', opts: [['Cố hòa giải để đôi bên lắng nghe cảm xúc của nhau.', 'madoka'], ['Chọn phương án mang lại hiệu quả thực tế cao nhất.', 'kyubey'], ['Bảo vệ phương án mà bạn tin là công bằng và đúng đắn.', 'sayaka'], ['Đứng ngoài nghe hết rồi mới chỉ ra lỗ hổng của cả hai.', 'chouka']] },
    { q: 'Một ngày nọ bạn phát hiện ai cũng nhìn mình như người quen, nhưng không ai nhớ rõ tên bạn. Bạn?', opts: [['Thấy buồn cười và thấy bản thân thật kỳ lạ.', 'wasu'], ['Cảm thấy hụt hẫng vì sợ mình không hề quan trọng.', 'mami'], ['Lập tức đi tìm hiểu xem nguyên nhân bất thường từ đâu.', 'homura'], ['Nhún vai bỏ qua, miễn được sống tự do là ổn.', 'kyoko']] },
    { q: 'Nếu phải gạt bỏ một thứ để đạt được mục tiêu lớn hơn, bạn thấy khó bỏ nhất là?', opts: [['Niềm tin và sự ấm áp giữa người với người.', 'madoka'], ['Kỷ niệm gắn với người mình không thể quên.', 'homura'], ['Sự công nhận của những người xung quanh.', 'mami'], ['Cảm giác tự hào về nguyên tắc của bản thân.', 'sayaka']] },
    { q: 'Khi bị ép làm một việc mà bạn chẳng hiểu ý nghĩa là gì, bạn sẽ?', opts: [['Hỏi thẳng mục đích cuối cùng rồi mới chịu bắt tay làm.', 'kyubey'], ['Làm theo qua loa cho xong rồi đi tìm thứ thú vị hơn.', 'nagisa'], ['Cố tìm cách biến nó thành việc hữu ích cho cả nhóm.', 'selema'], ['Từ chối thẳng nếu thấy việc đó vô nghĩa.', 'kyoko']] },
    { q: 'Trong buổi tiệc đông người, bạn thường ở vị trí nào?', opts: [['Khu bàn đồ ăn, vừa nhâm nhi vừa trò chuyện rôm rả.', 'nagisa'], ['Chăm chút xem khách khứa có thiếu thứ gì không.', 'mami'], ['Góc khuất yên tĩnh, quan sát xem mọi người đang làm gì.', 'wasu'], ['Đứng cạnh một người thân duy nhất suốt cả buổi.', 'homura']] },
    { q: 'Bạn đang giữ một cơ hội rất hiếm nhưng chỉ có thể nhường cho một người khác hoặc tự dùng. Bạn sẽ?', opts: [['Nhường cho người đang cần nó hơn mình.', 'madoka'], ['Tự dùng nếu mình chắc chắn làm tốt hơn ai hết.', 'kyubey'], ['Phân vân mãi vì sợ làm người kia thất vọng.', 'mami'], ['Chia sẻ hoặc tìm cách để cả hai đều không bị thiệt.', 'selema']] },
    { q: 'Điều gì khiến bạn dễ mất kiên nhẫn nhất ở người khác?', opts: [['Hành động hấp tấp mà chẳng chịu suy nghĩ trước sau.', 'chouka'], ['Sự giả tạo, nói một đằng làm một nẻo.', 'sayaka'], ['Sự lãng phí đồ ăn hoặc công sức của người khác.', 'kyoko'], ['Cứ mãi chần chừ không chịu đưa ra quyết định hợp lý.', 'kyubey']] },
    { q: 'Khi gặp lại một người bạn cũ đã rất lâu không liên lạc, bạn sẽ?', opts: [['Ríu rít kể đủ chuyện trên trời dưới biển như chưa từng xa.', 'nagisa'], ['Hỏi han nhẹ nhàng và tinh tế về cuộc sống hiện tại của họ.', 'mami'], ['Hơi bối rối nhưng vẫn cố tỏ ra điềm đạm, tự nhiên.', 'chouka'], ['Tự hỏi không biết họ còn nhớ mình của trước đây không.', 'wasu']] },
    { q: 'Nếu cuộc đời bạn là một cuốn truyện, thể loại bạn muốn nhất là?', opts: [['Một câu chuyện ấm áp nơi ai cũng được hạnh phúc.', 'madoka'], ['Một vòng lặp kịch tính nơi bạn làm chủ được kết cục.', 'homura'], ['Một chuyến phiêu lưu vui nhộn đầy màu sắc bất ngờ.', 'nagisa'], ['Một tác phẩm bí ẩn khiến người đọc phải đoán mãi.', 'wasu']] },
    { q: 'Bạn nhận ra mình đang đứng trước một lựa chọn mà bên nào cũng có người bị tổn thương. Bạn sẽ?', opts: [['Tự gánh phần thiệt về phía mình.', 'madoka'], ['Chọn con đường giữ an toàn cho người quan trọng nhất.', 'homura'], ['Chọn phương án ít tổn thất tổng thể nhất dù bị ghét.', 'kyubey'], ['Cố chấp đi tìm một con đường thứ ba không ai nghĩ tới.', 'sayaka']] },
    { q: 'Thứ gì thường khiến bạn thấy tự ti hoặc ngại ngùng nhất?', opts: [['Khi thấy mình quá vụng về hoặc dễ xúc động trước bạn bè.', 'chouka'], ['Khi bị ai đó nhìn thấu nỗi sợ cô đơn bên trong.', 'mami'], ['Khi không chắc bản thân có thực sự thuộc về nhóm không.', 'selema'], ['Khi chẳng biết mình thực sự muốn gì cho tương lai.', 'wasu']] },
    { q: 'Bạn vừa hoàn thành xong một dự án rất khó. Việc đầu tiên bạn làm là?', opts: [['Tự thưởng cho mình một món ngon thật đã.', 'kyoko'], ['Chụp lại hoặc kể ngay cho cả nhóm cùng ăn mừng.', 'selema'], ['Thở phào rồi kiểm tra lại xem còn sót lỗi nào không.', 'chouka'], ['Ăn mừng nhẹ rồi bắt tay luôn vào mục tiêu kế tiếp.', 'kyubey']] },
    { q: 'Khi ai đó khóc ngay trước mặt bạn, phản ứng tự nhiên của bạn là?', opts: [['Ôm họ hoặc ngồi cạnh im lặng cho tới khi họ nguôi ngoai.', 'madoka'], ['Lúng túng đi mua đồ ăn hoặc khăn giấy đưa cho họ.', 'nagisa'], ['An ủi nhẹ nhàng và nói rằng họ không cần gồng nữa.', 'mami'], ['Muốn hỏi rõ ai đã làm họ ra nông nỗi này.', 'sayaka']] },
    { q: 'Nếu phải rời đi khỏi thành phố hiện tại mà chỉ mang được 1 thứ, bạn chọn?', opts: [['Món kỷ vật của người mình thương nhớ nhất.', 'homura'], ['Cuốn sổ tay ghi lại những kỷ niệm cùng bạn bè.', 'selema'], ['Một ít đồ thiết yếu gọn nhẹ, đi đâu cũng sống được.', 'kyoko'], ['Chẳng mang gì cả, bắt đầu lại một danh tính hoàn toàn mới.', 'wasu']] },
    { q: 'Ngay lúc này, một giọng nói thì thầm hỏi bạn có muốn thay đổi hiện tại không. Bạn đáp?', opts: [['"Có, nếu điều đó giúp mọi người không còn đau khổ nữa."', 'madoka'], ['"Có, miễn là tôi có thể giữ lấy người ấy an toàn."', 'homura'], ['"Chưa vội, tôi cần nghe rõ toàn bộ điều kiện trước đã."', 'kyubey'], ['"Không cần phép màu, tôi tự giải quyết được cuộc đời mình."', 'kyoko']] }
  ],
  witch: [
    { q: 'Khi bạn rơi vào khoảnh khắc tuyệt vọng nhất, thế giới xung quanh trong mắt bạn biến thành?', opts: [['Một vùng trời trắng xóa lặng ngắt, chẳng còn tiếng khóc.', 'madoka'], ['Một đoàn rước lặng lẽ lặp đi lặp lại trong bóng tối.', 'homura'], ['Một bàn tiệc trà ấm áp nhưng không có chiếc ghế nào có khách.', 'mami'], ['Một khán phòng ngập nước vang vọng tiếng nhạc buồn.', 'sayaka']] },
    { q: 'Nỗi sợ nào âm thầm bám lấy bạn nhiều nhất khi màn đêm buông xuống?', opts: [['Sợ bị bỏ lại hoàn toàn một mình không ai nhớ tới.', 'mami'], ['Sợ mất đi chỗ dựa duy nhất và bị nhấn chìm.', 'chouka'], ['Sợ mọi cố gắng và lý tưởng của mình đều là vô nghĩa.', 'kyoko'], ['Sợ mình đang đánh mất chính bản thân, không còn là ai cả.', 'wasu']] },
    { q: 'Nếu cảm xúc tiêu cực của bạn mang một hình dáng, nó giống thứ gì nhất?', opts: [['Một cơn bão lớn cuốn phăng mọi thứ trên đường đi.', 'wasu'], ['Một món đồ chơi dễ thương nhưng bên trong đầy răng sắc.', 'nagisa'], ['Một chiếc gối cắm đầy kim nhưng được khâu bằng chỉ đẹp.', 'selema'], ['Một ngọn lửa cháy âm ỉ trong không gian trống rỗng.', 'kyoko']] },
    { q: 'Bạn muốn đối mặt với những người đã từng làm tổn thương mình như thế nào?', opts: [['Tha thứ cho tất cả bằng cách xóa sạch mọi nỗi đau.', 'madoka'], ['Đóng cửa thế giới lại, tự giam mình để không ai chạm tới.', 'homura'], ['Cho họ thấy nỗi đau của mình qua từng giai điệu không lời.', 'sayaka'], ['Phớt lờ cảm xúc đó — điều gì đã qua không còn giá trị.', 'kyubey']] },
    { q: 'Khi mất kiểm soát hoàn toàn, điều gì thường kích hoạt cơn giận hoặc nỗi buồn của bạn?', opts: [['Sự phản bội từ người hoặc lý tưởng mà bạn tin tuyệt đối.', 'sayaka'], ['Cảm giác bị hối tiếc vì một điều ước quá nhỏ bé trong quá khứ.', 'nagisa'], ['Bị người khác nhìn thấu lớp mặt nạ vui vẻ bạn luôn cố giữ.', 'selema'], ['Nhận ra mình đã làm sai dù đã cố kiểm soát mọi thứ.', 'chouka']] },
    { q: 'Một không gian trú ẩn an toàn trong tâm trí bạn sẽ trông như thế nào?', opts: [['Biển rộng bất tận nhưng bạn chỉ nổi được nhờ một chiếc phao.', 'chouka'], ['Căn phòng đầy bánh kẹo và đồ ngọt phủ kín mọi ngóc ngách.', 'nagisa'], ['Rạp hát khổng lồ với những ánh đèn quay cuồng không ngừng.', 'wasu'], ['Khu vườn tĩnh lặng nơi bạn không còn phải nghe thấy điều gì.', 'homura']] },
    { q: 'Khi có ai đó tiến quá gần đến vết thương lòng của bạn, bạn sẽ?', opts: [['Dùng nụ cười dịu dàng che đi để họ khỏi lo lắng hay nghi ngờ.', 'selema'], ['Tạo ra khoảng cách lạnh lùng và tự phủ định sự quan tâm đó.', 'homura'], ['Phản ứng gay gắt để đẩy họ ra xa trước khi bị tổn thương.', 'kyoko'], ['Níu giữ họ lại vì sợ nếu họ đi mất thì mình sẽ lại cô độc.', 'mami']] },
    { q: 'Bạn thường nghĩ gì về khái niệm "hy sinh vì người khác"?', opts: [['Nếu một lần đánh đổi cứu được tất cả, mình sẵn sàng làm.', 'madoka'], ['Chỉ có thể hy sinh vì duy nhất một người xứng đáng.', 'homura'], ['Đó là sự trao đổi năng lượng cần thiết để duy trì cân bằng.', 'kyubey'], ['Mình đã cố giúp mà, sao cuối cùng lại chẳng còn ai bên cạnh?', 'mami']] },
    { q: 'Một món đồ bị vỡ tan trước mặt bạn. Cảm xúc thoáng qua đầu tiên là?', opts: [['Nhớ về những thứ mình từng ước nhưng đã lỡ tay đánh mất.', 'nagisa'], ['Tự nhủ có cố nhặt lại cũng chẳng còn như xưa nữa.', 'kyoko'], ['Thấy đau nhói như chính niềm tin của mình vừa rạn nứt.', 'sayaka'], ['Ngồi xuống cẩn thận khâu vá lại, cố giữ dáng vẻ hoàn hảo.', 'selema']] },
    { q: 'Nếu phải mang một "bản chất" gắn liền với linh hồn mình, bạn chọn?', opts: [['Từ bi — gánh hết đau khổ thay cho thế gian.', 'madoka'], ['Cố chấp — bám lấy điều mình khao khát đến tận cùng.', 'nagisa'], ['Si tình — sống chết trọn vẹn cho một cảm xúc sâu nặng.', 'sayaka'], ['Vô định — xoay vòng mãi không tìm được điểm dừng.', 'wasu']] },
    { q: 'Bạn bước vào một căn phòng toàn gương soi. Thứ bạn ngại nhìn thấy nhất là?', opts: [['Sự trống rỗng trong ánh mắt khi không còn mục tiêu nào.', 'kyoko'], ['Hình ảnh một kẻ luôn phải giả vờ mạnh mẽ để không bị bỏ rơi.', 'mami'], ['Một bản sao vô hồn không còn nhớ tên thật của chính mình.', 'wasu'], ['Cái giá thực sự mình phải trả để giữ mọi người bên cạnh.', 'homura']] },
    { q: 'Trong giấc mơ lặp đi lặp lại, bạn thường làm gì?', opts: [['Cứ chạy mãi về phía trước nhưng sân khấu dưới chân cứ quay ngược.', 'wasu'], ['Ngồi chờ ở bàn trà mà chẳng bao giờ nghe tiếng gõ cửa.', 'mami'], ['Cố giữ chặt mặt nước để không bị kéo ngược xuống đáy.', 'chouka'], ['Đứng nhìn cả thế giới vỡ vụn từ một nơi rất xa và lạnh.', 'kyubey']] },
    { q: 'Điều gì khiến bạn dễ bật cười cay đắng nhất?', opts: [['Nghe ai đó nói "mọi chuyện rồi sẽ tự ổn thôi".', 'kyoko'], ['Nhận ra mình đã trao quá nhiều cho một lời hứa mong manh.', 'sayaka'], ['Bị người ta hiểu lầm là hoàn toàn bình thường và vô hại.', 'nagisa'], ['Thấy mọi người cứ lặp đi lặp lại cùng một sai lầm.', 'kyubey']] },
    { q: 'Nếu bạn có thể xóa bỏ một cảm xúc khỏi con người mình, đó là?', opts: [['Nỗi sợ cô độc dai dẳng mỗi khi ở một mình.', 'mami'], ['Cảm giác bất lực khi không bảo vệ được điều mình muốn.', 'homura'], ['Sự hối hận muộn màng về một lựa chọn quá ngây thơ.', 'nagisa'], ['Tất cả cảm xúc — vì không có cảm xúc thì sẽ chẳng đau nữa.', 'kyubey']] },
    { q: 'Khi đứng trước ranh giới sụp đổ, câu nói nào giống tiếng lòng của bạn nhất?', opts: [['"Giá như mình đừng bao giờ tin rằng ai cũng sẽ thấu hiểu."', 'sayaka'], ['"Giá như ngay từ đầu mình đã tham lam hơn một chút."', 'nagisa'], ['"Làm ơn, đừng rời đi... hãy ở lại đây mãi mãi đi."', 'mami'], ['"Nếu chẳng còn cách nào khác, mình sẽ tự kết thúc tất cả."', 'madoka']] },
    { q: 'Thứ vũ khí phòng vệ thầm lặng của bạn trước cuộc sống khắc nghiệt là?', opts: [['Sự hài hước và vẻ ngoài ngây ngô khiến ai cũng hạ cảnh giác.', 'nagisa'], ['Tấm khiên lạnh lùng khiến chẳng ai dám lại gần.', 'homura'], ['Khả năng bật nảy lại ngay khi vừa bị đánh trúng.', 'chouka'], ['Lớp vỏ dễ mến khiến đối thủ khó lòng xuống tay.', 'selema']] },
    { q: 'Bạn nhìn thấy một đàn bướm đang bay về phía ngọn lửa. Bạn nghĩ gì?', opts: [['Thương chúng quá, giá có thể dập tắt mọi ngọn lửa trên đời.', 'madoka'], ['Giống hệt mình khi cố lao vào thứ biết rõ sẽ làm mình đau.', 'sayaka'], ['Quy luật tự nhiên thôi, cái gì rồi cũng sẽ tan biến.', 'kyubey'], ['Ít ra chúng còn có một mục tiêu để hướng tới.', 'wasu']] },
    { q: 'Khi mọi thứ xung quanh bạn sụp đổ cùng lúc, bạn có xu hướng?', opts: [['Tự rút lui và dựng một bức tường cao không ai bước vào nổi.', 'homura'], ['Vẫn mỉm cười bảo mọi người đừng lo, mình đang cứu lấy tất cả.', 'selema'], ['Bùng nổ như một cơn gió lốc quét qua tất cả mọi người.', 'wasu'], ['Lặng lẽ buông xuôi, để bản thân trôi theo cảm giác trống rỗng.', 'kyoko']] },
    { q: 'Đâu là "chiếc phao" tinh thần mà bạn sợ bị đâm thủng nhất?', opts: [['Niềm tin rằng mình đang làm điều đúng cho cả thế giới.', 'selema'], ['Sự bình tĩnh bề ngoài để che đi nỗi hoảng loạn bên trong.', 'chouka'], ['Kỷ niệm về những ngày còn được ở bên người mình thương.', 'mami'], ['Ý nghĩ rằng sự tồn tại của mình vẫn còn mang lại ý nghĩa.', 'kyoko']] },
    { q: 'Nếu phải nhốt mình trong một khung cảnh nghệ thuật, bạn chọn?', opts: [['Bức tranh cắt dán đầy kim chỉ và hoa văn thủ công.', 'selema'], ['Mái vòm khổng lồ bao phủ cả bầu trời đen kịt.', 'madoka'], ['Sân khấu xoay với những bánh răng cũ kỹ và con rối.', 'wasu'], ['Đoàn tàu cô độc chạy mãi dưới đại dương sâu thẳm.', 'sayaka']] },
    { q: 'Khi bạn nói dối để tự bảo vệ mình, bạn thường nói gì?', opts: [['"Mình ổn mà, tự làm một mình quen rồi."', 'mami'], ['"Chẳng sao đâu, thứ đó mình cũng không cần nữa."', 'kyoko'], ['"Không phải mình đau buồn đâu, chỉ là đang tính toán thôi."', 'kyubey'], ['"Chỉ cần giữ nụ cười này là mọi người sẽ vui thôi."', 'selema']] },
    { q: 'Ai đó bất ngờ ôm bạn thật chặt khi bạn đang gồng mình. Phản ứng của bạn?', opts: [['Bật khóc nức nở vì cuối cùng cũng có người ở lại.', 'mami'], ['Cứng đờ người vì lâu rồi không quen được quan tâm như vậy.', 'homura'], ['Cười gượng rồi nhẹ nhàng gỡ ra vì ngại để lộ điểm yếu.', 'chouka'], ['Hỏi khẽ xem họ có thực sự biết mình là ai không.', 'wasu']] },
    { q: 'Trong mắt người ngoài, điều gì ở bạn dễ bị hiểu lầm nhất?', opts: [['Tưởng bạn lạnh lùng vô cảm, nhưng thật ra chỉ đang cố chịu đựng.', 'homura'], ['Tưởng bạn vô tư chẳng biết buồn, nhưng thật ra hối hận rất nhiều.', 'nagisa'], ['Tưởng bạn cứng cỏi chẳng biết sợ, nhưng thật ra rất cô đơn.', 'kyoko'], ['Tưởng bạn tốt bụng vô điều kiện, nhưng thật ra luôn có mục đích.', 'kyubey']] },
    { q: 'Khi phải đánh đổi một điều rất quý để thoát khỏi nỗi đau, bạn sẽ?', opts: [['Chịu đựng thêm chút nữa, biết đâu vẫn có thể cứu được ai đó.', 'madoka'], ['Chấp nhận đánh đổi để bảo vệ thứ duy nhất không thể mất.', 'homura'], ['Tự hỏi liệu có thứ gì xứng đáng với nỗi đau đó không.', 'kyoko'], ['Lạnh lùng cân đo giữa chi phí và kết quả đạt được.', 'kyubey']] },
    { q: 'Nếu cuộc đời có nút "Tua lại", bạn sợ điều gì nhất khi bấm vào?', opts: [['Sợ lại lặp lại đúng những nỗi đau cũ mà không đổi được gì.', 'wasu'], ['Sợ lại phải nhìn người mình yêu thương rời đi lần nữa.', 'homura'], ['Sợ bản thân vẫn yếu lòng và ước đúng điều ngây thơ ấy.', 'nagisa'], ['Sợ sẽ đánh mất những ký ức đau nhưng rất thật.', 'sayaka']] },
    { q: 'Bạn đang lạc giữa một biển sương mù trắng xóa. Thứ gì kéo bạn lại mặt đất?', opts: [['Một giọng nói dịu dàng gọi tên mình từ xa.', 'madoka'], ['Một miếng bánh ngọt hay thứ gì gợi cảm giác ấm áp.', 'nagisa'], ['Một tiếng đàn buồn vang lên giữa không trung.', 'sayaka'], ['Một điểm tựa chắc chắn giúp mình không bị chìm xuống.', 'chouka']] },
    { q: 'Điều gì khiến bạn thấy khó tha thứ cho chính bản thân mình nhất?', opts: [['Đã quá tin tưởng và đặt hết trái tim vào một người không đáng.', 'sayaka'], ['Đã không đủ dũng khí nói ra điều mình thực sự muốn.', 'nagisa'], ['Đã vô tình làm tổn thương người khác chỉ vì cố gắng giúp họ.', 'selema'], ['Đã đánh mất sự kiểm soát và để cảm xúc kéo mình đi xa.', 'chouka']] },
    { q: 'Khi nghe người khác gọi bạn là "người tốt", bạn cảm thấy thế nào?', opts: [['Vui nhưng cũng thấy nặng nề vì phải luôn cố làm tốt hơn.', 'madoka'], ['Thấy hơi buồn cười vì bên trong mình chẳng hoàn hảo thế.', 'selema'], ['Thấy mình như đang lừa dối họ bằng một lớp vỏ đẹp.', 'mami'], ['Thấy khái niệm tốt hay xấu thật ra chẳng có ý nghĩa gì.', 'kyubey']] },
    { q: 'Nếu nỗi buồn của bạn có âm thanh, nó sẽ nghe giống gì?', opts: [['Tiếng bánh răng rít lên chậm rãi giữa cơn gió mạnh.', 'wasu'], ['Tiếng violin ngân dài đơn độc trong hội trường vắng.', 'sayaka'], ['Tiếng nước vỗ đều đều vào một chiếc phao trôi vô định.', 'chouka'], ['Sự im lặng tuyệt đối không còn bất kỳ tạp âm nào.', 'madoka']] },
    { q: 'Bạn cảm thấy mình dễ "tổn thương" nhất khi ở trong tình huống nào?', opts: [['Phải đứng nhìn người khác đau khổ mà chẳng làm gì được.', 'madoka'], ['Khi mọi người quay lưng và để mình ở lại một mình.', 'mami'], ['Khi kế hoạch mình dựng công phu bị phá vỡ bất ngờ.', 'chouka'], ['Khi bị ép buộc phải nhìn thẳng vào sự vô nghĩa của mọi thứ.', 'kyoko']] },
    { q: 'Thứ ánh sáng nào vẫn còn le lói trong bạn ngay cả lúc đen tối nhất?', opts: [['Hy vọng rằng ai đó sẽ mỉm cười khi nhớ tới mình.', 'selema'], ['Quyết tâm không bao giờ để người ấy phải khóc nữa.', 'homura'], ['Khao khát được sống thật tự do không bị ràng buộc.', 'kyoko'], ['Sự tò mò về câu trả lời cuối cùng của vũ trụ.', 'kyubey']] },
    { q: 'Nếu ai đó đến phá vỡ "kết giới" an toàn mà bạn tự dựng lên, bạn sẽ?', opts: [['Hoang mang và phản kháng dữ dội vì sợ lại bị tổn thương.', 'chouka'], ['Lặng lẽ buông tay, để họ nhìn thấy sự thật phía sau.', 'homura'], ['Đón chào họ như một vị khách quý không muốn cho về.', 'mami'], ['Nhìn thẳng vào họ xem họ có chịu nổi sức nóng của cơn bão.', 'wasu']] },
    { q: 'Bạn nghĩ bi kịch lớn nhất của con người là gì?', opts: [['Có quá nhiều hy vọng rồi lại sụp đổ vì chính hy vọng đó.', 'kyubey'], ['Yêu thương quá sâu đậm đến mức tự hủy hoại chính mình.', 'sayaka'], ['Sống cả đời mà chẳng bao giờ biết mình thực sự là ai.', 'wasu'], ['Nhận ra sự cố gắng bao lâu nay đều chỉ là vô nghĩa.', 'kyoko']] },
    { q: 'Nếu phải rời bỏ thế giới này, bạn muốn để lại điều gì phía sau?', opts: [['Một thế giới nhẹ nhàng hơn, nơi không ai phải khóc nữa.', 'madoka'], ['Một dấu ấn đủ lớn để không ai có thể quên mất mình.', 'wasu'], ['Sự an toàn trọn vẹn cho người mà mình trân quý nhất.', 'homura'], ['Một lời nhắc rằng những điều nhỏ bé cũng rất quý giá.', 'nagisa']] },
    { q: 'Cuối cùng, nếu bóng tối đang hỏi "Bạn có muốn nghỉ ngơi mãi mãi không?", bạn đáp?', opts: [['"Có, nếu nó giúp xóa sạch mọi gánh nặng cho tất cả."', 'madoka'], ['"Không, tôi vẫn còn một lời hứa chưa thể buông tay."', 'homura'], ['"Không đời nào, tôi vẫn chưa chịu chìm xuống đâu."', 'chouka'], ['"Câu hỏi thật vô nghĩa — tôi vẫn còn việc phải hoàn tất."', 'kyubey']] }
  ]
};

let quizMode = 'mptn';
let quizIndex = 0;
let quizAnswers = [];

const quizModeMptnBtn = document.getElementById('quizModeMptnBtn');
const quizModeWitchBtn = document.getElementById('quizModeWitchBtn');
const quizTitle = document.getElementById('quizTitle');
const quizCounter = document.getElementById('quizCounter');
const quizProgressBar = document.getElementById('quizProgressBar');
const quizCard = document.getElementById('quizCard');
const quizQuestionText = document.getElementById('quizQuestionText');
const quizOptions = document.getElementById('quizOptions');
const quizPrevBtn = document.getElementById('quizPrevBtn');
const quizRestartBtn = document.getElementById('quizRestartBtn');
const quizResult = document.getElementById('quizResult');

function setQuizMode(mode) {
  quizMode = mode;
  quizIndex = 0;
  quizAnswers = [];
  if (quizModeMptnBtn) quizModeMptnBtn.classList.toggle('active', mode === 'mptn');
  if (quizModeWitchBtn) quizModeWitchBtn.classList.toggle('active', mode === 'witch');
  if (quizTitle) {
    quizTitle.textContent = mode === 'mptn'
      ? 'Bạn Sẽ Là Ma Pháp Thiếu Nữ Nào?'
      : 'Bạn Sẽ Hóa Thành Phù Thủy (Witch) Nào?';
  }
  if (quizCard) quizCard.style.display = 'block';
  if (quizResult) quizResult.style.display = 'none';
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const list = quizQuestions[quizMode];
  if (!list || !quizQuestionText || !quizOptions) return;

  const current = list[quizIndex];
  const total = list.length;
  if (quizCounter) quizCounter.textContent = `Câu ${quizIndex + 1} / ${total}`;
  if (quizProgressBar) quizProgressBar.style.width = `${((quizIndex + 1) / total) * 100}%`;
  if (quizPrevBtn) quizPrevBtn.disabled = quizIndex === 0;

  quizQuestionText.textContent = `${quizIndex + 1}. ${current.q}`;
  quizOptions.innerHTML = '';

  current.opts.forEach(([label, targetKey], optIdx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-option-btn' + (quizAnswers[quizIndex] === optIdx ? ' selected' : '');
    btn.textContent = label;
    btn.addEventListener('click', () => {
      quizAnswers[quizIndex] = optIdx;
      playTone(540, 0.05, 'sine', 0.05);
      if (quizIndex < total - 1) {
        quizIndex++;
        renderQuizQuestion();
      } else {
        showQuizResult();
      }
    });
    quizOptions.appendChild(btn);
  });
}

function showQuizResult() {
  const list = quizQuestions[quizMode];
  const metaGroup = quizMeta[quizMode];
  const scores = {};
  Object.keys(metaGroup).forEach(k => scores[k] = 0);

  list.forEach((item, idx) => {
    const chosen = quizAnswers[idx];
    if (chosen !== undefined && item.opts[chosen]) {
      const key = item.opts[chosen][1];
      if (scores[key] !== undefined) scores[key]++;
    }
  });

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [winnerKey, winnerScore] = sorted[0];
  const winner = metaGroup[winnerKey];
  const maxScore = Math.max(winnerScore, 1);

  if (quizCard) quizCard.style.display = 'none';
  if (quizResult) {
    quizResult.style.display = 'block';
    const bwStyle = (quizMode === 'witch' && (winnerKey === 'selema' || winnerKey === 'chouka'))
      ? 'filter: grayscale(100%) contrast(1.1);'
      : '';
    const rowsHtml = sorted.map(([k, sc]) => {
      const info = metaGroup[k];
      const pct = Math.round((sc / maxScore) * 100);
      return `
        <div class="score-row">
          <span>${info.name}</span>
          <div class="score-bar-bg"><div class="score-bar-fill" style="width:${pct}%; background:${info.color};"></div></div>
          <span style="text-align:right;">${sc} đ</span>
        </div>
      `;
    }).join('');

    quizResult.innerHTML = `
      <div class="result-banner" style="border-color:${winner.color};">
        <img src="${winner.img}" alt="${winner.name}" class="result-avatar" style="border-color:${winner.color}; ${bwStyle}" onerror="this.onerror=null; this.src='images/${winnerKey}.jpg';" />
        <div>
          <small style="color:#b8b0c8;">${quizMode === 'mptn' ? 'Kết quả Ma Pháp Thiếu Nữ' : 'Kết quả Phù Thủy (Witch)'}</small>
          <h3 style="margin:0.2rem 0; color:${winner.color};">${winner.name}</h3>
          <p style="margin:0;">${winner.desc}</p>
        </div>
      </div>
      <div class="score-breakdown">${rowsHtml}</div>
      <div class="result-actions">
        <button id="quizRetryBtn" type="button">↻ Làm lại bài này</button>
        <button id="quizSwitchModeBtn" type="button">${quizMode === 'mptn' ? '☾ Thử chế độ Witch (35 câu)' : '✦ Thử chế độ Ma Pháp Thiếu Nữ (35 câu)'}</button>
        <button id="quizApplyThemeBtn" type="button">Xem hồ sơ &amp; đổi màu sang ${winner.name}</button>
      </div>
    `;

    document.getElementById('quizRetryBtn')?.addEventListener('click', () => setQuizMode(quizMode));
    document.getElementById('quizSwitchModeBtn')?.addEventListener('click', () => setQuizMode(quizMode === 'mptn' ? 'witch' : 'mptn'));
    document.getElementById('quizApplyThemeBtn')?.addEventListener('click', () => {
      if (quizMode === 'witch' && corruption < 100) updateSoulGem(100 - corruption);
      if (quizMode === 'mptn' && corruption >= 100) updateSoulGem(-100);
      applyTheme(winnerKey);
      document.querySelector('.tab-btn[data-tab="timeline"]')?.click();
    });
  }
}

quizModeMptnBtn?.addEventListener('click', () => setQuizMode('mptn'));
quizModeWitchBtn?.addEventListener('click', () => setQuizMode('witch'));
quizPrevBtn?.addEventListener('click', () => {
  if (quizIndex > 0) {
    quizIndex--;
    renderQuizQuestion();
  }
});
quizRestartBtn?.addEventListener('click', () => setQuizMode(quizMode));

// Khởi chạy mặc định ở chế độ MPTN
setQuizMode('mptn');
