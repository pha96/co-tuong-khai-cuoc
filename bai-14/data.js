// Dữ liệu bài 14: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Thuận pháo hoãn khai xe (1:19–1:54).
  const H0 = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [7, 2, 4, 2, 'Đen cũng vào pháo đầu cùng bên: Thuận pháo.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [7, 0, 6, 2, 'Đen ra mã.'],
    [8, 9, 7, 9, 'Đỏ ra trực xe.'],
    [6, 3, 6, 4, 'Tốt 7 tiến 1. Xe lộ 9 tạm thời chưa ra, dù ở Thuận pháo Đen thường nâng hoành xe Xe 9 tiến 1. Đây là hoãn khai xe.'],
    [1, 9, 2, 7, 'Đỏ vẫn ra quân bình thường.'],
    [1, 0, 2, 2, 'Đen cũng nhảy mã.'],
    [2, 6, 2, 5, 'Binh 7 tiến 1. Hai bên mỗi bên tiến một binh lộ 7.'],
    [1, 2, 1, 6, 'Nước quan trọng: Pháo 2 tiến 4. Thành thế Thuận pháo hoãn khai xe kinh điển nhất.'],
  ];
  // Mã 7 tiến 6, Pháo 8 bình 7, Xe 1 bình 2 (2:41–3:56).
  const P87 = [
    [2, 7, 3, 5, 'Mã 7 tiến 6: cách đi phổ biến ở thời kỳ đầu.'],
    [1, 6, 6, 6, 'Pháo đánh binh.'],
    [1, 7, 2, 7, 'Pháo 8 bình 7, nhắm nước tiên Binh 7 tiến 1 qua sông.'],
    [0, 0, 1, 0, 'Xe 1 bình 2: vừa ra quân bình thường, vừa giải quyết việc cấp bách trước mắt.'],
  ];
  const DUOI = [
    [2, 5, 2, 4, 'Nếu Đỏ vẫn Binh 7 tiến 1.'],
    [1, 0, 1, 5, 'Xe 2 tiến 5 thuận thế bắt mã. Một nước này về cơ bản đã giải quyết vấn đề.'],
  ];
  // Mã 6 tiến 7 bắt lại: Đỏ thiệt (3:56–4:48).
  const BAT_LAI = [
    [3, 5, 2, 3, 'Đỏ bắt lại bằng Mã 6 tiến 7. Tuyệt đối không nên.'],
    [1, 5, 2, 5, 'Xe 2 bình 3: phía dưới bắt pháo, phía trên nhắm binh.'],
    [0, 9, 0, 7, 'Pháo không thể cho, Đỏ nâng xe giữ lại.'],
    [2, 5, 2, 4, 'Xe ăn mất binh, quay sang bắt mã.'],
    [2, 3, 4, 2, 'Mã chỉ còn cách ăn pháo.'],
    [6, 0, 4, 2, 'Đen bay tượng ăn lại. Song xe, mã, song pháo của Đỏ đều đã ra nhưng hiệu suất rất thấp; Đen ưu thế lớn.'],
  ];
  // Binh ăn xuống, Pháo 5 thoái 1 (4:48–6:52).
  const THOAI = [
    [2, 4, 2, 3, 'Binh 7 tiến 1 ăn xuống: đáng tin cậy hơn.'],
    [1, 5, 3, 5, 'Đen chắc chắn nhận, xe ăn mã.'],
    [2, 7, 2, 2, 'Đỏ phải đánh pháo sang ăn mã. Dùng binh ăn thì xe Đen bắt một nước, Đỏ lại mất quân.'],
    [4, 2, 4, 1, 'Pháo 5 thoái 1 trước đã. Chưa vội Xe 9 bình 8.'],
    [0, 9, 1, 9, 'Đỏ ra Xe 9 bình 8.'],
    [8, 0, 7, 0, 'Lúc này mới Xe 9 bình 8 đòi đổi.'],
    [7, 9, 7, 0, 'Nếu Đỏ ăn.'],
    [6, 6, 6, 9, 'Pháo đánh tượng, chiếu.'],
    [5, 9, 4, 8, 'Đỏ lên sĩ.'],
    [6, 2, 7, 0, 'Mã ăn lại xe.'],
    [4, 7, 4, 3, 'Đỏ đánh tốt giữa, chiếu.'],
    [6, 0, 4, 2, 'Đen thuận thế bay tượng, quay lại bắt pháo.'],
    [4, 3, 4, 1, 'Đỏ đổi pháo.'],
    [5, 0, 4, 1, 'Sĩ ăn lại. Vấn đề trung pháo của Đỏ đã được giải quyết; Đen ưu thế rất lớn.'],
  ];
  // Vội Xe 9 bình 8 (5:11–6:17).
  const VOI = THOAI.slice(0, 3).concat([
    [8, 0, 7, 0, 'Đen vội Xe 9 bình 8 theo thủ đoạn quen thuộc.'],
    [7, 9, 7, 0, 'Đỏ đổi luôn, không cần tượng đáy nữa.'],
    [6, 6, 6, 9, 'Pháo ăn tượng, chiếu.'],
    [5, 9, 4, 8, 'Đỏ lên sĩ.'],
    [6, 2, 7, 0, 'Mã ăn lại xe.'],
    [4, 7, 4, 3, 'Điểm quan trọng nhất: pháo đánh tốt giữa, chiếu.'],
    [5, 0, 4, 1, 'Đen lên sĩ này.'],
    [0, 9, 0, 7, 'Xe 9 tiến 2. Mã Đen không về được lộ 7; nước sau Xe 9 bình 4 là thành thế thiết môn thuyên.'],
  ]);
  // Ván Phó Quang Minh – Hồ Vinh Hoa, 1979 (7:21–7:55).
  const VAN79 = [
    [3, 5, 2, 3, 'Trong ván thực chiến, Đỏ chọn Mã 6 tiến 7 để bắt pháo.'],
    [4, 2, 3, 2, 'Đen bình pháo tránh.'],
    [2, 5, 2, 4, 'Đỏ xông binh.'],
    [1, 0, 1, 6, 'Xe 2 tiến 6, chuẩn bị Xe 2 bình 3.'],
    [2, 7, 2, 5, 'Đỏ không thể xem nhẹ, phải cản trước.'],
    [3, 2, 3, 7, 'Pháo 4 tiến 5.'],
  ];
  // Mã 7 tiến 8, Đen đánh binh ngay (8:01–10:27).
  const DANH_NGAY = [
    [2, 7, 1, 5, 'Mã 7 tiến 8: có lẽ là nước phổ biến hơn.'],
    [1, 6, 6, 6, 'Đen đánh binh ngay.'],
    [0, 9, 0, 8, 'Đỏ đi nước khác: nâng xe.'],
    [8, 0, 7, 0, 'Xe 9 bình 8, đúng chiến lược cơ bản của hoãn khai xe. Đỏ có nên ăn không?'],
    [7, 9, 7, 0, 'Đỏ vui vẻ nhận lời.'],
    [6, 6, 6, 9, 'Pháo ăn tượng, chiếu.'],
    [5, 9, 4, 8, 'Tượng này cứ thí đi.'],
    [6, 2, 7, 0, 'Mã ăn lại xe.'],
    [0, 8, 3, 8, 'Xe 9 bình 6. Pháo đáy cần quân phối hợp, mà quân phía sau của Đen không theo kịp.'],
    [4, 2, 8, 2, 'Nâng xe thì Xe 6 tiến 6 bắt mã rất khó chịu. Thử Pháo 5 bình 9; bình 8 cũng không lý tưởng.'],
    [3, 8, 3, 5, 'Xe Đỏ dâng lên tuần hà.'],
    [7, 0, 6, 2, 'Xông tốt không cản được. Đen nhảy mã về.'],
    [3, 5, 7, 5, 'Xe 6 bình 2: xe trái sang phải, tấn công con pháo cô độc của Đen.'],
  ];
  // Mã 7 tiến 8, Xe 9 tiến 1 (10:27–11:03).
  const HOANH = [
    [2, 7, 1, 5, 'Mã 7 tiến 8.'],
    [8, 0, 8, 1, 'Xe 9 tiến 1: biến tối ưu hơn, phổ biến ở giai đoạn sau.'],
    [0, 9, 0, 8, 'Đỏ cũng nâng xe.'],
    [8, 1, 3, 1, 'Xe 9 bình 4. Chưa đánh binh; sau khi bình sang, Đen có nước tiên nhỏ Xe 4 tiến 6 bắt pháo.'],
    [5, 9, 4, 8, 'Đỏ thường bổ sĩ.'],
    [1, 6, 6, 6, 'Lúc này Đen mới đánh binh. Một thế trận hoãn khai xe kinh điển, khá hợp kỳ lý.'],
  ];
  // Tuần hà pháo hoãn khai xe (11:38–12:16).
  const TH = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [2, 6, 2, 5, 'Đỏ tiến binh 7, chưa ra xe lộ 1. Cách đi này cũng bình thường.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7.'],
    [1, 9, 2, 7, 'Đỏ ra mã trái.'],
    [1, 0, 2, 2, 'Bình phong mã.'],
    [1, 7, 1, 5, 'Pháo 8 tiến 2: tuần hà pháo. Nếu nâng hoành xe thì thành hoành xe thất lộ mã.'],
    [6, 2, 7, 4, 'Mã 7 tiến 8. Đỏ đã không ra trực xe thì Đen ngoại mã phong xe, không cho ra nữa.'],
    [2, 7, 3, 5, 'Mã 7 tiến 6 giành một nước tiên.'],
    [2, 0, 4, 2, 'Đen bay tượng. Thành thế Tuần hà pháo hoãn khai xe.'],
  ];

  const art = {
    fogwarning: { file: 'tranh/fogwarning.jpg', w: 1280, h: 801, title: 'Báo hiệu sương mù', by: 'Winslow Homer, 1885',
      comp: 'Người đánh cá ngừng tay chèo, ngoái nhìn về phía con tàu mẹ nhỏ xíu ở chân trời và dải sương đang kéo tới.',
      chess: 'Hoãn khai xe là tĩnh quan kỳ biến: xe chưa đi, Đen nhìn nước đáp của Đỏ rồi mới quyết định nó ra đường nào, lúc nào.',
      ov: [{ t: 'ring', at: [39, 22], r: 5 }, { t: 'arrow', a: [44, 22], b: [76, 32] }, { t: 'ring', at: [80, 33], r: 3.5 }] },
    conjurer: { file: 'tranh/conjurer.jpg', w: 1280, h: 1064, title: 'Người làm trò ảo thuật', by: 'Hieronymus Bosch (xưởng), khoảng 1502',
      comp: 'Một người cúi hẳn xuống bàn, mải nhìn trò của ảo thuật gia. Kẻ đứng ngay sau lưng đang thò tay vào túi ông ta.',
      chess: 'Pháo 8 bình 7 trông như sắp có nước tiên Binh 7 tiến 1. Đó là ảo ảnh: một nước ra xe tự nhiên của Đen đã phá nó.',
      ov: [{ t: 'ring', at: [72.5, 41], r: 3 }, { t: 'arrow', a: [40, 41], b: [68, 41] }, { t: 'ring', at: [12, 54], r: 5, warn: true }] },
    breda: { file: 'tranh/breda.jpg', w: 1280, h: 1053, title: 'Breda đầu hàng (Những ngọn giáo)', by: 'Diego Velázquez, 1634–1635',
      comp: 'Bên phải là một rừng giáo dựng thẳng, đều tăm tắp. Đội quân ấy đứng yên trong hàng, không ai xông lên.',
      chess: 'Đỏ ra xe chậm vì coi một việc khác là trọng điểm: dựng ở tuyến tuần hà một hình trận vững chắc, công thủ song toàn.',
      ov: [{ t: 'poly', pts: [[61, 4], [99, 4], [99, 36], [61, 36]] }] },
    cardplayers: { file: 'tranh/cardplayers.jpg', w: 1280, h: 1050, title: 'Những người chơi bài', by: 'Paul Cézanne, khoảng 1894–1895',
      comp: 'Hai người ngồi đối diện qua chiếc bàn nhỏ, tư thế gần như đối xứng. Cả hai còn cầm bài, chưa ai đánh xuống.',
      chess: 'Chơi cờ là trò chơi của hai người. Mình ra xe chậm, nhưng xe đối phương cũng chưa phát huy được, thì mình không thiệt.',
      ov: [{ t: 'line', a: [53, 26], b: [53, 56] }, { t: 'ring', at: [47, 53], r: 6 }, { t: 'ring', at: [58, 56], r: 6 }] },
  };

  g.LESSON = {
    no: 14,
    title: 'Hoãn khai xe: ra xe chậm có hợp kỳ lý không?',
    lede: 'Hoãn khai xe không phải là không ra xe, mà là im lặng quan sát rồi ra xe đúng lúc.',
    source: 'Bài 14 – Xuất xe chậm có đúng kỳ lý không?',
    art,
    sections: [
      { nav: 'Hoãn khai xe', title: 'Thuận pháo hoãn khai xe',
        board: { type: 'line', moves: H0, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> và để ý xe lộ 9 của Đen.',
          stages: [
            { from: 2, ov: [ring(4, 7), ring(4, 2)] },
            { from: 6, ov: [ring(8, 0, true), ring(6, 4)] },
            { from: 10, ov: [ring(1, 6), arrow([1.5, 6], [5.6, 6], true), ring(6, 6, true), ring(8, 0), arrow([8, 0], [7.4, 0])], art: 'fogwarning' },
          ] },
        body: [
          ['p', 'Các bài trước đã đi hết những đường ra của xe: trực xe, hoành xe, đại xuất xe, lộ 3 lộ 7, thiếp thân xa. Cách cuối cùng nghe như ngược nguyên tắc: <em>chưa ra vội</em>.'],
          ['moves'],
          ['dev'],
          ['h', 'Cơ sở lý luận của Đen'],
          ['p', 'Sau khi tiến pháo, Đen muốn Pháo 2 bình 7 đánh binh, rồi Xe 9 bình 8 đòi đổi xe. Nói chung bên chủ động đổi xe là lép vế. Nhưng một khi pháo đã đánh vào binh thì việc đổi xe đặt Đỏ trước một lựa chọn khó: đổi xong, pháo Đen ăn luôn tượng đáy. Thí tượng hay tránh đổi?'],
          ['key', 'Xe lộ 9 chưa ra không phải vì bị bỏ quên. Nó chờ con pháo sang được cánh bên kia để ra bằng một nước đổi xe có lợi.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (1:19–2:36), đối chiếu với khung hình.'],
          ['artslot'],
        ] },

      { nav: 'Pháo 8 bình 7', title: 'Mã 7 tiến 6 và Pháo 8 bình 7: nước tiên là ảo ảnh',
        board: { type: 'line', pre: H0, moves: P87.concat(DUOI, BAT_LAI), startCap: 'Thuận pháo hoãn khai xe, lượt Đỏ. Đỏ có nhiều lựa chọn; xem Mã 7 tiến 6 trước.',
          stages: [
            { from: 2, ov: [ring(6, 6), ring(6, 9, true)] },
            { from: 3, ov: [ring(2, 7), arrow([2, 5], [2, 4.4]), ring(2, 2, true)], art: 'conjurer' },
            { from: 4, ov: [ring(1, 0), { t: 'band', x0: 1, x1: 1, y0: 0, y1: 5 }] },
            { from: 6, ov: [ring(1, 5), arrow([1.5, 5], [2.6, 5], true), ring(3, 5, true)] },
            { from: 8, ov: [ring(2, 5), ring(2, 7, true), ring(2, 4, true)] },
            { from: 10, ov: [ring(2, 4), ring(2, 3, true)] },
            { from: 12, ov: [ring(6, 6), ring(2, 4), ring(4, 2)] },
          ] },
        body: [
          ['p', 'Ván nổi tiếng nhất của biến này diễn ra ở Đại hội Thể thao Toàn quốc năm 1979: Phó Quang Minh cầm quân tiên gặp Hồ Vinh Hoa. Hôm đó Phó Quang Minh chỉ cần hoà là vô địch, và đã bị Hồ Vinh Hoa dùng hoãn khai xe đánh bại. Sau ván ấy người ta dần bỏ Pháo 8 bình 7, chuyển sang Xe 9 bình 8.'],
          ['moves'],
          ['key', 'Vì sao Pháo 8 bình 7 bị loại? Nước tiên Binh 7 tiến 1 qua sông là một ảo ảnh, bị Xe 1 bình 2 của Đen phá vỡ một cách tự nhiên.'],
          ['p', 'Các nước từ Binh 7 tiến 1 trở đi cho thấy điều gì xảy ra nếu Đỏ vẫn cố. Pháo Đen đè ở lộ 7 rất thoải mái, tốt 7 lúc nào cũng qua sông được.'],
          ['src', 'Video 2:41–4:48.'],
          ['artslot'],
        ] },

      { nav: 'Pháo thoái 1', title: 'Binh ăn xuống: vì sao Đen phải Pháo 5 thoái 1 trước?',
        board: { type: 'line', pre: H0.concat(P87, DUOI), moves: THOAI, startCap: 'Sau Xe 2 tiến 5 bắt mã. Lượt Đỏ.',
          stages: [
            { from: 1, ov: [ring(2, 3)] },
            { from: 3, ov: [ring(2, 2), ring(3, 5)] },
            { from: 4, ov: [ring(4, 1), { t: 'line', a: [2.5, 2], b: [6.5, 2] }, ring(6, 2)] },
            { from: 6, ov: [ring(7, 0), ring(7, 9)] },
            { from: 8, ov: [ring(6, 9), arrow([6, 9], [4.6, 9], true)] },
            { from: 11, ov: [ring(4, 3), arrow([4, 3], [4, 0.6], true)] },
            { from: 12, ov: [ring(4, 2), ring(4, 3, true)] },
            { from: 14, ov: [ring(6, 9), ring(3, 5), ring(6, 4), ring(2, 2, true)] },
          ] },
        body: [
          ['p', 'Đỏ không bắt lại bằng mã mà cho binh ăn xuống. Đen nhận mã, Đỏ đánh pháo sang ăn mã. Đến đây Đen có một nước lùi rất đáng bàn.'],
          ['moves'],
          ['p', 'Nhờ pháo đã lùi một bước, khi Đỏ đánh tốt giữa thì Đen bay tượng là giải quyết xong trung pháo. Đen được một tượng, tốt 7 sắp qua sông; pháo Đỏ nằm trên hàng mã Đen thành ra vô vị.'],
          ['p', 'Đỏ không đổi cũng không ổn. Nếu Xe 8 tiến 5, Đen chủ động đổi xe, pháo lại đánh mất binh giữa rồi bay tượng. Vẫn là Đen lợi.'],
          ['key', 'Trong thế hoãn khai xe, một khi con pháo đã đè được vào lộ 7 thì Đen luôn có sẵn vài nước tiên. Khai cuộc của Đen thành công.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (4:48–7:21), đối chiếu với khung hình.'],
        ] },

      { nav: 'Hai biến phụ', title: 'Nếu vội đổi xe; và ván cờ năm 1979',
        board: { type: 'chips', items: [
          { name: 'Vội Xe 9 bình 8', pre: H0.concat(P87, DUOI), moves: VOI, ov: [ring(4, 3), ring(2, 2), { t: 'line', a: [2.5, 2], b: [5.6, 2] }, ring(6, 2, true), ring(0, 7), arrow([0, 7], [4.6, 7], true)],
            say: '<em>Thiếu nước Pháo 5 thoái 1.</em> Đỏ đổi xe, bỏ luôn tượng đáy, rồi pháo đánh tốt giữa. Đen lên sĩ bên kia thì Đỏ Xe 9 bình 8, nước sau xe xuống đáy. Lên sĩ bên này thì Xe 9 tiến 2: vì pháo Đỏ nằm trên hàng ấy, Mã 8 tiến 7 là mất không, mã không về được, và Xe 9 bình 4 thành thế thiết môn thuyên.' },
          { name: 'Thực chiến 1979', pre: H0.concat(P87), moves: VAN79, ov: [ring(3, 7), ring(1, 6), ring(6, 6), ring(2, 3)],
            say: '<em>Phó Quang Minh – Hồ Vinh Hoa.</em> Xe 1 bình 2 đã ngăn Binh 7 tiến 1, nên Đỏ chọn Mã 6 tiến 7. Đen bình pháo tránh, Đỏ xông binh, Đen Xe 2 tiến 6 chuẩn bị bình 3, Đỏ phải cản trước, và Đen đi Pháo 4 tiến 5. Thầy Triệu khuyên nên tìm xem trọn ván kinh điển này.' },
        ] },
        body: [
          ['p', 'Hai biến sau giúp hiểu rõ phần trước: một biến cho thấy thứ tự nước đi quan trọng thế nào, một biến là diễn biến thật trên bàn cờ.'],
          ['chips'],
          ['say'],
          ['key', 'Thủ đoạn quen thuộc không có nghĩa là lúc nào cũng dùng được. Cùng nước Xe 9 bình 8, đi sớm một nhịp thì thiệt, đi sau một nước lùi pháo thì lợi.'],
          ['src', 'Video 5:11–6:17 và 7:21–7:55.'],
        ] },

      { nav: 'Mã 7 tiến 8', title: 'Mã 7 tiến 8: Đen đánh binh ngay thì sao?',
        board: { type: 'line', pre: H0, moves: DANH_NGAY, startCap: 'Thuận pháo hoãn khai xe, lượt Đỏ.',
          stages: [
            { from: 1, ov: [ring(1, 5)] },
            { from: 2, ov: [ring(6, 6)] },
            { from: 4, ov: [ring(7, 0), ring(7, 9), ring(6, 9, true)] },
            { from: 8, ov: [ring(6, 9), ring(7, 0), ring(0, 0, true)] },
            { from: 9, ov: [ring(3, 8), arrow([3.4, 8], [3.4, 2.6], true), ring(2, 2, true)] },
            { from: 11, ov: [ring(3, 5), arrow([3.5, 5], [6.6, 5])] },
            { from: 13, ov: [ring(7, 5), ring(6, 9, true), ring(0, 0, true)] },
          ] },
        body: [
          ['p', 'Sau Mã 7 tiến 8, Đen có hai biến: Xe 9 tiến 1, hoặc đánh binh ngay. Xem biến đánh ngay trước, vì nó đi đúng chiến lược cơ bản của hoãn khai xe.'],
          ['moves'],
          ['p', 'Xe 9 bình 8 có làm Đỏ khó chọn hơn. Nhưng Đỏ cho rằng mình vui vẻ nhận được: tượng cứ thí. Đen đánh được tượng, song pháo đáy cần phối hợp, mà xe lộ 1 của Đen không nâng lên nổi: nâng thì Xe 6 tiến 6 bắt mã, giữ mã thì pháo Đỏ đánh tốt giữa và con xe ấy không bao giờ sang được.'],
          ['key', 'Xe Đen ra quá chậm, không nối được với quân ở tiền tuyến. Con pháo vào sâu thành quân đơn độc. Về sau gần như không ai chọn biến này nữa.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (8:01–10:27).'],
        ] },

      { nav: 'Xe 9 tiến 1', title: 'Biến tối ưu: nâng xe trước, đánh binh sau',
        board: { type: 'line', pre: H0, moves: HOANH, startCap: 'Thuận pháo hoãn khai xe, lượt Đỏ.',
          stages: [
            { from: 2, ov: [ring(8, 1)] },
            { from: 4, ov: [ring(3, 1), arrow([3.4, 1], [3.4, 6.6], true), arrow([3, 7], [1.6, 7], true), ring(1, 7, true)] },
            { from: 5, ov: [ring(4, 8), ring(3, 1)] },
            { from: 6, ov: [ring(6, 6), ring(3, 1), ring(0, 0)] },
          ] },
        body: [
          ['p', 'Cách đi phổ biến ở giai đoạn sau. Xe lộ 9 vẫn ra bằng hoành xe, và lần này ra <em>trước khi</em> pháo đánh binh.'],
          ['moves'],
          ['h', 'Tổng kết về Thuận pháo hoãn khai xe'],
          ['p', 'Đen không phải là không ra xe. Đen đang tính chuyện đưa pháo đánh sang, rồi dùng Xe 9 bình 8 để thăm dò nước đối phó của Đỏ. Đó là ý tưởng <em>tĩnh quan kỳ biến</em>: im lặng quan sát động tĩnh.'],
          ['key', 'Hoãn khai xe không phải là không ra xe, mà là tuỳ thời cơ để ra xe.'],
          ['src', 'Video 10:27–11:30.'],
        ] },

      { nav: 'Tuần hà pháo', title: 'Tuần hà pháo hoãn khai xe: dựng trận trước',
        board: { type: 'line', moves: TH, startCap: 'Thế xuất phát. Ví dụ thứ hai: Trung pháo đối Bình phong mã.',
          stages: [
            { from: 5, ov: [ring(8, 9, true)] },
            { from: 9, ov: [ring(1, 5), { t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }] },
            { from: 10, ov: [ring(7, 4), { t: 'band', x0: 7, x1: 7, y0: 4, y1: 9, warn: true }, ring(8, 9, true)] },
            { from: 12, ov: [{ t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }, ring(1, 5), ring(2, 5), ring(3, 5), ring(8, 9), ring(0, 9)], art: 'breda' },
          ] },
        body: [
          ['p', 'Làm sao cân bằng mâu thuẫn giữa hoãn khai xe và nguyên tắc xuất động quân chủ lực? Xem một ví dụ nổi tiếng khác.'],
          ['moves'],
          ['dev'],
          ['p', 'Đỏ đã đi xong mã, xong pháo mà hai xe vẫn nằm nhà. Việc ra chậm này phải có lời giải thích: Đỏ coi một việc khác là trọng điểm, đó là dựng thế trận. Pháo, binh, mã đứng thành một hàng ở tuyến tuần hà, công thủ song toàn.'],
          ['key', 'Thế trận này không vội, nên nó làm chậm cả nhịp tấn công. Nhịp càng chậm, hai bên càng ít giao tranh trực diện, càng dễ hình thành hoãn khai xe.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (11:38–13:29). Thứ tự bốn nước binh, mã ở giữa lấy theo định thức.'],
          ['artslot'],
        ] },

      { nav: 'Rồi xe vẫn ra', title: 'Các nước tiếp theo vẫn xoay quanh con xe',
        board: { type: 'chips', art: 'cardplayers', items: [
          { name: 'Xe 1 tiến 1', pre: TH, moves: [[8, 9, 8, 8, 'Xe 1 tiến 1.']], ov: [ring(8, 8), { t: 'band', x0: 7, x1: 7, y0: 4, y1: 9, warn: true }],
            say: '<em>Đen đã phong toả lộ 2</em> thì Đỏ ra bằng hoành xe. Gọi là hoãn khai xe, nhưng biến chủ yếu tiếp theo của Đỏ vẫn liên quan đến xe.' },
          { name: 'Xe 9 tiến 1', pre: TH, moves: [[0, 9, 0, 8, 'Xe 9 tiến 1.']], ov: [ring(0, 8)],
            say: '<em>Cách thứ hai:</em> nâng xe bên trái.' },
          { name: 'Pháo 5 bình 6', pre: TH, moves: [[4, 7, 3, 7, 'Pháo 5 bình 6.'], [7, 0, 7, 1, 'Xe 8 tiến 1.']], ov: [ring(3, 7), ring(7, 1), ring(7, 4)],
            say: '<em>Vẫn cứ thủng thỉnh.</em> Ý tiếp theo của Đỏ là bay tượng, bổ sĩ rồi ra thiếp thân xa; nhiều cao thủ hàng đầu từng dùng. Xe Đen cũng không nhanh hơn: mới có Xe 9 bình 8, lại bị chính con mã ngoại phong chắn đường, nhiều khi còn phải Xe 8 tiến 1 nâng lên lần nữa.' },
        ] },
        body: [
          ['p', 'Lúc này hiệu suất ra quân chưa quá khẩn cấp. Đỏ có ba hướng, và cả ba đều cho thấy con xe chỉ ra muộn chứ không bị bỏ.'],
          ['chips'],
          ['say'],
          ['key', 'Hoãn khai xe có lúc khả thi vì chơi cờ là trò chơi của hai người: ta ra xe chậm, mà xe đối phương cũng chưa phát huy tác dụng, thì ta không thiệt. Xe ra nhanh hay chậm phải nhìn tình hình của đối phương mà phán đoán.'],
          ['p', 'Hai ví dụ hôm nay đều thuộc dạng tấn công, và đi thêm vài nước là xe vẫn ra. Bài sau nói về hoãn khai xe trong khai cuộc linh hoạt và tán thủ, kể cả những trường hợp cực đoan khi xe ra rất muộn.'],
          ['src', 'Video 12:16–15:40.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Trong thực chiến của mình, bạn đã gặp ván nào xe ra rất chậm mà hiệu quả lại không tồi chưa?',
          'Sau ván năm 1979, người ta bỏ Pháo 8 bình 7 để chuyển sang Xe 9 bình 8. Biến ấy đi tiếp thế nào?',
          'Có những trường hợp xe ra thực sự rất muộn. Khi đó nên phán đoán ra sao?',
          'Đổi xe xong, nên thí tượng đáy cho pháo ăn hay tránh đổi? Câu trả lời thay đổi theo điều gì?',
        ],
        goals: [
          'Phân biệt được hoãn khai xe có chủ đích với việc quên ra xe.',
          'Thấy được thứ tự nước đi quyết định một thủ đoạn quen thuộc thành hay bại.',
          'Trước khi chê một nước ra xe chậm, nhìn xem xe của đối phương đã làm được gì chưa.',
        ],
        mcq: [
          { q: 'Hoãn khai xe nghĩa là gì?', a: ['Không bao giờ ra xe', 'Tạm chưa ra xe, chờ thời cơ thích hợp mới ra', 'Ra hai xe cùng một lúc'], ok: 1 },
          { q: 'Trong Thuận pháo hoãn khai xe, Đen định ra xe lộ 9 bằng cách nào?', a: ['Pháo 2 bình 7 đánh binh, rồi Xe 9 bình 8 đòi đổi xe', 'Tiến tốt biên rồi đại xuất xe', 'Bổ sĩ tượng rồi ra thiếp thân xa'], ok: 0 },
          { q: 'Vì sao Pháo 8 bình 7 của Đỏ bị loại bỏ sau ván năm 1979?', a: ['Vì pháo bị bắt chết', 'Vì Đỏ mất ngay một xe', 'Vì nước tiên Binh 7 tiến 1 chỉ là ảo ảnh, bị Xe 1 bình 2 phá vỡ'], ok: 2 },
          { q: 'Trong phần 3, vì sao Đen phải Pháo 5 thoái 1 trước khi Xe 9 bình 8?', a: ['Để giữ tốt 3', 'Để khi Đỏ đánh tốt giữa, Đen bay tượng là hoá giải được trung pháo', 'Để nhường đường cho tướng'], ok: 1, why: 'Vội đổi xe thì Đỏ đánh tốt giữa, mã Đen không về được lộ 7 và Đỏ dựng thế thiết môn thuyên.' },
          { q: 'Sau Mã 7 tiến 8, vì sao biến đánh binh ngay rồi Xe 9 bình 8 không còn được chọn?', a: ['Vì xe lộ 1 của Đen ra quá chậm, pháo đáy thành quân đơn độc', 'Vì Đen mất hậu', 'Vì Đỏ không dám đổi xe'], ok: 0 },
          { q: 'Trong Tuần hà pháo hoãn khai xe, Đỏ coi việc gì là trọng điểm thay cho việc ra xe?', a: ['Ăn tốt biên', 'Đổi pháo', 'Dựng một hình trận vững chắc ở tuyến tuần hà'], ok: 2 },
          { q: 'Vì sao ra xe chậm có lúc không thiệt?', a: ['Vì xe là quân yếu trong khai cuộc', 'Vì xe của đối phương cũng chưa phát huy được tác dụng', 'Vì cuối ván xe mới quan trọng'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
