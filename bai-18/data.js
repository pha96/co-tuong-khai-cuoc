// Dữ liệu bài 18: thế cờ dựng lại từ khung hình video và lời giảng.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Ngũ thất pháo tiến tam binh đối Bình phong mã (0:42). Video chỉ hiện thế cờ; thứ tự các nước đầu là thứ tự thông dụng.
  const W37 = [
    [7, 7, 4, 7], [7, 0, 6, 2], [7, 9, 6, 7], [8, 0, 7, 0], [8, 9, 7, 9], [1, 0, 2, 2],
    [6, 6, 6, 5], [2, 3, 2, 4], [1, 9, 0, 7], [0, 3, 0, 4], [1, 7, 2, 7],
  ];
  const OUT = [
    [2, 2, 1, 4, 'Ngoại mã phong xe: mã nhảy ra ngoài, chặn đường xe trái của Đỏ. Xe Đen còn nguyên, sau này tuỳ tình hình mà ra.'],
    [0, 9, 0, 8, 'Đỏ ra xe.'],
    [0, 4, 0, 5, 'Giả sử Đen đi đại xuất xe.'],
    [6, 7, 5, 5, 'Một khả năng của Đỏ: mã nhảy lên, sẵn sàng hy sinh một mã để đánh vào trung lộ.'],
  ];
  // Tiên nhân chỉ lộ đối binh cục thành cờ tán thủ (3:11–4:16). Video chỉ hiện thế cờ; thứ tự các nước đầu là thứ tự thông dụng.
  const LOOSEPRE = [
    [2, 6, 2, 5], [6, 3, 6, 4], [1, 9, 2, 7], [7, 0, 6, 2], [2, 9, 4, 7], [2, 0, 4, 2], [7, 9, 8, 7],
  ];
  const LOOSE = [
    [8, 0, 8, 1, 'Đen ra hoành xe.'],
    [7, 7, 5, 7, 'Pháo sang góc sĩ, nhường lộ cho xe.'],
    [6, 2, 7, 4, 'Đã đi hoành xe thì không ra trực xe được nữa. Muốn chặn đường xe Đỏ, về cơ bản phải ngoại mã phong xe.'],
    [8, 9, 8, 8, 'Đỏ ra quân thông thường: nâng xe, sau này bình 6 hoặc bình 3 rồi tiến lên từ đó.'],
  ];
  // Phi tượng đối Quá cung pháo (4:35–5:36).
  const QC = [
    [6, 9, 4, 7, 'Phi tượng.'],
    [7, 2, 3, 2, 'Quá cung pháo: một cách đối phó Phi tượng rất chính thống.'],
    [7, 9, 6, 7, 'Đỏ theo bài bản, nhảy chính mã.'],
    [7, 0, 6, 2, 'Đen nhảy mã.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [8, 0, 7, 0, 'Đen bình xe.'],
    [7, 7, 7, 3, 'Đơn pháo phong xe.'],
    [6, 3, 6, 4, 'Bị phong xe, tốt 7 lên được thì nên lên: sau này có Mã 7 tiến 6 phản công.'],
    [2, 6, 2, 5, 'Anh tiến tốt 7, tôi cũng tiến binh 7.'],
    [1, 0, 0, 2, 'Đen ra mã biên.'],
    [1, 9, 2, 7, 'Đỏ ra mã. Hai bên đều ra quân bình thường.'],
  ];
  const QCX = QC.map(m => m.slice(0, 4));
  // Đen ra hoành xe (5:38–7:25).
  const HX = [
    [0, 0, 0, 1, 'Trực xe chưa ra được, cách trực quan nhất là hoành xe.'],
    [0, 9, 0, 8, 'Anh ra hoành xe, tôi cũng ra hoành xe.'],
    [0, 1, 5, 1, 'Lộ 4 đã có quá cung pháo đứng, xe chỉ còn đường sang lộ 6.'],
    [0, 8, 7, 8, 'Xe bình sang chồng lên lộ 2, giống thủ pháp dồn xe của Đen trong tả pháo phong xe.'],
    [5, 1, 5, 4, 'Ví dụ Đen đưa xe lên.'],
    [7, 3, 6, 3, 'Pháo bình ra: xe Đỏ bắt xe, pháo nhắm tuyến đáy. Đỏ chắc chắn chiếm tiên thủ.'],
  ];
  // Pháo 2 bình 3, Đỏ ngoại mã phong xe, Đen phản công trung lộ (9:19–14:48).
  const MAIN = [
    [1, 2, 2, 2, 'Phổ biến nhất trong thực chiến. Hai tác dụng: chuẩn bị ra xe, và chuẩn bị Tốt 3 tiến 1 phản công.'],
    [2, 7, 1, 5, 'Ngoại mã phong xe, một công đôi việc: vừa ngăn Tốt 3 tiến 1, vừa ngăn Xe 1 bình 2.'],
    [6, 2, 5, 4, 'Thủ đoạn kinh điển khi bị pháo phong xe: mã lên, nước sau doạ Tốt 7 tiến 1.'],
    [7, 3, 7, 5, 'Đỏ nhẫn nhịn lùi pháo: ngăn tốt 7 lên, lại doạ bình 5 chiếu tướng rút xe.'],
    [3, 2, 4, 2, 'Đồ cùng chuỷ hiện: pháo quay về trung lộ. Đỏ ngoại mã phong xe nên trung lộ trống.'],
    [5, 9, 4, 8, 'Đỏ bổ sĩ trước. Đen chưa thể đánh trung binh, vì Đỏ có nước chiếu rút xe.'],
    [0, 0, 0, 1, 'Không đánh được thì ra xe.'],
    [0, 6, 0, 5, 'Đỏ cũng phải giải quyết xe trái: binh biên lên, xông tiếp sẽ thành thế đại xuất xe.'],
  ];
  // Phi tượng đối Quá cung pháo, Đỏ Pháo 2 bình 4 (15:14–16:14).
  const E4 = [
    [6, 9, 4, 7, 'Phi tượng.'],
    [7, 2, 3, 2, 'Quá cung pháo.'],
    [7, 7, 5, 7, 'Sĩ giác pháo: biến rất phổ biến mấy năm gần đây, tổng thể khá vững.'],
    [7, 0, 6, 2, 'Đen ra mã.'],
    [2, 6, 2, 5, 'Đỏ tiến binh 7.'],
    [1, 0, 0, 2, 'Đen ra mã biên.'],
    [1, 9, 2, 7, 'Đỏ ra mã.'],
    [1, 2, 2, 2, 'Bình thường Đen đi Xe 9 bình 8. Ở đây Đen chỉnh thứ tự: bình pháo trước, chưa ra xe.'],
  ];
  const E4X = E4.map(m => m.slice(0, 4));
  const DEV = E4X.concat([[0, 9, 1, 9], [0, 0, 1, 0], [7, 9, 6, 7], [8, 0, 7, 0]]);
  const CENTER = [
    [2, 7, 1, 5, 'Đỏ dứt khoát ngoại mã phong xe.'],
    [3, 2, 4, 2, 'Cái lợi của Đen: pháo về giữa, phản công ở trung lộ.'],
    [5, 9, 4, 8, 'Đỏ bổ sĩ.'],
    [4, 2, 4, 6, 'Mã phải của Đỏ chưa kịp lên, nên binh giữa đánh được.'],
  ];

  const art = {
    whistlejacket: { file: 'tranh/whistlejacket.jpg', w: 1280, h: 1535, tall: true, title: 'Whistlejacket', by: 'George Stubbs, khoảng 1762',
      comp: 'Một con ngựa chồm lên giữa tranh. Không người cưỡi, không phong cảnh: quanh nó chỉ là nền trống.',
      chess: 'Con mã nhảy ra ngoài cũng thế: nó tự do và chặn được đường xe, nhưng để lại sau lưng một trung lộ trống.',
      ov: [{ t: 'ring', at: [78, 34], r: 12 }, { t: 'poly', pts: [[4, 4], [60, 4], [44, 30], [4, 46]], warn: true }] },
    bruegel_games: { file: 'tranh/bruegel_games.jpg', w: 1280, h: 930, title: 'Trò chơi trẻ em', by: 'Pieter Bruegel Cha, 1560',
      comp: 'Hàng trăm đứa trẻ rải khắp quảng trường, mỗi nhóm một trò. Không có điểm nào hút hết sự chú ý.',
      chess: 'Cờ tán thủ: hai bên đều phi tượng, nhịp tấn công chậm, không có cuộc đối công ở giữa. Khoảng trống trung lộ sau khi mã nhảy ra ngoài vì thế ít bị khai thác.',
      ov: [[12, 30], [22, 62], [30, 45], [38, 78], [45, 55], [52, 30], [58, 70], [63, 48], [70, 82], [76, 35], [83, 60], [88, 22], [92, 80], [18, 85], [48, 88]].map(p => ({ t: 'dot', at: p })) },
    arnolfini: { file: 'tranh/arnolfini.jpg', w: 1280, h: 1751, tall: true, title: 'Chân dung vợ chồng Arnolfini', by: 'Jan van Eyck, 1434',
      comp: 'Chiếc gương lồi ở chính giữa phản chiếu lại cả căn phòng, nhìn từ phía đối diện.',
      chess: 'Thế cờ này như ảnh trong gương của Ngũ thất pháo tiến tam binh: Đỏ đang chơi khai cuộc của bên đi sau, nhưng vì đi tiên nên hơn một nước.',
      ov: [{ t: 'ring', at: [51, 29], r: 9 }, { t: 'line', a: [51, 40], b: [51, 95] }] },
    concorde: { file: 'tranh/concorde.jpg', w: 1280, h: 908, title: 'Quảng trường Concorde', by: 'Edgar Degas, 1875',
      comp: 'Các nhân vật dồn cả về nửa phải và mép tranh. Giữa và bên trái là khoảng quảng trường trống.',
      chess: 'Mã Đỏ ra ngoài, mã phải chưa lên: giữa bàn là khoảng trống, và pháo Đen quay về trung lộ để đánh vào đó.',
      ov: [{ t: 'poly', pts: [[9, 26], [58, 26], [58, 62], [9, 62]], warn: true }, { t: 'ring', at: [70, 50], r: 16 }] },
  };

  g.LESSON = {
    no: 18,
    title: 'Ngoại mã phong xe',
    lede: 'Phong toả xe đối phương bằng mã để xe mình được tự do: cái lợi rõ ràng, và cái giá ở trung lộ.',
    source: 'Bài 18 – Ngoại mã phong xe',
    art,
    sections: [
      { nav: 'Lợi và hại', title: 'Mã nhảy ra ngoài: xe tự do, trung lộ trống',
        board: { type: 'line', pre: W37, moves: OUT, startCap: 'Ngũ thất pháo tiến tam binh đối Bình phong mã, đến lượt Đen.',
          stages: [
            { from: 1, ov: [ring(1, 4), arrow([1.4, 9], [1.4, 4.6], true), { t: 'band', x0: 3, x1: 5, y0: 0, y1: 4, warn: true }], art: 'whistlejacket' },
            { from: 2, ov: [ring(1, 4)] },
            { from: 3, ov: [ring(0, 5)] },
            { from: 4, ov: [arrow([5, 5], [4.1, 3.3], true), { t: 'band', x0: 3, x1: 5, y0: 0, y1: 4, warn: true }] },
          ] },
        body: [
          ['p', 'Đơn pháo hay song pháo phong xe, bản chất đều là dùng cả xe lẫn pháo để phong toả. Có cách nào phong được xe đối phương mà xe mình vẫn tự do? Có: <em>ngoại mã phong xe</em>.'],
          ['moves'],
          ['p', 'Sau khi mã nhảy ra, xe Đen còn nhiều cách ra: Tốt 1 tiến 1 đại xuất xe, Xe 1 tiến 3 tiểu xuất xe, hoặc hoành xe. Đen không phải tranh giành quyết liệt ở lộ 2, lộ 8 như khi dùng pháo phong xe.'],
          ['key', 'Chiến thuật nào cũng có lợi có hại. Mã đã nhảy ra ngoài thì Bình phong mã chỉ còn một mã giữ trung lộ: nhược điểm của ngoại mã phong xe là trung lộ trống.'],
          ['src', 'Thế cờ và các nước đi dựng lại từ bàn cờ trong video (0:42–2:29). Thứ tự các nước dẫn tới thế đầu không có trong video.'],
          ['artslot'],
        ] },

      { nav: 'Cờ tán thủ', title: 'Nơi nhược điểm ít lộ ra nhất',
        board: { type: 'line', pre: LOOSEPRE, moves: LOOSE, startCap: 'Tiên nhân chỉ lộ đối binh cục, đã chuyển thành một thế tán thủ. Đến lượt Đen.',
          stages: [
            { from: 1, ov: [ring(8, 1)] },
            { from: 2, ov: [ring(5, 7), arrow([8, 9], [7.4, 9])] },
            { from: 3, ov: [ring(7, 4), { t: 'band', x0: 7, x1: 7, y0: 5, y1: 9, warn: true }], art: 'bruegel_games' },
            { from: 4, ov: [ring(7, 4), arrow([8, 8], [3.5, 8])] },
          ] },
        body: [
          ['p', 'Theo lô-gích của khoá học, một chiến thuật đã rõ ưu nhược thì phải đặt vào từng loại hình khai cuộc để đánh giá. Nhược điểm là trung lộ, vậy loại hình nào ít làm lộ nhược điểm ấy? Hiển nhiên là <em>cờ tán thủ</em>.'],
          ['p', 'Ở dạng tấn công, đối phương bày sẵn trung pháo, mã nhảy ra ngoài là trung lộ hở ngay. Ở cờ tán thủ, nhịp tấn công của hai bên chậm hơn nhiều.'],
          ['moves'],
          ['p', 'Ngoài phong toả, Đen còn một cách nghĩ khác: anh muốn ra xe thì cứ ra, tôi ra quân việc tôi; anh ra xe thì tôi bình pháo đổi.'],
          ['key', 'Hai bên đều phi tượng, trung lộ không có vấn đề gì. Vì thế trong cờ tán thủ, ngoại mã phong xe xuất hiện nhiều hơn hẳn. Nhưng không có nghĩa là cờ tán thủ thì khỏi lo trung lộ.'],
          ['src', 'Thế cờ và các nước đi dựng lại từ bàn cờ trong video (3:11–4:32). Thứ tự các nước dẫn tới thế đầu không có trong video.'],
          ['artslot'],
        ] },

      { nav: 'Quá cung pháo', title: 'Phi tượng đối Quá cung pháo: hoành xe gặp khó',
        board: { type: 'line', moves: QC.concat(HX), startCap: 'Thế xuất phát. Đỏ mở đầu bằng Phi tượng.',
          stages: [
            { from: 2, ov: [ring(3, 2)] },
            { from: 3, ov: [] },
            { from: 7, ov: [ring(7, 3), arrow([7.4, 0], [7.4, 2.4], true)] },
            { from: 8, ov: [ring(6, 4)] },
            { from: 9, ov: [] },
            { from: 12, ov: [arrow([0, 1], [5.5, 1])] },
            { from: 13, ov: [arrow([0, 8], [6.5, 8])] },
            { from: 14, ov: [ring(5, 1), ring(3, 2)] },
            { from: 15, ov: [ring(7, 8), ring(7, 9)] },
            { from: 16, ov: [] },
            { from: 17, ov: [arrow([7, 8], [7, 0.6], true), arrow([6.4, 3], [6.4, 0.5], true), ring(6, 0, true)] },
          ] },
        body: [
          ['p', 'Hai ví dụ tiếp theo đều từ Phi tượng đối Quá cung pháo. Mười một nước đầu, hai bên ra quân bình thường. Sau đó Đen phải tìm cách cho xe lộ 1 phát huy tác dụng.'],
          ['moves'],
          ['p', 'Đen ăn xe thì Đỏ ăn tượng đáy, lập tức có thế công. Đen né xe vào trong thì thiệt nước đi: vừa Xe 9 bình 8, giờ lại Xe 8 bình 9.'],
          ['key', 'Ở giải đấu, nước ra hoành xe này tương đối ít gặp: lộ 4 đã bị chính quá cung pháo chiếm, xe chỉ còn lộ 6, và ở đó nó gặp vấn đề.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (4:35–7:25).'],
        ] },

      { nav: 'Mắt tượng', title: 'Chi tiết tinh vi: vì sao Xe 9 bình 2 lúc này lại mạnh',
        board: { type: 'chips', items: [
          { name: 'Xe chặn mắt tượng', moves: QCX.concat(HX.slice(0, 4)), ov: [ring(5, 1, true), arrow([6, 0], [4.3, 1.7], true), ring(7, 8)],
            say: '<em>Bình thường xe bình sang lộ 2 thế này không đáng sợ.</em> Đối phương chỉ cần phi tượng 7 lên là Đỏ hết nước tiên Pháo 2 bình 3. Nhưng ở đây xe Đen vừa sang lộ 6 lại đứng đúng mắt tượng: tượng không bay lên được.' },
          { name: 'Đen ăn xe', moves: QCX.concat(HX, [[7, 0, 7, 8], [6, 3, 6, 0]]), ov: [ring(6, 0, true), arrow([6, 0], [4.5, 0], true)],
            say: '<em>Nếu Đen ăn xe,</em> pháo ăn tượng đáy và chiếu tướng. Cánh này của Đen lập tức bị tấn công.' },
          { name: 'Phi tượng trước', moves: QCX.concat([[0, 0, 0, 1], [0, 9, 0, 8], [6, 0, 4, 2], [0, 8, 3, 8], [5, 0, 4, 1]]), ov: [arrow([3, 8], [3, 2.6]), ring(4, 1, true), ring(0, 1, true)],
            say: '<em>Vậy phi tượng trước rồi mới bình xe?</em> Khi đó Đỏ Xe 9 bình 6 bắt pháo góc sĩ. Đen phải bổ sĩ để giữ, và sĩ lên là chặn luôn đường ngang của xe. Hoành xe coi như thất bại.' },
        ] },
        body: [
          ['p', 'Đây là loại chi tiết mà kỳ thủ chuyên nghiệp phải xét tới khi phân tích khai cuộc.'],
          ['hint', 'Bấm từng mục để xem thế cờ.'],
          ['chips'],
          ['say'],
          ['key', 'Bắt pháo để ép đối phương bổ sĩ, qua đó phá hoành xe của họ, là một thủ đoạn rất hiệu quả. Sau Mã 8 tiến 7, Đen ra hoành xe sẽ gặp Xe 9 tiến 1.'],
          ['src', 'Các thế cờ dựng lại từ bàn cờ trong video (6:42–9:15).'],
        ] },

      { nav: 'Mã 7 tiến 8', title: 'Đỏ ngoại mã phong xe, Đen đánh vào trung lộ',
        board: { type: 'line', pre: QCX, moves: MAIN, startCap: 'Phi tượng đối Quá cung pháo sau Mã 8 tiến 7. Đến lượt Đen.',
          stages: [
            { from: 1, ov: [ring(2, 2), arrow([2, 3], [2, 4.4]), arrow([0, 0], [0.6, 0])] },
            { from: 2, ov: [ring(1, 5), arrow([1, 5], [1.9, 3.3], true), { t: 'band', x0: 1, x1: 1, y0: 0, y1: 4, warn: true }] },
            { from: 3, ov: [ring(5, 4), arrow([6, 4], [6, 4.7])] },
            { from: 4, ov: [ring(7, 5), arrow([7, 5], [4.5, 5])] },
            { from: 5, ov: [arrow([4, 2], [4, 5.5], true), { t: 'band', x0: 3, x1: 5, y0: 5, y1: 9, warn: true }] },
            { from: 6, ov: [ring(4, 8)] },
            { from: 7, ov: [ring(0, 1)] },
            { from: 8, ov: [ring(0, 5), ring(1, 5), ring(7, 5)], art: 'arnolfini' },
          ] },
        body: [
          ['p', 'Hoành xe gặp khó, nên trong thực chiến Đen thường đi <em>Pháo 2 bình 3</em>. Đen đã báo trước ý định xông tốt 3, Đỏ mặc kệ thì không hay. Đa số chọn Mã 7 tiến 8: ngoại mã phong xe.'],
          ['moves'],
          ['p', 'Ở nước thứ 8, nếu Đỏ không đối phó mà Xe 9 tiến 1, Đen Tốt 7 tiến 1, Đỏ Pháo 2 bình 3, hai bên đổi xe rồi Đen ăn thêm binh. Đỏ có tổn thất nhưng đã ra xe, thành thế lấy nhanh đánh chậm. Đó là một biến quyết liệt.'],
          ['p', 'Pháo Đen sang góc sĩ rồi lại về giữa, có thiệt một nước không? Không: Đỏ cũng vừa Pháo 2 tiến 4 rồi lùi lại. Mỗi bên thiệt một nước, coi như hoà.'],
          ['key', 'Đây là cờ tán thủ, nhưng Đỏ đã ngoại mã phong xe nên trung lộ trống, và Đen dựng lại trung pháo để phản công. Đỏ thì phải lo cho xe trái: Xe 9 tiến 1 không ổn vì Đen có Xe 1 bình 4; Xe 9 bình 8 thì mã pháo đều chắn phía trước, xe không có đường thông.'],
          ['p', 'Thế cờ rất giống Ngũ thất pháo tiến tam binh, chỉ đổi vai: Đỏ cầm nước tiên mà đi thành khai cuộc của bên đi sau. Nếu bên đi sau còn chống đỡ được, thì bên đi tiên hơn một nước chắc chắn cũng hài lòng.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (9:19–15:10).'],
          ['artslot'],
        ] },

      { nav: 'Chỉnh thứ tự', title: 'Sĩ giác pháo: vì sao Đen chưa vội ra xe',
        board: { type: 'chips', items: [
          { name: 'Pháo 2 bình 3', moves: E4, ov: [ring(2, 2), ring(8, 0)],
            say: '<em>Điều chỉnh nhỏ về thứ tự.</em> Trước đây Đen đi Xe 9 bình 8, Đỏ Mã 2 tiến 3. Nay Đen bình pháo trước. Nếu Đỏ cứ ra quân bình thường, xem hai mục sau.' },
          { name: 'Đỏ pháo phong xe', moves: DEV.concat([[1, 7, 1, 3], [7, 0, 7, 4]]), ov: [ring(1, 3), ring(7, 4), arrow([2, 3], [2, 4.4]), arrow([0, 3], [0, 4.4])],
            say: '<em>Hai bên ra xe, ra mã, rồi Đỏ Pháo 8 tiến 4 phong xe.</em> Đen Xe 8 tiến 4, có sẵn hai đòn phản công Tốt 3 tiến 1 và Tốt 1 tiến 1. Đỏ không thoải mái.' },
          { name: 'Đỏ bổ sĩ', moves: DEV.concat([[5, 9, 4, 8], [2, 3, 2, 4], [2, 5, 2, 4], [7, 0, 7, 4], [8, 9, 7, 9], [7, 4, 2, 4], [2, 7, 3, 5], [2, 4, 3, 4]]), ov: [ring(3, 4), ring(3, 5, true), ring(2, 2)],
            say: '<em>Không phong xe mà bổ sĩ,</em> Đen Tốt 3 tiến 1 phản công ngay. Đỏ ăn tốt thì Xe 8 tiến 4; Đỏ bình xe đòi đổi, xe Đen ăn binh rồi tấn công sang. Mã Đỏ phải nhảy lên, xe Đen lại bình sang cản. Bên đi tiên không có ưu thế gì, còn bị tấn công trước.' },
        ] },
        body: [
          ['p', 'Ví dụ thứ hai: sau Pháo 8 bình 4 của Đen, Đỏ đi <em>Pháo 2 bình 4</em>. Biến này rất phổ biến mấy năm gần đây, nhiều người chơi nghiệp dư cũng thích vì vững.'],
          ['hint', 'Bấm từng mục để xem thế cờ.'],
          ['chips'],
          ['say'],
          ['key', 'Khi nghiên cứu sâu, người ta chỉnh thứ tự ra quân từng chút một. Sau Pháo 2 bình 3, cả phong xe bằng pháo lẫn ra quân chậm rãi đều không làm Đỏ hài lòng.'],
          ['src', 'Các thế cờ dựng lại từ bàn cờ trong video (15:14–17:25).'],
        ] },

      { nav: 'Phản công giữa', title: 'Ngoại mã phong xe và đòn Pháo 4 bình 5',
        board: { type: 'line', pre: E4X, moves: CENTER, startCap: 'Sĩ giác pháo, Đen vừa Pháo 2 bình 3. Đến lượt Đỏ.',
          stages: [
            { from: 1, ov: [ring(1, 5), { t: 'band', x0: 1, x1: 1, y0: 0, y1: 4, warn: true }] },
            { from: 2, ov: [arrow([4, 2], [4, 5.5], true), ring(7, 9, true)] },
            { from: 3, ov: [ring(4, 8)] },
            { from: 4, ov: [ring(4, 6, true), ring(0, 9, true), ring(8, 9, true), { t: 'band', x0: 3, x1: 5, y0: 5, y1: 9, warn: true }], art: 'concorde' },
          ] },
        body: [
          ['p', 'Vì vậy trước Pháo 2 bình 3, Đỏ dứt khoát Mã 7 tiến 8. Và cái lợi của Đen vẫn là đòn quen thuộc.'],
          ['moves'],
          ['p', 'Thứ tự của Đen có nguyên tắc. Vì sao lúc nãy Đen không ra xe? Chính là để Đỏ chưa có dịp Mã 2 tiến 3. Mã ấy lên rồi thì Đen không đánh được binh giữa nữa. Bây giờ thì đánh được.'],
          ['key', 'Đối phó ngoại mã phong xe, phản công ở trung lộ là tư duy phổ biến. Còn bên đã ngoại mã phong xe luôn phải trả lời một câu: xe của mình ra bằng đường nào?'],
          ['p', 'Ngoại mã phong xe rất phổ biến và hiệu quả trong thực chiến, các tình huống cụ thể khá phức tạp. Bài này chỉ nêu vài điểm quan trọng nhất.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (17:27–18:43).'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm',
        openq: [
          'Sau khi ngoại mã phong xe, xe cùng cánh của mình nên ra bằng đường nào? Thử liệt kê các cách ra xe đã gặp trong bài.',
          'Ở thế cuối phần 7, Đỏ đã mất binh giữa. Bạn sẽ ra xe trái thế nào?',
          'Vì sao một nước đi “thiệt một nước” như Pháo 4 bình 5 vẫn được chọn? Khi nào thì hai bên “hoà nhau” về nước đi?',
          'Trong ván của bạn, có lần nào xe đứng nhầm vào mắt tượng của chính mình chưa?',
        ],
        goals: [
          'Biết ngoại mã phong xe được gì (xe mình tự do) và mất gì (trung lộ trống).',
          'Biết đặt một chiến thuật vào từng loại hình khai cuộc để đánh giá, thay vì đánh giá chung chung.',
          'Gặp ngoại mã phong xe, nghĩ ngay tới phản công ở trung lộ.',
        ],
        mcq: [
          { q: 'So với pháo phong xe, ưu thế của ngoại mã phong xe là gì?', a: ['Mã mạnh hơn pháo', 'Xe của mình không bị buộc vào việc giữ quân phong toả, có thể tuỳ tình hình mà ra', 'Trung lộ vững hơn'], ok: 1 },
          { q: 'Nhược điểm chính của ngoại mã phong xe là gì?', a: ['Trung lộ tương đối trống', 'Mã dễ bị bắt', 'Xe không ra được'], ok: 0 },
          { q: 'Loại hình khai cuộc nào ít làm lộ nhược điểm đó nhất?', a: ['Tấn công nhanh', 'Tấn công chậm', 'Cờ tán thủ'], ok: 2, why: 'Nhịp tấn công chậm, hai bên thường đều phi tượng, trung lộ ít bị đánh.' },
          { q: 'Trong Phi tượng đối Quá cung pháo, vì sao Xe 1 bình 6 của Đen có vấn đề?', a: ['Xe bị pháo Đỏ bắt', 'Xe đứng vào mắt tượng, tượng 7 không bay lên được để hoá giải Pháo 2 bình 3', 'Xe chặn đường mã'], ok: 1 },
          { q: 'Nước Mã 7 tiến 8 của Đỏ “một công đôi việc” là hai việc gì?', a: ['Bắt pháo và bắt xe', 'Giữ binh giữa và giữ tượng', 'Ngăn Tốt 3 tiến 1 và ngăn Xe 1 bình 2'], ok: 2 },
          { q: 'Sau khi Đỏ ngoại mã phong xe, Đen phản công bằng cách nào?', a: ['Pháo 4 bình 5, đánh vào trung lộ', 'Đổi xe', 'Tiến tốt biên'], ok: 0 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
