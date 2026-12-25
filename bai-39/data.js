// Dữ liệu bài 39: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });
  const band = (x0, x1, y0, y1, warn) => ({ t: 'band', x0, x1, y0, y1, warn });

  const QCP = [7, 7, 3, 7, 'Quá cung pháo: pháo đi qua cung, đứng lệch trung lộ một cột về bên trái.'];

  // Đen vào trung pháo, Đỏ Xe 1 bình 2 (2:44–3:35).
  const A = [
    QCP,
    [7, 2, 4, 2, 'Đen vào trung pháo: cách đáp phổ biến nhất.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [7, 0, 6, 2, 'Đen nhảy mã. Đỏ có hai lựa chọn chính: Xe 1 bình 2 hoặc Tượng 3 tiến 5.'],
    [8, 9, 7, 9, 'Xe ra theo đường trực xe.'],
    [8, 0, 8, 1, 'Đen xuất hoành xe, cũng là điều tất nhiên.'],
    [1, 9, 2, 7, 'Mã trái lên, đứng giữa hai pháo.'],
    [8, 1, 3, 1, 'Xe sang lộ 4.'],
    [2, 6, 2, 5, 'Binh 7 lên.'],
    [1, 0, 2, 2, 'Đen vẫn triển khai song chính mã.'],
    [7, 9, 7, 5, 'Xe lên tuần hà. Đỏ sắp có Mã 7 tiến 6.'],
    [3, 1, 3, 6, 'Ý Đen rất rõ: đánh vào con mã nằm giữa hai pháo.'],
    [3, 7, 5, 7, 'Đỏ chủ động chỉnh hình. Về lý thuyết thiệt một nước, nhưng giải quyết tốt vấn đề của mã lộ 7.'],
  ];
  // Thuận pháo trực xe đối hoành xe đi tới cùng thế cờ (4:25–5:31).
  const B = [
    [7, 7, 4, 7, 'Đỏ vào trung pháo.'],
    [7, 2, 4, 2, 'Đen đi thuận pháo.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [7, 0, 6, 2, 'Đen nhảy mã.'],
    [8, 9, 7, 9, 'Trực xe.'],
    [8, 0, 8, 1, 'Hoành xe.'],
    [1, 9, 2, 7, 'Đỏ nhảy mã.'],
    [1, 0, 2, 2, 'Đen nhảy mã.'],
    [2, 6, 2, 5, 'Tiến thất binh, nước đi bình thường.'],
    [8, 1, 3, 1, 'Xe 9 bình 4.'],
    [7, 9, 7, 5, 'Xe 2 tiến 4 tuần hà. Ở đây Đỏ cũng có thể đi Binh 3 tiến 1.'],
    [3, 1, 3, 6, 'Pháo Đỏ không ở lộ 6 nên chưa có Mã 7 tiến 6; Đen không vội, nhưng Xe 4 tiến 5 vẫn là một biến.'],
    [4, 7, 5, 7, 'Pháo 5 bình 4: đúng hình cờ vừa phân tích ở Quá cung pháo.'],
  ];
  const B2 = B.concat([
    [0, 0, 0, 1, 'Đen nâng nốt hoành xe.'],
    [3, 9, 4, 8, 'Đỏ bổ sĩ.'],
    [4, 3, 4, 4, 'Tốt 5 xông lên. Trung lộ Đỏ không có pháo, phản công ở giữa là lựa chọn tất yếu.'],
  ]);
  // Đỏ Tượng 3 tiến 5, thiếp thân xe (6:09–7:53).
  const C = [
    QCP,
    [7, 2, 4, 2, 'Đen vào trung pháo.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [7, 0, 6, 2, 'Đen nhảy mã.'],
    [6, 9, 4, 7, 'Lên tượng: từ đây Đỏ không còn Pháo 6 bình 4 để quay về các dạng trung pháo nữa.'],
    [8, 0, 7, 0, 'Đen xuất xe.'],
    [5, 9, 4, 8, 'Đỏ bổ sĩ.'],
    [1, 0, 2, 2, 'Đen vẫn nghiêng về song chính mã.'],
    [8, 9, 5, 9, 'Thiếp thân xe: bổ sĩ, lên tượng rồi xe ra ngay lộ sĩ. Đây là một ưu thế của Quá cung pháo.'],
    [2, 3, 2, 4, 'Tốt 3 tiến 1.'],
    [1, 9, 0, 7, 'Mã trái ra biên.'],
    [7, 0, 7, 4, 'Xe lên tuần hà, nước rất bình thường. Giờ Đỏ phải tính chuyện triển khai cánh trái.'],
  ];
  // Đen Mã 8 tiến 7; Đỏ Xe 1 bình 2 bị pháo phong (10:08–10:46).
  const D = [
    QCP,
    [7, 0, 6, 2, 'Mã 8 tiến 7. Ở cờ đỉnh cao hiện nay có lẽ còn gặp nhiều hơn cả biến vào trung pháo.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [8, 0, 7, 0, 'Đen xuất xe bình thường.'],
    [8, 9, 7, 9, 'Với khai cuộc dạng trung pháo, Xe 1 bình 2 là không thể hợp lý hơn.'],
    [7, 2, 7, 6, 'Nhưng ở đây Đen đa số sẽ tiến pháo phong xe.'],
    [6, 6, 6, 5, 'Đỏ đi theo cách thông thường: tiến binh 3.'],
    [7, 6, 6, 6, 'Bình pháo vào ép mã. Đỏ là trung pháo thì Đen không dám đi nước này.'],
  ];
  // Đỏ Binh 7 tiến 1 (12:32–13:45).
  const E = [
    QCP,
    [7, 0, 6, 2, 'Mã 8 tiến 7.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [8, 0, 7, 0, 'Đen xuất xe.'],
    [2, 6, 2, 5, 'Không vội ra xe. Binh 7 tiến 1 và Binh 3 tiến 1 ở đây gặp nhiều hơn.'],
    [6, 3, 6, 4, 'Đen cũng tiến tốt 7.'],
    [1, 9, 2, 7, 'Đỏ nhảy chính mã.'],
    [1, 0, 0, 2, 'Đỏ không phải trung pháo nên Đen nhảy mã biên, không cần quá bận tâm trung lộ.'],
    [2, 9, 4, 7, 'Đỏ củng cố trung lộ một chút.'],
    [0, 0, 0, 1, 'Xe 1 tiến 1: sau này bình 3 để xuất động, hoặc bình 4 rồi tiến 5 đánh mã lộ 7.'],
    [1, 7, 1, 5, 'Pháo 8 tiến 2, nước sau Xe 1 bình 2 ra được. Nếu Đen tiến pháo phong thì Đỏ tiến binh 3.'],
  ];
  // Đỏ Binh 3 tiến 1 (14:19–17:17).
  const F0 = [
    QCP,
    [7, 0, 6, 2, 'Mã 8 tiến 7.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [8, 0, 7, 0, 'Đen xuất xe.'],
    [6, 6, 6, 5, 'Binh 3 tiến 1. Đen có hai cách đáp, gần như giống trong các khai cuộc dạng trung pháo.'],
    [7, 2, 8, 2, 'Bình pháo ra đối công: cách đi chủ đạo hiện nay. Cách kia là Tốt 3 tiến 1.'],
    [1, 9, 2, 7, 'Đỏ nhảy mã.'],
    [2, 3, 2, 4, 'Tốt 3 tiến 1.'],
    [1, 7, 1, 3, 'Pháo lên phong toả.'],
    [6, 0, 4, 2, 'Đen bay tượng. Hình cờ giống khái niệm Ngũ bát pháo, chỉ khác pháo Đỏ đứng ở góc sĩ.'],
    [1, 3, 6, 3, 'Pháo ăn tốt. Lên tượng 7 ở đây cũng khả thi.'],
  ];
  const F = F0.concat([
    [1, 2, 2, 2, 'Đen đổi cách: pháo sang lộ 3, sắp tiến tốt uy hiếp.'],
    [2, 9, 4, 7, 'Đỏ lên tượng.'],
    [1, 0, 0, 2, 'Đen nhảy mã biên.'],
    [0, 9, 1, 9, 'Đỏ xuất xe.'],
    [0, 0, 0, 1, 'Đen xuất hoành xe.'],
    [8, 9, 8, 8, 'Cả bàn cờ Đỏ chỉ còn con xe này chưa ra, vẫn phải xuất động.'],
    [0, 1, 3, 1, 'Xe 1 bình 4, đương nhiên là một nước tiên.'],
    [3, 9, 4, 8, 'Theo lẽ thường Đỏ bổ sĩ: nước đi thuận tự nhiên.'],
  ]);

  const art = {
    sanromano: { file: 'tranh/sanromano.jpg', w: 1280, h: 724, title: 'Trận San Romano', by: 'Paolo Uccello, khoảng 1438–1440',
      comp: 'Kỵ sĩ và rừng giáo dồn dày ở nửa trái tranh rồi tràn sang phải; nửa phải thưa quân hơn hẳn.',
      chess: 'Quá cung pháo cũng lệch như vậy: pháo qua cung, quân lực dồn về cánh trái, cánh phải ít quân hơn.',
      ov: [{ t: 'poly', pts: [[1, 3], [46, 3], [46, 92], [1, 92]] }, { t: 'arrow', a: [40, 45], b: [66, 45] }, { t: 'ring', at: [86, 50], r: 12, warn: true }] },
    leonidas: { file: 'tranh/leonidas.jpg', w: 1280, h: 944, title: 'Leonidas ở Thermopylae', by: 'Jacques-Louis David, 1814',
      comp: 'Nhà vua ngồi yên giữa tranh, giữ con đèo hẹp; quân sĩ chuyển động xung quanh ông.',
      chess: 'Mã lộ 3 của Đỏ cũng là một chốt như thế: ít quân, nhưng hai pháo cùng trông sang nên Đen phải dồn ba quân mới uy hiếp nổi.',
      ov: [{ t: 'ring', at: [51, 57], r: 11 }, { t: 'poly', pts: [[24, 8], [40, 8], [46, 38], [18, 38]] }] },
    eismeer: { file: 'tranh/eismeer.jpg', w: 1280, h: 957, title: 'Biển băng', by: 'Caspar David Friedrich, 1823–1824',
      comp: 'Các tảng băng chồng lên nhau thành một khối nhọn; bên phải, một con tàu bị băng kẹp nghiêng, không nhúc nhích được.',
      chess: 'Mặt trái của cánh mạnh là ùn tắc: hai pháo chồng lên nhau, và xe trái của Đỏ kẹt lại như con tàu kia.',
      ov: [{ t: 'poly', pts: [[26, 56], [38, 14], [53, 26], [72, 56]] }, { t: 'ring', at: [82, 47], r: 6, warn: true }] },
  };

  g.LESSON = {
    no: 39,
    title: 'Quá cung pháo: cánh trái mạnh, cánh phải yếu',
    lede: 'Trung pháo lệch sang trái một cột: cánh trái mạnh nhưng dễ ùn tắc, cánh phải yếu nhưng không yếu như ta tưởng.',
    source: 'Bài 39 – Quá cung pháo: cánh trái mạnh, cánh phải yếu',
    art,
    sections: [
      { nav: 'Quá cung pháo', title: 'Lệch trung lộ một cột',
        board: { type: 'chips', art: 'sanromano', items: [
          { name: 'Pháo 8 bình 5', moves: A.slice(0, 2), ov: [ring(3, 7), arrow([4, 2], [4, 5.4])],
            say: '<em>Vào trung pháo.</em> Biến phổ biến nhất, sẽ xem ở các phần 2 đến 4.' },
          { name: 'Mã 8 tiến 7', moves: D.slice(0, 2), ov: [ring(3, 7), ring(6, 2)],
            say: '<em>Nhảy mã.</em> Ở cờ đỉnh cao hiện nay có lẽ còn xuất hiện nhiều hơn cả biến vào trung pháo. Xem ở các phần 5 đến 8.' },
          { name: 'Tốt 7 tiến 1', moves: [QCP, [6, 3, 6, 4, 'Đen tiến tốt 7.']], ov: [ring(3, 7), ring(6, 4)],
            say: '<em>Tiến tốt 7.</em> Cách thứ ba trong ba biến chủ đạo nhất để đối phó với Quá cung pháo hiện nay.' },
          { name: 'Xe 9 tiến 1', moves: [QCP, [8, 0, 8, 1, 'Đen nâng hoành xe ngay.']], ov: [ring(3, 7), ring(8, 1)],
            say: '<em>Hoành xe sớm.</em> Khá hiếm gặp nhưng không phải không đi được. Lên tượng 3, tượng 7, nhảy mã 2 hay tiến tốt 3 cũng vậy: đi được, chỉ là ít nhiều chưa hoàn thiện bằng các biến chủ đạo.' },
        ] },
        body: [
          ['p', 'Ngoài Sĩ giác pháo, Quá cung pháo là thế trận không thể không nhắc đến. Nó được dùng rất rộng: khi đối phương lên tượng, Quá cung pháo là một cách đánh chủ đạo; trong nhiều thế cờ tán thủ nó cũng giữ vai trò quan trọng.'],
          ['p', 'Nhìn trực quan, pháo đứng lệch trung lộ một cột về bên trái. Quân lực bên trái vì thế nhiều hơn, bên phải ít hơn.'],
          ['key', 'Quá cung pháo tạo ra cục diện cánh trái mạnh, cánh phải yếu.'],
          ['h', 'Đen đáp thế nào?'],
          ['hint', 'Bấm từng cách đáp của Đen.'],
          ['chips'],
          ['say'],
          ['p', 'Sức ép của Quá cung pháo không quá mạnh, nên về lý thuyết Đen đi thế nào cũng không có vấn đề lớn. Bài này không thể đi hết các biến; điểm đột phá được chọn là <em>chỉ một cột lệch đó</em>: Quá cung pháo khác trung pháo ở đâu?'],
          ['src', 'Video 0:00–2:44.'],
          ['artslot'],
        ] },

      { nav: 'Xe 1 bình 2', title: 'Đen vào trung pháo, Đỏ ra trực xe: quy về Thuận pháo',
        board: { type: 'chips', items: [
          { name: 'Từ Quá cung pháo', moves: A, ov: [arrow([3, 7], [5, 7]), ring(2, 7), ring(3, 6, true)],
            say: '<em>Đường thứ nhất.</em> Đen xuất hoành xe sang lộ 4 rồi Xe 4 tiến 5, đánh vào con mã nằm giữa hai pháo. Đỏ chủ động chỉnh hình bằng Pháo 6 bình 4.' },
          { name: 'Từ Thuận pháo', moves: B, ov: [arrow([4, 7], [5, 7]), ring(2, 7), ring(3, 6, true)],
            say: '<em>Đường thứ hai.</em> Trung pháo đối Thuận pháo, trực xe đối hoành xe. Sau Xe 4 tiến 5, Đỏ đi Pháo 5 bình 4: đúng hình cờ bên kia.' },
          { name: 'Hướng phát triển', moves: B2, ov: [arrow([4, 4], [4, 5.6]), ring(2, 5), ring(2, 2, true)],
            say: '<em>Đi tiếp.</em> Đen nâng nốt hoành xe, Đỏ bổ sĩ. Đen có thể Xe 1 bình 6, hoặc tiến thẳng tốt 5 như trên bàn.' },
        ] },
        body: [
          ['p', 'Sau Pháo 8 bình 5, hai bên nhảy mã. Đỏ có hai lựa chọn chính: <em>Xe 1 bình 2</em> và <em>Tượng 3 tiến 5</em>. Khác biệt nằm ở chỗ con xe phải sẽ xuất động theo đường nào. Xem Xe 1 bình 2 trước.'],
          ['hint', 'Bấm từng mục; dòng dưới bàn cờ ghi đủ chuỗi nước đi.'],
          ['chips'],
          ['say'],
          ['p', 'Nhiều người sẽ thấy Pháo 6 bình 4 hơi thiệt nước. Về lý thuyết đúng là thiệt một nước, nhưng trên thực tế chấp nhận được.'],
          ['key', 'Pháo 6 bình 4 giải quyết khá tốt vấn đề của mã lộ 7. Và một khi pháo đã bình sang, thế cờ quy về cùng một dạng với Thuận pháo.'],
          ['p', 'Trong Thuận pháo, sau Xe 2 tiến 4 của Đỏ, Đen có thể thong thả nâng Xe 1 tiến 1: pháo Đỏ không ở lộ 6 nên chưa có nước tiên Mã 7 tiến 6. Nhưng Đen cũng có biến Xe 4 tiến 5, và khi đó Pháo 5 bình 4 đưa ván cờ về hình cờ cũ. Vì thế bài này liên tục so sánh Quá cung pháo với trung pháo.'],
          ['h', 'Hai bên sẽ làm gì'],
          ['list', [
            '<b>Đen:</b> song chính mã. Binh 7 của Đỏ đang khống chế mã, nên mã lộ 3 phải tìm hướng phát triển. Trung lộ Đỏ lại không có pháo, vì vậy phản công ở trung lộ là lựa chọn tất yếu.',
            '<b>Đỏ:</b> củng cố sĩ tượng, tìm cách đổi xe. Trung lộ của Đỏ cũng tương đối vững.',
          ]],
          ['p', 'Cuối cùng thành thế nào còn tuỳ vào sự phát huy của mỗi người. Biến Xe 1 bình 2 thật ra có rất nhiều; ở đây chỉ nêu một cách đi phổ biến nhất.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (2:44–6:09).'],
        ] },

      { nav: 'Tượng 3 tiến 5', title: 'Thiếp thân xe và con mã lộ 3',
        board: { type: 'line', moves: C, startCap: 'Thế xuất phát. Bốn nước đầu giống phần 2; khác biệt từ nước thứ 3 của Đỏ.',
          stages: [
            { from: 0, ov: [] },
            { from: 5, ov: [ring(4, 7)] },
            { from: 9, ov: [arrow([5.4, 9], [5.4, 4.6]), ring(6, 7), arrow([3, 7], [5.6, 7]), band(0, 3, 5, 9)], art: 'leonidas' },
            { from: 10, ov: [ring(6, 7)] },
            { from: 12, ov: [band(0, 3, 6, 9, true), ring(0, 9, true)] },
          ] },
        body: [
          ['p', 'Tượng 3 tiến 5 là hình cờ mang tính biểu tượng của Quá cung pháo. Đi nước này nghĩa là Đỏ không thể Pháo 6 bình 4 để quay về các dạng trung pháo nữa.'],
          ['moves'],
          ['p', 'Xe 1 bình 4 là <em>thiếp thân xe</em>: từ trung lộ bổ sĩ, lên tượng, rồi xe ra chiếm thẳng lộ sĩ. Cách ra xe này rất lợi hại, như đã nói ở các bài về thiếp thân xe.'],
          ['key', 'Nói cánh trái mạnh, cánh phải yếu, nhưng cánh phải thực ra không hề yếu: hai pháo của Đỏ đều ở bên trái và cùng trông sang giữ mã lộ 3.'],
          ['p', 'Muốn đánh được con mã này, Đen ít nhất phải huy động ba quân. Dùng xe áp chế thì vô dụng, dùng pháo sang bắn cũng không bắt được. Trong thực chiến điều đó gần như không xảy ra, nên mã lộ 3 cực kỳ vững.'],
          ['zone', { q: 'Sau Xe 1 bình 4 (nước thứ 5 của Đỏ), hai pháo của Đỏ đứng ở vùng nào của bàn cờ?', answer: 'trái', ok: 'Đúng. Cả hai pháo ở bên trái, nhưng lại là chỗ dựa cho con mã bên phải.', no: 'Chưa đúng. Tìm hai quân pháo Đỏ trên hàng pháo.' }],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (6:09–8:05).'],
          ['artslot'],
        ] },

      { nav: 'Ùn tắc', title: 'Mặt trái của cánh mạnh',
        board: { type: 'chips', art: 'eismeer', items: [
          { name: 'Pháo 8 bình 7', pre: C, moves: [
              [1, 7, 2, 7, 'Pháo sang lộ 7.'],
              [2, 2, 1, 4, 'Mã 3 tiến 2. Hai pháo Đỏ chồng lên nhau.'],
            ], ov: [ring(2, 7, true), ring(3, 7, true), ring(0, 9, true)],
            say: '<em>Hai pháo chồng nhau.</em> Sau Mã 3 tiến 2 của Đen, xe trái của Đỏ không có con đường nào tốt để đi. Khá khó xử.' },
          { name: 'Xe 9 tiến 1', pre: C, moves: [
              [0, 9, 0, 8, 'Xe 9 tiến 1, định bình 7 đánh sang.'],
              [1, 2, 0, 2, 'Pháo 2 bình 1.'],
              [0, 8, 2, 8, 'Xe 9 bình 7.'],
              [0, 0, 1, 0, 'Xe 1 bình 2 bắt pháo.'],
            ], ov: [arrow([1, 0], [1, 6.4], true), ring(1, 7, true), ring(3, 7)],
            say: '<em>Pháo hết chỗ đứng.</em> Góc sĩ đã có một pháo rồi, nên pháo lộ 8 chỉ còn Pháo 8 bình 7, lại chặn mất đường của xe. Cũng kỳ quặc.' },
          { name: 'Pháo 8 tiến 4', pre: C, moves: [
              [1, 7, 1, 3, 'Thủ pháp chính xác: pháo ấn lên.'],
              [2, 2, 1, 4, 'Đen dùng ngoại mã phong xe, vẫn phải phong toả.'],
              [1, 3, 6, 3, 'Pháo ăn tốt.'],
              [6, 0, 8, 2, 'Đen bay tượng.'],
              [6, 6, 6, 5, 'Binh 3 tiến 1, nếu không sẽ bị Xe 8 bình 7 bắt, rất vô vị.'],
            ], ov: [ring(6, 3), ring(6, 5), ring(0, 9, true)],
            say: '<em>Cách đúng.</em> Sau vài nước điều quân, thế cờ lại về một hình trận thông thường. Xe trái của Đỏ tạm thời bị phong, nhưng chấp nhận được: Đỏ đã giành chút tiên thủ, hình trận đẹp. Sau này có thể Xe 9 tiến 1 để xuất động, hoặc Xe 4 tiến 4 sang yểm trợ.' },
        ] },
        body: [
          ['p', 'Tiếp từ thế cuối phần 3: Đen vừa đi Xe 8 tiến 4. Đỏ phải tính chuyện triển khai quân ở cánh trái.'],
          ['key', 'Mặt trái của sự mạnh chính là ùn tắc. Quân lực dồn về một bên, điều động không khéo thì kẹt lại ở đó và hiệu suất giảm đi.'],
          ['hint', 'Bấm từng phương án của Đỏ để xem thế cờ sau đó.'],
          ['chips'],
          ['say'],
          ['p', 'Hai bên đều có thể hài lòng với hình cờ ở phương án thứ ba. Điều rút ra: ở cánh mạnh phải lo xuất quân sao cho đừng ùn tắc; còn cánh phải không yếu như ta tưởng, vẫn rất vững.'],
          ['src', 'Video 8:05–10:06. Ba phương án đều do giảng viên đi trên bàn.'],
          ['artslot'],
        ] },

      { nav: 'Xe bị phong', title: 'Đen Mã 8 tiến 7: không có trung pháo thì khác gì',
        board: { type: 'chips', items: [
          { name: 'Pháo ép mã', moves: D, ov: [ring(6, 6, true), ring(6, 7), ring(7, 9), arrow([6, 6], [6, 8.6], true)],
            say: '<em>Khác biệt lớn nhất so với trung pháo.</em> Đỏ ra Xe 1 bình 2, Đen tiến pháo phong lại rồi bình vào ép mã. Nếu Đỏ là trung pháo, Đen không thể đi thế: sẽ bị đánh vào tốt trung lộ thành pháo trống.' },
          { name: 'Đổi xe, mất tượng', pre: D, moves: [
              [7, 9, 7, 0, 'Đỏ đổi xe.'],
              [6, 6, 6, 9, 'Pháo ăn tượng, chiếu.'],
              [5, 9, 4, 8, 'Đỏ bổ sĩ.'],
              [6, 2, 7, 0, 'Mã ăn lại xe.'],
            ], ov: [band(5, 8, 6, 9, true), ring(6, 9, true)],
            say: '<em>Đỏ không dám thí tượng.</em> Cục diện cánh trái mạnh, cánh phải yếu về cơ bản là có thật. Đổi xe xong lại mất một tượng, cánh phải càng yếu hơn. Thế cờ này không dễ đi.' },
          { name: 'Mã 8 tiến 7', pre: D, moves: [
              [1, 9, 2, 7, 'Đỏ không đổi quân, nhảy mã.'],
              [7, 0, 7, 9, 'Đen ăn xe. Bay tượng cũng là một cách.'],
              [6, 7, 7, 9, 'Mã ăn lại.'],
              [2, 3, 2, 4, 'Tốt 3 tiến 1 để khống chế mã.'],
            ], ov: [ring(2, 4), ring(2, 7)],
            say: '<em>Không đổi quân.</em> Một cách đi khá bình thường: Đen đổi xe rồi tiến tốt 3 khống chế mã.' },
          { name: 'Lưỡng đầu xà', pre: D, moves: [
              [2, 6, 2, 5, 'Không muốn bị khống chế, Đỏ tiến trước binh 7: thành lưỡng đầu xà.'],
              [1, 2, 4, 2, 'Pháo 2 bình 5: doạ đổi xe rồi đánh tốt giữa thành pháo trống.'],
              [1, 9, 2, 7, 'Đỏ cứ nhảy mã, chịu pháo trống.'],
              [7, 0, 7, 9, 'Đen ăn xe.'],
              [6, 7, 7, 9, 'Mã thoái ăn lại.'],
              [4, 2, 4, 6, 'Pháo 5 tiến 4 ăn binh giữa.'],
              [0, 9, 1, 9, 'Đỏ xuất xe 9 bình 8.'],
              [0, 0, 0, 1, 'Đen nâng xe.'],
              [1, 7, 1, 1, 'Pháo lên chặn, tạm phong xe Đen.'],
            ], ov: [ring(4, 6, true), ring(6, 6, true), ring(1, 1), ring(0, 1, true)],
            say: '<em>Thí một nước pháo trống.</em> Cách đánh này đã từng xuất hiện. Cơ sở của nó: tạm thời phong được xe Đen. Xe không tham chiến được thì chỉ hai pháo chưa chắc tạo nổi uy hiếp chí mạng.' },
        ] },
        body: [
          ['p', 'Sau Mã 8 tiến 7 và Xe 9 bình 8 của Đen, nếu là khai cuộc dạng trung pháo thì Xe 1 bình 2 là không thể hợp lý hơn. Ở Quá cung pháo, ra xe lúc này lại gặp chuyện.'],
          ['chips'],
          ['say'],
          ['key', 'Do không có trung pháo, Xe 1 bình 2 ngay ở nước thứ 3 bị pháo Đen phong lại, đi không thoải mái. Vì vậy Binh 3 tiến 1 và Binh 7 tiến 1 gặp nhiều hơn.'],
          ['src', 'Video 10:06–12:47. Thế "Mã 8 tiến 7" và "Lưỡng đầu xà" là hai cách Đỏ tránh đổi quân mà giảng viên nêu.'],
        ] },

      { nav: 'Binh 7 tiến 1', title: 'Binh 7 tiến 1: về lại Sĩ giác pháo',
        board: { type: 'line', moves: E, startCap: 'Thế xuất phát. Đen sẽ đáp Quá cung pháo bằng Mã 8 tiến 7.',
          stages: [
            { from: 1, ov: [ring(3, 7)] },
            { from: 5, ov: [ring(2, 5)] },
            { from: 8, ov: [ring(0, 2), band(3, 5, 0, 9)] },
            { from: 10, ov: [arrow([0, 1], [2.6, 1]), ring(2, 7, true)] },
            { from: 11, ov: [ring(1, 5), ring(3, 7), arrow([8, 9], [7.2, 9])] },
          ] },
        body: [
          ['moves'],
          ['p', 'Đen nhảy mã biên được vì Đỏ không phải trung pháo. Đó cũng là một khác biệt lớn so với các khai cuộc dạng trung pháo. Dù vậy, trong một số biến về sau Đỏ vẫn có Pháo 8 tiến 4, hoặc quay thẳng về trung pháo để đánh trung lộ Đen.'],
          ['key', 'Như bài trước đã nói, trong thế cờ tán thủ, góc sĩ là vị trí tốt cho pháo. Giờ Đỏ đang có một Sĩ giác pháo, hình trận rất đẹp.'],
          ['p', 'Về tổng thể đây là cục diện hai bên đều chấp nhận được.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (12:47–14:16).'],
        ] },

      { nav: 'Binh 3 tiến 1', title: 'Binh 3 tiến 1: "Lục bát pháo"',
        board: { type: 'line', moves: F, startCap: 'Thế xuất phát. Bốn nước đầu giống phần 6.',
          stages: [
            { from: 0, ov: [] },
            { from: 5, ov: [ring(6, 5)] },
            { from: 9, ov: [ring(1, 3), ring(3, 7)] },
            { from: 11, ov: [ring(6, 3)] },
            { from: 12, ov: [ring(2, 2), arrow([2, 4], [2, 5.6], true)] },
            { from: 17, ov: [ring(8, 8)] },
            { from: 18, ov: [arrow([3, 1], [3, 6.4], true)] },
            { from: 19, ov: [ring(4, 8)] },
          ] },
        body: [
          ['moves'],
          ['p', 'Sau Pháo 8 tiến 4 và tượng 7 của Đen, hình cờ giống khái niệm Ngũ bát pháo. Chỉ có điều pháo Đỏ không ở trung lộ mà ở góc sĩ; nói cho chính xác thì là "Lục bát pháo", dù không ai gọi như vậy.'],
          ['h', 'Vì sao Đen không đi Mã 2 tiến 3?'],
          ['p', 'Sau khi Đỏ ăn tốt, Mã 2 tiến 3 cũng rất bình thường. Nhưng hai bên xuất xe rồi Đỏ tiến xe sang áp chế, thì Đen bình pháo đổi xe sẽ không lợi: Đỏ có pháo lót, bình xe vào bắt mã. Đen tuyệt đối không được tiến xe giữ mã, vì Đỏ có Pháo 6 tiến 5 và Đen chắc chắn mất quân. Do đó Đen đổi sang Pháo 2 bình 3.'],
          ['h', 'Song pháo phong toả'],
          ['p', 'Thay cho bổ sĩ, Đỏ còn một thủ pháp đặc trưng: Pháo 6 tiến 4, dùng hai pháo dìm con xe Đen ở lộ sĩ. Đây là dao hai lưỡi. Lợi là phong toả; bất lợi là cả hai pháo đã áp lên tiền tuyến, mà "pháo bất nghi khinh phát". Kiểm soát không tốt sẽ cho đối phương cơ hội phản công, nên không khuyến khích người mới học dùng.'],
          ['key', 'So ra, bổ sĩ vẫn là nước đi thuận tự nhiên hơn.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (14:16–17:06). Biến Mã 2 tiến 3 (15:16–15:46) và Pháo 6 tiến 4 (16:20–17:02) giảng viên đi thử rồi lùi lại.'],
        ] },

      { nav: 'Ghim mà không ăn', title: 'Xe 8 tiến 7: ghim mà không ăn',
        board: { type: 'chips', items: [
          { name: 'Xe 4 tiến 5', pre: F, moves: [
              [3, 1, 3, 6, 'Cách trực quan nhất.'],
              [1, 9, 1, 2, 'Xe 8 tiến 7: một nước tiểu tiên, tương đối quan trọng.'],
            ], ov: [ring(1, 2), ring(2, 2, true), arrow([2, 4], [2, 5.6], true), ring(4, 7)],
            say: '<em>Ghim pháo lại.</em> Đỏ chưa thể ăn pháo ngay: ăn thì Đen Mã 7 thoái 5 và xe Đỏ bị bắt. Vậy qua xe để làm gì? Uy hiếp lớn nhất của Xe 4 tiến 5 không phải ăn binh bắt mã, mà là tiến tốt 3 trong lúc xe Đen đang cản mắt tượng. Xe Đỏ ghim pháo để Đen không tiến tốt được.' },
          { name: 'Nếu tiến tốt', pre: F, moves: [
              [3, 1, 3, 6, 'Xe 4 tiến 5.'],
              [1, 9, 1, 2, 'Xe 8 tiến 7.'],
              [2, 4, 2, 5, 'Nếu Đen vẫn tiến tốt 3.'],
              [1, 2, 2, 2, 'Lúc này Đỏ ăn không quân pháo.'],
            ], ov: [ring(2, 2)],
            say: '<em>Mục đích của Đỏ.</em> Đã bị ghim thì Đen không tiến tốt được nữa: tiến là mất không quân pháo. Hình trận Đỏ có bài bản, hợp kỳ lý, lại hơn một tốt 3. Nhìn chung Đỏ hơi chiếm ưu thế.' },
          { name: 'Thí tốt 3 trước', pre: F, moves: [
              [2, 4, 2, 5, 'Đen thí tốt 3 trước, buộc tượng Đỏ phải nâng lên.'],
              [4, 7, 2, 5, 'Tượng ăn tốt.'],
              [3, 1, 3, 6, 'Giờ mới Xe 4 tiến 5: doạ ăn binh, rồi ăn tượng, ăn mã.'],
              [2, 7, 3, 9, 'Đỏ thoái mã về trước: một cuộc rút lui chiến lược.'],
            ], ov: [ring(3, 9), arrow([5, 9], [5, 5.6])],
            say: '<em>Cách đi thứ hai của Đen.</em> Hơi giống thế quải mã tam chuỳ ở bài 25, nhưng ở đây không thành được: Đỏ có pháo lót, xe Đen ở lộ sĩ nên không đi được Mã 3 tiến 4. Sau khi Đỏ thoái mã, vấn đề không lớn. Hướng tới là xe ra lộ 4 rồi từ từ tiến lên; Đỏ hơi chủ động hơn.' },
        ] },
        body: [
          ['p', 'Tiếp từ thế cuối phần 7, sau khi Đỏ bổ sĩ. Đen đại khái có hai cách đi.'],
          ['chips'],
          ['say'],
          ['h', 'Tổng kết'],
          ['list', [
            'Cánh trái mạnh, cánh phải yếu là thế cơ bản của Quá cung pháo, nhưng không tuyệt đối.',
            'Bên trái mạnh, mà mạnh cũng có cái khổ của mạnh: dễ ùn tắc.',
            'Bên phải yếu, nhưng không yếu đến vậy; thực tế khá ổn định.',
          ]],
          ['key', 'Xét cấu trúc tổng thể, Quá cung pháo là một cấu trúc tương đối ổn định. Vì vậy những kỳ thủ sở trường lối đánh nội công thâm hậu dễ nắm khai cuộc này.'],
          ['src', 'Video 17:06–20:27.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm sau bài giảng',
        openq: [
          'Pháo 6 bình 4 thiệt một nước mà vẫn chấp nhận được. Khi nào thì một nước thiệt là đáng?',
          'Vì sao biến Mã 8 tiến 7 ở cờ đỉnh cao lại gặp nhiều hơn biến vào trung pháo? Giảng viên cũng nói lý do này không dễ giải thích.',
          'Song pháo phong toả (Pháo 6 tiến 4) là dao hai lưỡi. Bạn có đủ khả năng kiểm soát để dùng nó chưa?',
          'Quá cung pháo đã dễ ùn tắc, vậy khai cuộc nào còn ùn tắc hơn "một trời một vực"? Đó là đề tài của bài sau.',
        ],
        goals: [
          'Nói được Quá cung pháo khác trung pháo ở đâu: trung lộ không có pháo thì Đen được làm gì, Đỏ mất gì.',
          'Ở cánh mạnh, biết tự hỏi trước mỗi nước: quân này đi rồi thì xe còn đường ra không?',
          'Giải thích được vì sao mã lộ 3 của Đỏ vững dù cánh phải ít quân.',
        ],
        mcq: [
          { q: 'Quá cung pháo là nước nào của Đỏ?', a: ['Pháo 2 bình 6', 'Pháo 2 bình 5', 'Pháo 2 bình 4'], ok: 0, why: 'Pháo đi qua cung, đứng lệch trung lộ một cột về bên trái.' },
          { q: 'Sau Xe 4 tiến 5 của Đen, Đỏ đi Pháo 6 bình 4. Thế cờ quy về khai cuộc nào?', a: ['Bình phong mã', 'Phi tượng cục', 'Thuận pháo trực xe đối hoành xe'], ok: 2 },
          { q: 'Vì sao mã lộ 3 của Đỏ rất vững?', a: ['Vì có xe đứng cạnh', 'Vì hai pháo đều ở cánh trái trông sang, Đen phải dồn ba quân mới uy hiếp được', 'Vì Đen không có pháo'], ok: 1 },
          { q: 'Mặt trái của cánh trái mạnh là gì?', a: ['Dễ ùn tắc, giảm hiệu suất', 'Dễ bị chiếu tướng', 'Thiếu quân tấn công'], ok: 0 },
          { q: 'Khi Đen đã Xe 8 tiến 4 tuần hà, thủ pháp chính xác để gỡ ùn tắc cánh trái là gì?', a: ['Pháo 8 bình 7', 'Xe 9 tiến 1', 'Pháo 8 tiến 4'], ok: 2, why: 'Pháo 8 bình 7 làm hai pháo chồng nhau; Xe 9 tiến 1 gặp Pháo 2 bình 1 rồi Xe 1 bình 2.' },
          { q: 'Đen Mã 8 tiến 7, Xe 9 bình 8. Vì sao Xe 1 bình 2 của Đỏ không thoải mái?', a: ['Vì mất xe ngay', 'Vì Đỏ không có trung pháo nên Đen dám tiến pháo phong xe rồi bình vào ép mã', 'Vì mã Đỏ chưa ra'], ok: 1 },
          { q: 'Ở phần 8, Đỏ đi Xe 8 tiến 7 nhằm mục đích gì?', a: ['Ăn pháo ngay', 'Đổi xe', 'Ghim pháo để Đen không tiến được tốt 3'], ok: 2 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
