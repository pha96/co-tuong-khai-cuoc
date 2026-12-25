// Dữ liệu bài 13: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Khí mã cục (1:16–3:10).
  const KHI = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra trực xe.'],
    [1, 0, 2, 2, 'Bình phong mã.'],
    [2, 6, 2, 5, 'Binh 7 tiến 1.'],
    [6, 3, 6, 4, 'Tốt 7 tiến 1.'],
    [7, 9, 7, 3, 'Xe 2 tiến 6: quá hà xa. Theo lệ thường Đen bình pháo đổi xe, hoặc Mã 7 tiến 6.'],
    [2, 0, 4, 2, 'Lựa chọn thứ ba, cũng khá phổ biến: bay tượng.'],
    [1, 9, 2, 7, 'Đỏ nhảy mã bình thường.'],
    [3, 0, 4, 1, 'Đen bổ sĩ. Đến đây thì không bình thường nữa: đã thành Khí mã cục.'],
    [7, 3, 6, 3, 'Xe 2 bình 3 ép mã. Đen đã tính từ trước là bỏ con mã này.'],
    [1, 2, 1, 6, 'Pháo 2 tiến 4. Đỏ chưa ăn mã được: ăn thì pháo bình sang đánh binh, xe Đỏ coi như xong.'],
    [4, 6, 4, 5, 'Binh 5 tiến 1, không cho pháo đánh sang. Đỏ còn một cách là Binh 3 tiến 1.'],
    [0, 0, 3, 0, 'Xe 1 bình 4: thiếp thân xa. Một bước, xe đã ở lộ trong.'],
  ];
  const AN = [[6, 3, 6, 2, 'Đã ép vào rồi thì Đỏ cũng không thể không ăn mã.']];
  // Xe 4 tiến 6 (6:52–7:58).
  const TRUC = AN.concat([
    [3, 0, 3, 6, 'Xe 4 tiến 6: cách tấn công trực quan nhất. Đen doạ pháo đánh binh.'],
    [6, 6, 6, 5, 'Đỏ chắc chắn Binh 3 tiến 1.'],
    [3, 6, 2, 6, 'Xe ép mã.'],
    [2, 7, 4, 8, 'Mã phải chạy: một mã nhập cung, tự nhiên có vấn đề. Nhưng Đỏ dù sao cũng đã hơn một mã.'],
    [7, 2, 7, 6, 'Nếu Đen Pháo 8 tiến 4.'],
    [6, 5, 6, 4, 'Đỏ Binh 3 tiến 1 ăn tốt.'],
    [7, 6, 4, 6, 'Pháo 8 bình 5 vào được, nhưng nằm ngay miệng mã Đỏ. Đỏ chưa chắc đã bắt.'],
    [0, 6, 0, 5, 'Đỏ thậm chí đẩy binh biên: nước sau Xe 9 tiến 3 giữ lại rồi mới bắt pháo. Miễn không để pháo Đen đánh vào là ổn.'],
  ]);
  // Pháo 8 tiến 3 (8:00–9:10).
  const P83 = AN.concat([
    [7, 2, 7, 5, 'Pháo 8 tiến 3. Thoạt nhìn không biết Đen muốn gì.'],
    [6, 2, 6, 3, 'Đỏ nhân cơ hội rút xe ra trước.'],
    [3, 0, 3, 6, 'Xe 4 tiến 6, vẫn doạ đánh binh. Giờ Đỏ tiến binh 3 thì pháo lộ 8 đánh thẳng vào binh giữa.'],
    [6, 3, 5, 3, 'Đỏ chạy xe trước; pháo đánh binh 3 thì bay tượng.'],
    [3, 6, 2, 6, 'Xe 4 bình 3 ép mã.'],
    [2, 7, 4, 8, 'Mã 7 thoái 5.'],
    [6, 4, 6, 5, 'Tốt 7 tiến 1: nước cờ rất lợi hại.'],
    [6, 6, 6, 5, 'Đỏ ăn.'],
    [7, 5, 4, 5, 'Pháo đánh vào trung lộ. Ở vị trí này pháo vô cùng vững chắc; Đỏ không chống đỡ nổi.'],
  ]);
  // Thực chiến (9:14–10:46).
  const THUC = AN.concat([
    [7, 2, 7, 5, 'Pháo 8 tiến 3.'],
    [0, 6, 0, 5, 'Trong thực chiến Đỏ đi Binh 9 tiến 1.'],
    [3, 0, 3, 6, 'Xe 4 tiến 6.'],
    [0, 9, 0, 6, 'Xe 9 tiến 3 giữ lại.'],
    [7, 5, 2, 5, 'Pháo 8 bình 3: nước thầy Triệu đề nghị, thực chiến không đi ra. Pháo doạ đánh tượng.'],
    [2, 9, 0, 7, 'Đỏ bay tượng.'],
    [3, 6, 2, 6, 'Xe 4 bình 3 lại ép mã.'],
    [2, 7, 4, 8, 'Mã phải chạy.'],
    [2, 5, 1, 5, 'Diệu thủ Pháo 3 bình 2: đánh pháo. Đỏ không ăn lại được, ăn thì bị chiếu rút xe.'],
    [4, 8, 2, 9, 'Nước duy nhất: Mã 5 thoái 7 để giữ pháo.'],
    [1, 5, 1, 7, 'Đen ung dung đổi pháo.'],
    [2, 9, 1, 7, 'Mã ăn lại.'],
    [7, 0, 7, 8, 'Xe 8 tiến 8. Đỏ hơn một quân nhưng vị trí cực kỳ tệ.'],
  ]);
  // Phi tượng đối tiến tốt 3 (11:33–12:36).
  const PT = [
    [6, 9, 4, 7, 'Phi tượng.'],
    [2, 3, 2, 4, 'Đen tiến tốt 3.'],
    [1, 7, 2, 7, 'Pháo 8 bình 7.'],
    [2, 0, 4, 2, 'Đen bay tượng 3.'],
    [1, 9, 0, 7, 'Đỏ ra quân bình thường.'],
    [1, 0, 2, 2, 'Đen cũng ra mã.'],
    [0, 9, 1, 9, 'Đỏ ra xe.'],
    [0, 0, 1, 0, 'Đen ra xe.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [7, 0, 8, 2, 'Đen nhảy mã biên.'],
    [6, 6, 6, 5, 'Binh 3 tiến 1.'],
    [8, 0, 8, 1, 'Xe 9 tiến 1.'],
    [5, 9, 4, 8, 'Sĩ 4 tiến 5. Xe lộ 1 trông có vẻ ra chậm, thực ra Đỏ đang chuẩn bị ra thiếp thân xa.'],
  ];
  const X94 = [
    [8, 1, 3, 1, 'Xe 9 bình 4: mỗi bên chiếm một lộ trong.'],
    [8, 9, 5, 9, 'Xe 1 bình 4: thiếp thân xa.'],
  ];
  // Cái bẫy sau Pháo 2 tiến 6 (15:13–16:00).
  const BAY = X94.concat([
    [1, 2, 1, 8, 'Pháo 2 tiến 6 định ép xe. Lúc này ép là không được.'],
    [2, 6, 2, 5, 'Binh 7 tiến 1.'],
    [2, 4, 2, 5, 'Đen tưởng ăn không được một binh. Đây là cái bẫy.'],
    [5, 9, 5, 2, 'Xe 4 tiến 7: cắt đứt mã và pháo. Bên này pháo đánh mã, bên kia xe ăn pháo. Đỏ được quân.'],
  ]);
  // Định thức (16:00–16:30).
  const DINH = X94.concat([
    [3, 0, 4, 1, 'Đen cần bổ trước một sĩ.'],
    [5, 9, 5, 5, 'Xe 4 tiến 4 tuần hà.'],
  ]);
  // Kỹ xảo Binh 3 tiến 1 (16:30–17:49).
  const KY = DINH.concat([
    [8, 3, 8, 4, 'Tốt 9 tiến 1, chuẩn bị Mã 9 tiến 8.'],
    [1, 9, 1, 3, 'Tốt nhất là mặc kệ: Xe 8 tiến 6, đi cờ của mình.'],
    [8, 2, 7, 4, 'Mã 9 tiến 8.'],
    [6, 5, 6, 4, 'Kỹ xảo cao cấp: Binh 3 tiến 1. Binh bắt mã, mà Đen không rảnh ăn binh vì hai pháo đang nhắm nhau.'],
    [7, 2, 7, 7, 'Đen về cơ bản chỉ có thể đánh pháo sang.'],
    [6, 4, 7, 4, 'Binh 3 bình 2 ăn mã. Binh 3 đã qua sông thuận lợi.'],
  ]);
  // Xe 9 bình 6 (18:00–19:46).
  const X96 = [
    [8, 1, 5, 1, 'Xe 9 bình 6: cứng rắn, không cho Đỏ ra thiếp thân xa.'],
    [1, 9, 1, 5, 'Đỏ không vội đổi, nâng xe lộ 8 lên trước.'],
    [1, 2, 0, 2, 'Theo lệ thường Đen cũng phải bình pháo đòi đổi xe.'],
    [1, 5, 3, 5, 'Đỏ thường không muốn đổi, né xe sang lộ 6. Hình thành một bàn cờ chừng mực.'],
  ];

  const art = {
    miracle_slave: { file: 'tranh/miracle_slave.jpg', w: 1280, h: 979, title: 'Phép lạ của Thánh Marco', by: 'Tintoretto, 1548',
      comp: 'Vị thánh lao chúc đầu từ mép trên của tranh xuống thẳng giữa đám đông. Không ai bên dưới kịp ngẩng lên nhìn.',
      chess: 'Thiếp thân xa: hoành xe phải mất hai nước mới tới lộ trong, còn xe này chỉ bình ngang một bước là có mặt, như từ trên trời rơi xuống.',
      ov: [{ t: 'ring', at: [42, 18], r: 13 }, { t: 'arrow', a: [41, 32], b: [39, 80] }, { t: 'ring', at: [38, 89], r: 9 }] },
    babel: { file: 'tranh/babel.jpg', w: 1280, h: 937, title: 'Tháp Babel', by: 'Pieter Bruegel Cha, 1563',
      comp: 'Ngọn tháp được xây từng tầng một, từ chân lên. Các tầng trên còn dang dở, giàn giáo và thợ vẫn bám quanh.',
      chess: 'Thiếp thân xa cũng phải có tầng dưới trước: lên mã, bổ sĩ, bay tượng xong thì hàng cuối mới thông. Nó không thể là nước đi của mấy nước đầu.',
      ov: [{ t: 'poly', pts: [[21, 76], [30, 13], [50, 2], [70, 12], [86, 70]] }] },
    san_romano: { file: 'tranh/san_romano.jpg', w: 1280, h: 724, title: 'Trận San Romano', by: 'Paolo Uccello, khoảng 1438–1440',
      comp: 'Giữa tranh, viên chỉ huy trên ngựa trắng dẫn kỵ binh xông sang phải. Dưới vó ngựa là giáo gãy và một kỵ sĩ nằm sấp.',
      chess: 'Khí mã cục: Đen để lại một con mã trên sân, đổi lấy đòn phản công của thiếp thân xa phối hợp với pháo quá hà.',
      ov: [{ t: 'ring', at: [28, 88], r: 6, warn: true }, { t: 'ring', at: [43, 40], r: 8 }, { t: 'arrow', a: [30, 60], b: [62, 52] }] },
    meninas: { file: 'tranh/meninas.jpg', w: 1280, h: 1473, title: 'Las Meninas', by: 'Diego Velázquez, 1656',
      comp: 'Hoạ sĩ không đứng giữa phòng. Ông lùi về phía sau, cạnh khung vải, và từ đó nhìn bao quát mọi người.',
      chess: 'Thiếp thân xa nằm ở tuyến đáy, sát bên sĩ. Từ đó nó vừa chiếm lộ trong, vừa trông được cả hàng cuối trong một thời gian dài; hoành xe không giữ được tuyến đáy.',
      ov: [{ t: 'ring', at: [24, 60], r: 8 }, { t: 'arrow', a: [27, 60], b: [44, 72] }, { t: 'ring', at: [47, 74], r: 9 }] },
  };

  g.LESSON = {
    no: 13,
    title: 'Thiếp thân xa: xe lộ trong từ trên trời rơi xuống',
    lede: 'Bổ xong sĩ tượng, xe bình ngang một bước là chiếm lộ trong: hiệu suất cao, vững chắc, nhưng không thể đi sớm.',
    source: 'Bài 13 – Kỹ xảo xuất xe: Thiếp thân xa',
    art,
    sections: [
      { nav: 'Thiếp thân xa', title: 'Có quân xe lộ trong nào từ trên trời rơi xuống không?',
        board: { type: 'line', moves: KHI, startCap: 'Thế xuất phát. Ví dụ đầu tiên lấy từ khai cuộc dạng tấn công: Khí mã cục.',
          stages: [
            { from: 9, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(7, 3)] },
            { from: 12, ov: [ring(4, 1), ring(4, 2)] },
            { from: 13, ov: [ring(6, 3), ring(6, 2, true)] },
            { from: 14, ov: [ring(1, 6), arrow([1, 6], [5.6, 6], true), ring(6, 6, true)] },
            { from: 15, ov: [ring(4, 5), ring(1, 6), ring(6, 2, true)] },
            { from: 16, ov: [arrow([0, 0], [2.6, 0]), ring(3, 0), { t: 'band', x0: 3, x1: 3, y0: 0, y1: 8 }], art: 'miracle_slave' },
          ] },
        body: [
          ['p', 'Đường biên có đại xuất xe, lộ 2 và 8 có trực xe, lộ 3 và 7 đã nói ở bài trước. Vào trong nữa chỉ còn lộ trong, và theo các bài trước thì chiếm lộ trong gần như là độc quyền của hoành xe: nâng xe một bước, rồi bình 4 hoặc bình 6.'],
          ['p', 'Mượn một câu của Châu Tinh Trì: có quân xe lộ trong nào từ trên trời rơi xuống không? Có. Đó là <em>thiếp thân xa</em>: xe bình ngang ở hàng cuối vào lộ 4 hoặc lộ 6, đứng sát bên sĩ.'],
          ['moves'],
          ['key', 'Hoành xe muốn chiếm lộ trong phải tốn hai nước. Thiếp thân xa chỉ tốn một.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (1:16–3:10), đối chiếu với khung hình.'],
          ['artslot'],
        ] },

      { nav: 'Điều kiện', title: 'Hiệu suất cao như vậy, sao không phổ biến bằng trực xe, hoành xe?',
        board: { type: 'views', moves: KHI, views: [
          { label: '1 · Sĩ tượng trước', ov: [ring(4, 1), ring(4, 2), { t: 'line', a: [0.5, 0], b: [2.5, 0] }, ring(3, 0)], art: 'babel',
            cap: '<b>Tiền đề:</b> sĩ tượng phải bổ xong, nếu không xe không bình qua được. Ở đây mã, tượng, sĩ của Đen đều đã rời hàng cuối nên đường mới thông.' },
          { label: '2 · Quân chủ lực đã ra', ov: [ring(2, 2), ring(6, 2), ring(7, 0), ring(1, 6)],
            cap: '<b>Nhịp độ:</b> xe, song mã, pháo của Đen đều đã triển khai. Lúc này mới bổ sĩ tượng, và xe ra một cách tự nhiên.' },
          { label: '3 · Bên đi tiên thì khó', ov: [ring(4, 7), ring(6, 9), ring(2, 9), ring(0, 9, true)],
            cap: '<b>Vì sao bên đi sau dùng nhiều hơn:</b> Đỏ đã dựng trung pháo thì rất lâu không thể đi Tượng 3 tiến 5 hay Tượng 7 tiến 5. Muốn ra thiếp thân xa chỉ còn cách bổ sĩ, Tượng 7 tiến 9 rồi Xe 9 bình 6. Không ai vô cớ bay một tượng biên.' },
        ] },
        body: [
          ['p', 'Trực xe hay hoành xe đều do một mình con xe quyết định. Đại xuất xe, ra xe lộ 3 lộ 7 và thiếp thân xa thì không: chúng cần quân khác dọn đường.'],
          ['key', 'Đầu khai cuộc phải xuất động quân chủ lực; bổ sĩ, bổ tượng sớm bị coi là ra quân chậm. Chỉ khi quân chủ lực đã ra gần hết mới củng cố sĩ tượng, rồi mới ra thiếp thân xa.'],
          ['p', 'Đen đi Bình phong mã thì khác: sớm muộn cũng bổ sĩ, bổ tượng. Chỉ cần Đỏ chưa phong toả được lộ 2, lộ 8, Đen có thể ung dung ra thiếp thân xa.'],
          ['src', 'Lời giảng 3:11–6:40.'],
          ['artslot'],
        ] },

      { nav: 'Xe 4 tiến 6', title: 'Đỏ ăn mã. Cách phản công trực quan: Xe 4 tiến 6',
        board: { type: 'line', pre: KHI, moves: TRUC, startCap: 'Khí mã cục, sau Xe 1 bình 4. Lượt Đỏ.',
          stages: [
            { from: 1, ov: [ring(6, 2)] },
            { from: 2, ov: [ring(3, 6), arrow([1, 6], [5.6, 6], true), ring(6, 6, true)] },
            { from: 3, ov: [ring(6, 5)] },
            { from: 4, ov: [ring(2, 6), ring(2, 7, true)] },
            { from: 5, ov: [ring(4, 8, true)] },
            { from: 8, ov: [ring(4, 6), arrow([6, 7], [4.5, 6.3], true)] },
            { from: 9, ov: [ring(4, 6), ring(0, 5), arrow([0, 9], [0, 6.5])] },
          ] },
        body: [
          ['p', 'Nếu Đen không có thủ đoạn mạnh, Đỏ ăn không một mã. Khai cuộc mới mấy nước đã mất mã thì khó mà hợp nguyên tắc. Chỗ dựa của Đen chính là con xe vừa ra.'],
          ['moves'],
          ['p', 'Biến này chỉ là ví dụ nhỏ để hiểu ý đồ hai bên. Xe 4 tiến 6 có tính khả thi nhất định, nhưng Đỏ giữ được: chỉ cần không để pháo Đen đánh vào trung lộ.'],
          ['src', 'Video 6:44–7:58.'],
        ] },

      { nav: 'Pháo 8 tiến 3', title: 'Đề xuất cho Đen: Pháo 8 tiến 3',
        board: { type: 'line', pre: KHI, moves: P83, startCap: 'Khí mã cục, sau Xe 1 bình 4. Lượt Đỏ.',
          stages: [
            { from: 2, ov: [ring(7, 5), arrow([7, 5], [4.5, 5], true)] },
            { from: 3, ov: [ring(6, 3), ring(7, 5)] },
            { from: 4, ov: [ring(3, 6), ring(7, 5), arrow([7, 5], [4.5, 5], true)] },
            { from: 6, ov: [ring(2, 6), ring(2, 7, true)] },
            { from: 8, ov: [ring(6, 5)] },
            { from: 10, ov: [ring(4, 5), { t: 'band', x0: 4, x1: 4, y0: 5, y1: 9, warn: true }, ring(1, 6), ring(2, 6)] },
          ] },
        body: [
          ['p', 'Phải hiểu biến Xe 4 tiến 6 trước mới hiểu được nước này. Pháo lên trước một nhịp, đứng sẵn ở hàng binh giữa đã tiến lên. Về sau hễ lộ 3 được mở là pháo có ngòi để đánh vào trung lộ.'],
          ['moves'],
          ['key', 'Cùng là pháo vào trung lộ, nhưng lần này nó ăn binh giữa và không nằm trong miệng mã. Mọi thứ đã khác hẳn.'],
          ['src', 'Video 8:00–9:10.'],
        ] },

      { nav: 'Thực chiến', title: 'Một ván thực chiến: hơn quân mà khổ',
        board: { type: 'line', pre: KHI, moves: THUC, startCap: 'Khí mã cục, sau Xe 1 bình 4. Lượt Đỏ.',
          stages: [
            { from: 0, ov: [], art: 'san_romano' },
            { from: 6, ov: [ring(2, 5), arrow([2, 5], [2, 8.5], true)] },
            { from: 10, ov: [ring(1, 5), arrow([1, 5], [1, 6.6], true), ring(1, 7, true)] },
            { from: 14, ov: [ring(7, 8), ring(1, 7, true), ring(6, 7, true), ring(6, 2)] },
          ] },
        body: [
          ['p', 'Pháo 8 tiến 3 cũng đã xuất hiện trong thực chiến. Đỏ đáp bằng Binh 9 tiến 1 rồi Xe 9 tiến 3. Từ đó thầy Triệu chỉ ra một cách đi mạnh hơn ván đấu.'],
          ['moves'],
          ['h', 'Thế cuối: Đỏ không có nước nào dễ chịu'],
          ['list', [
            'Bổ sĩ bên nào cũng dính đòn: hoặc bị đánh một phát mất quân, hoặc bị khoá lại rồi mất mã, mất tượng.',
            'Không bổ thì Đen bình xe là bắt chết mã, vì hai mã Đỏ không liên kết được với nhau.',
          ]],
          ['key', 'Cốt lõi của Khí mã cục: thiếp thân xa phối hợp với pháo quá hà để tạo đòn phản công.'],
          ['p', 'Khí mã cục là khai cuộc tương đối cũ, giải đấu hiện đại ít gặp. Chưa có kết luận bên nào lợi; nhưng nhiều khi Đỏ không dám ép mã, vì rủi ro khá lớn.'],
          ['src', 'Video 9:14–11:24. Thầy Triệu cho biết ván thực chiến được đặt bên dưới khoá học.'],
          ['artslot'],
        ] },

      { nav: 'Tán thủ', title: 'Cờ tán thủ mới là đất dụng võ',
        board: { type: 'line', moves: PT, startCap: 'Thế xuất phát. Ví dụ: Phi tượng đối tiến tốt 3.',
          stages: [
            { from: 1, ov: [ring(4, 7)] },
            { from: 11, ov: [ring(6, 5)] },
            { from: 13, ov: [arrow([8, 9], [5.4, 9]), ring(4, 8), ring(4, 7), ring(8, 9)], art: 'meninas' },
          ] },
        body: [
          ['p', 'Lý do rất dễ hiểu: mở bằng Phi tượng thì chỉ cần nhảy mã, bổ sĩ là ra được thiếp thân xa ngay. Cờ tán thủ nhịp chậm, xe ra chậm vài nước cũng không sao.'],
          ['moves'],
          ['dev'],
          ['h', 'Lúc này thiếp thân xa có phải cách ra xe tối ưu?'],
          ['p', 'Có. Đỏ chỉ còn hai cách thực tế: Pháo 2 bình 1 rồi Xe 1 bình 2 ra trực xe, hoặc Xe 1 bình 4. Đại xuất xe bằng Binh 1 tiến 1 thì tốn mấy nước mà lên tới nơi cũng không có nước tiên nào.'],
          ['list', [
            '<b>Hiệu suất:</b> một bước là xe đã ở lộ trong.',
            '<b>Giá trị của lộ:</b> binh 3 đã tiến, trực xe ra lộ 2 không đi được Xe 2 tiến 4 tuần hà. Giá trị lộ 2 giảm, lộ trong cao hơn hẳn.',
          ]],
          ['key', 'Thiếp thân xa còn giữ được tuyến đáy trong một thời gian dài, điều hoành xe không làm được. Vì thế nó được coi là cách ra xe rất vững chắc.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (11:33–14:33).'],
          ['artslot'],
        ] },

      { nav: 'Xe 9 bình 4', title: 'Đen để Đỏ ra xe: mỗi bên một lộ trong',
        board: { type: 'chips', items: [
          { name: 'Cái bẫy', pre: PT, moves: BAY, ov: [ring(5, 2), arrow([5, 2], [6.5, 2], true), ring(7, 2, true), arrow([2, 7], [2, 2.6], true), ring(2, 2, true)],
            say: '<em>Vì sao Đen phải bổ sĩ trước?</em> Nếu vội Pháo 2 tiến 6 tranh lộ 2, Đỏ thí binh 7. Đen ăn là mắc bẫy: Xe 4 tiến 7 cắt đứt mã và pháo, một bên pháo đánh mã, một bên xe bắt pháo. Thiếp thân xa trông đơn giản mà khắp nơi ẩn sát cơ.' },
          { name: 'Định thức', pre: PT, moves: DINH, ov: [ring(5, 5), { t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }, ring(2, 6)],
            say: '<em>Định thức cơ bản.</em> Đen bổ sĩ, Đỏ Xe 4 tiến 4 tuần hà. Từ đây Đỏ có Binh 7 tiến 1 đòi đổi, một thủ đoạn tấn công chính thống; có dịp xe còn sang được cánh bên kia. Quân chủ lực hai bên đã ra gần hết, khai cuộc coi như xong.' },
          { name: 'Kỹ xảo nhỏ', pre: PT, moves: KY, ov: [ring(7, 4), ring(1, 3), arrow([1, 3], [1.7, 3], true), ring(2, 2, true), ring(7, 7)],
            say: '<em>Đen Tốt 9 tiến 1 rồi Mã 9 tiến 8.</em> Đỏ mặc kệ, và khi mã nhảy lên thì Binh 3 tiến 1. Kết quả: binh 3 qua sông; pháo Đen đánh sang rồi, ba quân cánh phải của Đen đứng không tốt; Đỏ lúc nào cũng có Xe 8 bình 7 ép mã lộ 3. Đỏ chiếm lợi thế.' },
        ] },
        body: [
          ['p', 'Biết Đỏ sắp ra thiếp thân xa, Đen có hai tư duy: ngăn lại, hoặc cứ để ra và mỗi bên chiếm một lộ trong. Xem cách thứ hai trước: <em>Xe 9 bình 4</em>, Đỏ đáp Xe 1 bình 4.'],
          ['chips'],
          ['say'],
          ['key', 'Lộ trong có rất nhiều điểm tấn công. Con xe nằm yên ở hàng cuối vẫn có thể lao một mạch lên hàng thứ ba của đối phương.'],
          ['src', 'Video 14:33–17:53.'],
        ] },

      { nav: 'Xe 9 bình 6', title: 'Đen ngăn lại: Xe 9 bình 6',
        board: { type: 'line', pre: PT, moves: X96, startCap: 'Sau Sĩ 4 tiến 5 của Đỏ. Lượt Đen.',
          stages: [
            { from: 1, ov: [ring(5, 1), { t: 'band', x0: 5, x1: 5, y0: 1, y1: 9, warn: true }, ring(8, 9)] },
            { from: 2, ov: [ring(1, 5), ring(5, 1)] },
            { from: 3, ov: [arrow([1.4, 0], [1.4, 4.6], true), ring(0, 2)] },
            { from: 4, ov: [ring(3, 5), ring(8, 9), ring(5, 1)] },
          ] },
        body: [
          ['p', 'Đây là cách cứng rắn: Đỏ muốn ra, Đen không cho.'],
          ['moves'],
          ['p', 'Đỏ không muốn Xe 1 bình 4 đổi ngay. Về bố trí quân thì không thiệt, nhưng đổi xe phải xem con xe còn lại: Đen được tiên, ép luôn xe lộ 8, và con xe ấy sẽ rất lâu không làm được gì. Vì vậy Đỏ nâng nó lên trước.'],
          ['p', 'Sau khi né xe, hai bên bố trí vững chắc; Đỏ giữ chút tiên thủ, Đen chấp nhận được. Tiếp theo Đỏ có thể Xe 1 bình 4 đổi xe, hoặc tiến binh biên chờ thêm, hoặc Pháo 2 bình 1 để ra trực xe.'],
          ['key', 'Thực chiến mà ra được thiếp thân xa thì thường là lựa chọn không tồi: một bước tới lộ trong, lại giữ được tuyến đáy.'],
          ['src', 'Video 18:00–20:37.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Sau khi Đen bình pháo đòi đổi xe (phần 8), vì sao Đỏ có xu hướng né xe chứ không đổi? Đây là câu hỏi suy ngẫm thầy Triệu để lại.',
          'Khí mã cục: rốt cuộc Đỏ lợi hay Đen lợi? Vì sao nhiều khi Đỏ không dám ép mã?',
          'Trực xe, hoành xe, đại xuất xe, ra xe lộ 3 lộ 7, thiếp thân xa. Còn một cách ra xe cuối cùng, theo bạn là gì?',
        ],
        goals: [
          'Nhận ra lúc hàng cuối đã thông để ra thiếp thân xa chỉ bằng một nước.',
          'Giữ đúng nhịp: quân chủ lực ra trước, sĩ tượng sau, rồi mới tới thiếp thân xa.',
          'Thấy được các điểm tấn công của xe trên lộ trong, kể cả khi nó còn nằm ở tuyến đáy.',
        ],
        mcq: [
          { q: 'Thiếp thân xa là gì?', a: ['Xe tiến một bước rồi bình vào lộ trong', 'Xe bình ngang ở hàng cuối vào lộ 4 hoặc lộ 6, sát bên sĩ', 'Xe đứng sau pháo đầu'], ok: 1 },
          { q: 'Tiền đề để ra thiếp thân xa là gì?', a: ['Sĩ tượng đã bổ xong, hàng cuối thông', 'Đã đổi được một xe', 'Binh biên đã qua sông'], ok: 0 },
          { q: 'Vì sao trong khai cuộc dạng tấn công, bên đi tiên hiếm khi ra thiếp thân xa?', a: ['Vì luật cấm', 'Vì bên đi tiên không cần chiếm lộ trong', 'Vì đã dựng trung pháo thì rất lâu không bay được tượng 3 hay tượng 7 lên giữa'], ok: 2 },
          { q: 'So với hoành xe, thiếp thân xa chiếm lộ trong nhanh hơn bao nhiêu?', a: ['Không nhanh hơn', 'Một nước', 'Ba nước'], ok: 1, why: 'Hoành xe phải nâng xe rồi mới bình: hai nước. Thiếp thân xa chỉ bình một bước.' },
          { q: 'Cốt lõi của Khí mã cục là gì?', a: ['Thiếp thân xa phối hợp với pháo quá hà để phản công', 'Đổi hai xe thật sớm', 'Giữ mã bằng cách lùi tượng'], ok: 0 },
          { q: 'Trong ví dụ Phi tượng, vì sao trực xe kém thiếp thân xa?', a: ['Vì pháo lộ 2 bị bắt', 'Vì trực xe luôn bị đổi', 'Vì binh 3 đã tiến, xe ra lộ 2 không tuần hà được, giá trị lộ 2 giảm'], ok: 2 },
          { q: 'Ngoài hiệu suất, thiếp thân xa còn có lợi ích lớn nào?', a: ['Bắt được mã biên', 'Giữ vững tuyến đáy trong thời gian dài', 'Mở đường cho pháo'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
