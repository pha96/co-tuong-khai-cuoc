// Dữ liệu bài 22: nước đi dựng lại từ lời thoại và khung hình video (nhận dạng quân của bài này nhiễu, chỉ tin được vị trí ô).
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Thuận pháo, hoành xe đối trực xe, hai bên song chính mã (0:42–1:12).
  const SP0 = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [7, 2, 4, 2, 'Thuận pháo.'],
    [7, 9, 6, 7, 'Đỏ lên mã.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [8, 9, 8, 8, 'Đỏ nâng hoành xe.'],
    [8, 0, 7, 0, 'Đen ra trực xe.'],
    [8, 8, 3, 8, 'Hoành xe vào lộ 6.'],
    [7, 0, 7, 4, 'Xe Đen lên tuần hà.'],
    [1, 9, 2, 7, 'Đỏ thành song chính mã.'],
    [1, 0, 2, 2, 'Đen cũng song chính mã. Hai bên dàn trận rất bài bản.'],
    [3, 8, 3, 3, 'Xe 6 tiến 5 nhắm vào mã lộ 3 của Đen: con mã này không có căn, tức không quân nào bảo vệ.'],
  ];
  const BAD = [
    [7, 4, 2, 4, 'Xe 8 bình 3: vừa giữ tốt, vừa nhắm ngược lại mã Đỏ. Lấy độc trị độc.'],
    [2, 6, 2, 5, 'Đỏ phản công: tiến binh 7.'],
    [2, 4, 2, 5, 'Xe ăn binh.'],
    [2, 7, 3, 5, 'Mã 7 tiến 6.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7.'],
    [2, 9, 0, 7, 'Đỏ bay tượng biên, mở lộ cho xe đáy.'],
    [2, 5, 2, 4, 'Xe Đen lùi một bước.'],
    [0, 9, 2, 9, 'Xe 9 bình 7 mời đổi.'],
    [2, 4, 2, 9, 'Nếu Đen đổi.'],
    [0, 7, 2, 9, 'Tượng ăn lại. Con xe mạnh nhất của Đen bị xe đáy của Đỏ đổi mất; giờ mã lộ 3 mới thật sự nguy.'],
    [4, 2, 5, 2, 'Sắp tới là Xe 6 bình 7 rất khó đỡ. Thử dời pháo để bay tượng.'],
    [3, 5, 4, 3, 'Mã đạp thẳng tốt giữa.'],
    [2, 2, 4, 3, 'Mã ăn mã.'],
    [4, 7, 4, 3, 'Pháo ăn mã: một đòn pháo trống.'],
    [1, 2, 1, 3, 'Pháo 2 tiến 1 định đuổi. Chỉ là ảo tưởng.'],
    [1, 7, 1, 4, 'Pháo 8 tiến 3, doạ trùng pháo. Về cơ bản đã kết liễu.'],
    [4, 0, 4, 1, 'Đen không giải được, chỉ còn lên tướng.'],
    [1, 4, 4, 4, 'Bình pháo chiếu.'],
    [4, 1, 5, 1, 'Tướng né.'],
    [3, 3, 3, 1, 'Tiến xe chiếu tiếp. Đen mất quân, Đỏ thắng.'],
  ];

  // Biên mã Ngũ thất pháo (5:22–5:39).
  const W57 = [
    [7, 7, 4, 7, 'Pháo đầu.'], [7, 0, 6, 2, 'Đen lên mã.'], [7, 9, 6, 7, 'Đỏ lên chính mã.'], [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'], [1, 0, 2, 2, 'Bình phong mã.'], [1, 9, 0, 7, 'Mã trái ra biên.'], [6, 3, 6, 4, 'Đen tiến tốt 7.'],
    [1, 7, 2, 7, 'Ngũ thất pháo.'], [0, 0, 1, 0, 'Đen ra xe.'], [0, 9, 1, 9, 'Đỏ ra xe.'],
  ];
  // Đối binh cục, nước thứ ba Mã 2 tiến 1 (6:45–7:55).
  const DB = [
    [2, 6, 2, 5, 'Binh 7 tiến 1.'], [6, 3, 6, 4, 'Đối binh.'], [1, 9, 2, 7, 'Đỏ lên chính mã.'], [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 8, 7, 'Nước thứ ba: Mã 2 tiến 1.'], [8, 0, 8, 1, 'Xe 9 tiến 1, chuẩn bị sang lộ 3.'],
    [2, 9, 4, 7, 'Đỏ bay tượng trước.'], [2, 0, 4, 2, 'Đen cũng bay tượng.'], [7, 7, 5, 7, 'Pháo 2 bình 4, chuẩn bị ra trực xe.'],
    [6, 2, 7, 4, 'Đen ngoại mã phong xe.'], [8, 9, 8, 8, 'Đỏ nhường một chút, ra hoành xe.'],
  ];
  // Phi tượng cục (8:51), dựng từ khung hình; đến lượt Đen.
  const PT = '.r.akab../........r/.cn.b..cn/p...p.p.p/..p....../......P../P.P.P...P/N.C.B.NC./....A..../.RBAK...R';

  // Quá hà xe đối bình pháo đổi xe, rồi Mã 8 tiến 9 (10:30–11:27).
  const QH = [
    [7, 7, 4, 7, 'Pháo đầu.'], [7, 0, 6, 2, 'Đen lên mã.'], [7, 9, 6, 7, 'Đỏ lên mã.'], [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'], [1, 0, 2, 2, 'Bình phong mã.'], [2, 6, 2, 5, 'Binh 7 tiến 1.'], [6, 3, 6, 4, 'Tốt 7 tiến 1.'],
    [7, 9, 7, 3, 'Xe quá hà.'], [7, 2, 8, 2, 'Bình pháo đổi xe.'], [7, 3, 6, 3, 'Xe sang ép mã.'], [8, 2, 8, 1, 'Pháo lùi.'],
    [1, 9, 0, 7, 'Thông thường là Binh 5 tiến 1 hoặc Mã 8 tiến 7. Ở đây có một biến kinh điển khác: Mã 8 tiến 9.'],
  ];
  const X85 = [7, 0, 7, 5, 'Xe 8 tiến 5 kỵ hà: cách ứng phó chủ đạo.'];
  const HEAD = [
    X85,
    [4, 6, 4, 5, 'Đỏ không thể nhìn binh 7 mất dễ dàng: Binh 5 tiến 1. Nhưng lúc này chỉ có đơn mã bàn đầu.'],
    [2, 2, 4, 1, 'Mã 3 thoái 5, chuẩn bị bình pháo bắt chết xe.'],
    [1, 7, 1, 3, 'Thủ đoạn kinh điển: Pháo 8 tiến 4. Nếu Đen vẫn bắt xe thì pháo đánh tốt giữa, Đen sụp.'],
    [1, 2, 4, 2, 'Vì vậy Đen phải Pháo 2 bình 5 trước.'],
  ];
  const HEAD2 = HEAD.concat([
    [0, 7, 2, 6, 'Mã 9 tiến 7 giữ binh giữa. Ưu thế của mã biên lộ ra ở đây: một nước cờ hay.'],
    [8, 1, 6, 1, 'Binh giữa đã có căn, nước sau Đỏ sẽ đánh tốt giữa. Đen vội bình pháo đuổi xe.'],
    [6, 3, 5, 3, 'Xe 3 bình 4.'],
  ]);
  const MAIN = HEAD2.concat([
    [4, 1, 2, 2, 'Mã 5 tiến 3: ứng phó bình thường, gỡ luôn con mã hoa tâm.'],
    [0, 9, 0, 8, 'Đừng vội bắt mã, bắt pháo. Quân lớn nào chưa ra? Xe 9 tiến 1 là nước đương nhiên.'],
    [6, 4, 6, 5, 'Tốt 7 tiến 1, có ẩn ý.'],
    [0, 8, 5, 8, 'Xe 9 bình 4: song xe trên lộ trong.'],
    [6, 5, 5, 5, 'Tốt 7 bình 6 cản lại. Đen vẫn không muốn lên sĩ, vì Đỏ sẽ có Xe 4 tiến 2 bắt quân.'],
    [6, 6, 6, 5, 'Binh 3 tiến 1.'],
    [7, 5, 6, 5, 'Xe bình sang ăn binh.'],
    [5, 8, 5, 5, 'Xe ăn tốt.'],
    [6, 5, 5, 5, 'Đen ăn xe.'],
    [6, 7, 5, 5, 'Mã 3 tiến 4 ăn lại xe. Chuỗi đổi quân này là nước trong kỳ phổ chính thống.'],
    [0, 0, 1, 0, 'Đen có nước tiên đánh sĩ đáy nhưng không đánh: xe chưa động thì phải ra xe trước, tiện doạ bắt pháo.'],
    [5, 3, 5, 2, 'Xe 4 tiến 1 bắt lại mã.'],
    [1, 0, 1, 3, 'Đen ăn pháo.'],
    [5, 2, 6, 2, 'Đỏ ăn mã.'],
    [1, 3, 1, 6, 'Xe 2 tiến 3 bắt mã.'],
    [6, 2, 6, 1, 'Đỏ ăn pháo.'],
    [1, 6, 2, 6, 'Đen ăn mã. Ngày trước khai cuộc này bị coi là ôn hoà, hai bên khó tiến công.'],
  ]);

  const art = {
    whistler: { file: 'tranh/whistler.jpg', w: 1280, h: 1139, title: 'Bố cục xám và đen số 1 (Mẹ của hoạ sĩ)', by: 'James McNeill Whistler, 1871',
      comp: 'Nhân vật ngồi lệch hẳn sang phải, nhìn ra mép tranh. Tấm rèm bên trái và bức tranh nhỏ trên tường giữ cho cả bố cục cân và rất tĩnh.',
      chess: 'Một mã lệch ra biên, trận hình vẫn cân: mã biên có tượng và pháo che, không phơi điểm yếu. Đổi lại, phần giữa thưa hơn, như khoảng tường trống trong tranh.',
      ov: [{ t: 'poly', pts: [[60, 10], [90, 10], [90, 96], [30, 96]] }, { t: 'poly', pts: [[1, 2], [29, 2], [29, 74], [1, 74]] }, { t: 'poly', pts: [[32, 4], [56, 4], [56, 22], [32, 22]] }] },
    seurat: { file: 'tranh/seurat.jpg', w: 1280, h: 852, title: 'Chiều chủ nhật trên đảo Grande Jatte', by: 'Georges Seurat, 1884–1886',
      comp: 'Mỗi người đứng yên một chỗ, không ai chạm ai. Các dáng thẳng đứng lặp lại đều đặn khiến cả tranh rất trật tự.',
      chess: 'Cờ tán thủ là bày trận hình cho tốt, tức càng ít điểm yếu càng tốt. Một chính mã, một biên mã: hai bên không sai lầm, rồi từ từ giằng co.',
      ov: [[81, 45], [11, 48], [50, 33], [45, 48], [58, 55], [66, 53], [22, 62], [32, 65], [18, 83], [43, 75], [36, 27], [70, 23]].map(p => ({ t: 'dot', at: p })) },
    horatii: { file: 'tranh/horatii.jpg', w: 1280, h: 998, title: 'Lời thề của anh em Horatius', by: 'Jacques-Louis David, 1784',
      comp: 'Ba anh em đứng ở mép trái cùng vươn tay về chùm kiếm giơ cao giữa tranh. Mọi đường nét dồn vào điểm ấy.',
      chess: 'Mã 9 tiến 7: con mã ở biên vươn vào giữ binh giữa đúng lúc trung lộ cần. Đứng ngoài rìa không có nghĩa là đứng ngoài cuộc.',
      ov: [{ t: 'arrow', a: [22, 47], b: [41, 43] }, { t: 'ring', at: [46, 36], r: 6 }, { t: 'line', a: [46, 10], b: [46, 95] }] },
  };

  g.LESSON = {
    no: 22,
    title: 'Kết hợp chính mã và biên mã',
    lede: 'Song chính mã khống chế mạnh nhưng có điểm yếu; một chính mã một biên mã thì ít điểm yếu hơn, đổi lại trung lộ mỏng hơn.',
    source: 'Bài 22 – Kết hợp sử dụng chánh mã và biên mã',
    art,
    sections: [
      { nav: 'Điểm yếu', title: 'Song chính mã cũng có điểm yếu',
        board: { type: 'line', moves: SP0.concat([[1, 2, 1, 4, 'Nước chính xác của Đen: Pháo 2 tiến 2. Đi đúng thì hai bên đều chiến đấu được.']]),
          startCap: 'Thế xuất phát. Một ván Thuận pháo, hoành xe đối trực xe.',
          stages: [
            { from: 9, ov: [ring(2, 7), ring(6, 7)] },
            { from: 10, ov: [ring(2, 7), ring(6, 7), ring(2, 2), ring(6, 2)] },
            { from: 11, ov: [arrow([3, 8], [3, 3.6]), ring(2, 2, true), ring(2, 3, true)] },
            { from: 12, ov: [ring(1, 4), ring(2, 2, true)] },
          ] },
        body: [
          ['p', 'Bài trước cho thấy song chính mã là thế trận có sức khống chế mạnh nhất và phổ biến bậc nhất. Vậy cứ ra song chính mã là ổn? Khoan đã.'],
          ['key', 'Chiến thuật nào cũng có ưu và nhược điểm. Không tồn tại chiến thuật chỉ có điểm mạnh mà không có điểm yếu.'],
          ['moves'],
          ['dev'],
          ['p', 'Cho đối phương cơ hội công mã chưa chắc là thua thiệt, vì Đen cũng có thủ đoạn phản công. Nhưng người mới học gặp đòn này mà không tìm ra cách đối phó thì có thể thua ngay. Không thuộc kỳ lý thì chưa chắc đi được Pháo 2 tiến 2.'],
          ['src', 'Thế cờ và nước đi ở 0:42–2:08 và 4:38–4:49.'],
        ] },

      { nav: 'Ứng phó sai', title: 'Lấy độc trị độc: Xe 8 bình 3',
        board: { type: 'line', pre: SP0, moves: BAD, startCap: 'Xe Đỏ đang doạ tốt 3 và con mã phía sau. Hồi nhỏ học cờ, thầy Triệu có lẽ sẽ chọn Xe 8 bình 3 trước tiên.',
          stages: [
            { from: 1, ov: [ring(2, 4), ring(2, 2, true)] },
            { from: 4, ov: [ring(3, 5), ring(2, 5, true)] },
            { from: 6, ov: [arrow([0, 9], [1.6, 9])] },
            { from: 8, ov: [arrow([2, 9], [2, 4.6])] },
            { from: 10, ov: [ring(2, 2, true), ring(0, 0, true), arrow([3, 3], [2.5, 3])] },
            { from: 12, ov: [ring(4, 3)] },
            { from: 14, ov: [arrow([4, 3], [4, 0.6], true)] },
            { from: 16, ov: [ring(1, 4), arrow([1.6, 4], [3.5, 4])] },
            { from: 18, ov: [ring(4, 3), ring(4, 4)] },
            { from: 20, ov: [ring(3, 1), ring(4, 3), ring(4, 4), ring(5, 1, true)] },
          ] },
        body: [
          ['moves'],
          ['p', 'Sau khi đổi xe, Đen chỉ còn con xe đáy chưa phát huy được. Nếu Đen dời pháo rồi bay tượng để giữ, Đỏ ăn tốt 3 rồi Pháo 8 bình 7 bắt mã, cũng rất phiền. Huống hồ Đỏ còn đòn mã đạp tốt giữa như trên.'],
          ['key', 'Đỏ tấn công mã lộ 3; Đen ứng phó không tốt là sụp đổ ngay. Ngay cả với kỳ thủ chuyên nghiệp, chủ động để lộ một điểm yếu như vậy luôn làm ván đấu khó thêm.'],
          ['p', 'Vì thế nhiều kỳ thủ ưa một loại thế trận khác: kết hợp chính mã và biên mã.'],
          ['src', 'Biến ở 2:08–4:28. Lời thoại đoạn 2:34–3:04 bị mất; thứ tự các nước Tốt 7 tiến 1, Tượng 7 tiến 9, Xe 3 thoái 1 lấy theo khung hình 2:50 và 3:08.'],
        ] },

      { nav: 'Một chính một biên', title: 'Một chính mã, một biên mã: ít điểm yếu',
        board: { type: 'chips', art: 'whistler', items: [
          { name: 'Ngũ thất pháo', moves: W57, ov: [ring(0, 7), ring(6, 7), arrow([2, 9], [0.4, 7.4]), ring(2, 7)],
            say: '<em>Ví dụ điển hình nhất.</em> Mã biên ở đây vô cùng an toàn: theo thầy Triệu, nó không chỉ có tượng bảo vệ mà còn có pháo bảo vệ. Trận hình ít điểm yếu, người khống chế cuộc diện chưa mạnh sẽ dễ nắm hơn. Đây là loại hình cờ thân thiện, giới thiệu được cho người mới học.' },
          { name: 'Đối binh cục', moves: DB, ov: [ring(8, 7), ring(2, 7), ring(6, 6), arrow([8, 7], [6.5, 6.3])],
            say: '<em>Mã 2 tiến 1 ở nước thứ ba.</em> Từ khi đặc cấp đại sư Trịnh Duy Đồng phát dương quang đại, đây là một trong những biến được ưa thích nhất của Đối binh cục. Mã biên giữ binh 3; không có nó, mã Đen đạp vào binh này và uy hiếp trận hình Đỏ.' },
          { name: 'Mã đạp binh biên?', moves: DB.concat([[7, 4, 8, 6, 'Đen chỉ còn binh biên để ăn.']]), ov: [ring(8, 6, true)],
            say: '<em>Mã đáo biên tất vong.</em> Điều này khoá trung cuộc đã nói nhiều. Vì vậy thường Đen không dễ dàng đạp binh biên: ăn xong thì mã cũng nằm ở biên.' },
          { name: 'Phi tượng cục', fen: PT, ply: 1, moves: [], art: 'seurat', ov: [ring(0, 7), ring(6, 7), ring(2, 2), ring(8, 2)],
            say: '<em>Tán thủ truyền thống.</em> Hai bên tuần tự ra quân, cả hai đều một chính mã một biên mã. Đỏ gần như không có điểm yếu nào, Đen cũng không nhiều. Trong khai cuộc tán thủ, đây là loại trận hình xuất hiện nhiều nhất.' },
        ] },
        body: [
          ['p', 'Loại thế trận này gặp ở những khai cuộc nào? Bấm từng mục.'],
          ['chips'],
          ['say'],
          ['key', 'Điểm yếu của nó thấy ngay khi so với song chính mã: một mã đã ra biên thì khả năng khống chế trung lộ yếu đi tương ứng.'],
          ['p', 'Trong khai cuộc tán thủ, điều quan trọng là bày trận hình cho tốt, mà bản chất là càng ít điểm yếu càng tốt. Chính mã kết hợp biên mã cho đúng cảm giác an toàn ấy.'],
          ['src', 'Ngũ thất pháo 5:22–6:35, Đối binh 6:45–8:36, Phi tượng 8:36–9:50 (thế cờ dựng từ khung hình 9:05).'],
          ['artslot'],
        ] },

      { nav: 'Cấp công', title: 'Biên mã trong thế trận cấp công: một nghịch lý',
        board: { type: 'line', moves: QH, startCap: 'Thế xuất phát. Quá hà xe đối bình pháo đổi xe.',
          stages: [
            { from: 9, ov: [arrow([7, 9], [7, 3.6])] },
            { from: 12, ov: [ring(6, 3), ring(1, 9)] },
            { from: 13, ov: [ring(0, 7), { t: 'band', x0: 4, x1: 4, warn: true }] },
          ] },
        body: [
          ['p', 'Khai cuộc hoãn công dùng mã biên thì dễ hiểu. Khai cuộc tán thủ dùng để trận hình vững cũng dễ hiểu. Còn thế trận cấp công thì sao? Nếu ở đó cũng có mã biên, tính thực dụng của nó càng được chứng minh.'],
          ['p', 'Cấp công thường đánh vào trung lộ. Đưa mã ra biên tức là bớt lực lượng ở trung lộ. Trung lộ yếu đi thì còn gọi là cấp công được không?'],
          ['moves'],
          ['dev'],
          ['p', 'Trong hầu hết trường hợp, Mã 8 tiến 7 là hợp lý nhất: phối hợp với binh 7, hô ứng với xe phía trước, sau này đột phá trung lộ. Nhưng Mã 8 tiến 9 cũng có lý do của nó, xem phần sau.'],
          ['src', 'Nước đi ở 10:30–12:05.'],
        ] },

      { nav: 'Ý đồ', title: 'Ý đồ của Đỏ và cách Đen đáp',
        board: { type: 'chips', items: [
          { name: 'Sĩ 4 tiến 5', pre: QH, moves: [
              [3, 0, 4, 1, 'Đen củng cố sĩ như thường lệ.'],
              [1, 7, 2, 7, 'Pháo 8 bình 7: rất lợi hại. Vì thế Đỏ không vội mở đường cho mã.'],
              [8, 1, 6, 1, 'Đen bình pháo đuổi xe trước.'],
              [6, 3, 5, 3, 'Xe tránh.'],
              [2, 0, 4, 2, 'Còn phải lo Binh 7 tiến 1: cảm giác đầu là bay tượng.'],
              [0, 9, 1, 9, 'Đỏ thuận thế ra xe.'],
              [0, 0, 1, 0, 'Đen ra xe.'],
              [1, 9, 1, 3, 'Xe 8 tiến 6 ép vào.'],
            ], ov: [ring(1, 3), ring(5, 3), ring(2, 7), ring(2, 2, true)],
            say: '<em>Tính toán của Đỏ.</em> Đỏ muốn đánh thêm vào bình phong mã của Đen. Hai xe đều ép qua được, rất bất lợi cho sự phát triển của Đen.' },
          { name: 'Xe 8 tiến 5', pre: QH, moves: [
              X85,
              [1, 7, 2, 7, 'Nếu Đỏ vẫn Pháo 8 bình 7.'],
              [7, 5, 2, 5, 'Xe ăn binh 7: kế hoạch của Đỏ phá sản.'],
              [2, 7, 2, 6, 'Pháo 7 tiến 1: thủ đoạn đoạt quân kinh điển, ép Đen lui mã?'],
              [8, 1, 6, 1, 'Đen có nước hay: bình pháo đuổi xe.'],
              [6, 3, 5, 3, 'Xe 3 bình 4.'],
              [1, 2, 1, 7, 'Pháo 2 tiến 5: một công đôi việc.'],
            ], ov: [ring(1, 7), ring(0, 7, true), ring(2, 6, true), ring(2, 5)],
            say: '<em>Cách hoá giải kinh điển.</em> Pháo vừa bắt mã, vừa ghìm chặt con mã biên, rồi xe tiến 1 ăn được pháo. Đỏ đối mặt nguy cơ mất quân. Vì vậy sau Xe 8 tiến 5, Đỏ phải lo cho binh 7.' },
          { name: 'Đánh tốt giữa?', pre: QH, moves: HEAD.concat([
              [1, 3, 4, 3, 'Nếu Đỏ vẫn đánh tốt giữa.'],
              [7, 5, 4, 5, 'Xe 8 bình 5 đánh thẳng binh giữa: xuyên thủng, trung lộ Đỏ bị áp chế hoàn toàn.'],
              [6, 3, 6, 2, 'Nếu Đỏ tiến xe ăn mã.'],
              [4, 5, 4, 3, 'Xe lùi ăn pháo.'],
            ]), ov: [{ t: 'band', x0: 4, x1: 4, warn: true }, ring(4, 3)],
            say: '<em>Đen thắng thế.</em> Vấn đề nằm ở chỗ trung lộ của Đỏ rất mỏng: chỉ có đơn mã bàn đầu. Xe 8 tiến 5 của Đen thực chất là dụ Đỏ tiến binh giữa.' },
          { name: 'Bẫy mã hoa tâm', pre: QH, moves: HEAD2.concat([
              [4, 2, 4, 5, 'Người mới học sẽ thấy: pháo ăn binh giữa, mở chân cho mã hoa tâm bắt xe.'],
              [2, 6, 4, 5, 'Mã ăn pháo. Đây là cái bẫy nhỏ của Đỏ.'],
              [4, 1, 5, 3, 'Mã ăn xe.'],
              [4, 5, 5, 3, 'Mã ăn lại, mở mặt pháo đầu chiếu tướng.'],
              [3, 0, 4, 1, 'Đen lên sĩ đỡ.'],
              [5, 3, 6, 1, 'Mã ăn pháo, lại chiếu.'],
            ]), ov: [ring(6, 1), ring(4, 7), arrow([4, 7], [4, 3.6])],
            say: '<em>Đòn liên hoàn.</em> Đỏ liên tiếp ăn ba quân, lại còn một con mã ngoạ tào. Đen chắc chắn thua. Vì vậy Mã 5 tiến 3 mới là cách ứng phó bình thường.' },
        ] },
        body: [
          ['p', 'Vì sao đã bày thế cấp công mà còn nhảy mã biên? Đặt được câu hỏi này là đã suy nghĩ sâu hơn về lý thuyết khai cuộc. Bấm từng mục.'],
          ['chips'],
          ['say'],
          ['key', 'Tiến binh giữa vốn gắn với bàn đầu mã. Mã đã ra biên thì chỉ còn đơn mã bàn đầu, chắc chắn không mạnh bằng song mã: đó là điểm bất lợi thật của thế trận này.'],
          ['src', 'Các biến ở 12:05–16:46.'],
        ] },

      { nav: 'Biến chính', title: 'Mã biên vào giữa, xe ra kèm tiên thủ',
        board: { type: 'line', pre: QH, moves: MAIN, startCap: 'Sau Mã 8 tiến 9. Đến lượt Đen.',
          stages: [
            { from: 1, ov: [ring(7, 5), ring(2, 5, true)] },
            { from: 2, ov: [ring(4, 5), ring(6, 7)] },
            { from: 3, ov: [ring(4, 1), ring(6, 3, true)] },
            { from: 4, ov: [arrow([1.6, 3], [3.5, 3]), ring(4, 3, true)] },
            { from: 5, ov: [ring(4, 2)] },
            { from: 6, ov: [arrow([0, 7], [1.6, 6.2]), ring(2, 6), ring(4, 5)], art: 'horatii' },
            { from: 9, ov: [ring(2, 2)] },
            { from: 10, ov: [ring(0, 8)] },
            { from: 12, ov: [{ t: 'band', x0: 5, x1: 5 }, ring(5, 8), ring(5, 3)] },
            { from: 13, ov: [{ t: 'band', x0: 5, x1: 5 }, ring(5, 5, true)] },
            { from: 18, ov: [ring(5, 5), ring(5, 3)] },
            { from: 19, ov: [ring(1, 0), ring(1, 3, true)] },
            { from: 25, ov: [ring(6, 1), ring(2, 6)] },
          ] },
        body: [
          ['moves'],
          ['h', 'Vì sao Xe 9 tiến 1 mà không bắt pháo ngay'],
          ['p', 'Khi chơi khai cuộc, điều cơ bản là quân lớn phải xuất động. Cách ra xe tốt nhất là ra xe có kèm tiên thủ. Nếu Đỏ vội Xe 4 tiến 2 bắt pháo, Đen Xe 1 tiến 1 đòi đổi; đổi xong mã Đen lùi ăn xe lại còn đuổi pháo Đỏ. Đem xe mạnh đổi xe đáy vốn đã chẳng lợi gì.'],
          ['key', 'Kết hợp chính mã và biên mã là một sự kết hợp tốt, thân thiện với người mới học, vì điểm yếu ít hơn song chính mã một chút.'],
          ['p', 'Về sau người ta khai thác thêm biến mới cho thế này; nói chung Đỏ vẫn hơi ưu. Bài tới bàn về những thế trận mã ít phổ biến hơn, hiệu quả không bằng hai loại vừa học.'],
          ['src', 'Biến chính ở 13:04–19:59.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm',
        openq: [
          'Đã bày thế cấp công, vì sao Đỏ vẫn có lúc nhảy mã ra biên?',
          'Ở thế Thuận pháo đầu bài, vì sao Pháo 2 tiến 2 giữ được mã lộ 3 mà Xe 8 bình 3 thì không?',
          'Với sức khống chế cuộc diện của bạn hiện giờ, bạn hợp với song chính mã hay một chính một biên?',
          'Xe 8 tiến 5 của Đen “dụ” Đỏ tiến binh giữa. Bạn có nhận ra những nước dụ kiểu này trong ván của mình không?',
        ],
        goals: [
          'Chỉ ra được điểm yếu của song chính mã: con mã không có căn.',
          'Nêu được được và mất của mã biên: trận hình ít điểm yếu, trung lộ mỏng hơn.',
          'Trước khi bắt quân, tự hỏi: quân lớn nào của mình chưa ra, và có ra kèm tiên thủ được không.',
        ],
        mcq: [
          { q: 'Điểm yếu của song chính mã trong ví dụ Thuận pháo là gì?', a: ['Mã lộ 3 không có quân nào bảo vệ', 'Hai mã cản đường pháo', 'Xe không ra được'], ok: 0 },
          { q: 'Xe Đỏ đã sang doạ mã lộ 3. Nước chính xác của Đen là gì?', a: ['Xe 8 bình 3', 'Pháo 2 tiến 2', 'Pháo 5 bình 6'], ok: 1 },
          { q: 'So với song chính mã, thế một chính mã một biên mã đổi lấy điều gì?', a: ['Tấn công nhanh hơn, phòng thủ yếu hơn', 'Ra xe nhanh hơn', 'Ít điểm yếu hơn, nhưng khống chế trung lộ yếu hơn'], ok: 2 },
          { q: 'Trong Đối binh cục, mã biên của Đỏ (Mã 2 tiến 1) có vai trò gì?', a: ['Bảo vệ binh 3', 'Chuẩn bị ăn tốt biên', 'Nhường lộ cho tượng'], ok: 0 },
          { q: 'Sau Mã 8 tiến 9, vì sao Đen đáp Xe 8 tiến 5?', a: ['Để đổi xe', 'Để ngăn Pháo 8 bình 7 và dụ Đỏ tiến binh giữa khi chỉ có đơn mã bàn đầu', 'Để bắt mã biên'], ok: 1 },
          { q: 'Ưu thế của mã biên lộ ra ở nước nào trong biến chính?', a: ['Mã 9 tiến 8', 'Mã 9 thoái 7', 'Mã 9 tiến 7 vào giữ binh giữa'], ok: 2 },
          { q: 'Đến lượt Đỏ, có thể bắt mã hoặc bắt pháo. Thầy Triệu chọn gì?', a: ['Xe 4 tiến 2 bắt pháo', 'Xe 9 tiến 1: quân lớn chưa ra thì ra trước', 'Pháo 8 bình 5'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
