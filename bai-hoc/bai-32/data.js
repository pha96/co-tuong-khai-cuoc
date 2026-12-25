// Dữ liệu bài 32: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Ngũ cửu pháo công Tả mã bàn hà (0:08–1:23).
  const OPEN = [
    [7, 7, 4, 7, 'Trung pháo.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã phải.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [6, 3, 6, 4, 'Đen lên tốt 7.'],
    [7, 9, 7, 3, 'Xe 2 tiến 6: xe quá hà.'],
    [1, 0, 2, 2, 'Đen lên mã còn lại.'],
    [2, 6, 2, 5, 'Binh 7 tiến 1.'],
    [6, 2, 5, 4, 'Mã 7 tiến 6: Tả mã bàn hà.'],
    [1, 9, 2, 7, 'Mã 8 tiến 7: Đỏ giữ thế song chính mã.'],
    [2, 0, 4, 2, 'Đen lên tượng.'],
    [1, 7, 0, 7, 'Pháo 8 bình 9: Ngũ cửu pháo.'],
    [0, 0, 1, 0, 'Xe 1 bình 2: nước chuẩn mực.'],
    [0, 9, 1, 9, 'Xe 9 bình 8, cũng chuẩn mực. Hai bên tranh đoạt quyết liệt ở lộ 2 và lộ 8.'],
  ];
  // Pháo 2 tiến 4 (3:12–6:15).
  const P24 = [
    [1, 2, 1, 6, 'Pháo 2 tiến 4: pháo phong xe, một cách đi chính quy.'],
    [7, 3, 5, 3, 'Xe 2 bình 4 bắt mã. Trông như thiệt tiên.'],
    [5, 4, 6, 6, 'Mã ăn binh, thực dụng.'],
    [2, 7, 3, 5, 'Mã 7 tiến 6: nước tiên. Sau có Binh 7 tiến 1 và Xe 4 bình 2 ghim quân.'],
    [7, 2, 7, 6, 'Pháo 8 tiến 4: một mũi tên trúng hai đích.'],
  ];
  // Biến chính Tốt 7 tiến 1, Xe 2 thoái 1, Mã 6 thoái 7 (6:24–10:05).
  const T7 = [6, 4, 6, 5, 'Tốt 7 tiến 1: bày trận đã lâu, đến lúc xông lên.'];
  const X21 = [7, 3, 7, 4, 'Xe 2 thoái 1 bắt mã: phương án các kỳ thủ hàng đầu ưa chuộng hơn.'];
  const MAIN = [T7, X21,
    [5, 4, 6, 2, 'Mã 6 thoái 7: nước Đen hầu như luôn chọn.'],
    [7, 4, 7, 3, 'Đen đã lên tượng nên Đỏ không đi được Xe 2 bình 3, chỉ có thể Xe 2 tiến 1 đè lên.'],
    [6, 5, 6, 6, 'Tốt 7 tiến 1 ăn binh, giành nước tiên.'],
    [6, 7, 4, 8, 'Đỏ thoái mã về hoa tâm.'],
    [7, 2, 8, 2, 'Pháo 8 bình 9 mời đổi xe. Nhảy mã lên lại thì bị xe đuổi lặp đi lặp lại, nên phải đổi biến.'],
    [7, 3, 6, 3, 'Đỏ thuận thế bình xe đè mã.'],
    [7, 0, 7, 2, 'Xe 8 tiến 2 giữ mã.'],
  ];
  const M76 = MAIN.concat([[2, 7, 3, 5, 'Mã 7 tiến 6: tốt lộ 7 ăn sớm hay muộn cũng vậy, đưa mã lên quan trọng hơn.']]);
  const P91 = M76.concat([[8, 2, 8, 1, 'Pháo 9 thoái 1: biết trong núi có hổ mà vẫn cứ vào núi.']]);
  // Bình pháo đổi xe chuyển Ngũ cửu pháo (16:12–17:14).
  const BP = [
    [7, 7, 4, 7, ''], [7, 0, 6, 2, ''], [7, 9, 6, 7, ''], [8, 0, 7, 0, ''], [8, 9, 7, 9, ''], [1, 0, 2, 2, ''], [2, 6, 2, 5, ''], [6, 3, 6, 4, ''], [7, 9, 7, 3, ''],
  ];
  const BPX = [
    [7, 2, 8, 2, 'Bình pháo đổi xe.'],
    [7, 3, 6, 3, 'Xe 2 bình 3 đè mã.'],
    [8, 2, 8, 1, 'Pháo 9 thoái 1.'],
    [1, 9, 2, 7, 'Mã 8 tiến 7.'],
    [3, 0, 4, 1, 'Đen bổ sĩ 4.'],
    [1, 7, 0, 7, 'Đỏ đi Ngũ cửu pháo.'],
    [0, 0, 1, 0, 'Đen xuất xe.'],
    [0, 9, 1, 9, 'Đỏ cũng xuất xe.'],
    [8, 1, 6, 1, 'Pháo 9 bình 7 đuổi xe.'],
    [6, 3, 5, 3, 'Xe 3 bình 4, né một nước.'],
    [6, 2, 7, 4, 'Mã 7 tiến 8.'],
    [0, 7, 0, 3, 'Ngoài Xe 8 tiến 6 đã nói ở bài trước, còn Pháo 9 tiến 4: ăn thẳng qua, chính là để hơn binh.'],
    [6, 4, 6, 5, 'Đen chọn Tốt 7 tiến 1. Lựa chọn kia là Pháo 7 tiến 5 ăn binh.'],
    [4, 7, 4, 3, 'Pháo 5 tiến 4 đánh qua, ăn tốt giữa.'],
    [2, 0, 4, 2, 'Đen lên tượng 3.'],
    [5, 3, 6, 3, 'Xe 4 bình 3.'],
    [7, 4, 8, 2, 'Mã 8 thoái 9.'],
    [6, 3, 6, 5, 'Xe ăn nốt tốt. Điểm lại: Đỏ đã hơn tới ba binh.'],
  ];

  const art = {
    eismeer: { file: 'tranh/eismeer.jpg', w: 1280, h: 957, title: "Biển băng", by: "Caspar David Friedrich, 1823–1824",
      comp: "Các tảng băng chồng lên nhau thành một khối nhọn. Bên phải, một con tàu bị băng kẹp nghiêng, không nhúc nhích được.",
      chess: "Xe pháo Đen ở lộ 8 bị xe Đỏ ghim, xe lộ 2 cũng bị ghim nên không sang cứu bằng hoành xe được. Sơ sẩy là bị bắt mất.",
      ov: [{t:'poly',pts:[[26,56],[38,14],[53,26],[72,56]]},{t:'ring',at:[82,47],r:6,warn:true}] },
    rousseau_tiger: { file: 'tranh/rousseau_tiger.jpg', w: 1280, h: 1023, title: "Bất ngờ! (Hổ trong cơn giông nhiệt đới)", by: "Henri Rousseau, 1891",
      comp: "Con hổ nép trong bụi rậm giữa giông gió, nhe nanh chực vồ. Hiểm hoạ nằm ngay trước mắt, không giấu.",
      chess: "Đen thấy rõ Mã 6 tiến 4 đang chờ mà vẫn đi Pháo 9 thoái 1: biết trong núi có hổ mà vẫn cứ vào núi.",
      ov: [{t:'ring',at:[37,66],r:19,warn:true}] },
    gleaners: { file: 'tranh/gleaners.jpg', w: 1280, h: 958, title: "Những người mót lúa", by: "Jean-François Millet, 1857",
      comp: "Ba người cúi nhặt từng bông lúa sót ở tiền cảnh. Những đống rơm lớn của vụ gặt nằm tít phía xa.",
      chess: "Pháo biên nhặt tốt biên, rồi tốt giữa. Không đòn nào lớn, nhưng nhặt dần thành thế hơn binh.",
      ov: [{t:'ring',at:[18.5,68],r:5},{t:'ring',at:[38,76],r:5},{t:'ring',at:[67,57],r:5},{t:'poly',pts:[[13,19],[45,19],[45,37],[13,37]]}] },
    ambassadors: { file: 'tranh/ambassadors.jpg', w: 1280, h: 1261, title: "Các đại sứ", by: "Hans Holbein Con, 1533",
      comp: "Hai nhân vật đứng ở hai mép tranh, kẹp chiếc kệ đầy đồ vật ở giữa.",
      chess: "Hai xe Đỏ ở lộ 2 và lộ 8 đứng hai bên như vậy, mỗi xe ghim một cặp xe pháo của Đen. Xe Đen bên này không sang giải vây cho bên kia được.",
      ov: [{t:'poly',pts:[[2,9],[40,9],[40,93],[2,93]]},{t:'poly',pts:[[72,10],[99,10],[99,90],[72,90]]},{t:'ring',at:[56,45],r:15},{t:'ring',at:[46,90],r:8,warn:true}] },
  };

  g.LESSON = {
    no: 32,
    title: 'Ngũ cửu pháo: khắc tinh của Tả mã bàn hà',
    lede: 'Vì sao đến nay Ngũ cửu pháo vẫn là cách được dùng nhiều nhất để đánh Tả mã bàn hà: ghim quân hai cánh và pháo biên đoạt tốt.',
    source: 'Bài 32 – Ngũ cửu pháo: khắc tinh của Tả mã bàn hà',
    art,
    sections: [
      { nav: 'Ưu nhược', title: 'Ngũ cửu pháo: ưu điểm và nhược điểm',
        board: { type: 'line', moves: OPEN, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để đi tới thế Ngũ cửu pháo công Tả mã bàn hà.',
          stages: [
            { from: 7, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }] },
            { from: 10, ov: [ring(5, 4)] },
            { from: 11, ov: [ring(2, 7), ring(6, 7)] },
            { from: 13, ov: [ring(0, 7, true), ring(4, 7)] },
            { from: 15, ov: [arrow([1.4, 9], [1.4, 2.6]), arrow([7.4, 3], [7.4, 0.6]), ring(0, 7, true)] },
          ] },
        body: [
          ['p', 'Các bài trước đã nhắc đến Ngũ cửu pháo khá nhiều, chẳng hạn bình pháo đổi xe rồi chuyển Ngũ cửu pháo. Câu hỏi của bài này: vì sao để đối phó Tả mã bàn hà, đến nay mọi người vẫn dùng Ngũ cửu pháo nhiều nhất?'],
          ['moves'],
          ['h', 'Ưu điểm'],
          ['list', [
            'Đỏ giữ được thế <b>song chính mã</b>, khá có lợi trong tấn công.',
            'So với Ngũ lục pháo, xe Đen ra chậm hơn một chút. Đen không thể vừa ra xe xong liền bình pháo khiến xe Đỏ không xuất động được.',
            'Vì vậy hai bên thường tranh đoạt quyết liệt ở <b>lộ 2 và lộ 8</b>.',
          ]],
          ['h', 'Nhược điểm'],
          ['list', [
            'Đỏ đã đi một quân pháo biên. Không như Ngũ lục pháo, quân nào cũng có căn.',
            'Trong đa số trường hợp, pháo ở các lộ trong vẫn lý tưởng hơn pháo biên.',
          ]],
          ['key', 'Nhưng nhận định ấy không thể đưa ra tuỳ tiện: khi mặt trận chính diện không tấn công được, đột phá ở cánh thường trở thành cửa đột phá then chốt.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (0:08–1:23); phân tích ưu nhược 1:24–2:48.'],
        ] },

      { nav: 'Phong xe', title: 'Biến phụ: Pháo 2 tiến 4 phong xe',
        board: { type: 'chips', items: [
          { name: 'Binh 7 tiến 1?', pre: OPEN, moves: P24.concat([[2, 5, 2, 4, 'Đỏ vẫn xông binh.'], [2, 3, 2, 4, 'Tốt ăn binh.'], [1, 9, 1, 6, 'Xe ăn pháo.'], [1, 0, 1, 6, 'Xe ăn lại.'], [3, 5, 1, 6, 'Mã về ăn xe.'], [6, 6, 4, 7, 'Mã ăn trung pháo.']]), ov: [ring(4, 7, true), ring(1, 6, true)],
            say: '<em>Vì sao Pháo 8 tiến 4 trúng hai đích.</em> Nó chặn Xe 4 bình 2, đồng thời giải quyết luôn Binh 7 tiến 1: Đỏ xông binh thì Đen ăn. Xe ăn pháo, xe ăn lại; mã về ăn xe thì mã Đen ăn trung pháo, rồi còn ăn được cả con mã kia. Đen hơn hai tốt, thế cờ vô cùng thoải mái.' },
          { name: 'Mã 6 tiến 5', pre: OPEN, moves: P24.concat([[3, 5, 4, 3, 'Mã 6 tiến 5 ăn thẳng tốt trung lộ.'], [6, 6, 4, 7, 'Đen phải diệt trung pháo trước.'], [2, 9, 4, 7, 'Tượng ăn mã.'], [2, 2, 4, 3, 'Mã ăn mã.'], [5, 3, 4, 3, 'Xe ăn lại.'], [7, 6, 6, 6, 'Pháo đè lên mã Đỏ.']]), ov: [ring(4, 3), arrow([1.4, 9], [1.4, 6.5]), ring(6, 6, true)],
            say: '<em>Thực chiến.</em> Nếu Đen ăn lại mã ngay, Đỏ chiếu tướng và Đen rất khó xử: xe pháo mất căn, bên kia lại có trung pháo. Vì vậy Đen diệt trung pháo trước. Sau loạt đổi quân, Đỏ vẫn vững vàng giữ tiên: chất binh tốt hơn, lại ghim xe pháo không căn của Đen. Điểm yếu là con mã bị pháo đè. Đỏ hơi ưu.' },
          { name: 'Pháo 5 thoái 1', pre: OPEN, moves: P24.concat([[4, 7, 4, 8, 'Pháo 5 thoái 1.']]), ov: [ring(4, 8)],
            say: '<em>Tránh đổi quân.</em> Ăn tốt giữa rồi đổi quân thì độ khó của ván cờ không nhỏ. Vì vậy trong thực chiến cũng có người chọn Pháo 5 thoái 1, tạm tránh việc đổi quân.' },
        ] },
        body: [
          ['p', 'Trước biến chủ đạo, nói qua Pháo 2 tiến 4. Pháo phong xe là cách đi chính quy, không thể quá tệ. Nhưng Đen phải đối mặt với Xe 2 bình 4 của Đỏ.'],
          ['p', 'Xe 2 bình 4 trông như thiệt tiên: xe ở lộ 2 hay lộ 4 khác nhau không lớn, mà Đen lại ăn được một binh. Nhưng giờ Đỏ có Mã 7 tiến 6 là nước tiên, sau đó chuẩn bị Xe 4 bình 2 ghim quân. Vì sao không ghim ngay? Vì khi ấy Đen Mã 7 thoái 6 quay về, nước ghim thành vô ích.'],
          ['chips'],
          ['say'],
          ['p', 'Trong thực tế biến Pháo 2 tiến 4 tương đối ít gặp. Biến chủ đạo vẫn là Tốt 7 tiến 1.'],
          ['src', 'Video 3:05–6:23.'],
        ] },

      { nav: 'Xe 2 bình 4', title: 'Tốt 7 tiến 1, và phương án Xe 2 bình 4',
        board: { type: 'line', pre: OPEN, moves: [T7,
            [7, 3, 5, 3, 'Xe 2 bình 4.'],
            [5, 4, 7, 5, 'Mã 6 tiến 8 bắt mã: nước Đen nhiều khả năng chọn.'],
            [6, 7, 4, 8, 'Đỏ phải chạy mã về cung.'],
            [6, 5, 6, 6, 'Tốt ăn binh. Nước sau có Mã 8 tiến 6.'],
            [2, 7, 3, 5, 'Mã 7 tiến 6, chuẩn bị Xe 4 bình 2 ghim quân.'],
            [7, 2, 8, 2, 'Đen chắc chắn phải chạy pháo: Pháo 8 bình 9.'],
            [1, 9, 1, 3, 'Xe 8 tiến 6 kiềm chế. Song xe Đỏ áp chế, nhưng tốt Đen đã qua sông.'],
          ], startCap: 'Thế Ngũ cửu pháo công Tả mã bàn hà. Đến lượt Đen.',
          stages: [
            { from: 1, ov: [arrow([6, 4], [6, 5.4]), ring(6, 5)] },
            { from: 2, ov: [ring(5, 3)] },
            { from: 3, ov: [ring(7, 5), ring(6, 7, true)] },
            { from: 5, ov: [ring(6, 6, true)] },
            { from: 6, ov: [ring(3, 5), arrow([5, 3], [7, 3])] },
            { from: 8, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(1, 3), ring(5, 3), ring(6, 6, true)] },
          ] },
        body: [
          ['p', 'Tả mã bàn hà đã bày binh bố trận nửa ngày. Tốt 7 mà không xông lên thì hơi vô lý. Vì vậy biến chủ đạo ở đây về cơ bản đều là tiến tốt qua sông.'],
          ['p', 'Đỏ có hai nước chuẩn mực: <em>Xe 2 bình 4</em> và <em>Xe 2 thoái 1</em>. Cả hai đều khả thi. Nói qua Xe 2 bình 4 trước, để khi cầm Đen gặp nó ta không lúng túng.'],
          ['moves'],
          ['key', 'Mỗi bên đều có phần: Đỏ có song xe áp chế, hơn chút không gian; Đen có tốt qua sông bù lại. Đỏ không dễ hài lòng với thế này, nên có xu hướng chọn Xe 2 thoái 1 hơn.'],
          ['src', 'Video 6:24–7:57.'],
        ] },

      { nav: 'Xe 2 thoái 1', title: 'Xe 2 thoái 1 bắt mã: ba cách đáp của Đen',
        board: { type: 'chips', items: [
          { name: 'Tốt ăn binh', art: 'eismeer', pre: OPEN, moves: [T7, X21, [6, 5, 6, 6, 'Đen mặc mã, ăn binh.'], [7, 4, 5, 4, 'Xe ăn mã.'], [6, 6, 6, 7, 'Tốt ăn lại mã.'], [5, 4, 7, 4, 'Xe 4 bình 2: ghim.']], ov: [arrow([7.4, 4], [7.4, 0.6]), arrow([1.4, 9], [1.4, 0.6]), ring(7, 2, true), ring(1, 2, true)],
            say: '<em>Tốt 7 tiến 1 ăn xuống.</em> Đỏ ăn mã, Đen ăn lại mã, rồi Đỏ lại Xe 4 bình 2. Thế ghim này lợi hại vì ở lộ 8 Đỏ cũng đang ghim xe pháo Đen: xe Đen không đi được hoành xe, càng không thành bá vương xe. Xe pháo lộ 8 của Đen dễ gặp chuyện, sơ sẩy là bị bắt mất. Không lý tưởng cho Đen.' },
          { name: 'Mã 6 tiến 7', pre: OPEN, moves: [T7, X21, [5, 4, 6, 6, 'Mã 6 tiến 7 ăn binh.'], [1, 9, 1, 3, 'Xe 8 tiến 6 sang áp chế.']], ov: [ring(1, 3), ring(7, 4), ring(6, 6)],
            say: '<em>Mã 6 tiến 7.</em> Ý nghĩa không lớn. Đỏ thuận thế đưa Xe 8 tiến 6, cả hai xe tham gia tấn công, xe bên này vẫn ghim xe pháo Đen. Mã và tốt của Đen không gây được sóng gió gì. Nhìn chung là thiệt nước.' },
          { name: 'Mã 6 thoái 7', pre: OPEN, moves: MAIN, ov: [ring(6, 3), ring(6, 2, true), ring(7, 2), ring(6, 6)],
            say: '<em>Mã 6 thoái 7 là nước Đen hầu như luôn đi.</em> Đỏ Xe 2 tiến 1 đè lên, Đen ăn binh giành tiên, Đỏ thoái mã về hoa tâm. Đen bình pháo mời đổi xe, Đỏ bình xe đè mã, Đen lên xe giữ mã. Từ thế này các biến ở phần sau bắt đầu.' },
        ] },
        body: [
          ['p', 'Xe 2 thoái 1 có mục tiêu rõ ràng: bắt con mã bàn hà. Đen có ba cách đáp.'],
          ['chips'],
          ['say'],
          ['key', 'Xe lộ 2 ghim xe pháo đối phương; lý tưởng nhất là xe lộ 8 cũng ghim nốt bên kia. Khi đó xe Đen không thể dùng hoành xe để liên kết giải vây.'],
          ['src', 'Video 7:57–9:48.'],
          ['artslot'],
        ] },

      { nav: 'Mã 7 tiến 6', title: 'Không vội ăn tốt: Mã 7 tiến 6',
        board: { type: 'chips', items: [
          { name: 'Xe ăn tốt', pre: OPEN, moves: MAIN.concat([[6, 3, 6, 6, 'Xe ăn tốt lộ 7.']]), ov: [ring(6, 6)],
            say: '<em>Lựa chọn đầu tiên có thể là ăn tốt.</em> Nhưng nhiều người sẽ thấy biến này quá đơn giản. Hãy chơi nghệ thuật hơn một chút.' },
          { name: 'Mã 6 tiến 4 · Tượng 5 thoái 3', art: 'rousseau_tiger', pre: OPEN, moves: P91.concat([[3, 5, 5, 4, 'Mã 6 tiến 4 truy đuổi mã: nước tiên.'], [4, 2, 2, 0, 'Tượng 5 thoái 3: mượn pháo lộ 2 tăng bảo vệ cho mã lộ 7.']]), ov: [ring(5, 4), ring(6, 2, true), ring(2, 0), arrow([1.4, 2], [5.6, 2])],
            say: '<em>Mã 7 tiến 6 nhắm vào một điểm:</em> nếu Đen thoái pháo, Đỏ có Mã 6 tiến 4 đuổi mã, con mã lộ 7 sẽ bị đè chết mãi. Vậy mà trong thực chiến Đen vẫn Pháo 9 thoái 1. Đỏ nhảy mã thì Đen đi Tượng 5 thoái 3, khéo dùng pháo lộ 2 giữ mã, quyết đi Pháo 9 bình 7 đánh xe. Đỏ phải ứng phó, mà chỉ đổi quân thì không cam tâm. Nhảy mã qua chưa chắc thu lợi lớn.' },
          { name: 'Tốt 7 bình 6: mã ăn', pre: OPEN, moves: M76.concat([[6, 6, 5, 6, 'Tốt 7 bình 6: mời ăn.'], [3, 5, 5, 6, 'Mã ăn tốt.']]), ov: [ring(5, 6, true)],
            say: '<em>Tốt 7 bình 6</em> là một cách đi có phần thoả hiệp: mời Đỏ xơi. Nhưng ăn thì mã Đỏ từ vị trí tuần hà rất đẹp lại lùi về chỗ hơi khó xử, không còn Mã 6 tiến 4 để uy hiếp. Con tốt này rất lớn, Đỏ đương nhiên có thể cân nhắc ăn.' },
          { name: 'Tốt 7 bình 6: Mã 6 tiến 4', pre: OPEN, moves: M76.concat([[6, 6, 5, 6, 'Tốt 7 bình 6.'], [3, 5, 5, 4, 'Mã 6 tiến 4: không ăn tốt, kiên quyết xông lên.']]), ov: [ring(5, 4), ring(5, 6)],
            say: '<em>Không ăn.</em> Trong thực chiến Đỏ chọn Mã 6 tiến 4: lúc này cần duy trì thế tấn công, con tốt không quan trọng, có cơ hội sẽ diệt sau. Một thái độ cứng rắn và khả thi. Ván minh hoạ: Uông Xuyên đi tiên thắng Lưu Điện Trung.' },
        ] },
        body: [
          ['p', 'Sau khi Đen lên xe giữ mã, trong thực chiến xuất hiện nhiều biến. <em>Mã 7 tiến 6</em> gặp nhiều hơn cả: tốt lộ 7 ăn sớm hay muộn cũng vậy, không vội; đưa mã lên quan trọng hơn.'],
          ['chips'],
          ['say'],
          ['src', 'Video 9:48–11:37 và 13:39–14:50.'],
          ['artslot'],
        ] },

      { nav: 'Pháo biên', title: 'Pháo 9 tiến 4: nước của Tôn Dũng Chinh',
        board: { type: 'line', pre: OPEN.concat(P91), moves: [
            [0, 7, 0, 3, 'Pháo 9 tiến 4 ăn tốt biên.'],
            [1, 2, 1, 5, 'Trong thực chiến Đen đi Pháo 2 tiến 3.'],
            [0, 3, 4, 3, 'Pháo 9 bình 5 ăn tốt trung lộ.'],
            [6, 2, 4, 3, 'Mã 7 tiến 5 ăn lại.'],
            [3, 5, 4, 3, 'Mã 6 tiến 5 bắt lại mã.'],
            [2, 2, 4, 3, 'Mã 3 ăn lên.'],
            [4, 7, 4, 3, 'Pháo 5 tiến 4 đánh qua.'],
            [8, 1, 4, 1, 'Pháo 9 bình 5 đổi quân.'],
            [4, 3, 4, 1, 'Đỏ cũng đổi luôn.'],
            [5, 0, 4, 1, 'Sĩ 6 tiến 5 ăn lại.'],
            [1, 9, 1, 6, 'Yếu điểm không phải con tốt lộ 7, mà là Xe 8 tiến 3: ghim chặt xe pháo của Đen.'],
          ], startCap: 'Sau Pháo 9 thoái 1 của Đen. Đến lượt Đỏ.',
          stages: [
            { from: 0, ov: [ring(0, 7), ring(0, 3, true)] },
            { from: 1, ov: [arrow([0, 7], [0, 3.5]), ring(0, 3)], art: 'gleaners' },
            { from: 3, ov: [arrow([0, 3], [3.5, 3]), ring(4, 3)] },
            { from: 4, ov: [ring(4, 3)] },
            { from: 11, ov: [arrow([1.4, 6], [1.4, 0.6]), ring(1, 5, true), ring(1, 0, true), ring(6, 6)] },
          ] },
        body: [
          ['p', 'Nhảy mã qua chưa chắc lợi lớn, nên có một cách khác: <em>Pháo 9 tiến 4</em> ăn tốt biên. Đặc cấp đại sư Tôn Dũng Chinh của đội Thượng Hải rất ưa nước này và đã thắng mấy ván bằng nó.'],
          ['moves'],
          ['p', 'Sau loạt đổi quân, Đỏ nắm đúng yếu điểm của cuộc diện. Nếu để xe pháo Đen dâng lên đè ép, Đỏ sẽ rất khó khăn; vì vậy phải ghim chúng lại. Đến đây ưu nhược dễ phán đoán: Đỏ hơn binh, đang ghim xe pháo Đen, và nhiều khả năng sẽ ăn lại được con tốt lộ 7.'],
          ['key', 'Đen đi Pháo 9 thoái 1 chưa chắc đã sợ Mã 6 tiến 4, nhưng có phần ngại Pháo 9 tiến 4: bị loại mất mấy con tốt là khá đau.'],
          ['p', 'Trong Ngũ cửu pháo, vì có quân pháo biên, Đỏ có khả năng ăn tốt biên rồi uy hiếp tốt trung lộ. Sau vài lần như vậy có thể thành thế hơn binh.'],
          ['src', 'Video 11:37–13:39.'],
          ['artslot'],
        ] },

      { nav: 'Tư tưởng', title: 'Vì sao Ngũ cửu pháo hợp để đánh Tả mã bàn hà',
        board: { type: 'views', moves: OPEN.concat([T7]), views: [
          { label: '1 · Ghim hai cánh', art: 'ambassadors', ov: [arrow([7.4, 3], [7.4, 0.6]), arrow([1.4, 9], [1.4, 0.6]), ring(7, 2, true), ring(7, 0, true), ring(1, 2, true), ring(1, 0, true)],
            cap: '<b>Ghim quân hai cánh:</b> xe lộ 2 ghim xe pháo Đen bên này, xe lộ 8 ra ghim nốt bên kia. Xe Đen không thể dùng hoành xe sang giải thế ghim.' },
          { label: '2 · Pháo biên đoạt tốt', ov: [arrow([0, 7], [0, 3.5]), arrow([0.3, 3], [3.5, 3]), ring(0, 3, true), ring(4, 3, true)],
            cap: '<b>Pháo biên đoạt tốt:</b> vào thời điểm thích hợp, pháo lộ 9 tiến 4 ăn tốt biên rồi nhắm sang tốt giữa, liên tục ăn mấy quân tốt để vào cờ tàn ưu thế.' },
        ] },
        body: [
          ['p', 'Ngũ cửu pháo hiện được coi là chiến thuật tương đối lý tưởng để tấn công Tả mã bàn hà. Có hai nguyên nhân.'],
          ['list', [
            '<b>Xe lộ 8 xuất ra mang ý nghĩa chiến lược.</b> Xe lộ 2 đã ghim xe pháo đối phương; trạng thái lý tưởng nhất là lộ 8 cũng ghim. Trong nhiều ván Tả mã bàn hà, Đỏ ghim cả hai cặp xe pháo của Đen và cuối cùng bắt được pháo ở lộ 8 để thắng.',
            '<b>Pháo lộ 9 phát huy vai trò đúng lúc.</b> Sau khi Đen đi Pháo 9 thoái 1, Pháo 9 tiến 4 là chiến thuật được công nhận hiện nay: ít nhất cũng ăn liên tục mấy quân tốt.',
          ]],
          ['key', 'Hai tư tưởng cốt lõi: sức mạnh chiến lược của việc ghim quân hai cánh, và thủ đoạn dùng pháo biên đoạt tốt để tích luỹ ưu thế.'],
          ['src', 'Video 14:51–16:10 và 17:50–18:10.'],
          ['artslot'],
        ] },

      { nav: 'Đổi xe', title: 'Cùng ý ấy trong bình pháo đổi xe: Đỏ hơn ba binh',
        board: { type: 'line', pre: BP, moves: BPX, startCap: 'Trung pháo quá hà xe đối Bình phong mã. Đến lượt Đen.',
          stages: [
            { from: 6, ov: [ring(0, 7), ring(4, 7)] },
            { from: 11, ov: [ring(0, 7), ring(0, 3, true)] },
            { from: 12, ov: [arrow([0, 7], [0, 3.5]), ring(0, 3)] },
            { from: 14, ov: [ring(0, 3), ring(4, 3)] },
            { from: 18, ov: [ring(0, 3), ring(4, 3), ring(6, 5)] },
          ] },
        body: [
          ['p', 'Chiến thuật pháo biên ăn tốt dễ xuất hiện trong mọi thế Ngũ cửu pháo. Ví dụ quen thuộc là bình pháo đổi xe chuyển Ngũ cửu pháo.'],
          ['moves'],
          ['p', 'Biến Pháo 9 tiến 4 thông thường dẫn tới Đỏ hơn binh, còn Đen phản công nhanh. Một bên đánh nhanh, một bên đánh chậm.'],
          ['key', 'Đỏ đứng vững thì với sức mạnh hơn binh, Đen khó chống đỡ. Đen phản công hiệu quả thì Đỏ cũng đau đầu. Tuỳ bên nào nắm bắt tốt hơn.'],
          ['src', 'Video 16:10–17:50.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm sau bài giảng',
        openq: [
          'Pháo ở biên hay pháo ở các lộ trong tốt hơn? Khi nào nhận định "lộ trong lý tưởng hơn" không còn đúng?',
          'Sau Tượng 5 thoái 3 của Đen (phần 5), Đỏ nên ứng phó Pháo 9 bình 7 thế nào để không phải đổi quân đơn giản?',
          'Ở phần 5, gặp Tốt 7 bình 6 bạn sẽ ăn tốt hay Mã 6 tiến 4? Vì sao?',
          'Trong ví dụ bình pháo đổi xe, nếu Đen chọn Pháo 7 tiến 5 ăn binh thay vì Tốt 7 tiến 1 thì thế cờ ra sao?',
        ],
        goals: [
          'Nêu được ưu và nhược điểm của Ngũ cửu pháo so với Ngũ lục pháo.',
          'Nhận ra thế ghim xe pháo ở cả hai lộ 2 và 8, và hiểu vì sao hoành xe Đen không giải được.',
          'Biết thời điểm dùng Pháo 9 tiến 4 để đoạt tốt biên rồi tốt giữa.',
        ],
        mcq: [
          { q: 'So với Ngũ lục pháo, ưu điểm của Ngũ cửu pháo là gì?', a: ['Quân nào cũng có căn', 'Xe Đen ra chậm hơn, không bình pháo khoá ngay được xe Đỏ', 'Pháo biên luôn mạnh hơn pháo lộ trong'], ok: 1 },
          { q: 'Sau Pháo 2 tiến 4 và Xe 2 bình 4, vì sao Đỏ chưa ghim ngay bằng Xe 4 bình 2?', a: ['Vì Đen Mã 7 thoái 6 quay về, nước ghim thành vô ích', 'Vì xe sẽ bị pháo ăn', 'Vì phải bổ sĩ trước'], ok: 0 },
          { q: 'Đối phó Tốt 7 tiến 1, các kỳ thủ hàng đầu ưa phương án nào hơn?', a: ['Xe 2 bình 4', 'Pháo 5 thoái 1', 'Xe 2 thoái 1'], ok: 2 },
          { q: 'Vì sao thế ghim Xe 4 bình 2 (sau khi Đen bỏ mã ăn binh) lại lợi hại?', a: ['Vì Đỏ hơn một xe', 'Vì lộ 8 Đỏ cũng đang ghim xe pháo Đen, xe Đen không đi được hoành xe', 'Vì tướng Đen bị chiếu'], ok: 1 },
          { q: 'Mã 7 tiến 6 (không vội ăn tốt lộ 7) nhắm vào điều gì?', a: ['Nếu Đen thoái pháo thì Mã 6 tiến 4 đuổi mã, đè chết mã lộ 7', 'Ăn tốt biên', 'Đổi xe'], ok: 0 },
          { q: 'Trong ván có Pháo 9 tiến 4 ở phần 6, yếu điểm Đỏ nắm được sau loạt đổi quân là gì?', a: ['Ăn con tốt lộ 7', 'Chiếu tướng bằng pháo', 'Xe 8 tiến 3 ghim chặt xe pháo Đen'], ok: 2 },
          { q: 'Biến Pháo 9 tiến 4 trong bình pháo đổi xe thường dẫn tới cục diện nào?', a: ['Đỏ hơn binh, Đen phản công nhanh', 'Đen hơn binh, Đỏ phản công', 'Hai bên đổi hết xe, hoà'], ok: 0 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
