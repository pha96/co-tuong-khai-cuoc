// Dữ liệu bài 3: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Bốn nước đầu chung (0:45).
  const HEAD = [
    [7, 7, 4, 7, 'Pháo vào trung lộ.'],
    [7, 0, 6, 2, 'Đen lên mã giữ tốt đầu.'],
    [7, 9, 6, 7, 'Mã phải ra, mở đường cho xe.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
  ];
  // Trung pháo quá hà xa đối Bình phong mã bình pháo đổi xe (1:15–2:49).
  const BASE = HEAD.concat([
    [8, 9, 7, 9, 'Xe 1 bình 2: trực xe, cách xuất xe phổ biến nhất.'],
    [1, 0, 2, 2, 'Đen nhảy mã, thành Bình phong mã.'],
    [2, 6, 2, 5, 'Binh 7 lên, mở đường cho mã trái.'],
    [6, 3, 6, 4, 'Đen cũng lên tốt 7.'],
    [7, 9, 7, 3, 'Xe 2 tiến 6: quá hà xa. Điểm tấn công đầu tiên của trực xe là hàng tốt của đối phương.'],
    [7, 2, 8, 2, 'Pháo 8 bình 9: bình pháo đổi xe, cũng rất thường gặp.'],
    [7, 3, 6, 3, 'Xe 2 bình 3 ép mã. Nếu Đỏ đổi xe thì thế trận ổn định, không còn là tấn công nhanh.'],
    [8, 2, 8, 1, 'Pháo 9 thoái 1. Từ đây bài giảng xét hai biến: Mã 8 tiến 7 và Binh 5 tiến 1.'],
  ]);
  // Ngũ cửu pháo (2:53–3:08).
  const NC = [
    [1, 9, 2, 7, 'Mã 8 tiến 7: ra mã trái.'],
    [3, 0, 4, 1, 'Đen bổ sĩ.'],
    [1, 7, 0, 7, 'Pháo 8 bình 9, thành Ngũ cửu pháo.'],
    [0, 0, 1, 0, 'Đen ra xe.'],
    [0, 9, 1, 9, 'Đỏ ra nốt xe trái: trực xe thứ hai.'],
    [8, 1, 6, 1, 'Pháo 9 bình 7 đuổi xe.'],
    [6, 3, 5, 3, 'Xe 3 bình 4 tránh.'],
    [6, 2, 7, 4, 'Mã 7 tiến 8. Đến đây vẫn là định thức được hai bên công nhận.'],
  ];
  // Xe 8 tiến 6 và diễn biến chính (3:57–10:36).
  const X86 = [
    [1, 9, 1, 3, 'Xe 8 tiến 6: phát huy tối đa tác dụng kiềm chế của song xe. Cánh phải của Đen cũng bị ghìm.'],
    [6, 4, 6, 5, 'Cánh phải bị kiềm chế thì cánh trái phải phản công: tốt 7 tiến 1 là không thể nhân nhượng.'],
    [5, 3, 6, 3, 'Xe 4 bình 3: tránh xe mà được tiên. Cách kia là Xe 4 thoái 1.'],
    [7, 4, 6, 2, 'Đen phải lùi mã về ngay.'],
    [6, 3, 5, 3, 'Xe 3 bình 4. Đỏ đã ép được mã Đen lùi lại.'],
    [6, 5, 6, 6, 'Tốt Đen ăn binh.'],
    [6, 7, 4, 8, 'Mã 3 thoái 5 tránh tốt.'],
    [6, 0, 4, 2, 'Đen bay tượng củng cố trung lộ. Trong hình trận Đen, mã lộ 3 là điểm yếu khá rõ.'],
  ];
  const MAIN = NC.concat(X86, [
    [2, 7, 3, 5, 'Mã 7 tiến 6: đưa quân hậu phương lên. Xe lộ 8 cứ kiềm chế đã, tạm chưa tấn công.'],
    [7, 0, 7, 4, 'Xe 8 tiến 4: tác dụng thứ hai của trực xe là tuần hà. Đen sắp bình xe sang đuổi mã.'],
    [3, 5, 4, 3, 'Mã ăn tốt đầu: cách đi đơn giản hoá, đã gặp ở nhiều giải đấu.'],
  ]);
  const TRAP_PRE = BASE.concat(NC, X86);
  const T0 = [
    [1, 3, 2, 3, 'Xe 8 bình 7 ăn tốt: xe đã qua sông, sao không để nó ăn quân?'],
    [1, 2, 1, 6, 'Pháo 2 tiến 4. Đây chính là lý do Đen vừa bay tượng.'],
  ];
  const T1 = T0.concat([
    [2, 5, 2, 4, 'Binh 7 tiến 1: binh lên trước để sau này trợ công, rồi mới tính ăn mã.'],
    [1, 6, 2, 6, 'Pháo 2 bình 3, vẫn đánh xe.'],
    [2, 4, 3, 4, 'Binh 7 bình 6: nước này trúng phi đao.'],
    [4, 2, 2, 4, 'Tượng 5 tiến 3 đánh xe.'],
    [2, 3, 2, 4, 'Xe ăn tượng. Trông như một xe bắt cả mã lẫn pháo.'],
    [6, 2, 7, 4, 'Mã 7 tiến 8: đòn phản công tinh tế, nhắm vào mã Đỏ đang kẹt ở trung tâm.'],
  ]);
  // Cấp tiến trung binh (10:48–11:47).
  const CT = [
    [4, 6, 4, 5, 'Binh 5 tiến 1: cấp tiến trung binh.'],
    [3, 0, 4, 1, 'Sĩ 4 tiến 5, cách đối phó thông thường.'],
    [4, 5, 4, 4, 'Binh đầu xông tiếp qua sông.'],
    [8, 1, 6, 1, 'Pháo 9 bình 7 đuổi xe.'],
    [6, 3, 5, 3, 'Xe tránh sang lộ 4.'],
    [6, 4, 6, 5, 'Tốt 7 tiến 1: Đen phản công ở lộ 7.'],
    [6, 7, 4, 6, 'Mã 3 tiến 5 xông lên.'],
    [6, 5, 6, 6, 'Tốt ăn binh.'],
    [4, 6, 3, 4, 'Mã 5 tiến 6.'],
    [7, 0, 7, 8, 'Xe 8 tiến 8: biến được giới cờ chính thống công nhận nhiều nhất. Xe Đen thọc xuống gần đáy.'],
  ];
  // Biến Mã 3 thoái 4 (14:48–15:22).
  const M34 = [
    [2, 2, 3, 0, 'Mã 3 thoái 4, lùi về sát tướng.'],
    [4, 4, 4, 3, 'Đỏ vẫn không ra quân cánh trái mà Binh 5 tiến 1 ăn tốt.'],
    [6, 2, 7, 4, 'Mã 7 tiến 8 xông lên.'],
    [5, 3, 5, 7, 'Xe 4 thoái 4: nước được công nhận nhiều nhất hiện nay.'],
    [6, 1, 6, 9, 'Pháo đánh tượng đáy.'],
    [5, 9, 4, 8, 'Đỏ bổ sĩ.'],
    [7, 4, 8, 6, 'Mã 8 tiến 9 ăn binh biên.'],
    [4, 3, 3, 3, 'Binh 5 bình 6. Ba quân cánh trái của Đỏ chưa động, hai quân của Đen cũng vậy.'],
    [3, 0, 4, 2, 'Mã 4 tiến 5.'],
    [3, 4, 5, 3, 'Mã 6 tiến 4. Đã 16 hiệp, vẫn nằm trong định thức được công nhận.'],
  ];

  const art = {
    breda: { file: 'tranh/breda.jpg', w: 1280, h: 1053, title: 'Breda đầu hàng (Những ngọn giáo)', by: 'Diego Velázquez, 1634–1635',
      comp: 'Bên phải là rừng giáo dựng thẳng, hàng ngũ chỉnh tề và đứng yên. Ở giữa, chìa khoá thành được trao mà không ai phải rút kiếm.',
      chess: 'Tác dụng kiềm chế của trực xe cũng thế: hai xe đứng trên hàng tốt, chưa ăn quân nào, nhưng đủ làm cả hai cánh của Đen khó cử động.',
      ov: [{ t: 'poly', pts: [[61, 4], [99, 4], [99, 36], [61, 36]] }, { t: 'ring', at: [52, 57], r: 7 }] },
    conjurer: { file: 'tranh/conjurer.jpg', w: 1280, h: 1064, title: 'Người làm trò ảo thuật', by: 'Hieronymus Bosch (xưởng), khoảng 1502',
      comp: 'Người áo đỏ cúi hẳn xuống, mắt dán vào hạt ngọc trên tay ảo thuật gia. Ngay sau lưng, một kẻ đang rút túi tiền của ông ta.',
      chess: 'Xe 8 bình 7 ăn tốt là hạt ngọc ấy. Mải nhìn con tốt, Đỏ không thấy pháo Đen đã vòng ra phía sau để bắt xe.',
      ov: [{ t: 'ring', at: [72.5, 41], r: 3 }, { t: 'arrow', a: [40, 41], b: [68, 41] }, { t: 'ring', at: [12, 54], r: 5, warn: true }] },
    liberty: { file: 'tranh/liberty.jpg', w: 1280, h: 1013, title: 'Nữ thần Tự do dẫn dắt nhân dân', by: 'Eugène Delacroix, 1830',
      comp: 'Bố cục tam giác, đỉnh là lá cờ. Người cầm cờ đã bước qua chiến luỹ, trong khi đám đông phía sau còn chìm trong khói.',
      chess: 'Cấp tiến trung binh: binh đầu và mã xông lên ở trung lộ khi đại quân hai bên còn chưa tập kết xong.',
      ov: [{ t: 'poly', pts: [[4, 97], [50, 3], [97, 97]] }, { t: 'arrow', a: [52, 70], b: [51, 14] }] },
  };

  g.LESSON = {
    no: 3,
    title: 'Cách xuất xe: trực xe và hoành xe',
    lede: 'Trong khai cuộc tấn công nhanh, trực xe là tướng tiên phong: xông lên trước để kiềm chế, rồi mới phối hợp với các quân khác.',
    source: 'Bài 3 – Cách xuất xe hay chơi: trực xe và hoành xe',
    art,
    sections: [
      { nav: 'Hai cách xuất xe', title: 'Trực xe và hoành xe',
        board: { type: 'chips', items: [
          { name: 'Trực xe', moves: HEAD.concat([[8, 9, 7, 9, 'Xe 1 bình 2.']]), ov: [arrow([7.4, 9], [7.4, 3.4]), ring(7, 9)],
            say: '<em>Trực xe.</em> Xe 1 bình 2: xe sang lộ 2 rồi nhìn thẳng dọc theo lộ này. Đây là cách xuất xe phổ biến nhất.' },
          { name: 'Hoành xe', moves: HEAD.concat([[8, 9, 8, 8, 'Xe 1 tiến 1.']]), ov: [arrow([8, 8.4], [3.4, 8.4]), ring(8, 8)],
            say: '<em>Hoành xe.</em> Xe 1 tiến 1: xe lên một bước rồi xuất ra theo hàng ngang.' },
        ] },
        body: [
          ['p', 'Nguyên tắc đầu tiên trong ba nguyên tắc lớn là <em>xuất động quân chủ lực</em>. Quân chủ lực là xe, mã, pháo. Các bài tới lần lượt bàn cách ra từng loại quân cho tốt, bắt đầu từ xe.'],
          ['hint', 'Bấm để so hai cách xuất xe trong cùng một thế cờ.'],
          ['chips'],
          ['say'],
          ['key', 'Trực xe và hoành xe là hai cách xuất xe phổ biến nhất trong khai cuộc cờ tướng.'],
          ['p', 'Bài này xét trực xe trong các khai cuộc <em>dạng tấn công nhanh</em>: nó phát huy tác dụng thế nào, ở bên tấn công và ở bên đi sau.'],
          ['src', 'Video 0:00–1:15.'],
        ] },

      { nav: 'Quá hà xa', title: 'Trực xe làm tiên phong: xe quá hà',
        board: { type: 'line', moves: BASE, startCap: 'Thế xuất phát. Theo dõi quân xe phải của Đỏ.',
          stages: [
            { from: 5, ov: [arrow([7.4, 9], [7.4, 3.4])] },
            { from: 9, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(7, 3)] },
            { from: 11, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(6, 3), ring(6, 2, true)] },
          ] },
        body: [
          ['p', 'Xe 2 tiến 6 gần như là biến tiêu chuẩn của các khai cuộc tấn công nhanh. Vì sao? Vì dạng khai cuộc này nhấn mạnh <em>tác dụng kiềm chế</em>.'],
          ['moves'],
          ['p', 'Thử hình dung: nếu để đối phương đưa cả hai pháo lên phong toả, xe của mình không phát huy được gì. Khi ấy có tấn công ở trung lộ thì hiệu quả cũng thấp.'],
          ['key', 'Muốn tấn công mạnh ở trung lộ thì phải có xe phối hợp, mới gọi là như hổ thêm cánh. Xe xông lên trước, kiềm chế đối phương, rồi tuỳ thời cơ mà đánh ở trung lộ hoặc ở lộ khác.'],
          ['p', 'Sau Pháo 8 bình 9, nếu Đỏ chọn đổi xe thì thế trận trở nên ổn định, không còn gọi là tấn công nhanh nữa. Muốn tấn công nhanh thì vẫn phải ép vào: Xe 2 bình 3.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (1:15–2:49). Video có đi thử nước đổi xe rồi lùi lại.'],
        ] },

      { nav: 'Ngũ cửu pháo', title: 'Ngũ cửu pháo: Đỏ có nhiều lựa chọn',
        board: { type: 'chips', items: [
          { name: 'Pháo 5 tiến 4', pre: BASE.concat(NC), moves: [[4, 7, 4, 3, 'Pháo đánh tốt đầu.'], [2, 2, 4, 3, 'Mã ăn pháo.'], [5, 3, 4, 3, 'Xe ăn lại mã.']], ov: [ring(4, 3)],
            say: '<em>Pháo 5 tiến 4</em> đánh tốt đầu, đổi pháo lấy mã. Cách đi này hiện khá thịnh hành. Đen chắc chắn sẽ phản công ở lộ 7.' },
          { name: 'Pháo 9 tiến 4', pre: BASE.concat(NC), moves: [[0, 7, 0, 3, 'Pháo biên ăn tốt biên.']], ov: [ring(0, 3)],
            say: '<em>Pháo 9 tiến 4</em>: tấn công từ biên lộ.' },
          { name: 'Xe 4 tiến 2', pre: BASE.concat(NC), moves: [[5, 3, 5, 1, 'Xe xuống hàng 2 của Đen.']], ov: [ring(5, 1), arrow([5, 1], [6, 1])],
            say: '<em>Xe 4 tiến 2</em>: Đỏ thấy Đen sắp tốt 7 tiến 1 phản công, nên đi trước một nước để hoá giải. Cũng rất thường gặp.' },
          { name: 'Xe 4 thoái 2', pre: BASE.concat(NC), moves: [[5, 3, 5, 5, 'Xe lùi về hà.']], ov: [ring(5, 5)],
            say: '<em>Xe 4 thoái 2</em>: xuất hiện về sau, là cách đi ổn định hơn.' },
          { name: 'Xe 8 tiến 6', pre: BASE.concat(NC), moves: [[1, 9, 1, 3, 'Xe trái cũng lên hàng tốt.']], ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(1, 3), ring(5, 3)],
            say: '<em>Xe 8 tiến 6</em>: xe thứ hai cũng ép lên hàng tốt. Bài này chọn biến này để giảng.' },
        ] },
        body: [
          ['p', 'Biến thứ nhất: Mã 8 tiến 7, Đen bổ sĩ, Pháo 8 bình 9, Đen ra xe, Đỏ ra xe, rồi Pháo 9 bình 7, Xe 3 bình 4, Mã 7 tiến 8. Đến đây vẫn là định thức. Lúc này Đỏ có rất nhiều lựa chọn.'],
          ['hint', 'Bấm từng nước để xem thế cờ sau lựa chọn đó.'],
          ['chips'],
          ['say'],
          ['p', 'Khoá học này giảng kỳ lý là chính, nên mỗi chỗ chỉ chọn một biến làm ví dụ. Thầy Triệu ví khoá này như <em>tâm pháp</em>; các khoá chuyên về từng hệ thống khai cuộc trên Thiên Thiên Tượng Kỳ là <em>kho vũ khí</em>, mỗi người tự chọn thứ hợp tay mình.'],
          ['src', 'Các lựa chọn được bày lần lượt trên bàn cờ trong video (2:53–4:58).'],
        ] },

      { nav: 'Song xe kiềm chế', title: 'Xe 8 tiến 6: hai trực xe cùng kiềm chế',
        board: { type: 'line', pre: BASE, moves: MAIN, startCap: 'Thế sau Pháo 9 thoái 1 của Đen. Đỏ sẽ đi Mã 8 tiến 7.',
          stages: [
            { from: 5, ov: [arrow([1.4, 9], [1.4, 3.4])] },
            { from: 9, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(1, 3), ring(5, 3)], art: 'breda' },
            { from: 10, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, arrow([6, 4], [6, 5.6])] },
            { from: 16, ov: [ring(1, 3), ring(5, 3), ring(2, 2, true)] },
            { from: 17, ov: [ring(1, 3), arrow([2, 7], [3, 5])] },
            { from: 18, ov: [{ t: 'band', x0: 0, x1: 8, y0: 4, y1: 4 }, arrow([7, 4], [3.6, 4])] },
            { from: 19, ov: [ring(4, 3)] },
          ] },
        body: [
          ['p', 'Xe 8 tiến 6 có ý rất rõ: không chỉ kiềm chế cánh này, mà cánh phải của Đen cũng bị ghìm luôn.'],
          ['moves'],
          ['key', 'Trong khai cuộc tấn công nhanh, giá trị lớn nhất của trực xe là kiềm chế. Kiềm chế xong mới đi tấn công mã đối phương.'],
          ['h', 'Tổng kết biến này'],
          ['list', [
            'Hai trực xe của Đỏ về đại thể đều làm nhiệm vụ kiềm chế.',
            'Xe phải của Đỏ lúc đầu ghìm cánh trái Đen, nhưng bị Pháo 9 bình 7 đuổi đi, và Đen có thế phản công ở lộ 7.',
            'Xe trái của Đỏ lại ghìm cánh phải Đen. Xe này không tiện xông vào ăn ngay (xem phần sau), nên tạm cứ ép ở đó.',
            'Xe 8 tiến 4 của Đen cho thấy tác dụng thứ hai của trực xe: đứng trên tuyến tuần hà. Tiếp theo Đen có thể bình xe sang đuổi mã.',
          ]],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (2:53–10:36), đối chiếu với lời giảng. Video xen biến Xe 8 bình 7 ở giữa; biến đó tách sang phần 5.'],
          ['artslot'],
        ] },

      { nav: 'Ăn tốt mắc bẫy', title: 'Vì sao xe chưa nên ăn tốt',
        board: { type: 'chips', art: 'conjurer', items: [
          { name: 'Ăn mã ngay', pre: TRAP_PRE, moves: T0.concat([[2, 3, 2, 2, 'Xe ăn mã.'], [1, 6, 2, 6, 'Pháo 2 bình 3 đánh xe. Xe không còn đường chạy.']]),
            ov: [arrow([2, 6], [2, 2.5], true), ring(2, 2, true), ring(2, 0), ring(4, 2)],
            say: '<em>Xe ăn mã ngay.</em> Pháo 2 bình 3 đánh xe. Vì Đen đã bay tượng 7 thành hoa tượng, tượng lộ 3 khoá mất đường ra biên. Xe Đỏ bị bắt chết.' },
          { name: 'Binh lên rồi Xe 4 tiến 2', pre: TRAP_PRE, moves: T1.concat([[5, 3, 5, 1, 'Xe 4 tiến 2.'], [6, 1, 6, 9, 'Pháo đánh tượng đáy, chiếu.'], [4, 8, 6, 9, 'Mã 5 thoái 3 buộc phải ăn pháo.']]),
            ov: [ring(6, 9), arrow([2, 6], [2, 8.6], true)],
            say: '<em>Binh 7 tiến 1, Binh 7 bình 6</em> thì trúng phi đao: tượng 5 tiến 3, rồi mã 7 tiến 8. Xe Đỏ không thể tiến thẳng: Đen pháo đánh tượng đáy ép Mã 5 thoái 3, rồi pháo kia đánh nốt tượng đáy và bắt lại được xe.' },
          { name: 'Xe 4 bình 3', pre: TRAP_PRE, moves: T1.concat([[5, 3, 6, 3, 'Xe 4 bình 3: nước buộc phải đi.'], [7, 4, 5, 5, 'Mã 8 tiến 6, vẫn bắt xe.'], [6, 3, 6, 1, 'Xe ăn pháo.'], [5, 5, 3, 6, 'Mã 6 tiến 4: vừa doạ chiếu ngoạ tào, vừa bắt xe.'], [4, 7, 3, 7, 'Pháo 5 bình 6 phòng nước chiếu.'], [3, 6, 2, 4, 'Mã ăn xe.']]),
            ov: [ring(2, 4, true), ring(4, 8, true)],
            say: '<em>Xe 4 bình 3</em> rồi ăn pháo cũng vô ích: mã 6 tiến 4 vừa doạ ngoạ tào vừa bắt xe. Đỏ phải lo nước chiếu trước, đành Pháo 5 bình 6, và Đen bắt được xe. Đỏ đổi một xe lấy hai quân, về đại thể vẫn thiệt hơn một chút, lại còn mã đứng xấu.' },
        ] },
        body: [
          ['p', 'Sau khi Đen bay tượng, mã lộ 3 của Đen là điểm yếu. Hai xe Đỏ đều đã ép lên hàng tốt. Vậy có nên để xe lộ 8 trực tiếp tấn công con mã ấy bằng <em>Xe 8 bình 7 ăn tốt</em>?'],
          ['p', 'Ăn tốt lúc này có một ẩn hoạ: Đen đáp <em>Pháo 2 tiến 4</em>. Đó chính là lý do Đen cố ý bay tượng 7.'],
          ['hint', 'Bấm từng nhánh để xem Đỏ gặp khó thế nào.'],
          ['chips'],
          ['say'],
          ['key', 'Xe 8 bình 7 xông vào ăn tốt không lý tưởng. Vì thế về sau Đỏ thiên về Mã 7 tiến 6: xe cứ giữ vai trò kiềm chế, đưa quân hậu phương lên trước đã.'],
          ['src', 'Video 6:14–9:14. Nhánh Xe 4 tiến 2: hai nước cuối (pháo đánh tượng đáy lần hai, bắt lại xe) chỉ được nói bằng lời, không ghi lên bàn ở đây.'],
          ['artslot'],
        ] },

      { nav: 'Cấp tiến trung binh', title: 'Cấp tiến trung binh có hợp ba nguyên tắc không?',
        board: { type: 'line', pre: BASE, moves: CT.concat([[1, 9, 2, 7, 'Mã 8 tiến 7: nước được đi nhiều nhất hiện nay. Đến lúc thích hợp, Đỏ vẫn phải ra quân cánh trái.']]),
          startCap: 'Thế sau Pháo 9 thoái 1 của Đen. Lần này Đỏ đi Binh 5 tiến 1.',
          stages: [
            { from: 1, ov: [arrow([4, 5], [4, 3.6])], art: 'liberty' },
            { from: 6, ov: [arrow([4, 4], [4, 3.4]), arrow([6, 5], [6, 6.6], true)] },
            { from: 10, ov: [{ t: 'band', x0: 0, x1: 2, y0: 7, y1: 9, warn: true }, { t: 'band', x0: 0, x1: 1, y0: 0, y1: 2, warn: true }, ring(7, 8)] },
            { from: 11, ov: [ring(2, 7), arrow([1, 9], [2, 7])] },
          ] },
        body: [
          ['p', 'Biến thứ hai là Binh 5 tiến 1. Bài này không đi sâu vào biến hoá cụ thể. Câu hỏi là: cấp tiến trung binh có hợp ba nguyên tắc lớn không?'],
          ['moves'],
          ['zone', { q: 'Sau Xe 8 tiến 8 của Đen (nước thứ 10 trong danh sách), cánh nào của Đỏ gần như chưa động?', answer: 'trái', ok: 'Đúng. Xe, mã, pháo cánh trái của Đỏ vẫn nằm nguyên chỗ.', no: 'Chưa đúng. Hãy tìm nơi xe, mã, pháo Đỏ còn đứng ở vị trí ban đầu.' }],
          ['p', 'Đỏ đã đi xe, mã, pháo cánh phải, binh đầu và binh lộ 7, còn xe, mã, pháo cánh trái gần như không động. Điều đó không hợp nguyên tắc cân bằng hai cánh. Nhưng Đen cũng chẳng khá hơn: xe, pháo cánh phải chưa động, mã còn đang bị tấn công. Kẻ tám lạng, người nửa cân.'],
          ['key', 'Ba nguyên tắc lớn đa số trường hợp tồn tại hài hoà với nhau; một số ít trường hợp thì không. Ở cấp tiến trung binh, Đỏ dồn hết cho việc tranh chiếm trung lộ, Đen phản công mạnh ở lộ 7.'],
          ['p', 'Đây không phải một trận quyết chiến đường đường chính chính. Đại quân hai bên chưa tập kết xong đã giao tranh, thậm chí bỏ qua cả giai đoạn tranh chiếm yếu đạo mà đấu dao găm luôn. Vì vậy thầy Triệu xếp nó vào loại khai cuộc phi chính thống, và cho rằng người mới học không hợp chơi: nó đòi hỏi khả năng tính toán và kiểm soát rất cao, lại dễ làm ta xem nhẹ nguyên tắc cân bằng hai cánh.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (10:48–11:47; Mã 8 tiến 7 ở 17:36).'],
          ['artslot'],
        ] },

      { nav: 'Mã 3 thoái 4', title: 'Mười sáu hiệp, một cánh bị lãng quên',
        board: { type: 'line', pre: BASE.concat(CT.slice(0, 9)), moves: M34, startCap: 'Thế sau Mã 5 tiến 6 của Đỏ. Thay vì Xe 8 tiến 8, Đen đi Mã 3 thoái 4.',
          stages: [
            { from: 0, ov: [] },
            { from: 8, ov: [{ t: 'band', x0: 0, x1: 2, y0: 0, y1: 9, warn: true }] },
          ] },
        body: [
          ['p', 'Nếu thấy chưa đủ rõ, hãy xem thêm một biến khác của Đen: Mã 3 thoái 4.'],
          ['moves'],
          ['p', 'Đi đến tận đây vẫn là định thức được giới cờ chính thống công nhận. Hai bên dường như đã chọn cách <em>lãng quên</em> cánh này: gần như không bố trí quân nào ở đó.'],
          ['key', 'Đã 16 hiệp mà quân ở một cánh của cả hai bên đều chưa động: tình huống cực kỳ hiếm thấy. Cấp tiến trung binh là ngoại lệ, còn đại đa số khai cuộc đều phải tuân thủ ba nguyên tắc.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (14:48–15:43).'],
        ] },

      { nav: 'Lợi và hại', title: 'Xe 8 tiến 8, và vì sao mã không ăn mã',
        board: { type: 'chips', items: [
          { name: 'Mã 8 tiến 7', pre: BASE.concat(CT), moves: [[1, 9, 2, 7, 'Mã 8 tiến 7.']], ov: [ring(2, 7), ring(7, 8, true), arrow([6.4, 1], [6.4, 8.6], true)],
            say: '<em>Mã 8 tiến 7</em> là biến chính thống. Nguyên tắc khai cuộc vẫn còn đó: dù trong trường hợp rất đặc biệt này, đến thời điểm thích hợp Đỏ vẫn phải tính chuyện ra quân cánh trái.' },
          { name: 'Mã ăn mã', pre: BASE.concat(CT), moves: [[3, 4, 2, 2, 'Mã 6 tiến 7 ăn mã.'], [6, 6, 5, 6, 'Tốt 7 bình 6 phản công.']], ov: [ring(2, 2), ring(5, 6, true)],
            say: '<em>Mã ăn mã.</em> Con mã rõ ràng ăn được, sao lại không ăn? Vì Đen có tốt 7 bình 6 phản công, cũng rất mạnh. Hai bên đều có công có thủ.' },
        ] },
        body: [
          ['p', 'Trở lại chủ đề trực xe. Xe 8 tiến 8 của Đen cũng là một điểm tấn công mạnh, nhất là khi phối hợp với pháo lộ 7: phản công trên lộ 7 rất hiệu quả.'],
          ['h', 'Tổng kết: trực xe trong khai cuộc tấn công nhanh'],
          ['list', [
            '<b>Bên tấn công:</b> trực xe phải phát huy tác dụng kiềm chế. Xe 2 tiến 6 chiếm hàng tốt, ghìm đối phương, rồi phối hợp với các quân khác. Trực xe là tướng tiên phong.',
            '<b>Bên đi sau, cách một:</b> xe 8 tiến 4 chiếm tuyến tuần hà, làm nhiệm vụ phòng thủ, chống đỡ.',
            '<b>Bên đi sau, cách hai:</b> xe 8 tiến 8 thọc xuống gần đáy, nhấn mạnh phản công.',
          ]],
          ['hint', 'Sau Xe 8 tiến 8, Đỏ đi gì? Bấm để so hai nước.'],
          ['chips'],
          ['say'],
          ['p', 'Đỏ tạm gác việc ra quân cánh trái vì món lợi lớn là tấn công trung lộ. Ở đây không có chuyện ai đúng ai sai, chỉ là đứng ở phía Đỏ thì cân nhắc lợi và hại thế nào.'],
          ['key', 'Chỉ thế giới của trẻ con mới phân biệt đúng sai; thế giới của người lớn chỉ nói về lợi và hại.'],
          ['src', 'Video 15:47–18:16.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm sau bài giảng',
        openq: [
          'Hoành xe có ưu, nhược điểm gì so với trực xe? Bài này mới chỉ nói về trực xe.',
          'Sau tốt 7 tiến 1, Đỏ có hai cách tránh xe: Xe 4 bình 3 và Xe 4 thoái 1. Cách thứ hai dẫn tới đâu?',
          'Trong thế cấp tiến trung binh, Đỏ nên ra quân cánh trái vào lúc nào thì gọi là “thời điểm thích hợp”?',
          'Một khai cuộc không hợp trọn ba nguyên tắc vẫn có thể tồn tại. Điều kiện để nó tồn tại là gì?',
        ],
        goals: [
          'Phân biệt được trực xe và hoành xe, và nói được ba việc trực xe làm trong khai cuộc tấn công nhanh: quá hà kiềm chế, tuần hà phòng thủ, thọc đáy phản công.',
          'Hiểu vì sao xe đang kiềm chế tốt thì chưa vội ăn quân: nhớ cái bẫy Pháo 2 tiến 4 sau Xe 8 bình 7.',
          'Giải thích được vì sao cấp tiến trung binh là ngoại lệ của nguyên tắc cân bằng hai cánh.',
        ],
        mcq: [
          { q: 'Nước nào tạo thành trực xe?', a: ['Xe 1 tiến 1', 'Xe 1 bình 2', 'Xe 1 tiến 2'], ok: 1, why: 'Xe 1 tiến 1 là hoành xe: xe xuất ra theo hàng ngang.' },
          { q: 'Trong khai cuộc tấn công nhanh, giá trị lớn nhất của trực xe bên tấn công là gì?', a: ['Kiềm chế', 'Ăn tốt càng sớm càng tốt', 'Đổi xe để đơn giản thế cờ'], ok: 0 },
          { q: 'Sau Pháo 8 bình 9 của Đen, nếu Đỏ chọn đổi xe thì sao?', a: ['Đỏ thắng nhanh', 'Đỏ mất xe', 'Thế trận ổn định, không còn là tấn công nhanh'], ok: 2 },
          { q: 'Vì sao Xe 8 bình 7 ăn tốt không lý tưởng?', a: ['Vì xe bị tượng ăn ngay', 'Vì Đen có Pháo 2 tiến 4, sau đó xe Đỏ dễ bị bắt hoặc Đỏ phải đổi xe lấy hai quân', 'Vì Đỏ bị chiếu hết'], ok: 1 },
          { q: 'Xe 8 tiến 4 của Đen thể hiện tác dụng nào của trực xe?', a: ['Thọc đáy phản công', 'Đổi xe', 'Tuần hà: phòng thủ, chống đỡ'], ok: 2 },
          { q: 'Cấp tiến trung binh lệch nguyên tắc nào rõ nhất?', a: ['Trái phải cân bằng: cánh trái của Đỏ gần như không động', 'Tranh chiếm yếu đạo: Đỏ bỏ trung lộ', 'Không lệch nguyên tắc nào'], ok: 0, why: 'Đỏ dồn sức tranh trung lộ nên tạm gác việc ra quân cánh trái.' },
          { q: 'Sau Xe 8 tiến 8, vì sao Đỏ thường không ăn mã mà đi Mã 8 tiến 7?', a: ['Vì ăn mã phạm luật', 'Vì Đen có tốt 7 bình 6 phản công rất mạnh, và Đỏ cũng đến lúc phải ra quân cánh trái', 'Vì mã Đỏ bị ghim'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
