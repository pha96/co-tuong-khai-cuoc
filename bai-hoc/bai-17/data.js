// Dữ liệu bài 17: thế cờ dựng lại từ khung hình video và lời giảng.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Thế cờ cuối bài 16: tả pháo phong xe, tốt 7 chặn binh 3.
  const PIN = [
    [7, 7, 4, 7], [7, 0, 6, 2], [7, 9, 6, 7], [8, 0, 7, 0], [8, 9, 7, 9], [6, 3, 6, 4],
    [2, 6, 2, 5], [7, 2, 7, 6], [1, 9, 2, 7], [2, 0, 4, 2],
  ];
  // Pháo 8 tiến 7 đánh mã, thành song pháo phong xe (0:59–3:54).
  const POUND = [
    [1, 7, 1, 0, 'Pháo đánh mã. Xét riêng thì có ngàn vạn điều không tốt: pháo linh hoạt đổi lấy con mã chưa ra, lại giúp xe Đen ra ngay.'],
    [0, 0, 1, 0, 'Xe ăn pháo, ra luôn lộ 2.'],
    [0, 9, 1, 9, 'Mục đích thật của Đỏ: xe ra kiềm chế cặp xe pháo của Đen.'],
    [1, 2, 1, 6, 'Kiến thức cơ bản: bên có xe pháo phải phong toả qua, để xe Đỏ ép lên thì pháo dễ mất. Thành song pháo phong xe.'],
  ];
  const SP = PIN.concat(POUND);
  // Dương Quan Lân – Hồ Vinh Hoa, 1960 (4:05–7:48).
  const DUONG = [
    [2, 7, 3, 5, 'Thầy Dương nhảy mã. Đối phó phong toả, việc đầu tiên là nhảy mã: một nước rất chuẩn bài.'],
    [5, 0, 4, 1, 'Đen mặc kệ mối uy hiếp, bổ sĩ. Đây là “phi đao” đã chuẩn bị công phu.'],
    [2, 5, 2, 4, 'Mã đã lên thì binh này phải tiến, không thể nhượng bộ. Bình thường đây là nước tiên.'],
    [1, 0, 1, 5, 'Nước rất hiểm: xe đuổi mã, buộc mã quay lại ăn pháo. Một đòn thí quân.'],
    [3, 5, 1, 6, 'Mã ăn pháo.'],
    [7, 6, 4, 6, 'Pháo đánh binh giữa, chiếu tướng. Nhờ đã bổ sĩ, Đỏ không còn đòn pháo đánh tốt phản chiếu.'],
    [3, 9, 4, 8, 'Đỏ bổ sĩ.'],
    [7, 0, 7, 9, 'Đen ăn xe.'],
    [6, 7, 7, 9, 'Mã lùi ăn lại. Đen chủ động đổi được xe, lại đánh được trung binh.'],
    [4, 6, 8, 6, 'Thực chiến Đen đi Mã 7 tiến 6. Phân tích về sau cho rằng đánh binh biên đơn giản hơn: pháo nhắm luôn vào mã.'],
    [6, 6, 6, 5, 'Đỏ phải tiến binh.'],
    [6, 4, 6, 5, 'Đen ăn luôn; tốt xuống thêm một bước là lại uy hiếp mã.'],
    [1, 9, 1, 8, 'May còn nước này: tốt mà xuống, mã lùi về là có nước đổi quân.'],
    [8, 6, 2, 6, 'Pháo bình sang cản chân mã. Mã không về được nữa, xe mã Đỏ nhất thời bị trói.'],
  ];
  // Xe 2 tiến 1: nếu Đen bổ sĩ (8:42–10:03).
  const LIFT = [
    [7, 9, 7, 8, 'Nâng hoành xe. Trực xe đã bị phong thì đổi thành hoành xe, sau này ra lộ 4, lộ 6 hoặc sang hẳn cánh trái.'],
    [5, 0, 4, 1, 'Giả sử Đen bổ sĩ.'],
    [7, 8, 1, 8, 'Xe bình sang bắt pháo. Pháo Đen chỉ có một xe giữ.'],
    [1, 6, 1, 9, 'Pháo đánh xe.'],
    [1, 8, 1, 0, 'Đỏ ăn xe.'],
    [1, 9, 0, 9, 'Pháo chỉ còn một đường chạy.'],
    [1, 0, 1, 9, 'Xe lùi về bắt. Mã đã giữ sẵn ô phía trên, pháo vô phương cứu.'],
  ];
  // Xe 8 tiến 5 và nước Mã 7 thoái 9 (10:46–12:56).
  const RESCUE = [
    [7, 9, 7, 8, 'Xe 2 tiến 1, doạ nước sau bình 8 bắt pháo.'],
    [7, 0, 7, 5, 'Cách thứ nhất: điều xe cánh trái sang chi viện, nước sau định bình 3 ăn binh. Song pháo Đen đều đã qua sông.'],
    [2, 7, 0, 8, 'Nước cờ rất khéo: mã lùi ra biên, bắt pháo.'],
    [1, 6, 1, 7, 'Pháo phải chạy, bình thường là tiến 1.'],
    [6, 6, 6, 5, 'Bây giờ mới thí binh 3.'],
    [7, 5, 6, 5, 'Đen chỉ có thể ăn. Lùi xe thì binh lại ăn qua.'],
    [7, 8, 7, 6, 'Xe ăn pháo.'],
    [6, 5, 6, 7, 'Xe Đen ăn mã.'],
    [0, 8, 2, 7, 'Mã trở lại. Đỏ thí binh 3 và giải được phong toả cánh phải; xe pháo Đen bên kia vẫn bị kiềm chế.'],
  ];
  const UP1 = SP.concat([[7, 9, 7, 8], [7, 0, 7, 1]]);
  // Biên mã Ngũ thất pháo (16:00).
  const SLOW = [
    [7, 7, 4, 7], [7, 0, 6, 2], [7, 9, 6, 7], [8, 0, 7, 0], [8, 9, 7, 9], [1, 0, 2, 2],
    [1, 9, 0, 7], [6, 3, 6, 4], [1, 7, 2, 7], [0, 0, 1, 0], [0, 9, 1, 9],
  ];
  // Pháo 8 tiến 4 trong thế Ngũ thất pháo (17:54–18:51).
  const P84 = [
    [7, 2, 7, 6, 'Pháo trái phong xe lộ 2 của Đỏ.'],
    [1, 9, 1, 3, 'Đỏ có Xe 8 tiến 4 và Xe 8 tiến 6; tiến 6 phổ biến hơn. Tốt 3 chưa lên, xe ép vào cùng pháo lộ 7 uy hiếp mã lộ 3.'],
    [1, 2, 0, 2, 'Đen bình pháo mời đổi xe.'],
    [1, 3, 2, 3, 'Đỏ ăn tốt.'],
    [1, 0, 1, 2, 'Xe lên giữ mã trước. Đen ép được Đỏ ở một cánh, Đỏ ép được Đen ở cánh kia.'],
  ];

  const art = {
    last_supper: { file: 'tranh/last_supper.jpg', w: 1280, h: 696, title: 'Bữa ăn tối cuối cùng', by: 'Leonardo da Vinci, 1495–1498',
      comp: 'Mọi đường phối cảnh của trần, tường và bàn đều chạy về một điểm tụ duy nhất ở chính giữa.',
      chess: 'Mỗi nước của Đen đều liên kết với nhau: bổ sĩ, xe đuổi mã, thí pháo. Tất cả cùng dẫn về một điểm là pháo đánh binh giữa.',
      ov: [{ t: 'line', a: [3, 8], b: [50, 51] }, { t: 'line', a: [97, 8], b: [50, 51] }, { t: 'line', a: [3, 95], b: [50, 51] }, { t: 'line', a: [97, 95], b: [50, 51] }, { t: 'line', a: [30, 8], b: [50, 51] }, { t: 'line', a: [70, 8], b: [50, 51] }, { t: 'ring', at: [50, 51], r: 4 }] },
    gulfstream: { file: 'tranh/gulfstream.jpg', w: 1280, h: 770, title: 'Dòng hải lưu Gulf Stream', by: 'Winslow Homer, 1899',
      comp: 'Một người trên chiếc thuyền gãy cột buồm. Cá mập lượn quanh, phía nào cũng không có lối ra.',
      chess: 'Quân pháo phong xe khi xe giữ nó không có căn: hai xe Đỏ vây lại, pháo chạy đến góc bàn vẫn không thoát.',
      ov: [{ t: 'ring', at: [48, 56], r: 20 }, { t: 'ring', at: [19, 63], r: 5, warn: true }, { t: 'ring', at: [45, 79], r: 6, warn: true }, { t: 'ring', at: [88, 78], r: 6, warn: true }] },
    medusa: { file: 'tranh/medusa.jpg', w: 1280, h: 874, title: 'Chiếc bè của chiến thuyền Méduse', by: 'Théodore Géricault, 1818–1819',
      comp: 'Cả khối người dựng thành một tam giác, đỉnh là người vẫy khăn về phía chân trời để gọi cứu viện.',
      chess: 'Cặp xe pháo cánh phải của Đen tự lực cánh sinh thì khó. Cách duy nhất là điều quân từ cánh kia sang chi viện.',
      ov: [{ t: 'poly', pts: [[10, 92], [70, 14], [92, 88]] }, { t: 'arrow', a: [46, 56], b: [68, 18] }] },
    vermeer_balance: { file: 'tranh/vermeer_balance.jpg', w: 1280, h: 1447, title: 'Người đàn bà cầm cân', by: 'Johannes Vermeer, khoảng 1664',
      comp: 'Chiếc cân nhỏ nằm đúng giữa tranh, hai đĩa ngang nhau; mọi thứ khác đứng yên quanh nó.',
      chess: 'Đen ép được Đỏ ở một cánh, Đỏ ép được Đen ở cánh kia. Hai đĩa cân ngang nhau: trạng thái thông thường của khai cuộc.',
      ov: [{ t: 'ring', at: [51, 53], r: 8 }, { t: 'line', a: [44, 56.5], b: [58, 56.5] }] },
  };

  g.LESSON = {
    no: 17,
    title: 'Song pháo phong xe',
    lede: 'Hai pháo cùng phong hai xe: vì sao thế trận này hiếm gặp, và cách giải trừ phong toả.',
    source: 'Bài 17 – Song pháo phong xe',
    art,
    sections: [
      { nav: 'Pháo đánh mã', title: 'Pháo 8 tiến 7 và thế song pháo phong xe',
        board: { type: 'line', pre: PIN, moves: POUND, startCap: 'Thế cờ cuối bài trước: Đen tả pháo phong xe, tốt 7 chặn binh 3, vừa phi tượng. Đến lượt Đỏ.',
          stages: [
            { from: 0, ov: [ring(7, 6), ring(6, 4)] },
            { from: 1, ov: [arrow([1, 7], [1, 0.6]), ring(1, 0, true)] },
            { from: 2, ov: [ring(1, 0)] },
            { from: 3, ov: [arrow([1, 9], [1, 2.6]), ring(1, 2, true)] },
            { from: 4, ov: [ring(1, 6), ring(7, 6), arrow([1.4, 9], [1.4, 6.6], true), arrow([7.4, 9], [7.4, 6.6], true)] },
          ] },
        body: [
          ['p', 'Đơn pháo phong xe gặp ở khắp nơi. Song pháo phong xe thì trong thực chiến tương đối hiếm, và bài này giải thích vì sao.'],
          ['p', 'Bài trước còn để ngỏ cách thứ ba của Đỏ khi bị tốt 7 chặn: ngoài Pháo 8 tiến 2 và Mã 3 thoái 1 còn một biến phổ biến và kinh điển hơn, đó là <em>Pháo 8 tiến 7 đánh mã</em>.'],
          ['moves'],
          ['key', 'Pháo đánh mã giống không thành kế của Gia Cát Lượng: dùng trong tình huống cụ thể thì có chút kỳ diệu, coi là chiến thuật thông thường thì chắc chắn thua thảm.'],
          ['list', [
            '<b>Hiệu suất:</b> trong khai cuộc pháo rất linh hoạt, còn mã phải tốn nhiều công mới triển khai được. Pháo đổi mã là không hợp lý.',
            '<b>Quan trọng hơn:</b> đánh mã xong là giúp Đen đưa thẳng xe ra.',
          ]],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (0:36–3:54).'],
        ] },

      { nav: 'Ván 1960', title: 'Dương Quan Lân – Hồ Vinh Hoa: Mã 7 tiến 6 bị phá giải',
        board: { type: 'line', pre: SP, moves: DUONG, startCap: 'Thế song pháo phong xe, đến lượt Đỏ.',
          stages: [
            { from: 1, ov: [arrow([3, 5], [1.2, 5.9]), ring(1, 6, true)] },
            { from: 2, ov: [ring(4, 1)] },
            { from: 3, ov: [ring(2, 4)] },
            { from: 4, ov: [arrow([1, 5], [2.6, 5], true)] },
            { from: 5, ov: [ring(1, 6)] },
            { from: 6, ov: [arrow([4, 6], [4, 8.6], true), ring(4, 1)], art: 'last_supper' },
            { from: 7, ov: [] },
            { from: 9, ov: [ring(4, 6)] },
            { from: 10, ov: [arrow([8, 6], [1.5, 6], true), ring(6, 6)] },
            { from: 11, ov: [] },
            { from: 12, ov: [arrow([6, 5], [6, 5.7], true)] },
            { from: 13, ov: [ring(1, 8)] },
            { from: 14, ov: [ring(2, 6), ring(1, 6, true), ring(1, 8, true)] },
          ] },
        body: [
          ['p', 'Biến này rất cổ và rất kinh điển. Năm 1960, Dương Quan Lân cầm tiên thua Hồ Vinh Hoa, khi ấy mới 15 tuổi. Gần như kỳ thủ nào cũng phải học ván cờ này.'],
          ['moves'],
          ['p', 'Vì sao phải bổ sĩ trước? Nếu chưa lên sĩ mà pháo đánh binh giữa, Đỏ có pháo đánh tốt phản chiếu: Đen lên sĩ thì Đỏ ăn xe, mã Đen bắt lại, mã Đỏ ăn pháo. Đó chính là chiến thuật đã gặp ở bài trước.'],
          ['p', 'Ở thế cuối, nếu Đỏ dùng binh 7 ăn tốt thì Đen Mã 7 tiến 6, nước sau Mã 6 tiến 4 là ăn được mã.'],
          ['key', 'Đen hơn tốt. Quân Đỏ lùi hết về, xe mã lộ 8 còn bị phong toả, lúc nào cũng có thể bị truy sát. Khai cuộc của Đỏ thất bại: nước Mã 7 tiến 6 đã bị phá giải.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (4:05–7:48). Từ nước thứ 12 của Đen là phương án phân tích về sau, không phải nước trong ván đấu.'],
          ['artslot'],
        ] },

      { nav: 'Xe 2 tiến 1', title: 'Nâng hoành xe: hai mục đích',
        board: { type: 'line', pre: SP, moves: LIFT, startCap: 'Thế song pháo phong xe, đến lượt Đỏ.',
          stages: [
            { from: 1, ov: [arrow([7, 8], [1.5, 8]), ring(7, 8)] },
            { from: 2, ov: [ring(4, 1)] },
            { from: 3, ov: [arrow([1, 8], [1, 6.6]), ring(1, 6, true)] },
            { from: 4, ov: [ring(1, 9, true)] },
            { from: 5, ov: [ring(1, 0)] },
            { from: 6, ov: [ring(0, 9, true)] },
            { from: 7, ov: [arrow([1, 9], [0.5, 9]), arrow([2, 7], [0.3, 7.9]), ring(0, 9, true)], art: 'gulfstream' },
          ] },
        body: [
          ['p', 'Nếu Đỏ chỉ có Mã 7 tiến 6 thì sẽ chẳng ai chủ động pháo đánh mã. Về sau người ta tìm ra hướng khác: <em>Xe 2 tiến 1</em>. Trong thế song pháo phong xe, nâng hoành xe là thủ đoạn rất phổ biến, thường có hai mục đích.'],
          ['list', [
            '<b>Cho xe có việc làm:</b> hai pháo đã phong trực xe thì đổi thành hoành xe, ra lộ 4 hoặc lộ 6 tác chiến.',
            '<b>Bắt pháo:</b> lợi ích duy nhất của pháo đánh mã là kiềm chế được xe pháo Đen. Xe giữ pháo không có căn, Đỏ có cơ hội.',
          ]],
          ['moves'],
          ['p', 'Ở giải đấu cũng từng có ván Đen đáp nước Xe 2 bình 8 bằng Pháo 2 bình 7 đánh binh, thí hẳn xe. Kết luận chung: dù sao cũng là thí một xe, rủi ro quá lớn.'],
          ['key', 'Xe giữ pháo mà không có căn thì quân phong toả thành mục tiêu. Điều một xe sang bắt pháo là chiến thuật rất phổ biến và hiệu quả trong thực chiến.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (8:42–10:39).'],
          ['artslot'],
        ] },

      { nav: 'Xe 8 tiến 5', title: 'Đen điều xe chi viện, Đỏ lùi mã',
        board: { type: 'line', pre: SP, moves: RESCUE, startCap: 'Thế song pháo phong xe, đến lượt Đỏ.',
          stages: [
            { from: 1, ov: [arrow([7, 8], [1.5, 8])] },
            { from: 2, ov: [arrow([7, 5], [6.4, 5], true), ring(7, 5)], art: 'medusa' },
            { from: 3, ov: [arrow([0, 8], [0.8, 6.3]), ring(1, 6, true)] },
            { from: 4, ov: [ring(1, 7)] },
            { from: 5, ov: [ring(6, 5)] },
            { from: 6, ov: [ring(7, 6, true)] },
            { from: 7, ov: [ring(7, 6)] },
            { from: 8, ov: [ring(6, 7)] },
            { from: 9, ov: [ring(7, 6), ring(1, 7, true), ring(1, 0, true)] },
          ] },
        body: [
          ['p', 'Trước mối doạ Xe 2 bình 8, Đen có hai cách. Cách thứ nhất là <em>Xe 8 tiến 5</em>: một nước rất có chủ đích, đưa xe sang giúp cặp xe pháo đang bị nhắm.'],
          ['p', 'Nếu Đỏ vội Binh 3 tiến 1 để cản thì vô hiệu. Đen bình xe ăn binh; Đỏ ăn được pháo lộ 8, nhưng pháo kia bình sang ăn lại xe, Đỏ ăn xe lộ 2, xe Đen ăn mã. Đổi xong, binh 3 mất không, sự kiềm chế được giải trừ, xe pháo Đen uy hiếp lớn cánh phải của Đỏ.'],
          ['moves'],
          ['key', 'Lùi mã bắt pháo trước, rồi mới thí binh 3: cùng một nước binh, khác thứ tự là khác kết quả. Đỏ giải được phong toả, còn xe pháo Đen vẫn chưa thoát, Đen lép vế.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (10:46–12:56).'],
          ['artslot'],
        ] },

      { nav: 'Xe 8 tiến 1', title: 'Thủ pháp kinh điển: anh nâng xe, tôi cũng nâng xe',
        board: { type: 'chips', items: [
          { name: 'Xe 8 tiến 1', moves: UP1, ov: [ring(7, 1), ring(7, 8), arrow([7, 1], [1.5, 1])],
            say: '<em>Cách thứ hai, đơn giản hơn nhiều.</em> Đỏ Xe 2 tiến 1 thì Đen Xe 8 tiến 1. Anh muốn sang cánh kia, tôi cũng sang được: mỗi người một nước, Đen chắc chắn không thiệt.' },
          { name: 'Nếu Xe 2 bình 8', moves: UP1.concat([[7, 8, 1, 8], [7, 1, 1, 1]]), ov: [ring(1, 1), ring(1, 8, true), arrow([1, 6], [1, 7.5], true)],
            say: '<em>Đỏ không sang được nữa.</em> Xe Đen cũng bình sang, quân pháo đã có hai xe giữ. Bây giờ pháo đánh xe lại là nước tiên của Đen. Mối uy hiếp tạm thời được hoá giải.' },
          { name: 'Mã 7 tiến 6', moves: UP1.concat([[2, 7, 3, 5], [1, 0, 1, 1]]), ov: [ring(3, 5), ring(1, 1), ring(7, 1)],
            say: '<em>Đỏ tuỳ cơ ứng biến, lại nhảy mã.</em> Lúc này Đen không thể bổ sĩ như thầy Hồ: sĩ lên sẽ chặn đường xe ở hàng 2, nước Xe 8 tiến 1 thành vô ích. Đen có nhiều lựa chọn khác, ví dụ Xe 2 tiến 1.' },
        ] },
        body: [
          ['p', 'Xe 2 tiến 1 trông rất lợi hại, pháo Đen dường như không chạy được. May là Đen tìm ra một cách được coi là thủ pháp kinh điển để giải các mối đe doạ kiểu này.'],
          ['hint', 'Bấm từng mục để xem thế cờ.'],
          ['chips'],
          ['say'],
          ['key', 'Biến này hai bên đều chấp nhận được; tương đối mà nói, Đen dễ chấp nhận hơn.'],
          ['h', 'Vì sao song pháo phong xe hiếm gặp'],
          ['p', 'Vì nếu thế trận này hình thành mà không có vấn đề gì, bên bị ép rất khó chịu, nên không ai để nó xảy ra. Ở đây Đỏ chủ động chấp nhận chỉ vì thấy có Xe 2 tiến 1, tuỳ thời cơ tấn công quân pháo. Ăn được pháo thì pháo đánh mã thành nước hay. Nhưng Đen vẫn có cách giữ, nên ý đồ ấy không dễ thực hiện.'],
          ['p', 'Tóm lại, pháo đánh mã và bị song pháo phong xe đều là điều bất lợi. Cầm Đỏ, ít người chủ động chọn biến này.'],
          ['src', 'Các thế cờ dựng lại từ bàn cờ trong video (13:28–15:50).'],
        ] },

      { nav: 'Ngũ thất pháo', title: 'Đừng để bị song pháo phong xe',
        board: { type: 'chips', items: [
          { name: 'Thế gốc', moves: SLOW, ov: [ring(1, 2), ring(7, 2)],
            say: '<em>Biên mã Ngũ thất pháo.</em> Song xe, song mã của Đen đều đã động, giờ phải động pháo. Có ba cách: Pháo 2 tiến 2 tuần hà (để dành cho bài về tuần hà pháo), Pháo 8 tiến 4 và Pháo 2 tiến 4. Đen chắc chắn phải chọn một nước phong xe.' },
          { name: 'Pháo 2 tiến 4', moves: SLOW.concat([[1, 2, 1, 6], [7, 9, 7, 5]]), ov: [ring(1, 6), ring(7, 5), arrow([0, 7], [0.9, 5.3])],
            say: '<em>Đỏ phải nâng xe còn lại lên ngay:</em> Xe 2 tiến 4. Sau đó chuẩn bị Binh 9 tiến 1, Mã 9 tiến 8 để tấn công quân pháo, giải phong toả ở cánh trái.' },
          { name: 'Nếu Binh 9 tiến 1', moves: SLOW.concat([[1, 2, 1, 6], [0, 6, 0, 5], [7, 2, 7, 6], [7, 9, 7, 8], [7, 6, 4, 6]]), ov: [ring(1, 6), ring(4, 6, true), ring(7, 8, true)],
            say: '<em>Chậm một nhịp là bị phong cả hai xe.</em> Quân Đỏ rất khó triển khai. Lúc này Xe 2 tiến 1 cũng không hợp: Đen đánh luôn trung binh, xe rất khó xử. Vì vậy trong thực chiến gần như không ai để thành thế này.' },
          { name: 'Đen đổi xe', moves: SLOW.concat([[1, 2, 1, 6], [7, 9, 7, 5], [7, 2, 8, 2], [7, 5, 5, 5], [7, 0, 7, 1], [0, 6, 0, 5], [7, 1, 1, 1]]), ov: [ring(1, 1), ring(1, 6), ring(5, 5)],
            say: '<em>Một hướng tiếp theo của Đen:</em> bình pháo mời đổi xe, Đỏ tránh; Đen Xe 8 tiến 1 chờ sẵn. Đỏ tiến binh biên thì xe bình sang lộ 2. Tóm lại lộ này Đen vẫn giữ thế phong toả.' },
        ] },
        body: [
          ['p', 'Để thấy rõ hơn sức nặng của song pháo phong xe, xem lại khai cuộc mẫu của cả khoá: Biên mã Ngũ thất pháo.'],
          ['hint', 'Bấm từng mục để xem thế cờ.'],
          ['chips'],
          ['say'],
          ['key', 'Một pháo của đối phương đã ép qua thì xe còn lại của mình phải nâng lên ngay. Cố gắng đừng để bị song pháo phong xe.'],
          ['src', 'Các thế cờ dựng lại từ bàn cờ trong video (16:00–17:54).'],
        ] },

      { nav: 'Pháo 8 tiến 4', title: 'Mỗi bên ép một cánh',
        board: { type: 'line', pre: SLOW, moves: P84, startCap: 'Biên mã Ngũ thất pháo, đến lượt Đen.',
          stages: [
            { from: 1, ov: [ring(7, 6), arrow([7.4, 9], [7.4, 6.6], true)] },
            { from: 2, ov: [ring(1, 3), arrow([2, 7], [2, 2.6]), ring(2, 2, true)] },
            { from: 3, ov: [arrow([1, 0], [1, 2.6])] },
            { from: 4, ov: [ring(2, 3), ring(2, 2, true)] },
            { from: 5, ov: [{ t: 'band', x0: 6, x1: 8, warn: true }, { t: 'band', x0: 0, x1: 2 }], art: 'vermeer_balance' },
          ] },
        body: [
          ['p', 'Cách còn lại của Đen là <em>Pháo 8 tiến 4</em>, phong xe lộ 2.'],
          ['moves'],
          ['key', 'Một khai cuộc tương đối cân bằng: Đen ép được Đỏ ở cánh này, Đỏ ép được Đen ở cánh kia. Mỗi bên được việc của mình.'],
          ['h', 'Tổng kết về song pháo phong xe'],
          ['list', [
            'Cố gắng đừng để bị song pháo phong xe. Một pháo đã ép qua thì xe còn lại phải nâng lên.',
            'Đã bị phong mà xe pháo đối phương không có căn: nhảy mã uy hiếp, hoặc điều một xe sang cánh kia để bắt, từ đó giải trừ phong toả.',
            'Pháo 8 tiến 7 đánh mã: trừ khi bất đắc dĩ thì đừng đánh. Với đa số người chơi, hiếm khi gặp tình huống không đánh không được.',
          ]],
          ['p', 'Hai bài về đơn pháo và song pháo phong xe xoay quanh một cặp khái niệm: phong toả và phản phong toả. Pháo phong xe là thủ đoạn mà kỳ thủ nào cũng phải nắm.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (17:54–18:51); tổng kết ở 18:51–20:34.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm',
        openq: [
          'Ngoài pháo, còn quân nào có thể phong toả xe đối phương? Bài sau sẽ trả lời; bạn thử đoán trước.',
          'Trong ván 1960, từng nước của Đen đều chuẩn bị cho nước sau. Thử kể lại chuỗi liên kết đó bằng lời của bạn.',
          'Bạn đã bao giờ dùng một “không thành kế” thành công rồi lặp lại và thua chưa?',
          'Vì sao cùng là Binh 3 tiến 1, đi trước hay sau nước Mã 7 thoái 9 lại cho kết quả trái ngược?',
        ],
        goals: [
          'Khi một pháo đối phương đã phong xe, biết nâng xe còn lại để tránh bị phong cả hai.',
          'Nhận ra cặp xe pháo không có căn và biết hai cách khai thác: nhảy mã uy hiếp, điều xe sang bắt.',
          'Phân biệt thủ đoạn chỉ dùng trong tình huống cụ thể với chiến thuật thông thường.',
        ],
        mcq: [
          { q: 'Vì sao trong khai cuộc pháo đổi mã thường không hợp lý?', a: ['Vì mã mạnh hơn pháo ở tàn cuộc', 'Vì pháo linh hoạt, mã tốn công triển khai; lại giúp đối phương ra xe ngay', 'Vì luật không cho phép'], ok: 1 },
          { q: 'Mục đích thật của Đỏ khi Pháo 8 tiến 7 đánh mã là gì?', a: ['Xe 9 bình 8 kiềm chế cặp xe pháo của Đen', 'Ăn hơn một mã', 'Mở đường cho tượng'], ok: 0 },
          { q: 'Trong ván 1960, vì sao Đen bổ sĩ trước khi cho pháo đánh binh giữa?', a: ['Để tướng có chỗ chạy', 'Để nối hai xe', 'Để Đỏ không còn đòn pháo đánh tốt phản chiếu rồi ăn xe'], ok: 2 },
          { q: 'Nâng hoành xe (Xe 2 tiến 1) khi bị song pháo phong xe có mấy mục đích chính?', a: ['Một: giữ tướng', 'Hai: cho xe ra bằng đường ngang, và sang cánh kia bắt pháo', 'Ba: giữ tướng, giữ mã, giữ binh'], ok: 1 },
          { q: 'Thủ pháp kinh điển của Đen để hoá giải Xe 2 tiến 1 là gì?', a: ['Bổ sĩ', 'Pháo 2 bình 1', 'Xe 8 tiến 1: anh nâng xe, tôi cũng nâng xe'], ok: 2 },
          { q: 'Trong Biên mã Ngũ thất pháo, khi Đen Pháo 2 tiến 4 thì Đỏ phải làm gì?', a: ['Xe 2 tiến 4, nâng xe còn lại lên', 'Binh 9 tiến 1', 'Pháo 5 tiến 4'], ok: 0, why: 'Chậm một nhịp là Đen Pháo 8 tiến 4, thành song pháo phong xe.' },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
