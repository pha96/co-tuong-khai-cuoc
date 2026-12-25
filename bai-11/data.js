// Dữ liệu bài 11: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Ngũ thất pháo tiến tam binh đối Bình phong mã, đến Xe 9 tiến 1 (0:47–1:07).
  const BASE = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [7, 0, 6, 2, 'Đen lên mã giữ tốt đầu.'],
    [7, 9, 6, 7, 'Đỏ ra mã phải.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra trực xe.'],
    [1, 0, 2, 2, 'Bình phong mã.'],
    [6, 6, 6, 5, 'Tiến tam binh.'],
    [2, 3, 2, 4, 'Đen tiến tốt 3.'],
    [1, 9, 0, 7, 'Đỏ ra mã biên.'],
    [0, 3, 0, 4, 'Tốt biên lên một bước.'],
    [1, 7, 2, 7, 'Thành thế Ngũ thất pháo.'],
    [2, 2, 1, 4, 'Ngoại mã phong xe.'],
    [0, 9, 0, 8, 'Đỏ nâng xe. Đây là định thức Ngũ thất pháo tiến tam binh kinh điển; đến đây Đen có khá nhiều lựa chọn.'],
  ];
  // Đại xuất xe (1:11–1:50).
  const DAI = [
    [0, 4, 0, 5, 'Nhân vật chính của bài: Tốt 1 tiến 1, đòi đổi binh ở đường biên.'],
    [0, 6, 0, 5, 'Đỏ ăn tốt. Đỏ có mã ở biên nên nói chung phải đối phó.'],
    [0, 0, 0, 5, 'Xe 1 tiến 5: từ đường biên xông thẳng lên tuyến hà của đối phương. Đây là đại xuất xe.'],
  ];
  // Diễn biến thường gặp sau đại xuất xe (8:01–8:26).
  const GIU = [
    [7, 9, 7, 5, 'Xe 2 tiến 4 để giữ binh 3.'],
    [0, 5, 3, 5, 'Xe 1 bình 4 chiếm lộ trong. Thời kỳ đầu Đen thường bay tượng ngay; về sau nước này được đi nhiều hơn.'],
    [0, 8, 5, 8, 'Xe 9 bình 4.'],
    [6, 0, 4, 2, 'Đen bay tượng. Đại khái thành một thế trận như vậy.'],
  ];
  // Đỏ mặc kệ tốt biên: Mã 3 tiến 4 (4:43–7:00).
  const BO_MA = [
    [0, 4, 0, 5, 'Tốt biên tiến bước thứ hai.'],
    [6, 7, 5, 5, 'Mã 3 tiến 4: mặc kệ. Đen đã tiến tốt liền hai bước mà chưa ra thêm quân chủ lực, Đỏ lấy nhanh đánh chậm.'],
    [0, 5, 0, 6, 'Đen phải ăn xuống; nhượng bộ lúc này chắc chắn bất lợi.'],
    [5, 5, 4, 3, 'Đã định thí mã biên thì không lùi về giữ nữa: mã ăn thẳng tốt đầu. Đen không dám ăn lại vì sẽ dính không tâm pháo.'],
    [2, 0, 4, 2, 'Mã Đỏ đang bắt mã, sau đó là xe. Đen bay tượng trước.'],
    [4, 3, 2, 4, 'Mã 5 thoái 7 ăn nốt tốt 3. Nước này cũng rất hung hãn.'],
    [1, 2, 1, 1, 'Pháo 2 thoái 1. Đen thấy rõ mã Đỏ không định chạy nên không vội.'],
    [2, 4, 3, 2, 'Đỏ chiếu một nước.'],
    [1, 1, 3, 1, 'Pháo 2 bình 4 cản chân mã.'],
    [0, 8, 3, 8, 'Xe 9 bình 6: hai bên giao tranh trực tiếp.'],
  ];
  // Tiểu xuất xe (8:26–10:24).
  const TIEU = [
    [2, 0, 4, 2, 'Đen bay tượng trước. Cũng có thể nâng xe ngay.'],
    [0, 8, 3, 8, 'Xe 9 bình 6.'],
    [0, 0, 0, 3, 'Xe 1 tiến 3: xe chỉ lên ba bước, đứng ở hàng tốt. Thầy Triệu tạm gọi là tiểu xuất xe.'],
    [7, 9, 7, 3, 'Xe 2 tiến 6 ép vào cánh trái của Đen.'],
  ];
  // Tượng 7 tiến 5 rồi hoành xe (12:10–12:54).
  const HOANH_OK = [
    [6, 0, 4, 2, 'Tượng 7 tiến 5.'],
    [7, 9, 7, 5, 'Đỏ thường nâng xe lên tuần hà trước. Nếu Đen vẫn tiến tốt biên thì thành biến đại xuất xe đã xem.'],
    [0, 0, 0, 1, 'Không muốn vào biến đó, Đen nâng hoành xe.'],
    [0, 8, 3, 8, 'Xe 9 bình 6.'],
    [0, 1, 5, 1, 'Xe 1 bình 6: Đen dồn hai xe về một cánh, sau này Xe 6 tiến 3 thành thế khá vững.'],
  ];
  // Tượng 3 tiến 5 rồi hoành xe: không thành lập (13:02–14:58).
  const HOANH_BAD = [
    [2, 0, 4, 2, 'Giả sử Đen bay tượng 3.'],
    [7, 9, 7, 3, 'Đỏ tiến xe qua hà.'],
    [0, 0, 0, 1, 'Đen cũng nâng hoành xe.'],
    [0, 8, 3, 8, 'Xe 9 bình 6.'],
    [0, 1, 5, 1, 'Xe 1 bình 6. Xe đi rồi, cánh phải của Đen trống trải.'],
  ];
  // Khởi mã cục, Tam bộ hổ, đổi xe (15:13–15:25).
  const KM = [
    [1, 9, 2, 7, 'Khởi mã cục.'],
    [2, 3, 2, 4, 'Đen tiến tốt 3.'],
    [1, 7, 0, 7, 'Pháo ra biên, nhường đường cho xe.'],
    [1, 0, 2, 2, 'Đen ra mã.'],
    [0, 9, 1, 9, 'Tam bộ hổ: ba nước đã ra xe.'],
    [0, 0, 1, 0, 'Đen ra xe đối mặt.'],
    [1, 9, 1, 5, 'Xe lên tuần hà.'],
    [1, 2, 0, 2, 'Bình pháo mời đổi xe.'],
    [1, 5, 1, 0, 'Đỏ đổi xe.'],
    [2, 2, 1, 0, 'Mã lùi về ăn lại.'],
  ];
  // Đại xuất xe trong cờ tán thủ (15:25–16:04).
  const TT = KM.concat([
    [6, 6, 6, 5, 'Đỏ tiến một binh.'],
    [1, 0, 2, 2, 'Đen nhảy mã lên lại.'],
    [7, 9, 6, 7, 'Hai bên đều phải ra quân.'],
    [7, 0, 8, 2, 'Đen ra mã biên.'],
    [8, 6, 8, 5, 'Đỏ tiến binh biên.'],
    [8, 0, 8, 1, 'Xe 9 tiến 1.'],
    [8, 5, 8, 4, 'Binh 1 tiến 1 qua sông. Đen phải đối phó, nếu không binh ăn tới sẽ bắt chết mã biên.'],
    [8, 3, 8, 4, 'Cờ tán thủ, Đen không thể dựng nhanh một thế công đủ bù quân mã. Phải ăn.'],
    [8, 9, 8, 4, 'Xe 1 tiến 5: đại xuất xe.'],
    [2, 0, 4, 2, 'Đen bay tượng để giữ tốt 3.'],
  ]);
  const TT_PHAO = TT.concat([[7, 7, 8, 7, 'Pháo 2 bình 1 ngắm mã biên.']]);
  // Đổi lấy tượng biên (16:48–18:07).
  const TT_TUONG = TT_PHAO.concat([
    [8, 1, 3, 1, 'Xe Đen ra lộ 4.'],
    [8, 7, 8, 2, 'Pháo ăn mã biên.'],
    [6, 0, 8, 2, 'Tượng ăn lại pháo.'],
    [8, 4, 8, 2, 'Xe ăn tượng biên.'],
    [2, 2, 3, 4, 'Mã 3 tiến 4 nhảy ra.'],
    [8, 2, 8, 4, 'Xe Đỏ sớm muộn phải lùi về: tiến rồi lùi, mất nước.'],
    [3, 4, 2, 6, 'Mã ăn binh, bắt pháo.'],
  ]);
  // Thực chiến: hai nhược điểm của đại xuất xe (18:18–19:25).
  const TT_HAI = TT.concat([
    [2, 9, 4, 7, 'Đỏ bay tượng.'],
    [8, 1, 3, 1, 'Xe 9 bình 4.'],
    [2, 6, 2, 5, 'Đỏ giải quyết vấn đề ở lộ 7: đổi binh.'],
    [2, 4, 2, 5, 'Tốt ăn binh.'],
    [4, 7, 2, 5, 'Tượng ăn lại.'],
    [7, 2, 7, 4, 'Pháo 8 tiến 2. Đi được vì mã biên đã sống; nước sau Đen sẽ đánh vào xe đang đứng ở tuyến hà.'],
  ]);
  // Đừng tiến tốt biên khi xe đối phương còn ở lộ đó (19:36–20:55).
  const VO_ICH = KM.concat([
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [7, 0, 8, 2, 'Đen nhảy mã biên.'],
    [6, 9, 4, 7, 'Đỏ bay tượng.'],
    [8, 3, 8, 4, 'Đen tiến tốt biên để làm sống mã. Bình thường không được đi nước này.'],
    [8, 6, 8, 5, 'Binh 1 tiến 1: Đỏ chắc chắn đòi đổi ngay.'],
    [8, 4, 8, 5, 'Đen ăn.'],
    [8, 9, 8, 5, 'Xe ăn lại và đã đứng ở tuần hà. Một nước xe này có hiệu suất của hai nước.'],
  ]);

  const art = {
    wave: { file: 'tranh/wave.jpg', w: 1280, h: 860, title: 'Sóng lừng ngoài khơi Kanagawa', by: 'Katsushika Hokusai, khoảng 1831',
      comp: 'Con sóng dựng lên từ mép trái tranh rồi chụp xuống mấy chiếc thuyền ở giữa. Núi Phú Sĩ chỉ còn là một chấm nhỏ phía xa.',
      chess: 'Đại xuất xe: sau một lần đổi binh, xe từ lộ biên dâng thẳng lên tuyến hà và lập tức đe doạ quân ở giữa bàn.',
      ov: [{ t: 'path', d: 'M 4 62 C 10 20, 34 4, 50 20 C 56 27, 55 36, 50 40' }, { t: 'ring', at: [64, 68], r: 5 }] },
    icarus: { file: 'tranh/icarus.jpg', w: 1280, h: 818, title: 'Phong cảnh với Icarus rơi', by: 'theo Pieter Bruegel Cha, khoảng 1560',
      comp: 'Người thợ cày chiếm giữa tranh và không ngẩng lên. Icarus rơi xuống biển ở tận góc phải dưới, chỉ còn thấy đôi chân.',
      chess: 'Khi hai bên quyết đấu ở trung lộ, chuyện ở đường biên là chuyện nhỏ. Hai nước tốt biên dễ thành hai nước không ai để ý.',
      ov: [{ t: 'ring', at: [41, 60], r: 13 }, { t: 'ring', at: [87, 91], r: 5, warn: true }] },
    concorde: { file: 'tranh/concorde.jpg', w: 1280, h: 908, title: 'Quảng trường Concorde', by: 'Edgar Degas, 1875',
      comp: 'Các nhân vật dồn cả về nửa phải và mép dưới. Giữa và bên trái tranh là một khoảng quảng trường trống.',
      chess: 'Đen đã bay tượng 3 mà còn đưa nốt xe sang cánh kia: quân dồn một bên, cánh phải bỏ trống. Hình cờ như vậy là không tốt, bất kể kết quả ván cờ.',
      ov: [{ t: 'poly', pts: [[9, 26], [58, 26], [58, 62], [9, 62]], warn: true }, { t: 'ring', at: [70, 50], r: 16 }] },
    gleaners: { file: 'tranh/gleaners.jpg', w: 1280, h: 958, title: 'Những người mót lúa', by: 'Jean-François Millet, 1857',
      comp: 'Ba người phụ nữ cúi xuống nhặt từng bông lúa sót. Những đống rơm lớn và cả vụ gặt nằm rất xa phía sau.',
      chess: 'Trong cờ tán thủ, nhịp tấn công chậm, không ai gặt được nhiều. Lợi ích của một binh, một tốt vì thế lớn hơn hẳn.',
      ov: [{ t: 'ring', at: [18.5, 68], r: 5 }, { t: 'ring', at: [38, 76], r: 5 }, { t: 'ring', at: [67, 57], r: 5 }, { t: 'poly', pts: [[13, 19], [45, 19], [45, 37], [13, 37]] }] },
  };

  g.LESSON = {
    no: 11,
    title: 'Đại xuất xe và tiểu xuất xe',
    lede: 'Ngoài trực xe và hoành xe còn một cách ra xe bá đạo từ đường biên: mạnh, nhưng phải trả bằng hai nước tốt.',
    source: 'Bài 11 – Thủ pháp xuất xe bá đạo: Đại xuất xe và Tiểu xuất xe',
    art,
    sections: [
      { nav: 'Đại xuất xe', title: 'Đại xuất xe: xe xông ra từ đường biên',
        board: { type: 'line', moves: BASE.concat(DAI, GIU), startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để đi đến định thức Ngũ thất pháo tiến tam binh.',
          stages: [
            { from: 0, ov: [], art: 'wave' },
            { from: 10, ov: [ring(0, 4)] },
            { from: 13, ov: [ring(0, 4), ring(0, 0)] },
            { from: 14, ov: [arrow([0, 4], [0, 5.6])] },
            { from: 16, ov: [{ t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }, arrow([0.3, 5.35], [5.6, 5.35], true), ring(6, 5, true)] },
            { from: 17, ov: [{ t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }, ring(7, 5)] },
            { from: 18, ov: [ring(3, 5), ring(7, 5)] },
          ] },
        body: [
          ['p', 'Trực xe và hoành xe là hai cách ra xe phổ biến và hiệu quả nhất. Nhưng còn những cách khác. Bài này nói về một cách ít gặp hơn mà khá bá đạo: <em>đại xuất xe</em>.'],
          ['moves'],
          ['p', 'Nhờ một lần đổi binh ở đường biên, xe lộ 1 của Đen lên thẳng tuyến hà của đối phương. Chiếm được tuyến hà là có ngay một nước tiên: Đen doạ <em>Xe 1 bình 7</em> ăn binh, Đỏ buộc phải đối phó.'],
          ['p', 'Bình thường Đỏ vẫn đổi binh rồi đi <em>Xe 2 tiến 4</em> để giữ. Bốn nước cuối trong danh sách là diễn biến thường gặp sau đó.'],
          ['key', 'Cái giá của đại xuất xe: tốt biên phải tiến hai bước trước khi xe ra được.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (0:47–1:50 và 8:01–8:26), đối chiếu với lời giảng và khung hình.'],
          ['artslot'],
        ] },

      { nav: 'Vì sao hiếm', title: 'Bá đạo như vậy, sao lại hiếm gặp?',
        board: { type: 'views', moves: BASE.concat(DAI), views: [
          { label: '1 · Hai nước tốt biên', ov: [arrow([0.4, 3], [0.4, 4.8], true), ring(0, 5)], art: 'icarus',
            cap: '<b>Tiền đề:</b> tốt 1 đã tiến hai bước. Trong dạng tấn công nhanh, hai bên quyết đấu ở trung lộ: người ta tiến hai bước binh giữa, mình tiến hai bước binh biên, hiệu suất khác nhau một trời một vực.' },
          { label: '2 · Mã biên của Đỏ', ov: [ring(0, 7, true), arrow([0, 5], [0, 6.6], true)],
            cap: '<b>Điều kiện tốt nhất:</b> đối phương có mã ở biên. Tốt biên ăn xuống là doạ luôn con mã, nên Đỏ thường phải đối phó, và xe Đen lên được tuyến hà.' },
          { label: '3 · Nếu không có mã biên', ov: [ring(0, 7), { t: 'band', x0: 3, x1: 8, y0: 5, y1: 9 }],
            cap: '<b>Nếu Đỏ nhảy mã chính:</b> Đỏ gần như không cần đối phó. Tốt biên Đen tiến ba bước, Đỏ đi ba nước quân chủ lực ở chỗ khác. Về hiệu suất, Đỏ chắc chắn lời.' },
        ] },
        body: [
          ['p', 'Nhìn qua, hai nước tiến tốt rồi đổi binh không làm Đen thiệt về bố trí quân. Vậy mà trong đa số khai cuộc ta không thấy đại xuất xe. Lý do nằm ở hiệu suất.'],
          ['list', [
            '<b>Tấn công nhanh:</b> gần như không bao giờ xuất hiện. Không ai có thời gian làm chuyện nhỏ ở đường biên.',
            '<b>Tấn công chậm:</b> cũng ít. Ngũ thất pháo tiến tam binh là trường hợp kinh điển; có khi cái tên đại xuất xe sinh ra từ chính biến này.',
          ]],
          ['key', 'Đại xuất xe có hiệu suất cao nhất khi đối phương nhảy mã biên. Không có con mã đó làm đích, hai nước tốt biên là hai nước chậm.'],
          ['src', 'Lời giảng 1:54–4:43.'],
          ['artslot'],
        ] },

      { nav: 'Đỏ mặc kệ', title: 'Mã 3 tiến 4: nguyên tắc lớn hơn một con mã',
        board: { type: 'line', pre: BASE, moves: BO_MA, startCap: 'Định thức Ngũ thất pháo tiến tam binh, lượt Đen. Đỏ có mã biên, tưởng như buộc phải đối phó với tốt biên.',
          stages: [
            { from: 1, ov: [arrow([0, 5], [0, 6.6], true), ring(0, 7, true)] },
            { from: 2, ov: [arrow([5, 5], [4.2, 3.4]), ring(0, 7, true)] },
            { from: 4, ov: [ring(4, 3), arrow([4, 3], [5.7, 2.2], true), ring(0, 7, true)] },
            { from: 6, ov: [ring(2, 4), ring(0, 7, true)] },
            { from: 8, ov: [arrow([3, 2], [3.85, 0.4], true)] },
            { from: 10, ov: [ring(3, 2), ring(3, 8), ring(0, 7, true)] },
          ] },
        body: [
          ['p', 'Ngay cả khi có mã ở biên, trong thực chiến Đỏ vẫn có biến mặc kệ. Cơ sở là ba nguyên tắc lớn: Đen tiến tốt liền hai bước mà chưa ra quân chủ lực, thì Đỏ chủ động xuất kích, sẵn sàng bỏ luôn mã biên.'],
          ['moves'],
          ['p', 'Biến này xuất hiện trong một ván khá nổi tiếng hơn mười năm trước: Thái Trung Thành tiên thắng Hứa Ngân Xuyên. Về sau ít người dùng, vì Đỏ cũng gánh rủi ro không nhỏ; nhưng nó gây cho Đen áp lực cực lớn.'],
          ['key', 'Giá trị của việc đưa quân chủ lực ra nhanh và phát huy tác dụng có lúc còn vượt giá trị của một con mã biên.'],
          ['p', 'Nhiều người mới học vừa vào ván đã bay tượng rồi tiến binh biên. Cờ như vậy là không chính thống; hiểu kỳ lý rồi thì hoàn toàn áp đảo được.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (4:43–7:00). Đoạn này nhận dạng nhiễu, đã đối chiếu thêm bằng lời giảng.'],
        ] },

      { nav: 'Tiểu xuất xe', title: 'Tiểu xuất xe: Xe 1 tiến 3',
        board: { type: 'line', pre: BASE, moves: TIEU, startCap: 'Định thức Ngũ thất pháo tiến tam binh, lượt Đen. Lần này tốt biên dừng lại, không qua sông.',
          stages: [
            { from: 0, ov: [ring(0, 4)] },
            { from: 3, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(4, 3), ring(0, 3)] },
            { from: 4, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(4, 3), arrow([7, 2], [8, 2]), arrow([3.4, 8], [3.4, 3.5], true)] },
          ] },
        body: [
          ['p', 'Trong khai cuộc này còn một cách ra xe phổ biến hơn: tốt biên tiến một bước rồi thôi, và xe đi lên phía sau nó. Trong cả hệ thống Ngũ thất pháo tiến tam binh, đây là một nhân vật trụ cột; ở các khai cuộc khác lại ít thấy.'],
          ['moves'],
          ['h', 'Xe đứng ở hàng tốt làm được gì?'],
          ['list', [
            '<b>Giữ tốt đầu</b>, để chuẩn bị <em>Pháo 8 bình 9</em> đổi xe. Xe Đỏ qua hà cứ ép mãi thì cánh này phải được giải quyết.',
            '<b>Ngăn Xe 6 tiến 5.</b> Nếu xe Đỏ vào được hàng tốt, sau đó bình 8 bắt đôi, Đen chịu áp lực.',
          ]],
          ['key', 'Xe 1 tiến 3 chiếm một yếu đạo phòng thủ rất quan trọng. Xe qua sông gọi là đại xuất xe, thì xe này có thể gọi là tiểu xuất xe; tên do thầy Triệu tự đặt.'],
          ['h', 'Vì sao phải tiến tốt biên rồi mới nâng xe?'],
          ['p', 'Đen hoàn toàn có thể Xe 1 bình 2 rồi Xe 2 tiến 3 để chiếm hàng tốt, và xe ở lộ 2, lộ 8 kiểm soát nhiều điểm hơn xe ở lộ biên. Vậy phải định giá cho đúng nước <em>Tốt 1 tiến 1</em>.'],
          ['p', 'Hiệu suất của nó không thấp. Hướng phản công chính của Đen là Mã 2 tiến 1 ăn binh, Tốt 1 tiến 1 qua sông, rồi Mã 1 tiến 3 uy hiếp quân Đỏ ở cánh này. Thủ đoạn ấy trông hơi chậm, nên Đen phải chống đỡ được cánh đang bị ép trước đã. Tổng thể, mỗi bên công một cánh: Đen tích cực phòng thủ, rồi tuỳ thời cơ phản công ở đường biên.'],
          ['src', 'Video 8:26–12:05. Thầy cũng nêu thứ tự khác: Đen có thể nâng xe ngay, chưa cần bay tượng.'],
        ] },

      { nav: 'Cân hai cánh', title: 'Hoành xe sang cánh kia: bay tượng nào?',
        board: { type: 'chips', art: 'concorde', items: [
          { name: 'Tượng 7 tiến 5', pre: BASE, moves: HOANH_OK, ov: [ring(5, 1), ring(7, 0), ring(4, 2), { t: 'band', x0: 0, x1: 2, y0: 0, y1: 2 }],
            say: '<em>Đứng được.</em> Đen nâng hoành xe để chờ Đỏ Xe 9 bình 6 thì Xe 1 bình 6, dồn hai xe về một cánh. Tượng 3 còn ở nhà trông cánh phải.' },
          { name: 'Tượng 3 tiến 5', pre: BASE, moves: HOANH_BAD, ov: [ring(5, 1), ring(7, 3), { t: 'band', x0: 0, x1: 2, y0: 0, y1: 2, warn: true }],
            say: '<em>Không thành lập.</em> Đã bay tượng 3, xe lại bỏ sang cánh kia: cánh phải của Đen trống trải, khả năng cao là không chống đỡ được.' },
        ] },
        body: [
          ['p', 'Ngoài Tượng 3 tiến 5, Đen còn cách Tượng 7 tiến 5. Hai hình cờ sau chỉ khác nhau ở con tượng, nhưng một bên đứng được, một bên thì không. Đây là khái niệm cơ bản về <em>cân bằng hai cánh</em>.'],
          ['chips'],
          ['say'],
          ['p', 'Sẽ có người hỏi: hình cờ này tôi đâu có thua ngay, sao lại bảo không được? Hình cờ tốt hay xấu chưa chắc quyết định thắng thua, và cũng không thể lấy thắng thua để phán xét từng nước. Nếu thắng, đó là nhờ đi tốt ở một giai đoạn nào đó về sau, chứ không phải nhờ hình cờ này.'],
          ['key', 'Hậu vệ để đối phương lọt qua mấy lần mà cuối cùng họ không sút vào gôn. Không thể vì thế mà nói để lọt người là không có vấn đề.'],
          ['src', 'Video 12:10–14:58.'],
          ['artslot'],
        ] },

      { nav: 'Tán thủ', title: 'Trong cờ tán thủ, đại xuất xe lại phổ biến',
        board: { type: 'line', moves: TT, startCap: 'Thế xuất phát. Ví dụ lấy từ Khởi mã cục, thế Tam bộ hổ.',
          stages: [
            { from: 0, ov: [], art: 'gleaners' },
            { from: 14, ov: [ring(8, 2)] },
            { from: 17, ov: [arrow([8, 4], [8, 3.4], true), ring(8, 2, true)] },
            { from: 19, ov: [{ t: 'band', x0: 0, x1: 8, y0: 4, y1: 4 }, arrow([7.6, 4.35], [2.5, 4.35], true)] },
            { from: 20, ov: [{ t: 'band', x0: 0, x1: 8, y0: 4, y1: 4 }, ring(2, 4), ring(4, 2)] },
          ] },
        body: [
          ['p', 'Sang cờ tán thủ. Đen có mã biên, Đỏ tiến binh biên hai bước, và lần này bên phải đối phó là Đen.'],
          ['moves'],
          ['key', 'Nhịp tấn công của hai bên rất chậm, không ai quá coi trọng hiệu suất tấn công. Khi đó lợi ích của một binh, một tốt lớn hơn hẳn: nhiều khi tốn bao công sức cũng chỉ để ăn một binh.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (15:13–16:04); đoạn đổi xe đối chiếu bằng khung hình.'],
          ['artslot'],
        ] },

      { nav: 'Lợi và hại', title: 'Xe ở tuyến hà: có lợi, có hại',
        board: { type: 'chips', items: [
          { name: 'Lợi: ngắm mã biên', moves: TT_PHAO, ov: [arrow([8, 7], [8, 2.6]), ring(8, 2, true), { t: 'band', x0: 0, x1: 8, y0: 4, y1: 4 }],
            say: '<em>Mặt lợi.</em> Xe chiếm tuyến hà của đối phương với hiệu suất bình thường, và lúc nào Đỏ cũng có Pháo 2 bình 1 nhòm con mã biên qua thân xe.' },
          { name: 'Ăn tượng biên?', moves: TT_TUONG, ov: [ring(2, 6, true), arrow([2, 6], [0.4, 6.8], true), ring(0, 7, true), ring(3, 1)],
            say: '<em>Chưa chắc là lợi.</em> Xe Đen vừa rời đi, Đỏ đổi pháo lấy mã rồi ăn được tượng biên. Nhưng xe tiến rồi lại lùi, mất nước; mã Đen nhảy lên ăn binh, bắt pháo. Pháo Đỏ không dám đánh tốt biên vì Đen có Xe 4 tiến 6. Mất pháo rồi Đỏ chỉ còn xe và song mã. Thiếu tượng sợ pháo, mà Đỏ đâu còn pháo; Đen thì xe và song pháo rất linh hoạt, lại hơn một tốt 3. Nhìn tổng thể, Đỏ không lý tưởng.' },
          { name: 'Hại: thực chiến', moves: TT_HAI, ov: [ring(7, 4), ring(8, 4, true), ring(8, 2)],
            say: '<em>Mặt hại.</em> Bình thường mã biên phải tốn một nước tiến tốt mới sống; ở đây chính hai nước binh của Đỏ đã làm sống nó. Và xe qua hà dù sao cũng đứng trên đất đối phương: Pháo 8 tiến 2 chuẩn bị bình pháo, lên mã, lên tốt để đánh vào chính con xe ấy.' },
        ] },
        body: [
          ['p', 'Nói khách quan, cách ra xe này có lợi có hại. Bấm từng mục để xem.'],
          ['chips'],
          ['say'],
          ['key', 'Hai nhược điểm của đại xuất xe: làm sống mã biên của đối phương, và xe ở tuyến hà dễ bị đối phương lợi dụng.'],
          ['src', 'Video 16:28–19:25. Biến ăn tượng biên là giả định của thầy Triệu; biến cuối lấy từ thực chiến.'],
        ] },

      { nav: 'Tốt biên vô ích', title: 'Xe đối phương còn ở lộ biên: đừng tiến tốt biên',
        board: { type: 'line', pre: KM, moves: VO_ICH.slice(KM.length), startCap: 'Khởi mã cục, Tam bộ hổ, sau khi đổi xe. Lượt Đỏ.',
          stages: [
            { from: 0, ov: [ring(8, 9)] },
            { from: 4, ov: [ring(8, 4, true), ring(8, 9)] },
            { from: 7, ov: [{ t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }, ring(8, 5)] },
          ] },
        body: [
          ['p', 'Đại xuất xe còn một hình thức nữa: đối phương tự tay mở đường cho mình.'],
          ['moves'],
          ['h', 'Đếm nước là thấy'],
          ['list', [
            '<b>Đỏ:</b> hai mã, một tượng, một pháo là bốn nước. Xe bình thường phải Xe 1 bình 2 rồi Xe 2 tiến 4 mới tới tuần hà; ở đây Xe 1 tiến 4 lên thẳng, tính hiệu suất hai nước. Tổng cộng sáu nước.',
            '<b>Đen:</b> chỉ có Tốt 3 tiến 1, Mã 8 tiến 9 và Pháo 2 bình 1. Ba nước.',
          ]],
          ['p', 'Đen thiệt ít nhất hai tiên. Thiệt ở chỗ nước Tốt 9 tiến 1 thực ra là đi vô ích: đổi xong, xe Đỏ ra luôn.'],
          ['key', 'Khi xe của đối phương còn nằm ở lộ biên, cố gắng đừng tiến tốt biên để làm sống mã. Còn khi gặp cơ hội như vậy thì không nhượng bộ: lập tức ra xe từ đường biên, hiệu suất cực cao.'],
          ['tempo'],
          ['src', 'Video 19:25–21:44.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm sau bài giảng',
        openq: [
          'Trong ván Thái Trung Thành – Hứa Ngân Xuyên, Đỏ bỏ mã biên để lấy tốc độ. Theo bạn, rủi ro của Đỏ nằm ở đâu?',
          'Xe 1 tiến 3 được thầy Triệu tạm gọi là tiểu xuất xe. Bạn sẽ đặt cho nó tên gì?',
          'Ăn được một tượng biên có thực sự là được lợi không?',
          'Vì sao không nên lấy thắng thua của một ván để phán xét một hình cờ?',
        ],
        goals: [
          'Nhận ra điều kiện của đại xuất xe: đổi binh ở biên, và đối phương có mã biên làm đích.',
          'Cân được cái giá của nó: hai nước tốt biên trong cờ tấn công, mã biên đối phương được làm sống trong cờ tán thủ.',
          'Trước khi dồn xe sang một cánh, biết nhìn lại cánh kia còn ai giữ.',
        ],
        mcq: [
          { q: 'Đại xuất xe là gì?', a: ['Xe bình sang lộ 2 rồi tiến qua hà', 'Sau khi đổi binh ở đường biên, xe từ lộ biên tiến thẳng lên tuyến hà', 'Xe lên một bước rồi bình ngang'], ok: 1 },
          { q: 'Vì sao trong dạng tấn công nhanh gần như không thấy đại xuất xe?', a: ['Vì hai bên quyết đấu ở trung lộ, không có thời gian cho hai nước tốt biên', 'Vì luật không cho đổi binh biên', 'Vì xe ở tuyến hà luôn bị bắt'], ok: 0 },
          { q: 'Đại xuất xe có hiệu suất cao nhất khi nào?', a: ['Khi đối phương đã bổ sĩ', 'Khi mình đi tiên', 'Khi đối phương có mã ở biên'], ok: 2, why: 'Tốt biên ăn xuống là doạ luôn con mã, nên đối phương buộc phải đối phó.' },
          { q: 'Trong Ngũ thất pháo tiến tam binh, Xe 1 tiến 3 của Đen có tác dụng gì?', a: ['Bắt mã biên của Đỏ', 'Giữ tốt đầu để chuẩn bị Pháo 8 bình 9 đổi xe, và ngăn Xe 6 tiến 5', 'Chuẩn bị đổi xe ở lộ 1'], ok: 1 },
          { q: 'Đen bay Tượng 3 tiến 5 rồi đưa xe lộ 1 sang lộ 6. Vì sao hình cờ này không thành lập?', a: ['Vì cánh phải của Đen trống trải', 'Vì Đen mất ngay một xe', 'Vì tượng bị bắt'], ok: 0 },
          { q: 'Hai nhược điểm của đại xuất xe trong cờ tán thủ là gì?', a: ['Mất binh biên và mất tượng', 'Chậm ra mã và chậm ra pháo', 'Làm sống mã biên của đối phương; xe ở tuyến hà dễ bị lợi dụng'], ok: 2 },
          { q: 'Khi xe của đối phương còn nằm ở lộ biên, điều gì nên tránh?', a: ['Ra mã chính', 'Tiến tốt biên để làm sống mã', 'Bay tượng'], ok: 1, why: 'Đối phương đổi binh là xe ra thẳng tuần hà, một nước có hiệu suất của hai nước.' },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
