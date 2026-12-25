// Dữ liệu bài 40: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });
  const band = (x0, x1, y0, y1, warn) => ({ t: 'band', x0, x1, y0, y1, warn });

  const KCP = [7, 7, 2, 7, 'Kim câu pháo: trên nền Quá cung pháo, pháo đi thêm một cột nữa sang trái, nhắm vào lộ 3 của Đen.'];

  // Ván Đặng Chí Cường (tiên) – Tạ Tĩnh, 5 nước đầu (1:13–3:26).
  const G1 = [
    KCP,
    [6, 3, 6, 4, 'Tạ Tĩnh tiến tốt 7. Rất hợp lý: pháo đã sang trái thì nước sau của Đỏ nhiều khả năng là Mã 2 tiến 3.'],
    [7, 9, 6, 7, 'Đỏ vẫn đường đường chính chính nhảy mã lên, dù bị tốt 7 khống chế.'],
    [7, 0, 6, 2, 'Đen nhảy mã.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [8, 0, 7, 0, 'Đen ra xe. Hai bên ra quân có bài bản.'],
    [7, 9, 7, 5, 'Tốt Đen đã lên nên Đỏ phải nâng xe trước, nếu không Đen tiến pháo phong xe.'],
    [7, 2, 8, 2, 'Đen thuận thế bình pháo đổi xe.'],
    [7, 5, 5, 5, 'Đỏ từ chối đổi, bình xe sang lộ 4.'],
    [7, 0, 7, 8, 'Xe 8 tiến 8: một chiến thuật đặc thù, đáng học hỏi.'],
  ];
  // Tới thế Đen cũng lập Kim câu pháo (5:03–7:46).
  const G2 = G1.concat([
    [3, 9, 4, 8, 'Đỏ chắc chắn phải bổ sĩ, không có gì phải bàn.'],
    [6, 2, 7, 4, 'Mã 7 tiến 8: thủ pháp sắc bén, chiến pháp của cao thủ.'],
    [2, 7, 2, 8, 'Đỏ thuận thế thoái pháo đuổi xe.'],
    [7, 8, 7, 6, 'Xe Đen lùi về một chút.'],
    [2, 9, 4, 7, 'Đỏ bay tượng, nhịp điệu khá tốt.'],
    [1, 2, 6, 2, 'Pháo 2 bình 7, nước then chốt. Đỏ chơi Kim câu pháo, Đen cũng học theo y hệt.'],
  ]);
  // Thực chiến từ nước 9 đến nước 14 (13:40–15:59).
  const G3 = [
    [6, 6, 6, 5, 'Thực chiến: Binh 3 tiến 1. Đỏ có phần không nhịn được nữa, nhưng là cách đi hiểu được.'],
    [6, 4, 6, 5, 'Tốt ăn binh.'],
    [5, 5, 6, 5, 'Xe ăn lại.'],
    [2, 0, 4, 2, 'Tượng 3 tiến 5 chứ không phải Mã 2 tiến 3. Hãy nhớ nước này: trong đó có ý đồ sâu xa.'],
    [6, 5, 7, 5, 'Xe 3 bình 2 mời đổi xe: nước thua. Lúc này Đỏ nhất định phải xuất quân cánh trái.'],
    [8, 2, 7, 2, 'Pháo 9 bình 8: một diệu thủ kinh điển.'],
    [7, 5, 7, 6, 'Đỏ đương nhiên chỉ có thể ăn xe.'],
    [7, 2, 7, 6, 'Pháo ăn lại. Nước sau Đen doạ Pháo 8 bình 7, áp vào là Đỏ có thể tan vỡ.'],
    [6, 7, 7, 5, 'Vội Mã 3 tiến 2. Xe 3 bình 2 không giải vây được mà còn rơi vào thế đi sau.'],
    [1, 0, 3, 1, 'Mã 2 tiến 4: quải giác mã. Hiệu suất ra xe của Đen trở nên cực cao.'],
    [1, 7, 3, 7, 'Thực chiến: Pháo 8 bình 6.'],
    [0, 0, 1, 0, 'Xe 1 bình 2 ra quân. Ùn tắc cánh trái của Đỏ bộc lộ rõ: xe Đen ra trận như hổ vào bầy dê.'],
  ];
  const G4 = G2.concat(G3);
  // Thực chiến tới hết (17:28–19:53).
  const G5 = [
    [2, 8, 3, 8, 'Thực chiến: Pháo 7 bình 6 trước, buộc Đen nhảy mã.'],
    [3, 1, 5, 2, 'Mã 4 tiến 6: mã xuyên cung rồi lên vai tượng, đúng lộ trình Đen thiết kế từ trước.'],
    [1, 9, 2, 7, 'Giờ Đỏ mới Mã 8 tiến 7, tính nước sau Pháo 6 tiến 5 để đơn giản hoá cục bộ.'],
    [1, 0, 1, 8, 'Xe 2 tiến 8 bắt pháo.'],
    [3, 7, 3, 2, 'Đỏ không dám Xe 9 tiến 1 mời đổi, đi Pháo 6 tiến 5.'],
    [1, 8, 3, 8, 'Xe ăn pháo.'],
    [3, 2, 5, 2, 'Pháo ăn lại mã. Trông như đã dịu đi, nhưng chỉ là giả tượng: Đỏ ra xe chậm, vấn đề chí mạng.'],
    [6, 2, 7, 2, 'Pháo 7 bình 8 đuổi mã.'],
    [7, 5, 5, 4, 'Mã 2 tiến 4.'],
    [3, 8, 3, 4, 'Xe 4 thoái 4: bắt chết con mã. Đen thắng một cách rất dễ dàng.'],
  ];
  // Nếu Đỏ làm ngơ: đòn phản công Tốt 7 tiến 1 (7:53–8:45).
  const CT = [
    [1, 9, 0, 7, 'Giả sử Đỏ Mã 8 tiến 9, cách ra quân kinh điển của Kim câu pháo.'],
    [1, 0, 2, 2, 'Đen Mã 2 tiến 3.'],
    [0, 6, 0, 5, 'Binh 9 tiến 1, không cho Đen ra xe.'],
    [6, 4, 6, 5, 'Tốt 7 tiến 1: đòn phản công rất kinh điển trong dạng cục diện này.'],
    [5, 5, 6, 5, 'Đỏ chỉ có thể xe ăn tốt, không có lựa chọn thứ hai.'],
    [8, 2, 8, 1, 'Pháo 9 thoái 1, rất lợi hại: nước sau bình sang lộ 7 là Đỏ mất quân.'],
  ];
  const CT0 = G2.concat(CT);
  const CT1 = CT0.concat([
    [6, 7, 8, 8, 'Mã 3 thoái 1, hồi mã thương: thoái mã để bắt xe.'],
    [7, 6, 7, 9, 'Xe 8 tiến 3, tương đối hiểm hóc: Đen muốn giữ biến hoá để đánh tiếp.'],
  ]);

  const art = {
    tulp: { file: 'tranh/tulp.jpg', w: 1280, h: 964, title: 'Bài giảng giải phẫu của bác sĩ Tulp', by: 'Rembrandt, 1632',
      comp: 'Bảy người chen đầu vào nhau thành một khối ở nửa trái tranh. Bác sĩ đứng một mình bên phải, hai tay thong thả.',
      chess: 'Kim câu pháo dồn hai pháo, mã, xe về một cánh. Đông thì có đông, nhưng chật: mã lộ 8 không còn chỗ nhảy lên.',
      ov: [{ t: 'poly', pts: [[1, 40], [24, 9], [56, 22], [53, 60], [2, 60]] }, { t: 'ring', at: [64, 37], r: 12 }] },
    third_may: { file: 'tranh/third_may.jpg', w: 1280, h: 989, title: 'Ngày 3 tháng 5 năm 1808', by: 'Francisco de Goya, 1814',
      comp: 'Cả hàng súng chĩa thẳng một hướng vào người áo trắng.',
      chess: 'Hai pháo Đen cùng dồn về lộ 7, chĩa xuống lộ 3 của Đỏ. Hoả lực tập trung vào một điểm thì hoàn toàn có thể tạo nên sóng gió.',
      ov: [{ t: 'arrow', a: [68, 51], b: [44, 48] }, { t: 'ring', at: [32, 45], r: 9, warn: true }] },
    lionhorse: { file: 'tranh/lionhorse.jpg', w: 1280, h: 981, title: 'Sư tử vồ ngựa', by: 'George Stubbs, 1762',
      comp: 'Sư tử đã nhảy lên lưng ngựa, cắn vào vai. Con ngựa to lớn hơn nhưng chỉ còn biết vùng vẫy.',
      chess: 'Xe Đen ra trận trong khi xe trái của Đỏ còn nằm ở góc. Mã và pháo Đỏ đông hơn mà bị một con xe đuổi tới đuổi lui.',
      ov: [{ t: 'ring', at: [42, 41], r: 8, warn: true }, { t: 'arrow', a: [80, 30], b: [60, 42], warn: true }] },
    anghiari: { file: 'tranh/anghiari.jpg', w: 1179, h: 857, title: 'Trận Anghiari (bản chép theo Leonardo)', by: 'Peter Paul Rubens, khoảng 1603',
      comp: 'Bốn kỵ sĩ và ngựa quấn chặt vào nhau quanh một cán cờ; không ai rút ra được.',
      chess: 'Điều quân quá tập trung thì thiếu chỗ để phát triển. Xe, mã, song pháo của Đỏ vướng nhau ở cánh trái, cánh mạnh hoá ra yếu.',
      ov: [{ t: 'ring', at: [50, 36], r: 17 }, { t: 'line', a: [5, 38], b: [62, 22] }] },
  };

  g.LESSON = {
    no: 40,
    title: 'Kim câu pháo và vấn đề ách tắc binh lực',
    lede: 'Dồn thêm một pháo nữa sang trái: khí thế thì có, nhưng quân tập trung quá mức sẽ tự làm mình yếu đi.',
    source: 'Bài 40 – Kim câu pháo và vấn đề ách tắc binh lực',
    art,
    sections: [
      { nav: 'Kim câu pháo', title: 'Hai pháo cùng một cánh',
        board: { type: 'chips', art: 'tulp', items: [
          { name: 'Pháo 2 bình 7', moves: [KCP], ov: [ring(2, 7), ring(1, 7), ring(1, 9, true), arrow([2, 7], [2, 3.6])],
            say: '<em>Kim câu pháo.</em> Mục tiêu trực diện là lộ 3 của Đen. Vấn đề cũng hiện ra ngay: pháo đã bình sang đây thì Đỏ về cơ bản không đi được Mã 8 tiến 7 nữa, trừ khi sau này đưa pháo ra ngoài rồi mới nhảy mã.' },
          { name: 'Tốt 7 tiến 1', moves: G1.slice(0, 3), ov: [ring(6, 4), ring(6, 7)],
            say: '<em>Nước đáp của Tạ Tĩnh.</em> Đen nhìn thấu rằng Đỏ bắt buộc phải nhảy Mã 2 tiến 3, nên tiến tốt 7 khống chế trước. Nước này hiệu suất tương đối cao.' },
          { name: 'Mã biên?', moves: [KCP, G1[1], [7, 9, 8, 7, 'Mã 2 tiến 1: tránh bị tốt 7 áp chế.']], ov: [ring(8, 7, true), band(3, 8, 6, 9, true)],
            say: '<em>Đừng đi thế này.</em> Đỏ không thể vì Đen đã tiến tốt 7 mà nhảy mã biên cho khỏi bị áp chế. Hình cờ này xấu vô cùng, cấu trúc rời rạc hẳn. Vẫn nên đường đường chính chính nhảy mã lên.' },
        ] },
        body: [
          ['p', 'Bài trước nói Quá cung pháo: hai pháo ở một cánh, gọi là cánh mạnh nhưng quân nhiều trong một khoảng hẹp nên hơi chật, không nắm vững thì hiệu suất ra quân thấp. So với nhân vật chính hôm nay thì chừng đó chưa thấm vào đâu.'],
          ['hint', 'Bấm từng mục để xem thế cờ.'],
          ['chips'],
          ['say'],
          ['p', 'Kim câu pháo là khai cuộc ít phổ biến. Những khai cuộc như vậy thường có vài vấn đề nhỏ về kỳ lý, và cũng không được nghiên cứu sâu như khai cuộc chính thống. Bài này chỉ phân tích một biến qua ván <em>Đặng Chí Cường (đi tiên) thua đặc cấp đại sư Tạ Tĩnh</em>.'],
          ['src', 'Video 0:00–2:51.'],
          ['artslot'],
        ] },

      { nav: 'Xe 8 tiến 8', title: 'Đen cũng chơi Kim câu pháo',
        board: { type: 'line', moves: G2, startCap: 'Thế xuất phát. Ván Đặng Chí Cường – Tạ Tĩnh.',
          stages: [
            { from: 1, ov: [ring(2, 7), ring(1, 7)] },
            { from: 2, ov: [ring(6, 4)] },
            { from: 7, ov: [] },
            { from: 10, ov: [arrow([7.4, 0], [7.4, 7.6]), ring(7, 8)] },
            { from: 12, ov: [ring(7, 4)] },
            { from: 13, ov: [arrow([2, 8], [6.6, 8])] },
            { from: 15, ov: [] },
            { from: 16, ov: [ring(6, 2), ring(8, 2), arrow([6, 2], [6, 6.4], true), ring(1, 0), band(6, 8, 6, 9, true)], art: 'third_may' },
          ] },
        body: [
          ['moves'],
          ['p', 'Xe 8 tiến 8 không chỉ để chuẩn bị bình sang. Mục đích như thế thì quá nông. Đen có một kế hoạch sâu hơn, rất phổ biến trong những thế trận tương tự: xe xuống sâu, mã lộ 7 nhảy ra ngoài, rồi <em>Pháo 2 bình 7</em>.'],
          ['key', 'Kim câu pháo của Đen hợp lý về cấu trúc. Đen vẫn muốn nhảy chính mã, mà pháo Đỏ đã chờ sẵn ở lộ 7. Vậy thà đưa cả hai pháo sang cánh này để che cho mã, pháo lộ 7 của Đỏ hết còn là uy hiếp lớn.'],
          ['p', 'Thứ hai, pháo bình sang còn uy hiếp rất mạnh cánh phải của Đỏ. Mạnh đến mức nào thì xem phần 4.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (1:13–7:46).'],
          ['artslot'],
        ] },

      { nav: 'Vì sao không', title: 'Những nước Đen đã không đi',
        board: { type: 'chips', items: [
          { name: 'Xe 8 tiến 6?', moves: G1.slice(0, 9).concat([
              [7, 0, 7, 6, 'Xe 8 tiến 6, áp chế mã lộ 3.'],
              [2, 9, 4, 7, 'Đỏ chỉ cần bay tượng.'],
              [7, 6, 6, 6, 'Nếu Đen ăn binh.'],
              [2, 6, 2, 5, 'Đỏ đơn giản tiến binh 7, nước sau qua sông.'],
              [2, 0, 4, 2, 'Đen ứng phó qua loa.'],
              [2, 7, 2, 6, 'Pháo 7 tiến 1: diệt được xe Đen.'],
            ]), ov: [ring(6, 6, true), arrow([2, 6], [5.6, 6], true), ring(6, 7), ring(2, 5)],
            say: '<em>Một nước cờ vô ích.</em> Hai pháo ở cùng một cánh thì mã lộ 3 rất vững, Đen không dồn hết quân thì không đánh nổi. Binh 7 của Đỏ còn dễ dàng qua sông: tốt Đen ăn lên thì bị pháo đánh tượng. Đó cũng là một ưu thế của Kim câu pháo.' },
          { name: 'Mã 2 tiến 1?', moves: G1.concat([
              [3, 9, 4, 8, 'Sĩ 6 tiến 5.'],
              [1, 0, 0, 2, 'Mã 2 tiến 3 đối đầu với Kim câu pháo thì ngây ngô; Mã 2 tiến 1 có vẻ hợp lý hơn.'],
              [1, 9, 0, 7, 'Đỏ chỉ cần Mã 8 tiến 9.'],
              [1, 2, 3, 2, 'Pháo 2 bình 4 để ra xe.'],
              [0, 6, 0, 5, 'Binh 9 tiến 1.'],
              [0, 0, 1, 0, 'Đen ra xe.'],
              [0, 7, 1, 5, 'Mã 9 tiến 8 ngay.'],
            ]), ov: [ring(1, 5), arrow([1, 5], [1, 0.6], true), band(0, 2, 5, 9)],
            say: '<em>Toàn là nhịp điệu của Đỏ.</em> Đen không dám xuất trực xe thì bình pháo hết ý nghĩa. Còn xuất hoành xe thì khó tránh rắc rối: Đỏ đã dồn xe, mã, song pháo về đây, xe tuần hà lại sẵn sàng ứng cứu, cánh phải của Đen dễ bị đánh.' },
        ] },
        body: [
          ['p', 'Sau khi tiến tốt 7, Đen không còn đường đi xe tuần hà. Hướng kinh điển thứ hai là Xe 8 tiến 6. Xe 8 tiến 4 không được, Xe 8 tiến 6 không được, vậy chỉ còn Xe 8 tiến 8.'],
          ['chips'],
          ['say'],
          ['p', 'Cánh phải của Đen ra quân tương đối chậm. Bình thường sẽ nghĩ tới xuất quân bên đó, nhưng cả hai cách nhảy mã đều không lý tưởng. Cách ra quân lý tưởng là kết hợp với Xe 8 tiến 8: Mã 7 tiến 8 rồi Pháo 2 bình 7, như ở phần 2.'],
          ['src', 'Video 3:26–6:39. Cả hai biến giảng viên đi thử trên bàn rồi lùi lại.'],
        ] },

      { nav: 'Tốt 7 tiến 1', title: 'Nếu Đỏ làm ngơ: đòn phản công ở lộ 7',
        board: { type: 'chips', items: [
          { name: 'Đòn phản công', pre: G2, moves: CT, ov: [ring(8, 1), arrow([8, 1], [6.4, 1], true), ring(6, 5, true), ring(6, 9, true)],
            say: '<em>Pháo 9 thoái 1.</em> Nước sau pháo bình sang lộ 7 là Đỏ mất quân. Đỏ lại bổ sĩ tượng ở cánh trái, nên lúc nào cũng treo một thế muộn cung sát. Hai pháo Đen dồn hoả lực vào lộ 3 của Đỏ.' },
          { name: 'Mã 3 thoái 1', pre: CT0, moves: [
              [6, 7, 8, 8, 'Hồi mã thương: thoái mã để bắt xe. Hai pháo Đỏ giữ sẵn hai điểm, xe không tiến 1 hay tiến 2 được.'],
              [7, 6, 6, 6, 'Xe 8 bình 7 ăn binh thì được.'],
              [6, 5, 6, 6, 'Đỏ có thể đổi xe.'],
              [7, 4, 6, 6, 'Mã ăn lại.'],
              [0, 7, 1, 5, 'Mã 9 tiến 8 lên trước, tạm phong xe Đen.'],
            ], ov: [ring(8, 8), ring(1, 5), ring(0, 0, true)],
            say: '<em>Chiêu giải vây thứ nhất.</em> Xe Đen khó xử: ăn binh biên thì lệch, Đỏ bình xe sang lộ 2. Nếu đổi xe như trên bàn, hiệu suất ra xe của Đỏ có thể tốt hơn một chút. Hai bên đều chấp nhận được.' },
          { name: 'Xe 3 tiến 2', pre: CT1, moves: [
              [6, 5, 6, 3, 'Xe 3 tiến 2, vô cùng then chốt.'],
              [8, 1, 6, 1, 'Pháo 9 bình 7.'],
              [6, 3, 7, 3, 'Xe 3 bình 2: giữ chân cả xe lẫn mã. Mã 8 không tiến 7 ăn binh được nữa.'],
              [0, 0, 1, 0, 'Đen xuất xe.'],
              [0, 9, 1, 9, 'Đỏ không sợ, cũng xuất xe.'],
              [1, 0, 1, 4, 'Đen nâng xe.'],
              [1, 7, 3, 7, 'Pháo 8 bình 6 mời đấu xe.'],
            ], ov: [ring(7, 3), arrow([7, 3], [7, 8.6]), ring(7, 4, true), ring(7, 9, true)],
            say: '<em>Kỹ xảo giải vây cao cấp.</em> Dùng khi Đen đi Xe 8 tiến 3. Đã kiềm chế được lộ 8, vấn đề không còn lớn; xe trái của Đỏ sau này tuỳ thời ứng cứu. Trong thực chiến chưa chắc tính được sâu vậy, nhưng nắm nước này rồi thì không cần quá lo Tốt 7 tiến 1.' },
        ] },
        body: [
          ['p', 'Thực chiến Đỏ đi Binh 3 tiến 1. Nhưng cần xét trước: nếu Đỏ không để ý, cứ ra quân bình thường thì sao?'],
          ['chips'],
          ['say'],
          ['key', 'Những bài giảng thông thường có lẽ dừng ở chỗ "cánh phải của Đỏ chịu áp lực lớn". Thật ra Đỏ vẫn có cách, chỉ là hơi cao cấp: trước hết phải nắm Mã 3 thoái 1.'],
          ['p', 'Nếu Đỏ không biết những cách này thì chuyện gì xảy ra, xem phần 5.'],
          ['src', 'Video 7:53–10:13 và 12:26–13:40.'],
        ] },

      { nav: 'Sóng triều', title: 'Xe 8 tiến 3: khi Đỏ đáp sai',
        board: { type: 'line', pre: CT1, moves: [
            [0, 7, 1, 5, 'Giả sử Đỏ không để ý, nhảy Mã 9 tiến 8.'],
            [8, 1, 6, 1, 'Pháo 9 bình 7.'],
            [6, 5, 3, 5, 'Xe 3 bình 6. Lúc này Xe 8 thoái 1 chưa có gì: Đỏ bay tượng là hoá giải.'],
            [7, 4, 6, 6, 'Mã 8 tiến 7 ăn binh trước, tương đối lợi hại.'],
            [1, 5, 3, 4, 'Đỏ thuận thế nhảy mã xông lên, định sống mái một phen.'],
            [7, 9, 7, 8, 'Giờ mới Xe 8 thoái 1: cản mã, khoá tượng, doạ pháo đánh tượng đáy thành muộn cung.'],
            [4, 7, 6, 5, 'Đỏ không thể động sĩ, đành bay tượng lên đỡ.'],
            [6, 6, 5, 8, 'Mã 7 tiến 6, sắp ăn tượng. Tượng chạy cũng vô ích, đều là sát cục.'],
            [1, 7, 6, 7, 'Nước duy nhất: Pháo 8 bình 3, tạm gỡ cái khó trước mắt.'],
            [6, 2, 6, 7, 'Pháo Đen ăn pháo.'],
            [3, 4, 2, 2, 'Đỏ ăn lại được một mã.'],
            [3, 0, 4, 1, 'Nhưng Đen chỉ cần bổ sĩ là xong.'],
            [0, 9, 3, 9, 'Xe 9 bình 6 doạ chiếu bí.'],
            [2, 0, 4, 2, 'Đen bay tượng.'],
            [2, 8, 5, 8, 'Pháo 7 bình 4 đổi mã.'],
            [7, 8, 8, 8, 'Đen không ăn pháo mà ăn mã.'],
            [5, 8, 5, 4, 'Pháo Đỏ phải chạy.'],
            [8, 8, 6, 8, 'Xe 9 bình 7, lại rất phiền: Đỏ không lên tượng đỡ được.'],
            [6, 9, 8, 7, 'Tượng 3 tiến 1.'],
            [6, 8, 5, 8, 'Xe 7 bình 6, vẫn là thế sát.'],
            [4, 8, 5, 7, 'Đỏ chỉ còn cách thí sĩ.'],
            [5, 8, 5, 7, 'Đen vui vẻ nhận quà. Thế công như sóng triều, Đỏ không thể chấp nhận.'],
          ], startCap: 'Tiếp từ phần 4: Đỏ đã Mã 3 thoái 1, Đen đáp Xe 8 tiến 3.',
          stages: [
            { from: 0, ov: [ring(7, 9), ring(8, 8)] },
            { from: 2, ov: [ring(6, 1), ring(6, 2), band(6, 6, 0, 9, true)] },
            { from: 6, ov: [ring(7, 8), arrow([6, 2], [6, 8.6], true), ring(6, 9, true)] },
            { from: 8, ov: [ring(5, 8), ring(6, 9, true)] },
            { from: 9, ov: [] },
            { from: 18, ov: [ring(6, 8), ring(6, 7)] },
            { from: 22, ov: [ring(5, 7), ring(6, 7), band(3, 5, 7, 9, true)] },
          ] },
        body: [
          ['p', 'Đen đi Xe 8 tiến 3 vì nhắm vào chỗ Đỏ có điểm yếu. Đỏ có điểm yếu thật không? Có. Xe, mã, song pháo của Đen đâu phải để làm cảnh.'],
          ['moves'],
          ['key', 'Đòn phản công Tốt 7 tiến 1 tỏ ra rất lợi hại. Chẳng trách trong thực chiến Đỏ phải đi trước Binh 3 tiến 1.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (10:09–12:26).'],
        ] },

      { nav: 'Xe 3 bình 2', title: 'Thực chiến: đổi xe không gỡ được ùn tắc',
        board: { type: 'line', pre: G2, moves: G3, startCap: 'Tiếp từ thế cuối phần 2: Đen vừa đi Pháo 2 bình 7.',
          stages: [
            { from: 0, ov: [ring(6, 2), ring(8, 2)] },
            { from: 1, ov: [ring(6, 5)] },
            { from: 4, ov: [ring(4, 2), ring(1, 0)] },
            { from: 5, ov: [ring(7, 5, true), band(0, 2, 7, 9, true)] },
            { from: 6, ov: [ring(7, 2), arrow([7, 2], [7, 5.6], true)] },
            { from: 8, ov: [ring(7, 6), arrow([7, 6], [6.4, 6], true), ring(6, 7, true)] },
            { from: 10, ov: [ring(3, 1), arrow([0, 0], [0.8, 0])] },
            { from: 12, ov: [ring(1, 0), arrow([1, 0], [1, 7.6], true), band(0, 3, 7, 9, true)], art: 'lionhorse' },
          ] },
        body: [
          ['moves'],
          ['h', 'Vì sao Xe 3 bình 2 là nước thua'],
          ['p', 'Chỉ xét về kỳ lý: nhược điểm chính của Kim câu pháo là quân lực ùn tắc, nên lúc này Đỏ nhất định phải xuất quân cánh trái. Không chịu xuất quân thì sớm muộn cũng có chuyện. Đổi xe trông như làm dịu cục diện, nhưng không giải quyết được vấn đề. Nên đi <em>Binh 7 tiến 1</em> hoặc <em>Mã 8 tiến 9</em>.'],
          ['key', 'Pháo 9 bình 8 là diệu thủ. Đổi xe xong, Đỏ không giải được vây mà còn mất tiên; Đen Mã 2 tiến 4 rồi Xe 1 bình 2, ra xe cực nhanh.'],
          ['p', 'Trong khi đó vị trí xe, mã, song pháo của Đỏ đều rất kỳ quặc.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (13:40–16:06).'],
          ['artslot'],
        ] },

      { nav: 'Hổ vào bầy dê', title: 'Cánh trái cũng yếu, cánh phải cũng yếu',
        board: { type: 'chips', art: 'anghiari', items: [
          { name: 'Mã 8 tiến 7, đổi xe?', pre: G4, moves: [
              [1, 9, 2, 7, 'Theo lẽ thường phải Mã 8 tiến 7.'],
              [1, 0, 1, 8, 'Xe 2 tiến 8 bắt quân, vô cùng đau đầu.'],
              [0, 9, 0, 8, 'Phương án một: mời đổi xe.'],
              [1, 8, 1, 4, 'Đen chắc chắn không đổi, thoái về tuần hà.'],
            ], ov: [ring(1, 4), ring(7, 5, true), ring(0, 8, true)],
            say: '<em>Minh xe không đổi ám xe.</em> Về tuần hà rồi, Đen lập tức có Mã 8 tiến 6, sau đó xe bình sang bắt mã, mã chỉ có thể thoái. Cánh phải Đỏ chỉ có một con mã và nó rất nguy hiểm. Cánh trái thì ùn tắc, không mạnh mà còn rất yếu.' },
          { name: 'Xe 9 bình 7 giữ quân?', pre: G4, moves: [
              [1, 9, 2, 7, 'Mã 8 tiến 7.'],
              [1, 0, 1, 8, 'Xe 2 tiến 8.'],
              [0, 9, 2, 9, 'Phương án hai: Xe 9 bình 7 giữ pháo.'],
              [7, 4, 5, 5, 'Mã 8 tiến 6.'],
            ], ov: [ring(5, 5), arrow([5, 5], [4.2, 6.8], true), ring(4, 7, true)],
            say: '<em>Không chống đỡ nổi.</em> Nước sau Đen Pháo 8 tiến 3, rồi dùng mã ăn thẳng vào tượng giữa. Tóm lại ở thế này Đỏ đã thiệt rất nặng.' },
          { name: 'Xe 9 tiến 1?', pre: G4, moves: G5.slice(0, 4).concat([
              [0, 9, 0, 8, 'Nếu Đỏ vẫn tiến xe mời đổi.'],
              [1, 8, 1, 4, 'Xe Đen lại thoái về.'],
              [3, 7, 3, 2, 'Pháo 6 tiến 5.'],
              [5, 0, 4, 1, 'Đen chỉ cần bổ sĩ.'],
              [3, 2, 5, 2, 'Pháo đổi mã.'],
              [4, 1, 5, 2, 'Sĩ ăn lại.'],
            ]), ov: [ring(1, 4), ring(7, 5, true), ring(2, 7, true)],
            say: '<em>Không giải quyết được gì căn bản.</em> Đổi xong, Đen có nước tiên Mã 8 tiến 6, hoặc Pháo 7 bình 8 bắt mã, mã chỉ có thể quay về. Đen còn có thể Xe 2 tiến 3 đánh mã lộ 7. Đỏ có quá nhiều vấn đề, không gỡ nổi.' },
          { name: 'Thực chiến', pre: G4, moves: G5, ov: [ring(3, 4), ring(5, 4, true), ring(0, 9, true)],
            say: '<em>Kết cục.</em> Đỏ đi Pháo 7 bình 6 trước rồi mới Mã 8 tiến 7, mong Pháo 6 tiến 5 đơn giản hoá. Đen cứ Xe 2 tiến 8. Đổi quân xong, Pháo 7 bình 8 đuổi mã rồi Xe 4 thoái 4 bắt chết mã. Xe trái của Đỏ vẫn chưa rời góc.' },
        ] },
        body: [
          ['p', 'Tiếp từ thế cuối phần 6: xe Đen vừa ra lộ 2. Đỏ rất lo lắng.'],
          ['hint', 'Ba mục đầu là các phương án Đỏ không gỡ được; mục cuối là diễn biến thực chiến.'],
          ['chips'],
          ['say'],
          ['p', 'Vì sao trước đó Đen bay tượng mà không nhảy mã? Đen đã sắp đặt từ sớm: nhảy quải giác mã, đưa mã qua vị trí xuyên cung rồi lên vai tượng. Cao thủ bày trận, đi một nước nhìn ba bước.'],
          ['key', 'Vì sao phải xuất động quân chủ lực? Xe ra chậm thì xe đối phương như con hổ, mã và pháo của mình như bầy cừu, bị ăn tới ăn lui.'],
          ['list', [
            'Điều động quân lực thì không sai. Nhưng dồn quá tập trung sẽ thiếu chỗ để phát triển.',
            'Mọi việc thái quá đều không tốt. Vì vậy Kim câu pháo rất hiếm khi xuất hiện ở các giải đấu.',
            'Với người mới học, khai cuộc này quá khó vận hành, không khuyến khích dùng.',
          ]],
          ['src', 'Video 16:06–21:24.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm sau bài giảng',
        openq: [
          'So Tượng 3 tiến 5 với Mã 2 tiến 3 ở nước thứ 10 của Đen: nước bay tượng mở đường cho quân nào, đi tới đâu?',
          'Thay cho Xe 3 bình 2, giảng viên đề nghị Binh 7 tiến 1 hoặc Mã 8 tiến 9 nhưng không phân tích sâu. Thế cờ sau đó sẽ ra sao?',
          'Bạn nghĩ sao về Kim câu pháo? Bạn có dám thử nó trong thực chiến không?',
          'Trong các ván của mình, có lúc nào bạn dồn quân về một cánh rồi chính quân mình cản đường nhau?',
        ],
        goals: [
          'Nhận ra dấu hiệu ùn tắc: quân dồn một cánh mà xe chưa có đường ra.',
          'Biết đòn Tốt 7 tiến 1 rồi Pháo 9 thoái 1 của Đen, và hai cách gỡ của Đỏ: Mã 3 thoái 1, Xe 3 tiến 2.',
          'Khi đang kẹt quân, ưu tiên nước xuất quân hơn là nước đổi quân cho nhẹ cục diện.',
        ],
        mcq: [
          { q: 'Kim câu pháo là nước nào của Đỏ?', a: ['Pháo 2 bình 6', 'Pháo 2 bình 7', 'Pháo 2 bình 5'], ok: 1, why: 'Trên nền Quá cung pháo, pháo đi thêm một cột nữa sang trái.' },
          { q: 'Vấn đề hiện ra ngay của Kim câu pháo là gì?', a: ['Đỏ về cơ bản không đi được Mã 8 tiến 7', 'Đỏ mất binh giữa', 'Đỏ không ra được xe phải'], ok: 0 },
          { q: 'Vì sao Tốt 7 tiến 1 của Đen có hiệu suất cao?', a: ['Vì tốt sắp qua sông', 'Vì mở đường cho xe', 'Vì Đỏ bắt buộc phải nhảy Mã 2 tiến 3, và tốt 7 khống chế sẵn con mã đó'], ok: 2 },
          { q: 'Vì sao Xe 8 tiến 6 của Đen là nước vô ích?', a: ['Vì xe bị bắt ngay', 'Vì hai pháo Đỏ cùng một cánh nên mã lộ 3 rất vững, Đỏ chỉ cần bay tượng rồi tiến binh 7', 'Vì Đen mất tốt 7'], ok: 1 },
          { q: 'Trước đòn Tốt 7 tiến 1 và Pháo 9 thoái 1, chiêu giải vây đầu tiên Đỏ phải nắm là gì?', a: ['Mã 3 thoái 1 bắt xe', 'Sĩ 5 thoái 6', 'Pháo 8 tiến 4'], ok: 0 },
          { q: 'Vì sao Xe 3 bình 2 trong thực chiến bị coi là nước thua?', a: ['Vì mất xe', 'Vì để lộ tướng', 'Vì đổi xe không gỡ được ùn tắc cánh trái; lẽ ra phải xuất quân bên đó'], ok: 2 },
          { q: 'Bài học chính của ván cờ là gì?', a: ['Luôn đổi xe khi bị ép', 'Mọi việc thái quá đều không tốt: tập trung quân quá mức thì tự làm mình yếu, xe ra chậm phải trả giá đắt', 'Không bao giờ đi pháo sang cánh trái'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
