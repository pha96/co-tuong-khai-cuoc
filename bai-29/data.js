// Dữ liệu bài 29: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Ngũ lục pháo đối Phản cung mã (1:34–4:38).
  const PCM = [
    [7, 7, 4, 7, 'Pháo đầu.'],
    [1, 0, 2, 2, 'Đen lên mã trái.'],
    [7, 9, 6, 7, 'Đỏ lên mã.'],
    [7, 2, 5, 2, 'Pháo sang lộ 6: Phản cung mã.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [7, 0, 6, 2, 'Đen lên nốt mã.'],
    [1, 7, 3, 7, 'Pháo 8 bình 6: Ngũ lục pháo. Nhờ quân pháo này, cả hai mã Đỏ đều có căn.'],
    [0, 0, 1, 0, 'Đen ra xe.'],
    [1, 9, 2, 7, 'Đỏ lên mã trái: song chánh mã.'],
    [1, 2, 0, 2, 'Pháo 2 bình 1 mở đường cho xe. Lộ xe này từ nay thuộc về Đen: cái giá Đỏ phải trả.'],
  ];
  const PCM2 = PCM.concat([
    [2, 6, 2, 5, 'Lộ xe Đen đã thông thì Đỏ phải phát huy triệt để đôi mã. Tiến binh mở đường.'],
    [6, 3, 6, 4, 'Đen cũng tiến tốt đối ứng.'],
    [2, 7, 3, 5, 'Mã 7 tiến 6, rất hay. Đỏ không đi thì Đen sẽ Mã 7 tiến 6 chiếm trước. Lại doạ ăn tốt giữa.'],
    [5, 0, 4, 1, 'Đen buộc phải củng cố trước.'],
  ]);
  const X92 = [[0, 9, 0, 7, 'Xe 9 tiến 2.']];
  const DX = X92.concat([
    [8, 0, 7, 0, 'Đen đấu xe: thiệt tiên, nhưng không để thế công của Đỏ quá mạnh.'],
    [7, 9, 7, 0, 'Đỏ ăn xe.'],
    [6, 2, 7, 0, 'Mã ăn lại. Bù lại, xe Đen còn lại là minh xe, xe Đỏ là ám xe.'],
  ]);
  // Pháo 6 bình 7 rồi mới Xe 9 bình 8 (11:28–12:59).
  const B8 = [
    [3, 7, 2, 7, 'Pháo 6 bình 7 trước, ghim sẵn vào lộ 3. Một nước chuẩn xác và tinh tế.'],
    [6, 0, 4, 2, 'Đen lên tượng.'],
    [0, 7, 1, 7, 'Giờ mới Xe 9 bình 8 đấu xe.'],
    [1, 0, 1, 7, 'Đen ăn xe.'],
    [4, 7, 1, 7, 'Pháo giữa bình sang ăn lại.'],
    [0, 2, 0, 6, 'Pháo ăn binh biên.'],
    [2, 7, 2, 3, 'Pháo ăn tốt 3. Ván cờ đã sang tàn cuộc mã pháo; Đỏ sẽ tìm cách đưa binh 7 qua sông uy hiếp mã lộ 3.'],
    [0, 3, 0, 4, 'Đen tiến tốt 1 để sau Mã 3 tiến 1 xuất động: cách giải cứu được giới cờ công nhận.'],
  ];
  // Xe 9 bình 7 (12:59–14:15).
  const B7 = [
    [0, 7, 2, 7, 'Xe 9 bình 7: một nước tiên thủ nhỏ.'],
    [6, 0, 4, 2, 'Đen không dám tham binh biên, lên tượng trước.'],
    [2, 7, 2, 6, 'Xe 7 tiến 1 giữ binh: Đỏ chủ động chiếm hàng binh, một vị trí chiến lược.'],
    [7, 0, 6, 2, 'Mã Đen nhảy trở ra.'],
    [4, 6, 4, 5, 'Đỏ tiến binh giữa. Không phải tấn công nhanh mà tuần tự, có bài bản; sau này Mã 6 tiến 7 phối hợp.'],
  ];
  // Ngũ lục pháo đối Bình phong mã (14:55–15:55).
  const BPM = [
    [7, 7, 4, 7, 'Pháo đầu.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ lên mã.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7.'],
    [7, 9, 7, 3, 'Xe quá hà.'],
    [1, 0, 2, 2, 'Bình phong mã.'],
    [2, 6, 2, 5, 'Đỏ tiến binh 7.'],
    [7, 2, 8, 2, 'Bình pháo đấu xe.'],
    [7, 3, 6, 3, 'Xe sang đè mã.'],
    [8, 2, 8, 1, 'Pháo lùi một bước.'],
    [1, 7, 3, 7, 'Pháo 8 bình 6: lại là Ngũ lục pháo. Giới chuyên nghiệp rất chuộng lối này.'],
  ];
  const BPMMAIN = [
    [0, 0, 1, 0, 'Theo lô-gích thông thường, Đen ra xe.'],
    [1, 9, 2, 7, 'Đỏ lên mã.'],
    [1, 2, 0, 2, 'Pháo 2 bình 1 đối công. Hai bên đều có cơ hội công thủ.'],
    [4, 6, 4, 5, 'Đỏ có thể Xe 9 tiến 2 cho chắc, nhưng nhiều khi chọn Binh 5 tiến 1 đánh thẳng. Biến này để dành bài Lôi công pháo.'],
  ];
  const TRAP = [
    [2, 2, 4, 1, 'Mã 3 thoái 5: một cái bẫy nhỏ.'],
    [1, 9, 2, 7, 'Đỏ lơ là, lên mã như không có chuyện gì.'],
    [8, 1, 6, 1, 'Pháo 9 bình 7: xe Đỏ bị bắt sống.'],
    [4, 7, 4, 3, 'Đỏ thử Pháo 5 tiến 4 chiếu.'],
    [4, 1, 2, 2, 'Mã 5 tiến 3: vừa doạ bắt xe vừa doạ ăn pháo. Đỏ chắc chắn mất một quân.'],
    [6, 3, 5, 3, 'Xe chạy.'],
    [2, 2, 4, 3, 'Mã ăn pháo.'],
    [3, 7, 4, 7, 'Pháo 6 bình 5 ghim mã.'],
    [1, 2, 4, 2, 'Cao thủ sẽ vào pháo giữa. Đỏ ăn mã thì sau một loạt đổi quân, Pháo 7 bình 5 sẽ ghim chết xe Đỏ.'],
  ];
  const TRAPOK = [
    [2, 2, 4, 1, 'Mã 3 thoái 5.'],
    [4, 7, 4, 3, 'Nước chuẩn xác: Pháo 5 tiến 4 ăn tốt giữa ngay.'],
    [6, 2, 4, 3, 'Mã ăn pháo.'],
    [6, 3, 4, 3, 'Xe ăn mã.'],
    [1, 2, 4, 2, 'Đen vào pháo giữa.'],
    [2, 9, 4, 7, 'Đỏ lên tượng. Hai bên bước vào cuộc tranh đấu phức tạp.'],
  ];
  const X85 = [
    [7, 0, 7, 5, 'Xe 8 tiến 5: Đen không cam chịu thủ, lên giữ bờ sông của Đỏ.'],
    [1, 9, 2, 7, 'Đỏ lên mã.'],
    [7, 5, 2, 5, 'Xe bình sang ăn binh.'],
    [0, 9, 1, 9, 'Xe 9 bình 8, ra xe tranh tiên.'],
    [0, 0, 1, 0, 'Đen cũng ra xe.'],
  ];
  const X85OK = X85.concat([[1, 9, 1, 6, 'Xe 8 tiến 3: nước cực kỳ quan trọng, không cho xe Đen tiến thêm.']]);
  const X85BAD = X85.concat([
    [4, 6, 4, 5, 'Giả sử Đỏ đi nước khác.'],
    [2, 5, 2, 6, 'Xe 3 tiến 1 áp chế: một xe khoá ba quân, mã và song pháo Đỏ đều khó động.'],
    [1, 9, 1, 3, 'Xe 8 tiến 6.'],
    [8, 1, 6, 1, 'Pháo bình sang đuổi xe.'],
    [6, 3, 5, 3, 'Xe tránh.'],
    [6, 1, 4, 1, 'Pháo 7 bình 5.'],
    [3, 9, 4, 8, 'Đỏ bổ sĩ.'],
    [6, 2, 7, 4, 'Mã 7 tiến 8, sau đó tiến 7 đánh vào pháo giữa. Đổi xong thì mã lộ 7 của Đỏ mất căn.'],
  ]);
  // Đối Uyên ương pháo và Thuận pháo (20:33–22:13).
  const UU = [
    [7, 7, 4, 7, 'Pháo đầu.'],
    [1, 0, 2, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ lên mã.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [8, 0, 8, 2, 'Xe 9 tiến 2: Uyên ương pháo.'],
    [1, 7, 3, 7, 'Pháo 8 bình 6.'],
  ];
  const TP = [
    [7, 7, 4, 7, ''], [7, 2, 4, 2, ''], [7, 9, 6, 7, ''], [7, 0, 6, 2, ''], [8, 9, 7, 9, ''], [8, 0, 8, 1, ''], [1, 7, 3, 7, ''],
  ];
  // Hoá giải thế xe áp chế (22:34–27:00).
  const AC = PCM.concat([
    [2, 6, 2, 5, 'Đỏ tiến binh 7.'],
    [1, 0, 1, 6, 'Xe 2 tiến 6: xe Đen lên áp chế. Đỏ mà Mã 7 tiến 6 thì bị xe bắt lại ngay.'],
  ]);
  const AC1 = [
    [6, 6, 6, 5, 'Binh 3 tiến 1: thành lưỡng đầu xà.'],
    [1, 6, 2, 6, 'Đen vẫn áp xe vào.'],
    [6, 7, 5, 5, 'Mã 3 tiến 4 xông lên: doạ tốt giữa, lại có Mã 4 tiến 6 rất lợi hại.'],
    [2, 3, 2, 4, 'Đen tiến tốt 3 để ngăn Mã 4 tiến 6.'],
    [2, 5, 2, 4, 'Đỏ ăn tốt.'],
    [2, 6, 2, 4, 'Xe thoái ăn lại.'],
    [2, 7, 3, 5, 'Mã 7 tiến 6 thoải mái. Thế áp chế đã được hoá giải.'],
  ];
  const AC2 = [
    [3, 9, 4, 8, 'Giả sử Đỏ bất cẩn bổ sĩ.'],
    [1, 6, 2, 6, 'Xe Đen áp chế ngay.'],
    [0, 6, 0, 5, 'Binh 9 tiến 1.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7, không cho mã Đỏ có đường ra.'],
    [0, 9, 0, 6, 'Xe 9 tiến 3 đấu xe, rất khéo.'],
    [2, 6, 0, 6, 'Đen chịu đổi.'],
    [2, 7, 0, 6, 'Mã ăn lại. Mã đứng chưa đẹp, nhưng xe Đen đã tốn ba nước để đổi lấy một nước xe của Đỏ.'],
  ];
  const AC3 = AC2.slice(0, 5).concat([
    [2, 6, 2, 5, 'Đen tiếc mấy nước xe, không đổi mà ăn binh: có phần mạo hiểm.'],
    [4, 6, 4, 5, 'Đỏ đưa ngay binh giữa lên.'],
    [5, 0, 4, 1, 'Đen phải bổ sĩ giữ trung lộ.'],
    [6, 7, 4, 6, 'Mã nhảy lên bắt xe, được tiên.'],
    [2, 5, 2, 4, 'Xe chỉ có thể thoái.'],
    [4, 5, 4, 4, 'Binh giữa tiến tiếp.'],
    [4, 3, 4, 4, 'Tốt ăn binh.'],
    [3, 7, 3, 4, 'Pháo 6 tiến 3, “trừu đao đoạn thuỷ”: chặn ngang. Nước sau pháo ăn tốt giữa, và xe Đen cũng mất theo.'],
  ]);

  const art = {
    three_graces: { file: 'tranh/three_graces.jpg', w: 1280, h: 1326, title: 'Ba nữ thần Duyên dáng', by: 'Raphael, khoảng 1504–1505',
      comp: 'Ba người đứng sát nhau, người nào cũng có bàn tay người bên cạnh đặt lên vai. Không ai đứng một mình.',
      chess: 'Pháo sang lộ 6 thì pháo giữa giữ mã trái, pháo lộ 6 giữ mã phải: quân nào cũng có căn. Sự vững chắc của Ngũ lục pháo nằm ở đó.',
      ov: [{ t: 'ring', at: [23, 21], r: 4 }, { t: 'ring', at: [59, 19], r: 4 }, { t: 'arrow', a: [46, 27], b: [27, 22] }, { t: 'arrow', a: [52, 26], b: [56, 21] }] },
    meninas: { file: 'tranh/meninas.jpg', w: 1280, h: 1473, title: 'Las Meninas', by: 'Diego Velázquez, 1656',
      comp: 'Hoạ sĩ đứng lùi ở góc, sau khung vải, chưa hạ bút, nhưng mắt bao quát cả căn phòng.',
      chess: 'Xe 9 tiến 2 đứng lùi một chỗ hẹp, chưa lộ ý. Nó chờ xem Đen lên tượng hay đấu xe, rồi mới chọn bình 8 hay bình 7.',
      ov: [{ t: 'ring', at: [24, 60], r: 8 }, { t: 'arrow', a: [27, 60], b: [44, 72] }, { t: 'ring', at: [47, 74], r: 9 }] },
    liberty: { file: 'tranh/liberty.jpg', w: 1280, h: 1013, title: 'Nữ thần Tự do dẫn dắt nhân dân', by: 'Eugène Delacroix, 1830',
      comp: 'Bố cục tam giác, đỉnh là lá cờ. Nhân vật chính không lùi, mà bước qua chướng ngại xông về phía trước.',
      chess: 'Bị xe áp chế, Đỏ không co lại giữ. Binh 3 tiến 1 mở đường, Mã 3 tiến 4 xông lên: chính con mã ấy giải vây cho cả cánh.',
      ov: [{ t: 'poly', pts: [[4, 97], [50, 3], [97, 97]] }, { t: 'arrow', a: [52, 70], b: [51, 14] }] },
  };

  g.LESSON = {
    no: 29,
    title: 'Ngũ lục pháo: quân nào cũng có căn',
    lede: 'Một thế trận vững, ít sơ hở, đổi lại phải nhường lộ xe; cùng nước đặc trưng Xe 9 tiến 2 và cách chống thế xe áp chế.',
    source: 'Bài 29 – Ngũ lục pháo: quân nào cũng có căn',
    art,
    sections: [
      { nav: 'Có căn', title: 'Ngũ lục pháo: được gì, mất gì',
        board: { type: 'line', moves: PCM2, startCap: 'Thế xuất phát. Trung pháo đối Phản cung mã.',
          stages: [
            { from: 0, ov: [] },
            { from: 7, ov: [ring(3, 7), ring(6, 7)] },
            { from: 9, ov: [ring(3, 7), ring(4, 7), ring(2, 7), ring(6, 7)], art: 'three_graces' },
            { from: 10, ov: [arrow([1.4, 0], [1.4, 8.4], true), { t: 'band', x0: 1, x1: 1, warn: true }] },
            { from: 11, ov: [] },
            { from: 13, ov: [ring(3, 5), arrow([3, 5], [3.9, 3.5])] },
            { from: 14, ov: [ring(3, 5), ring(7, 9, true), ring(0, 9, true)] },
          ] },
        body: [
          ['p', 'Bài này mở đầu loạt bài về quân pháo. Trong bài song chánh mã đã nói: song chánh mã có một điểm yếu, một trong hai mã dễ thành mục tiêu. Ngũ lục pháo là một lời giải.'],
          ['moves'],
          ['dev'],
          ['key', 'Ưu điểm: cả hai mã đều có căn, thế trận ổn định và chắc chắn. Nhược điểm: xe đối phương ra thuận lợi hơn, Đỏ không tranh được lộ trực xe ấy nữa. Chiến thuật nào cũng là con dao hai lưỡi.'],
          ['p', 'Vì thế người mới học rất chuộng Ngũ lục pháo: họ biết song chánh mã uy hiếp mạnh hơn, nhưng không xử lý tốt điểm yếu của mã.'],
          ['p', 'Sau Mã 7 tiến 6, xe chính của Đỏ vẫn chưa động, có vẻ trái nguyên tắc khai cuộc. Nhưng vị trí bờ sông này là mảnh đất chiến lược hai bên đều phải tranh.'],
          ['src', 'Thế trận và phân tích ưu nhược: 1:30–4:46.'],
          ['artslot'],
        ] },

      { nav: 'Xe 9 tiến 2', title: 'Động xe nào? Nước đặc trưng Xe 9 tiến 2',
        board: { type: 'chips', art: 'meninas', items: [
          { name: 'Xe 2 tiến 6', pre: PCM2, moves: [[7, 9, 7, 3, ''], [8, 0, 7, 0, ''], [7, 3, 6, 3, ''], [5, 2, 5, 1, '']], ov: [ring(6, 3), ring(6, 2, true), ring(5, 1)],
            say: '<em>Lựa chọn thứ nhất.</em> Tự nhiên và hợp lý: xe qua sông để đè mã. Đen đấu xe, Đỏ bình sang ép, Đen Pháo 6 thoái 1. Cục diện giống bình pháo đấu xe, khá phức tạp. Đây là biến chủ đạo, nhưng không phải trọng tâm của bài.' },
          { name: 'Xe 9 tiến 2', pre: PCM2, moves: X92, ov: [ring(0, 7), arrow([0, 7], [1.5, 7]), arrow([0, 7.3], [2.5, 7.3])],
            say: '<em>Nước đặc trưng.</em> Thường không khuyến khích: muốn ra hoành xe thì Xe 9 tiến 1 thoáng hơn nhiều. Ở đây xe chỉ có hai chỗ để đi, bình 8 hoặc bình 7. Nhưng cả hai đều không tồi, và trước hết nó là nước tĩnh quan kỳ biến: chờ xem Đen ứng thế nào.' },
          { name: 'Đen lên tượng?', pre: PCM2, moves: X92.concat([[6, 0, 4, 2, ''], [7, 9, 7, 3, ''], [8, 0, 7, 0, ''], [7, 3, 6, 3, ''], [7, 0, 7, 2, ''], [3, 5, 5, 4, ''], [6, 2, 7, 0, ''], [5, 4, 3, 3, '']]), ov: [ring(3, 3), ring(6, 3), ring(7, 0, true)],
            say: '<em>Lên tượng cũng hợp lý, nhưng có vấn đề.</em> Đỏ Xe 2 tiến 6; Đen còn cố đấu xe thì Đỏ đè mã, mà tượng đã lên thì hết Pháo 6 thoái 1. Đen phải Xe 8 tiến 2 giữ, Đỏ Mã 6 tiến 4, mã Đen phải lui, rồi Mã 4 tiến 6 phá vỡ phòng tuyến. Đen vẫn có thể Xe 9 bình 7 cố thủ chờ thời.' },
          { name: 'Đen đấu xe', pre: PCM2, moves: DX, ov: [ring(1, 0), ring(0, 7, true), ring(7, 0)],
            say: '<em>Biến chủ đạo.</em> Xe Đen khó ra: thế Phản cung mã có quân pháo nằm trên lộ tượng, chắn mất đường thiếp thân xe. Đen thà chịu thiệt tiên đấu xe còn hơn để Đỏ công quá mạnh.' },
        ] },
        body: [
          ['p', 'Song mã, song pháo của Đỏ đã đứng đẹp. Bước tiếp theo chắc chắn là để xe phát huy vai trò. Câu hỏi là: xe nào?'],
          ['chips'],
          ['say'],
          ['key', 'Xe 9 tiến 2 buộc Đen lộ ý trước. Lên tượng thì Đỏ đưa xe qua sông, và Đen mất một phương án biến hoá. Vì vậy Đen thường chọn đấu xe.'],
          ['src', 'Phần này: 4:46–10:58.'],
          ['artslot'],
        ] },

      { nav: 'Xe 9 bình 8', title: 'Điểm đến thứ nhất: Xe 9 bình 8 đấu xe',
        board: { type: 'line', pre: PCM2.concat(DX), moves: B8, startCap: 'Sau khi đổi một cặp xe. Xe Đỏ ở lộ 9 đã lên hai bước.',
          stages: [
            { from: 0, ov: [ring(0, 7)] },
            { from: 1, ov: [ring(2, 7), arrow([2, 7], [2, 3.6])] },
            { from: 3, ov: [ring(1, 7)] },
            { from: 5, ov: [ring(1, 7), ring(2, 7)] },
            { from: 7, ov: [ring(2, 3), ring(2, 2, true), ring(2, 5)] },
            { from: 8, ov: [ring(2, 2, true), arrow([2, 2], [0.4, 3.6])] },
          ] },
        body: [
          ['p', 'Xe 9 bình 8 đấu xe là phương án phổ biến hơn. Nhưng không nhất thiết đấu ngay.'],
          ['moves'],
          ['h', 'Vì sao phải Pháo 6 bình 7 trước?'],
          ['p', 'Nếu Đỏ đấu xe ngay, đổi xong Đen tiến pháo ăn binh biên. Lúc ấy Đỏ mới Pháo 6 bình 7 thì đã khác: Đen có Pháo 1 bình 3 đối lại, và con tốt lộ 3 không ăn được nữa.'],
          ['key', 'Thứ tự nước đi ở đây rất tinh tế: ghim trước, đấu xe sau.'],
          ['p', 'Xét tổng thể, Đỏ vẫn chủ động hơn một chút.'],
          ['src', 'Biến này: 11:02–12:59.'],
        ] },

      { nav: 'Xe 9 bình 7', title: 'Điểm đến thứ hai: Xe 9 bình 7',
        board: { type: 'line', pre: PCM2.concat(DX), moves: B7, startCap: 'Vẫn thế cờ sau khi đổi một cặp xe.',
          stages: [
            { from: 0, ov: [ring(0, 7)] },
            { from: 1, ov: [ring(2, 7), arrow([2, 7], [2, 3.6])] },
            { from: 3, ov: [ring(2, 6), { t: 'band', x0: 0, x1: 8, y0: 6, y1: 6 }] },
            { from: 5, ov: [ring(2, 6), ring(4, 5), arrow([4, 7], [4, 3.6])] },
          ] },
        body: [
          ['moves'],
          ['p', 'Nếu Đen tham, tiến pháo ăn binh biên: Đỏ Binh 7 tiến 1, mở thông lộ 7. Tốt ăn binh thì xe ăn tốt; Đen lên tượng, xe tiến lên ép mã, con mã gặp vấn đề ngay. Sau đó còn Mã 6 tiến 4, Mã 4 tiến 6, áp lực rất lớn. Vì vậy Đen không dám ham cái lợi nhỏ ấy.'],
          ['key', 'Hướng tấn công của Đỏ vẫn là trung lộ, triển khai từ từ. Đỏ chiếm một chút tiên thủ; đây là biến cả hai bên đều chấp nhận được.'],
          ['src', 'Biến này: 12:59–14:34.'],
        ] },

      { nav: 'Bình phong', title: 'Đối Bình phong mã: vẫn là Pháo 8 bình 6',
        board: { type: 'line', moves: BPM.concat(BPMMAIN), startCap: 'Thế xuất phát. Trung pháo quá hà xe đối Bình phong mã bình pháo đấu xe.',
          stages: [
            { from: 0, ov: [] },
            { from: 11, ov: [ring(6, 3), ring(6, 2, true)] },
            { from: 13, ov: [ring(3, 7), ring(6, 7), ring(4, 7)] },
            { from: 16, ov: [ring(0, 2), ring(1, 0)] },
            { from: 17, ov: [arrow([4, 5], [4, 3.6])] },
          ] },
        body: [
          ['p', 'Ngũ lục pháo không chỉ dùng với Phản cung mã. Nó có tần suất xuất hiện rất cao trong cả hệ thống khai cuộc.'],
          ['moves'],
          ['dev'],
          ['p', 'Theo tư duy vừa học, Đỏ vẫn có thể Xe 9 tiến 2. Nhưng đó là phương án ổn định, cầu toàn. Trong một thế trận thiên về tấn công nhanh, cố chơi chắc đôi khi không hợp tinh thần của thế trận.'],
          ['src', 'Phần này: 14:34–16:04.'],
        ] },

      { nav: 'Bẫy, áp chế', title: 'Đen còn cách khác: cái bẫy bắt xe và thế xe áp chế',
        board: { type: 'chips', items: [
          { name: 'Bẫy: Mã 3 thoái 5', pre: BPM, moves: TRAP, ov: [ring(4, 2), ring(4, 3, true), ring(5, 3, true)],
            say: '<em>Nếu Đỏ lơ là.</em> Mã 8 tiến 7 như thường thì Pháo 9 bình 7 bắt sống xe. Đỏ còn xoay được vài nước, nhưng sau một loạt biến phức tạp vẫn mất quân.' },
          { name: 'Gỡ bẫy', pre: BPM, moves: TRAPOK, ov: [ring(4, 3), ring(4, 2), ring(4, 7)],
            say: '<em>Nước chuẩn xác</em> là Pháo 5 tiến 4 ăn tốt giữa ngay. Đen ăn pháo, Đỏ ăn lại mã; Đen vào pháo giữa, Đỏ lên tượng 7. Hai bên tranh đấu phức tạp.' },
          { name: 'Xe 8 tiến 5', pre: BPM, moves: X85OK, ov: [ring(1, 6), ring(2, 5, true), arrow([2, 5], [2, 6.5], true)],
            say: '<em>Lối phản công phổ biến hơn trong cờ hiện đại.</em> Xe Đen lên bờ sông rồi ăn binh. Đỏ ra xe tranh tiên và nhất định phải đi được Xe 8 tiến 3, không cho Đen Xe 3 tiến 1.' },
          { name: 'Nếu bị áp chế', pre: BPM, moves: X85BAD, ov: [ring(2, 6, true), ring(2, 7, true), ring(3, 7, true), ring(4, 7, true)],
            say: '<em>Điểm yếu cốt lõi thứ hai của Ngũ lục pháo.</em> Xe Đen vào được vị trí này thì một xe khoá ba quân. Pháo giữa phải gánh việc giữ mã nên khó đánh trung lộ; Đen còn đưa mã lên đổi pháo giữa, và mã lộ 7 của Đỏ mất căn.' },
        ] },
        body: [
          ['p', 'Sau Pháo 8 bình 6, Đen không chỉ có một cách đối phó.'],
          ['chips'],
          ['say'],
          ['key', 'Ngoài việc để xe đối phương ra nhanh, Ngũ lục pháo rất kỵ bị xe áp chế ngay trước mã và song pháo. Tuyệt đối đừng để Đen có cơ hội Xe 3 tiến 1.'],
          ['p', 'Cũng không nên nói quá tuyệt đối: nhiều ván cờ vẫn bị áp chế như vậy, và Đỏ có cách đối phó. Xem phần cuối.'],
          ['src', 'Phần này: 16:04–20:18.'],
        ] },

      { nav: 'Uyên ương', title: 'Khắc tinh của Uyên ương pháo',
        board: { type: 'chips', items: [
          { name: 'Pháo 8 bình 6', moves: UU, ov: [ring(3, 7), ring(8, 2), ring(7, 2), ring(1, 2)],
            say: 'Trung pháo gặp Uyên ương pháo, Đỏ có nhiều phương án tấn công. Pháo 8 bình 6 ở đây mang ý sâu hơn: nó nhắm thẳng vào điểm yếu đặc trưng của Uyên ương pháo.' },
          { name: 'Đen thoái pháo ngay?', moves: UU.concat([[1, 2, 1, 1, ''], [3, 7, 3, 2, '']]), ov: [ring(3, 2), ring(2, 2, true)],
            say: '<em>Không được.</em> Đen Pháo 2 thoái 1 ngay thì Đỏ Pháo 6 tiến 5: thế trận Đen sụp đổ lập tức, không còn nước để đi.' },
          { name: 'Lên tượng rồi thoái pháo?', moves: UU.concat([[6, 0, 4, 2, ''], [1, 9, 2, 7, ''], [1, 2, 1, 1, ''], [3, 7, 3, 1, '']]), ov: [ring(3, 1), ring(1, 1, true), arrow([1, 1], [2.5, 1], true)],
            say: '<em>Vẫn không ổn.</em> Đỏ có Pháo 6 tiến 6, chặn đứng quân pháo ở cánh này. Pháo Đen không sang sông được thì cả xe, mã, pháo của Đen đều lúng túng.' },
          { name: 'Đối Thuận pháo', moves: TP, ov: [ring(3, 7)],
            say: 'Gặp Thuận pháo cũng dùng được Ngũ lục pháo. Lý thuyết hiện đại ít chơi hơn, nhưng không phải không chơi được.' },
        ] },
        body: [
          ['p', 'Gặp một số thế trận đặc thù, Ngũ lục pháo còn có ưu thế rất riêng.'],
          ['chips'],
          ['say'],
          ['key', 'Một quân pháo đơn độc vào sâu trận địa đối phương thường không ổn. Nhưng Pháo 6 tiến 6 ở đây phá hỏng toàn bộ kế hoạch của Đen. Vì thế người ta nói Ngũ lục pháo khắc Uyên ương pháo.'],
          ['src', 'Phần này: 20:18–22:25.'],
        ] },

      { nav: 'Giải áp chế', title: 'Bị xe áp chế thì hoá giải thế nào',
        board: { type: 'chips', art: 'liberty', items: [
          { name: 'Xe 2 tiến 6', moves: AC, ov: [ring(1, 6, true), ring(2, 7)],
            say: 'Lại là Ngũ lục pháo đối Phản cung mã. Đen đưa xe lên áp chế, một thủ đoạn thường gặp ở các giải đấu và được coi là cách khắc Ngũ lục pháo hiệu quả.' },
          { name: 'Lưỡng đầu xà', pre: AC, moves: AC1, ov: [ring(5, 5), ring(3, 5), ring(6, 5)],
            say: '<em>Phương án thứ nhất: Binh 3 tiến 1.</em> Đen vẫn áp xe vào thì Mã 3 tiến 4 xông lên, dùng chính con mã này để giải vây.' },
          { name: 'Binh 9, đấu xe', pre: AC, moves: AC2, ov: [ring(0, 6), ring(0, 5)],
            say: '<em>Phương án thứ hai, khi đã lỡ bổ sĩ.</em> Vẫn kịp tiến binh 3 như trên. Nếu không quen tư duy ấy: Binh 9 tiến 1 rồi Xe 9 tiến 3 đấu xe. Xét bố cục, Đỏ hoàn toàn chấp nhận được.' },
          { name: 'Đen không đổi', pre: AC, moves: AC3, ov: [ring(3, 4), { t: 'band', x0: 2, x1: 4, y0: 4, y1: 4, warn: true }, ring(2, 4, true), ring(4, 4, true)],
            say: '<em>Tác dụng đặc biệt của quân pháo lộ 6.</em> Nó vốn đứng ở chỗ tốt, đến lúc thích hợp thì phát huy: Pháo 6 tiến 3 chặn ngang. Đen về cơ bản thua rất nặng.' },
        ] },
        body: [
          ['p', 'Câu hỏi còn bỏ ngỏ: bị xe đối phương áp vào chỗ yếu ấy, Đỏ gỡ thế nào?'],
          ['chips'],
          ['say'],
          ['key', 'Ngũ lục pháo về gốc vẫn là song chánh mã, chỉ thêm một quân pháo hỗ trợ. Chính quân pháo thêm vào ấy đôi khi phát huy những tác dụng rất đặc biệt.'],
          ['p', 'Đây chỉ là vài lời giải, không phủ nhận thủ đoạn xe áp chế. Nếu có cách nào phá Ngũ lục pháo thì nó nên đứng hàng đầu; chỉ là không phải lúc nào nó cũng hiệu quả.'],
          ['p', 'Với người mới học, Ngũ lục pháo thân thiện và dễ dùng. Giảng viên khuyến khích thử, nhưng chưa cần vội: học hết các cách dùng pháo rồi hãy chọn vũ khí sở trường.'],
          ['src', 'Phần này: 22:25–27:54.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Đấu xe là thiệt tiên. Vậy khi Đen buộc phải đấu xe, có phải Đen đã rơi vào thế yếu? Minh xe đổi lấy ám xe bù được bao nhiêu?',
          'Đối Bình phong mã, sau Pháo 2 bình 1 của Đen: bạn chọn Xe 9 tiến 2 cho chắc hay Binh 5 tiến 1 đánh thẳng? (Biến sau để dành bài Lôi công pháo.)',
          'Sau Xe 2 tiến 6 rồi Xe 2 bình 3 của Đen, ngoài lưỡng đầu xà và Binh 9 tiến 1, Đỏ còn cách gỡ nào khác?',
          'Bạn thuộc kiểu người chơi chấp nhận nhường lộ xe để đổi lấy trận hình chắc, hay ngược lại?',
        ],
        goals: [
          'Nói được Ngũ lục pháo được gì (hai mã có căn) và mất gì (lộ xe, nguy cơ bị xe áp chế).',
          'Hiểu Xe 9 tiến 2 là nước chờ, với hai điểm đến bình 8 và bình 7, và vì sao Pháo 6 bình 7 phải đi trước khi đấu xe.',
          'Gặp xe đối phương áp chế, nhớ ngay hai cách gỡ: Binh 3 tiến 1 rồi Mã 3 tiến 4, hoặc Binh 9 tiến 1 rồi Xe 9 tiến 3 đấu xe.',
        ],
        mcq: [
          { q: 'Ưu điểm cốt lõi của Ngũ lục pháo là gì?', a: ['Xe ra nhanh hơn', 'Cả hai mã đều có căn, thế trận ổn định', 'Pháo giữa được hai mã giữ'], ok: 1 },
          { q: 'Cái giá của việc bình pháo sang lộ 6 là gì?', a: ['Nhường lộ trực xe cho đối phương', 'Mất binh giữa', 'Mã phải nhảy ra biên'], ok: 0 },
          { q: 'Vì sao Xe 9 tiến 2 thường không được khuyến khích?', a: ['Vì dễ bị pháo đánh', 'Vì chậm hơn một nước', 'Vì phạm vi hoạt động của xe rất hẹp; muốn ra hoành xe thì Xe 9 tiến 1 thoáng hơn'], ok: 2 },
          { q: 'Trước khi Xe 9 bình 8 đấu xe, Đỏ nên đi nước nào?', a: ['Pháo 6 bình 7', 'Binh 5 tiến 1', 'Sĩ 4 tiến 5'], ok: 0, why: 'Ghim trước vào lộ 3. Đấu xe trước thì Đen kịp Pháo 1 bình 3 đối lại.' },
          { q: 'Đối Bình phong mã, Đen Mã 3 thoái 5 nhằm gì?', a: ['Giữ tốt giữa', 'Giăng bẫy Pháo 9 bình 7 bắt sống xe', 'Chuẩn bị đổi mã'], ok: 1 },
          { q: 'Vì sao Ngũ lục pháo khắc Uyên ương pháo?', a: ['Vì Đỏ được thêm một nước', 'Vì xe Đỏ ra trước', 'Vì pháo lộ 6 tiến lên chặn được quân pháo Đen muốn thoái rồi đưa sang'], ok: 2 },
          { q: 'Bị xe Đen áp chế, phương án thứ nhất giảng viên giới thiệu là gì?', a: ['Bổ sĩ rồi lên tượng', 'Binh 3 tiến 1 thành lưỡng đầu xà, rồi Mã 3 tiến 4', 'Thoái pháo giữa'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
