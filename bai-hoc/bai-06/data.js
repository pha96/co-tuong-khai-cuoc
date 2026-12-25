// Dữ liệu bài 6: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Hoành xe thất lộ mã (0:17–1:59).
  const BASE = [
    [7, 7, 4, 7, 'Pháo vào trung lộ.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [2, 6, 2, 5, 'Binh 7 tiến 1: tiến binh trước, xe tạm chưa ra. Đây gọi là hoãn xuất xe.'],
    [6, 3, 6, 4, 'Đen cũng tiến tốt 7. Cách khác là Pháo 8 bình 9, thành Tam bộ hổ.'],
    [1, 9, 2, 7, 'Mã 8 tiến 7: thất lộ mã. Binh 7 đã lên nên con mã này khá linh hoạt.'],
    [1, 0, 2, 2, 'Đen nhảy mã.'],
    [8, 9, 8, 8, 'Xe 1 tiến 1: thành định thức Hoành xe thất lộ mã.'],
  ];
  const P10 = BASE.concat([[2, 0, 4, 2, 'Tượng 3 tiến 5. Đen có nhiều lựa chọn, bài chỉ xét nước này.']]);
  const P11 = P10.concat([[8, 8, 5, 8, 'Xe 1 bình 4: hoành xe chiếm lộ trong, chủ yếu để ngăn mã 7 tiến 6.']]);
  const P12 = P11.concat([[3, 0, 4, 1, 'Đen bổ sĩ.']]);
  // Diễn biến chính sau khi Đen bổ sĩ (4:04–4:30).
  const DEV = [
    [1, 7, 0, 7, 'Pháo 8 bình 9: Đỏ chưa động xe lộ 4 mà mở đường cho xe trái, giữ cân bằng hai cánh.'],
    [1, 2, 1, 6, 'Pháo 2 tiến 4, doạ bình sang đánh binh.'],
    [4, 6, 4, 5, 'Binh 5 tiến 1: không cho đánh. Cách kia là cứ để Đen đánh rồi bay tượng.'],
    [0, 0, 1, 0, 'Đen ra xe.'],
    [0, 9, 1, 9, 'Đỏ ra xe.'],
  ];
  const P17 = P12.concat(DEV);
  const P18 = P17.concat([[7, 2, 8, 2, 'Pháo 8 bình 9 mở đường cho xe.']]);
  // Song pháo quá hà và Pháo 5 thoái 1 (7:29–8:43).
  const SP = [
    [7, 2, 7, 6, 'Pháo 8 tiến 4: song pháo quá hà, để Đỏ không còn Xe 4 tiến 2 bắt pháo.'],
    [5, 8, 5, 5, 'Không tiến 2 thì tiến 3: Xe 4 tiến 3 tuần hà, nước sau Binh 3 tiến 1 đòi đổi tốt 7.'],
    [6, 2, 7, 4, 'Mã 7 tiến 8, doạ bắt binh. Đỏ đưa xe sang cản thì mã lùi, hai bên lặp lại, Đen không ngại.'],
    [4, 7, 4, 8, 'Pháo 5 thoái 1: ý đồ thực sự của Xe 4 tiến 3. Nước sau Pháo 5 bình 2 ghìm cả lộ 8.'],
  ];
  const P21 = P17.concat(SP);
  // Thế Trung pháo quá hà xa, Đen bay tượng bổ sĩ (11:32–11:53), dùng để so sánh.
  const FEN_QH = 'r...kabr./....a..../.cn.b.nc./p.p.p..Rp/......p../..P....../P...P.P.P/.CN.C.N../........./R.BAKAB..';

  const art = {
    vermeer_balance: { file: 'tranh/vermeer_balance.jpg', w: 1280, h: 1447, title: 'Người đàn bà cầm cân', by: 'Johannes Vermeer, khoảng 1664', tall: true,
      comp: 'Chiếc cân nhỏ nằm đúng giữa tranh, hai đĩa ngang nhau. Bàn tay giữ nó rất nhẹ; mọi thứ xung quanh đứng yên.',
      chess: 'Hoành xe thất lộ mã là thế công thủ kiêm bị: không ra tay trước như cấp tiến trung binh, nhưng vẫn giữ khả năng đánh trung lộ. Lý thuyết hiện đại chọn Xe 1 bình 4 cũng vì sự cân bằng ấy.',
      ov: [{ t: 'ring', at: [51, 53], r: 8 }, { t: 'line', a: [44, 56.5], b: [58, 56.5] }] },
    middelharnis: { file: 'tranh/middelharnis.jpg', w: 1280, h: 948, title: 'Đại lộ ở Middelharnis', by: 'Meindert Hobbema, 1689',
      comp: 'Một con đường thẳng giữa hai hàng cây cao, chạy từ mép dưới tranh tới điểm tụ ở chân trời. Trên đường có người đang đi, mới được một quãng.',
      chess: 'Lộ 4 là con đường của hoành xe. Đã vào đường rồi, câu hỏi còn lại là đi tới đâu thì dừng: hàng binh, tuần hà, hay sang hẳn đất đối phương.',
      ov: [{ t: 'line', a: [32, 90], b: [46, 74] }, { t: 'line', a: [64, 92], b: [49, 74] }, { t: 'arrow', a: [46, 96], b: [47, 77] }] },
    foxhunt: { file: 'tranh/foxhunt.jpg', w: 1280, h: 686, title: 'Cuộc săn cáo', by: 'Winslow Homer, 1893',
      comp: 'Con cáo lún trong tuyết sâu, chạy không nổi. Từ góc trên, bầy quạ đã sà xuống ngay trên đầu nó.',
      chess: 'Quan môn đả cẩu: pháo Đen đã qua sông nhưng bị hai binh cản đường, không còn chỗ đi. Xe 4 bình 2 đóng cửa lại, nước sau Đỏ bắt quân.',
      ov: [{ t: 'ring', at: [40, 72], r: 15, warn: true }, { t: 'arrow', a: [70, 26], b: [50, 54] }] },
  };

  g.LESSON = {
    no: 6,
    title: 'Hoành xe trong khai cuộc tấn công chậm',
    lede: 'Trong thế Hoành xe thất lộ mã, xe chiếm lộ trong rồi tuỳ tình hình mà chọn chỗ đứng: tuần hà và hàng binh là hai điểm tốt nhất.',
    source: 'Bài 6 – Hoành xe trong khai cục tấn công chậm',
    art,
    sections: [
      { nav: 'Thất lộ mã', title: 'Hoành xe thất lộ mã: công thủ kiêm bị',
        board: { type: 'line', moves: P11, startCap: 'Thế xuất phát. Ở nước thứ ba, Đỏ không ra Xe 1 bình 2 mà tiến binh trước.',
          stages: [
            { from: 5, ov: [ring(2, 5), ring(8, 9, true)] },
            { from: 7, ov: [ring(2, 7), arrow([2, 7], [3, 5])] },
            { from: 9, ov: [ring(8, 8), arrow([8, 8], [5.4, 8])], art: 'vermeer_balance' },
            { from: 11, ov: [{ t: 'band', x0: 5, x1: 5, y0: 0, y1: 8 }, ring(5, 8), ring(5, 4, true)] },
          ] },
        body: [
          ['p', 'Trong Trung pháo đối Bình phong mã, nước thứ ba phổ biến nhất là Xe 1 bình 2. Ngoài ra còn cách tiến binh trước: Binh 3 tiến 1 hoặc Binh 7 tiến 1. Khi đó Đen có thể Pháo 8 bình 9 mở đường cho xe, và Đỏ không còn ra trực xe được nữa.'],
          ['moves'],
          ['key', 'Thất lộ mã có thể gói trong bốn chữ: công thủ kiêm bị. Nó không ra tay giành ưu ngay như cấp tiến trung binh, nhưng vẫn bảo lưu khả năng tấn công trung lộ.'],
          ['p', 'Với hoành xe, lộ quan trọng nhất là lộ trong: lộ 4 và lộ 6. Đó là nói trên lý thuyết, còn phải xem tình hình cụ thể. Ở đây Xe 1 bình 4 trước hết là để ngăn mã 7 tiến 6 của Đen.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (0:17–2:29).'],
          ['artslot'],
        ] },

      { nav: 'Xe đứng ở đâu', title: 'Lộ 4 hay lộ 6, và tiến tới đâu?',
        board: { type: 'chips', art: 'middelharnis', items: [
          { name: 'Xe 1 bình 6', pre: P10, moves: [[8, 8, 3, 8, 'Xe 1 bình 6.'], [6, 2, 5, 4, 'Mã 7 tiến 6.']], ov: [ring(5, 4), arrow([7, 2], [6.4, 2], true), { t: 'band', x0: 6, x1: 8, y0: 5, y1: 9, warn: true }],
            say: '<em>Xe 1 bình 6</em> từng được dùng nhưng hiệu quả không lý tưởng. Xe sang tăng sức cho cánh trái, song uy hiếp chưa rõ; Đen mã 7 tiến 6, sau đó pháo 8 bình 7 đánh vào cánh phải yếu của Đỏ. Lợi bất cập hại.' },
          { name: 'Xe 4 tiến 3', pre: P12, moves: [[5, 8, 5, 5, 'Xe 4 tiến 3: tuần hà.']], ov: [{ t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }, ring(5, 5)],
            say: '<em>Xe 4 tiến 3</em>: đứng tuần hà. Đây là vị trí công thủ kiêm bị (xem phần 5).' },
          { name: 'Xe 4 tiến 5', pre: P12, moves: [[5, 8, 5, 3, 'Xe 4 tiến 5: lên hàng tốt.']], ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(5, 3)],
            say: '<em>Xe 4 tiến 5</em>: lên hàng tốt của Đen. Lúc này đi như vậy không thích hợp (xem phần 7).' },
          { name: 'Xe 4 tiến 7', pre: P12, moves: [[5, 8, 5, 1, 'Xe 4 tiến 7.']], ov: [ring(5, 1)],
            say: '<em>Xe 4 tiến 7</em>: có cơ hội thì cũng là một khả năng, nhưng bây giờ mục tiêu không rõ ràng.' },
          { name: 'Chưa động xe', pre: P12, moves: [[1, 7, 0, 7, 'Pháo 8 bình 9.']], ov: [ring(0, 7), arrow([0, 9], [1, 9]), ring(5, 8)],
            say: '<em>Thực tế Đỏ thường chưa động xe này.</em> Phải giữ cân bằng hai cánh: Pháo 8 bình 9 mở đường, rồi Xe 9 bình 8 ra, thành thế tiến công tổng thể. Sau đó xe lộ 4 mới tuỳ tình hình mà định vị.' },
        ] },
        body: [
          ['p', 'Lý thuyết khai cuộc hiện đại chú trọng sự cân bằng hơn, nên đa số kỳ thủ chọn Xe 1 bình 4. Ngoài việc hạn chế mã 7 tiến 6, giá trị của nước này còn tuỳ vào chỗ xe sẽ đứng về sau. Giả sử Đen bổ sĩ.'],
          ['hint', 'Bấm từng vị trí của xe.'],
          ['chips'],
          ['say'],
          ['artslot'],
          ['src', 'Các vị trí được bày lần lượt trên bàn cờ trong video (2:29–4:04, 15:33–16:00).'],
        ] },

      { nav: 'Chiếm hàng binh', title: 'Xe 4 tiến 2: lên hàng binh bắt pháo',
        board: { type: 'line', pre: P12, moves: DEV.concat([
            [7, 2, 8, 2, 'Pháo 8 bình 9 mở đường cho xe, không có gì để chê.'],
            [5, 8, 5, 6, 'Xe 4 tiến 2: nước tiên, bắt pháo. Binh đầu đã lên nên hàng binh thông.'],
            [1, 6, 1, 8, 'Pháo tiến ép vào. Cách kia là thoái về; khi đó Đỏ lên xe đuổi theo.'],
            [3, 9, 4, 8, 'Đỏ phải bổ sĩ, sau này Mã 7 tiến 6.'],
            [7, 0, 7, 6, 'Xe 8 tiến 6: nước làm Đỏ hơi đau đầu. Tiếp theo Đen có tốt 7 tiến 1 qua sông.'],
          ]), startCap: 'Thế sau khi Đen bổ sĩ. Đỏ chưa động xe lộ 4.',
          stages: [
            { from: 2, ov: [arrow([1, 6], [5.6, 6], true), ring(6, 6, true)] },
            { from: 3, ov: [ring(4, 5)] },
            { from: 7, ov: [{ t: 'band', x0: 0, x1: 8, y0: 6, y1: 6 }, arrow([5, 6], [1.6, 6]), ring(1, 6, true)] },
            { from: 10, ov: [ring(7, 6, true), arrow([6, 4], [6, 5.6], true), ring(6, 6, true)] },
          ] },
        body: [
          ['p', 'Đỏ có hai cách đáp Pháo 2 tiến 4: để Đen đánh sang rồi bay tượng, hoặc Binh 5 tiến 1 không cho đánh. Cách sau phổ biến hơn.'],
          ['moves'],
          ['key', 'Ngoài tiến 3, tiến 5, tiến 7, xe lộ 4 còn một điểm nữa: sau khi binh đầu đã lên thì Xe 4 tiến 2, đứng trên hàng binh của mình.'],
          ['p', 'Xe trên hàng binh chắc chắn là vị trí không tồi. Nhưng cách đi này ít gặp ở giải đấu, vì có một ẩn hoạ nhỏ: sau khi Đỏ bổ sĩ, Đen có Xe 8 tiến 6. Đỏ dường như tự chuốc thêm phiền.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (4:04–5:49).'],
        ] },

      { nav: 'Binh 9 tiến 1', title: 'Một nước binh biên đúng lúc',
        board: { type: 'chips', items: [
          { name: 'Đen: xe 8 tiến 6', pre: P18, moves: [[0, 6, 0, 5, 'Binh 9 tiến 1.'], [7, 0, 7, 6, 'Xe 8 tiến 6.'], [0, 7, 0, 6, 'Pháo 9 tiến 1.']],
            ov: [arrow([0, 6], [5.6, 6]), ring(1, 6), ring(6, 6)],
            say: '<em>Binh 9 tiến 1.</em> Bình thường khai cuộc không nên tiến binh biên vì hiệu suất thấp. Nhưng ở đây nó tận dụng được hình trận: Đen xe 8 tiến 6 thì Pháo 9 tiến 1, mượn pháo Đen ở lộ 2 làm ngòi để giữ binh lộ 3. Giữ bằng pháo tốt hơn giữ bằng xe, và lúc nào Đỏ cũng có nước tiên Binh 3 tiến 1.' },
          { name: 'Đen: mã 7 tiến 8', pre: P18, moves: [[0, 6, 0, 5, 'Binh 9 tiến 1.'], [6, 2, 7, 4, 'Mã 7 tiến 8.'], [5, 8, 5, 6, 'Xe 4 tiến 2.'], [1, 6, 1, 8, 'Pháo tiến ép vào.'], [3, 9, 4, 8, 'Đỏ bổ sĩ.']],
            ov: [ring(5, 6), ring(7, 4)],
            say: '<em>Đỏ đổi nước Binh 9 tiến 1 lấy nước mã 7 tiến 8 của Đen.</em> Khác biệt tinh vi: mã đã lên lộ 8 thì Đen không còn xe 8 tiến 6 được nữa. Xe Đỏ đứng trên hàng binh giờ khá tốt.' },
          { name: 'Đen đánh binh', pre: P18, moves: [[0, 6, 0, 5, 'Binh 9 tiến 1.'], [6, 2, 7, 4, 'Mã 7 tiến 8.'], [5, 8, 5, 6, 'Xe 4 tiến 2.'], [1, 6, 6, 6, 'Pháo đánh binh.'], [1, 9, 1, 0, 'Xe ăn xe.'], [2, 2, 1, 0, 'Mã ăn lại.']],
            ov: [{ t: 'band', x0: 0, x1: 2, y0: 0, y1: 4, warn: true }, arrow([0, 7], [0, 3.6])],
            say: '<em>Đen rõ ràng không thể đánh binh.</em> Đỏ đổi xe, cánh phải của Đen quá trống. Sau này Pháo 9 tiến 4 phóng ra, cánh ấy rất dễ có vấn đề.' },
        ] },
        body: [
          ['p', 'Vì ẩn hoạ Xe 8 tiến 6, khi Đen đi Pháo 8 bình 9 các kỳ thủ thích một lựa chọn khác hơn: chưa lên xe vội mà đi Binh 9 tiến 1.'],
          ['hint', 'Bấm từng cách đáp của Đen.'],
          ['chips'],
          ['say'],
          ['key', 'Cùng là xe lên hàng binh, nhưng thêm một nước chuẩn bị thì ẩn hoạ biến mất. Thứ tự nước đi quyết định chỗ đứng của xe tốt hay xấu.'],
          ['src', 'Video 5:49–7:14.'],
        ] },

      { nav: 'Tuần hà', title: 'Xe 4 tiến 3 và ý đồ Pháo 5 thoái 1',
        board: { type: 'line', pre: P17, moves: SP, startCap: 'Thế sau khi hai bên ra xe. Thay vì Pháo 8 bình 9, Đen đi Pháo 8 tiến 4.',
          stages: [
            { from: 1, ov: [ring(7, 6), ring(1, 6)] },
            { from: 2, ov: [{ t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }, ring(5, 5), arrow([6, 6], [6, 5.4])] },
            { from: 3, ov: [ring(7, 4), arrow([7, 4], [6.2, 5.6], true)] },
            { from: 4, ov: [ring(4, 8), arrow([4, 8], [6.6, 8]), { t: 'band', x0: 7, x1: 7, y0: 0, y1: 8, warn: true }] },
          ] },
        body: [
          ['p', 'Để tránh Xe 4 tiến 2 bắt pháo, Đen còn cách Pháo 8 tiến 4, thành song pháo quá hà.'],
          ['moves'],
          ['p', 'Vì sao Đen đi mã 7 tiến 8? Hai cánh Đen tạm cân, nhưng cánh phải đã bay tượng nên khá trống, không nên động. Cánh trái thì pháo đã qua sông, xe chưa có điểm tốt, chỉ còn nước mã này. Nó doạ bắt binh ngay, và Đen không ngại lặp lại nước vì đang phong toả xe Đỏ.'],
          ['key', 'Binh 3 tiến 1 chỉ là mục đích thứ nhất của Xe 4 tiến 3. Ý đồ thực sự là Pháo 5 thoái 1: pháo lộ 8 của Đen đang bị hai binh Đỏ cản đường, mã và xe Đen cũng cùng ở lộ 8. Để Đỏ Pháo 5 bình 2 ghìm được là Đen không xong.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (7:21–9:04).'],
        ] },

      { nav: 'Đóng cửa đánh chó', title: 'Đen đáp Pháo 5 thoái 1 thế nào?',
        board: { type: 'chips', art: 'foxhunt', items: [
          { name: 'Mã ăn binh', pre: P21, moves: [[7, 4, 6, 6, 'Mã ăn binh lộ 3.'], [4, 8, 7, 8, 'Pháo 5 bình 2 đánh xe.'], [7, 0, 8, 0, 'Xe chỉ có thể tránh vào trong; pháo không còn chỗ đi.'], [5, 5, 7, 5, 'Xe 4 bình 2: đóng cửa.']],
            ov: [ring(7, 6, true), ring(7, 5), ring(7, 8), arrow([7, 8], [6.4, 8])],
            say: '<em>Mã ăn binh</em> thì Đỏ Pháo 5 bình 2 rất thoải mái. Xe Đen tránh đi, Xe 4 bình 2 thành thế quan môn đả cẩu: pháo Đen bị nhốt. Nước sau Pháo 2 bình 3 đánh mã, Đen mất quân.' },
          { name: 'Tốt 7 tiến 1', pre: P21, moves: [[6, 4, 6, 5, 'Tốt 7 tiến 1 thí tốt.'], [5, 5, 6, 5, 'Xe ăn tốt.'], [7, 6, 7, 7, 'Pháo 8 tiến 1 đánh mã.'], [4, 8, 7, 8, 'Pháo 5 bình 2 ghìm.'], [7, 4, 8, 6, 'Mã ăn binh biên, bắt xe.'], [7, 8, 7, 0, 'Pháo đánh xe.'], [8, 6, 6, 5, 'Mã ăn xe.'], [6, 6, 6, 5, 'Binh ăn mã.'], [7, 7, 2, 7, 'Pháo ăn mã.'], [7, 0, 7, 2, 'Pháo 2 thoái 2: giành một nước tiên.']],
            ov: [ring(7, 2), arrow([7, 2], [2.6, 2])],
            say: '<em>Tốt 7 tiến 1</em> đã gặp trong thực chiến. Thí tốt là để mã ăn được binh biên mà bắt xe. Sau một loạt đổi quân, Đỏ có Pháo 2 thoái 2 giành tiên. Tổng thể Đỏ vẫn ưu, Đen không thật hài lòng.' },
          { name: 'Pháo 8 tiến 2', pre: P21, moves: [[7, 6, 7, 8, 'Pháo 8 tiến 2.'], [6, 7, 4, 6, 'Mã 3 tiến 5 nhảy ra.']],
            ov: [ring(4, 6), arrow([4, 6], [4, 3.6])],
            say: '<em>Pháo 8 tiến 2</em> là nước thầy Triệu đề nghị cho Đen. Nhưng pháo xuống thì kéo theo ẩn hoạ: Đỏ Mã 3 tiến 5 nhảy ra, nước sau đánh trung lộ. Thất lộ mã khi có cơ hội tấn công cũng không hề nương tay.' },
        ] },
        body: [
          ['p', 'Một khi bị ghìm ở lộ 8 thì Đen lập tức khó khăn. Vậy sau Pháo 5 thoái 1, Đen làm gì?'],
          ['hint', 'Bấm từng cách đáp của Đen.'],
          ['chips'],
          ['say'],
          ['key', 'Xe 4 tiến 3 tuần hà là một vị trí công thủ kiêm bị: giữ được binh, đổi được tốt, lại sẵn sàng bình sang đóng cửa.'],
          ['src', 'Video 9:04–10:41. Nhánh Tốt 7 tiến 1 dựng theo toạ độ nhận dạng và lời giảng.'],
          ['artslot'],
        ] },

      { nav: 'Xe 4 tiến 5', title: 'Vì sao chưa nên lên hàng tốt?',
        board: { type: 'chips', items: [
          { name: 'Thế trong bài', pre: P12, moves: [[5, 8, 5, 3, 'Xe 4 tiến 5.']], ov: [ring(5, 3), { t: 'band', x0: 5, x1: 8, y0: 0, y1: 3, warn: true }],
            say: '<em>Xe 4 tiến 5</em> trong thế Hoành xe thất lộ mã. Hãy nhớ hình này rồi bấm sang mục bên cạnh.' },
          { name: 'So với quá hà xa', fen: FEN_QH, moves: [[7, 3, 5, 3, 'Xe 2 bình 4.']], ov: [ring(5, 3), arrow([7, 3], [5.4, 3])],
            say: '<em>Cùng một thế cờ.</em> Từ Trung pháo quá hà xa, nếu Đỏ đi Xe 2 bình 4 thì ra đúng hình vừa rồi. Mà ở thế quá hà xa, Đỏ không có lý do gì để đưa xe tới đó. Vậy Xe 4 tiến 5 lúc này là không hợp lý.' },
          { name: 'Khí mã cục', fen: FEN_QH, moves: [[7, 3, 6, 3, 'Xe 2 bình 3 ép mã.'], [1, 2, 1, 6, 'Pháo 2 tiến 4.'], [4, 6, 4, 5, 'Binh 5 tiến 1.'], [0, 0, 3, 0, 'Xe 1 bình 4: Đen bỏ mã.']], ov: [ring(6, 3), ring(6, 2, true), ring(3, 0)],
            say: '<em>Nước đúng ở thế quá hà xa</em> là Xe 2 bình 3, dẫn tới khí mã cục kinh điển: Đen pháo 2 tiến 4, Đỏ tiến binh đầu, Đen xe 1 bình 4 thí mã.' },
        ] },
        body: [
          ['p', 'Xe 4 tiến 7 thì mục tiêu không rõ. Còn Xe 4 tiến 5? Chỉ cần một phép so sánh là thấy.'],
          ['hint', 'Bấm lần lượt ba mục.'],
          ['chips'],
          ['say'],
          ['key', 'Khi tốt đầu của Đen chưa bị dựng lên, Xe 4 tiến 5 chỉ để đánh lộ 7. Nhưng cánh trái Đen đang mạnh vì sĩ, tượng đều không ở bên đó.'],
          ['p', 'Vậy khi nào Xe 4 tiến 5 hợp hơn? Khi đã có thế công ở trung lộ: binh đầu tiến qua, tốt đầu Đen bị dựng lên, rồi xe phối hợp với bàn đầu mã đánh sang cánh phải của Đen. Đó là tình huống lý tưởng; trong giải đấu, Xe 4 tiến 5 rất ít gặp.'],
          ['src', 'Video 10:41–13:25. Thế quá hà xa được bày nhanh trên bàn cờ để so sánh.'],
        ] },

      { nav: 'Song pháo sớm', title: 'Đen đi Pháo 2 tiến 4 trước khi bổ sĩ',
        board: { type: 'chips', items: [
          { name: 'Pháo 8 bình 9', pre: P11, moves: [[1, 2, 1, 6, 'Pháo 2 tiến 4 đi trước.'], [4, 6, 4, 5, 'Binh 5 tiến 1, không cho đánh binh.'], [7, 2, 7, 6, 'Pháo 8 tiến 4: sớm thành song pháo quá hà.'], [1, 7, 0, 7, 'Pháo 8 bình 9.'], [0, 0, 1, 0, 'Đen ra xe.'], [0, 9, 1, 9, 'Đỏ ra xe.'], [7, 0, 7, 1, 'Xe 8 tiến 1.']],
            ov: [ring(7, 1), arrow([7, 1], [1.6, 1])],
            say: '<em>Đen không nhất thiết bổ sĩ</em>, vì bổ sĩ là quay về biến Xe 4 tiến 3 ở phần 5. Nước tốt hơn có thể là Xe 8 tiến 1. Ra trực xe rồi lại nâng thành hoành xe vốn thiệt tiên, phải rất cẩn thận khi dùng. Nhưng nhìn đại cục, điều quan trọng hơn là đưa xe này sang lộ 2 để tăng phản công: lợi ích cục bộ phục tùng lợi ích toàn cục.' },
          { name: 'Binh 5 xông tiếp', pre: P11, moves: [[1, 2, 1, 6, 'Pháo 2 tiến 4.'], [4, 6, 4, 5, 'Binh 5 tiến 1.'], [7, 2, 7, 6, 'Pháo 8 tiến 4.'], [4, 5, 4, 4, 'Binh đầu xông mạnh.'], [4, 3, 4, 4, 'Tốt ăn binh.'], [5, 8, 5, 2, 'Xe 4 tiến 6 bắt mã.'], [6, 2, 7, 4, 'Mã nhảy đi.'], [4, 7, 4, 2, 'Pháo đánh tượng giữa.']],
            ov: [ring(4, 2), ring(5, 2), arrow([4, 7], [4, 2.5])],
            say: '<em>Không đi Pháo 8 bình 9</em>, thực chiến còn có cách xông thẳng: binh đầu tiến, Xe 4 tiến 6 bắt mã, rồi pháo đánh tượng giữa, mở thế công. Biến này bên nào hơn, thầy Triệu nói chính mình cũng chưa nói rõ được, vì rất phức tạp.' },
        ] },
        body: [
          ['p', 'Còn một thứ tự khác: sau Xe 1 bình 4, Đen đi ngay Pháo 2 tiến 4. Đỏ Binh 5 tiến 1; binh đã lên thì Đỏ có Xe 4 tiến 2 bắt pháo, nên Đen tính luôn Pháo 8 tiến 4.'],
          ['hint', 'Bấm hai cách Đỏ đi tiếp.'],
          ['chips'],
          ['say'],
          ['h', 'Tổng kết'],
          ['list', [
            'Sau Xe 1 bình 4, vị trí lý tưởng nhất của xe là <b>tiến 3 tuần hà</b>; sau khi Binh 5 tiến 1 thì <b>chiếm hàng binh</b> cũng không tồi.',
            '<b>Tiến 5, tiến 6, tiến 7</b>: Đen đã bay tượng 3, sau này bổ sĩ thì cánh ấy khá vững. Tấn công vào đó thường không sáng suốt.',
            'Dù có nhiều lựa chọn, sau khi chiếm lộ trong Đỏ thường <b>chưa động xe này</b> mà mở pháo biên, ra xe trái, vì khai cuộc còn phải hợp nguyên tắc cân bằng hai cánh.',
          ]],
          ['src', 'Video 13:25–16:00.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm sau bài giảng',
        openq: [
          'Sau Pháo 2 tiến 4, Đỏ để Đen đánh binh rồi bay tượng thì thế cờ ra sao? Bài chỉ nói đây là cách thứ nhất.',
          'Khi Đen thoái pháo về thay vì tiến ép vào, xe Đỏ đuổi theo rồi Mã 7 tiến 6. Bên nào dễ chơi hơn?',
          'Biến Binh 5 xông tiếp, Xe 4 tiến 6, pháo đánh tượng giữa: bên nào tốt hơn? Thầy Triệu để ngỏ.',
          'Đen ra trực xe rồi nâng thành hoành xe (Xe 8 tiến 1) thì thiệt tiên. Khi nào cái thiệt ấy đáng chịu?',
        ],
        goals: [
          'Kể được các điểm dừng của hoành xe trên lộ 4 và nói được điểm nào tốt, điểm nào chưa hợp, vì sao.',
          'Hiểu ý đồ Xe 4 tiến 3 rồi Pháo 5 thoái 1, và hình quan môn đả cẩu.',
          'Biết dùng phép so sánh với một thế quen thuộc để đánh giá một nước đi.',
        ],
        mcq: [
          { q: 'Vì sao tiến binh ở nước thứ ba gọi là hoãn xuất xe?', a: ['Vì xe bị ăn mất', 'Vì xe tạm chưa ra, và Đen có thể Pháo 8 bình 9 khiến Đỏ không còn ra trực xe được', 'Vì Đỏ không định ra xe'], ok: 1 },
          { q: 'Xe 1 bình 4 trước hết để làm gì?', a: ['Ngăn mã 7 tiến 6 của Đen', 'Bắt tốt đầu', 'Đổi xe'], ok: 0 },
          { q: 'Sau khi Đen bổ sĩ, Đỏ thường đi gì?', a: ['Xe 4 tiến 7', 'Xe 4 tiến 5', 'Pháo 8 bình 9, chưa động xe lộ 4, để giữ cân bằng hai cánh'], ok: 2 },
          { q: 'Binh 9 tiến 1 bình thường hiệu suất thấp. Ở bài này nó được gì?', a: ['Bắt được mã', 'Đen xe 8 tiến 6 thì Pháo 9 tiến 1, mượn pháo Đen làm ngòi giữ binh lộ 3', 'Mở đường cho tượng'], ok: 1 },
          { q: 'Ý đồ thực sự của Xe 4 tiến 3 là gì?', a: ['Pháo 5 thoái 1 rồi Pháo 5 bình 2 ghìm lộ 8', 'Đổi xe', 'Bắt tượng'], ok: 0 },
          { q: 'Quan môn đả cẩu trong bài là hình nào?', a: ['Mã Đỏ bị kẹt ở biên', 'Hai xe Đỏ nối nhau', 'Pháo Đen qua sông bị hai binh cản, Xe 4 bình 2 đóng cửa lại'], ok: 2 },
          { q: 'Vì sao Xe 4 tiến 5 lúc này không hợp lý?', a: ['Vì phạm luật', 'Vì nó giống hệt thế quá hà xa mà Đỏ đi Xe 2 bình 4, một nước không có lý do; và cánh trái Đen đang mạnh', 'Vì xe bị bắt ngay'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
