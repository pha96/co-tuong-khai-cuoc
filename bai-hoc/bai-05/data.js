// Dữ liệu bài 5: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Trung pháo tiến tam binh đối Bình phong mã (0:22–0:32).
  const HEAD = [
    [7, 7, 4, 7, 'Pháo vào trung lộ.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra trực xe.'],
    [1, 0, 2, 2, 'Bình phong mã.'],
    [6, 6, 6, 5, 'Binh 3 tiến 1: ví dụ chính của bài. Binh này lên, nhịp độ có xu hướng chậm lại.'],
    [2, 3, 2, 4, 'Đen cũng tốt 3 tiến 1.'],
    [1, 9, 0, 7, 'Mã 8 tiến 9. Bàn đầu mã không thành được nữa, Đỏ khó còn tấn công từ trung lộ.'],
  ];
  // Ngũ thất pháo tiến tam binh (1:14–1:21).
  const NTP = [
    [0, 3, 0, 4, 'Tốt 1 tiến 1.'],
    [1, 7, 2, 7, 'Pháo 8 bình 7: thành Ngũ thất pháo.'],
    [2, 2, 1, 4, 'Mã 3 tiến 2: ngoại mã phong xe, cũng rất hợp kỳ lý.'],
    [0, 9, 0, 8, 'Xe 9 tiến 1. Song xe, song mã, song pháo của Đỏ đều đã xuất động.'],
  ];
  // Biến hữu tượng và Ngũ bát pháo (3:55–7:55).
  const BT = [
    [2, 0, 4, 2, 'Tượng 3 tiến 5: Đen đổi hướng sớm, củng cố trung lộ.'],
    [1, 7, 1, 3, 'Pháo 8 tiến 4: thành Ngũ bát pháo. Nước sau Pháo 8 bình 3 đánh tốt.'],
    [6, 3, 6, 4, 'Đen không thể để pháo đánh sang, nên tốt 7 tiến 1 đòi đổi.'],
    [6, 5, 6, 4, 'Binh ăn tốt.'],
    [4, 2, 6, 4, 'Tượng ăn binh, thành tượng cao. Trong hai cái hại, chọn cái nhẹ hơn.'],
  ];
  const P14 = HEAD.concat(BT);
  // Biến 1: Pháo 8 bình 7 (8:38–9:35).
  const V1 = [
    [1, 3, 2, 3, 'Pháo 8 bình 7 ép mã.'],
    [0, 0, 1, 0, 'Đen ra xe.'],
    [0, 9, 1, 9, 'Đỏ ra xe: trực xe thứ hai.'],
  ];
  const P18 = P14.concat(V1, [[1, 2, 1, 6, 'Pháo 2 tiến 4: phong toả xe lộ 8 của Đỏ, lại ngừa được Mã 3 tiến 4.']]);
  const SAC = [
    [2, 6, 2, 5, 'Binh 7 tiến 1: thí binh trước.'],
    [2, 4, 2, 5, 'Tốt 3 tiến 1 ăn binh, chắc chắn phải ăn.'],
    [7, 9, 7, 5, 'Bây giờ mới Xe 2 tiến 4.'],
  ];
  // Biến 2: Mã 3 tiến 4 (ván Hồ Vinh Hoa đi tiên thắng), 13:50–16:35.
  const V2 = [
    [6, 7, 5, 5, 'Mã 3 tiến 4.'],
    [3, 0, 4, 1, 'Đen bổ sĩ.'],
    [1, 3, 8, 3, 'Pháo 8 bình 1 đánh tốt biên.'],
    [7, 2, 7, 7, 'Pháo 8 tiến 5: trông như một nước tiên, phong toả xe lộ 2.'],
    [0, 9, 1, 9, 'Đỏ ra xe trái.'],
    [0, 0, 1, 0, 'Đen ra xe.'],
    [8, 3, 6, 3, 'Pháo 1 bình 3 nhắm vào tuyến đáy. Lập tức có nước tiên Xe 2 tiến 2 chém pháo.'],
    [6, 4, 4, 2, 'Tượng 7 thoái 5 (nước giả định trong bài; thực chiến Đen đi Pháo 2 tiến 5). Lùi tượng để ngăn xe chém pháo, nhưng là nước yếu.'],
    [1, 9, 1, 3, 'Xe 8 tiến 6: nước cờ đẳng cấp. Xe ép sang, Đen cực kỳ khó chịu vì mã lộ 3 quá yếu.'],
    [1, 2, 0, 2, 'Giả sử Đen bình pháo đòi đổi xe.'],
    [1, 3, 2, 3, 'Đỏ tất nhiên không đổi mà ép vào.'],
    [1, 0, 1, 2, 'Đen lên xe giữ mã.'],
    [5, 5, 3, 4, 'Mã 4 tiến 6 xông vào. Nước sau Mã 6 tiến 4.'],
  ];

  const art = {
    hunters: { file: 'tranh/hunters.jpg', w: 1280, h: 911, title: 'Thợ săn trong tuyết', by: 'Pieter Bruegel Cha, 1565',
      comp: 'Ba người thợ săn và đàn chó bước chậm, đều, từ đỉnh đồi xuống. Trước mặt họ cả thung lũng mở ra với rất nhiều lối đi.',
      chess: 'Tấn công chậm không phải là không tấn công: tiến vững từng bước, không lao vào trung lộ, và hướng tấn công phong phú hơn.',
      ov: [{ t: 'ring', at: [31, 71], r: 11 }, { t: 'arrow', a: [36, 72], b: [66, 62] }] },
    riderless: { file: 'tranh/riderless.jpg', w: 1280, h: 948, title: 'Cuộc đua ngựa không người cưỡi ở Roma', by: 'Théodore Géricault, 1817',
      comp: 'Trước vạch xuất phát, các mã phu gồng người ghì những con ngựa đang chồm lên. Ngựa khoẻ hơn người, nhưng chưa con nào chạy được.',
      chess: 'Pháo 2 tiến 4 ghì xe lộ 8 của Đỏ lại như thế. Xe bị phong toả thì chưa ra trận được, và Đỏ phải lo để xe kia không bị ghì nốt.',
      ov: [{ t: 'ring', at: [35, 60], r: 9, warn: true }, { t: 'ring', at: [69, 58], r: 10, warn: true }, { t: 'line', a: [22, 70], b: [96, 93] }] },
    duel_cudgels: { file: 'tranh/duel_cudgels.jpg', w: 1280, h: 589, title: 'Đấu gậy', by: 'Francisco de Goya, khoảng 1820–1823',
      comp: 'Hai người đứng sát nhau giữa đồng, chân lún sâu, cùng vung gậy. Không ai lùi được; ai đánh thì cũng đang ở trong tầm gậy của người kia.',
      chess: 'Kiềm chế và phản kiềm chế: xe pháo của anh phong toả tôi, thì cũng chính chúng đang bị tôi ghìm. Tác dụng của lực là tương hỗ.',
      ov: [{ t: 'ring', at: [24, 50], r: 10 }, { t: 'ring', at: [44, 48], r: 10 }, { t: 'arrow', a: [30, 44], b: [39, 44] }, { t: 'arrow', a: [39, 54], b: [30, 54] }] },
  };

  g.LESSON = {
    no: 5,
    title: 'Trực xe trong khai cuộc tấn công chậm',
    lede: 'Ba việc của trực xe khi tấn công chậm: phong toả và phản phong toả, kiềm chế và phản kiềm chế, quá hà để yểm trợ quân phía sau.',
    source: 'Bài 5 – Trực xe trong khai cục tấn công chậm',
    art,
    sections: [
      { nav: 'Tiến tam binh', title: 'Ngũ thất pháo tiến tam binh',
        board: { type: 'line', moves: HEAD.concat(NTP), startCap: 'Thế xuất phát. Trung pháo đối Bình phong mã, lần này Đỏ đi Binh 3 tiến 1.',
          stages: [
            { from: 7, ov: [ring(6, 5)], art: 'hunters' },
            { from: 9, ov: [ring(0, 7), ring(6, 7), { t: 'band', x0: 4, x1: 4, y0: 3, y1: 6, warn: true }] },
            { from: 11, ov: [ring(4, 7), ring(2, 7)] },
            { from: 13, ov: [ring(4, 7), ring(2, 7), ring(6, 7), ring(0, 7), ring(7, 9), ring(0, 8)] },
          ] },
        body: [
          ['p', 'Hai bài trước nói về trực xe và hoành xe trong khai cuộc tấn công nhanh. Bài này chuyển sang dạng tấn công chậm.'],
          ['moves'],
          ['p', 'Sau Binh 3 tiến 1 và nhất là sau khi mã biên nhảy lên, Đỏ chỉ còn một mã ở phía trung lộ. Vì vậy các khai cuộc tiến tam binh đại đa số thuộc dạng tấn công chậm, tuy cũng có số ít biến giao tranh nảy lửa.'],
          ['key', 'Nếu cấp tiến trung binh là khai cuộc tấn công nhanh nổi tiếng nhất, thì Ngũ thất pháo tiến tam binh có lẽ là khai cuộc tấn công chậm nổi tiếng nhất.'],
          ['p', 'Vì sao nó trường tồn? Chỉ cần dùng kỳ lý mà soi. Đỏ đã ra đủ song xe, song mã, song pháo, hai cánh cân bằng, quân đứng trên yếu đạo. Đen cũng không kém: ra xe và hai mã rồi đi ngoại mã phong xe.'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (0:22–2:25).'],
          ['artslot'],
        ] },

      { nav: 'Đổi hướng sớm', title: 'Bên đi sau cũng có quyền lựa chọn',
        board: { type: 'chips', items: [
          { name: 'Đen: tốt 1 tiến 1', pre: HEAD, moves: NTP.slice(0, 1), ov: [ring(0, 4)],
            say: '<em>Tốt 1 tiến 1</em> là đi vào Ngũ thất pháo tiến tam binh. Thế trận này biến hoá nhiều, và quyền lựa chọn chủ yếu nằm ở Đỏ.' },
          { name: 'Đen: tượng 3 tiến 5', pre: HEAD, moves: BT.slice(0, 1), ov: [ring(4, 2)],
            say: '<em>Tượng 3 tiến 5</em>: bay tượng phải, củng cố trung lộ. Xét về kỳ lý không có vấn đề gì lớn. Đây là phương án cho người đi sau không muốn vào Ngũ thất pháo tiến tam binh.' },
          { name: 'Đỏ đáp: Xe 9 tiến 1', pre: HEAD, moves: BT.slice(0, 1).concat([[0, 9, 0, 8, 'Xe 9 tiến 1.']]), ov: [arrow([0, 8], [3, 8]), arrow([0, 8], [2, 8])],
            say: '<em>Xe 9 tiến 1</em> hợp kỳ lý: xuất động quân chủ lực. Xe này có hai hướng: Xe 9 bình 6 chiếm lộ trong, hoặc Xe 9 bình 7 rồi Binh 7 tiến 1 đánh thông lộ 7.' },
          { name: 'Đỏ đáp: Pháo 8 tiến 4', pre: HEAD, moves: BT.slice(0, 2), ov: [ring(1, 3), arrow([1, 3], [5.6, 3])],
            say: '<em>Pháo 8 tiến 4</em>: thành Ngũ bát pháo, nhắm vào ẩn hoạ sau nước bay tượng. Bài này giảng biến này.' },
        ] },
        body: [
          ['p', 'Đỏ không dựng trung pháo thì không có Ngũ thất pháo tiến tam binh; Đỏ tiến binh 7 thay vì binh 3 thì lại là biến khác. Người đi tiên giữ phần lớn quyền chủ động. Nhưng không phải cứ đi sau là hết quyền chọn.'],
          ['p', 'Đối thủ đã chọn Ngũ thất pháo tiến tam binh, hẳn họ rất quen biến này. Nếu mình không hiểu rõ mà cứ đi theo thì khó tránh thiệt.'],
          ['key', 'Một lối tư duy quan trọng của bên đi sau: nếu không giỏi một biến, hãy cân nhắc đổi nước từ sớm, tìm biến mình nắm chắc hơn.'],
          ['hint', 'Bấm để xem hai lựa chọn của Đen và hai cách Đỏ đáp lại nước bay tượng.'],
          ['chips'],
          ['say'],
          ['src', 'Video 2:25–5:19. Biến hữu tượng theo khoá học của quốc tế đại sư Nhiếp Thiết Văn trên Thiên Thiên Tượng Kỳ.'],
        ] },

      { nav: 'Một tên ba đích', title: 'Bay tượng: có lợi thì có hại',
        board: { type: 'line', pre: HEAD, moves: BT, startCap: 'Thế sau Mã 8 tiến 9. Đen sẽ bay tượng.',
          stages: [
            { from: 1, ov: [ring(4, 2)] },
            { from: 2, ov: [arrow([1, 3], [5.6, 3], true), ring(6, 3, true), ring(6, 2, true), ring(6, 0, true)] },
            { from: 3, ov: [ring(6, 4), ring(6, 5)] },
            { from: 5, ov: [ring(6, 4, true)] },
          ] },
        body: [
          ['p', 'Củng cố trung lộ trong khai cuộc tất nhiên là hợp lý. Vậy sao ba nguyên tắc lớn chỉ nói về quân chủ lực mà không nhắc tới chuyện này? Vì sĩ, tượng là quân nhỏ so với xe, mã, pháo: khi hệ thống hoá nguyên tắc thì phải nắm cái lớn trước.'],
          ['p', 'Tác dụng của sĩ, tượng vẫn không thể xem nhẹ. Đối phương đánh trung lộ thật thì không thể không bổ. Nhưng bổ sĩ, tượng cũng có nguyên tắc: <em>cờ dở hay bổ tượng loạn</em>.'],
          ['moves'],
          ['key', 'Tượng bay lên thì nhất định có lợi có hại. Vẫn là pháo đánh con tốt ấy, nhưng vì Đen đã bay tượng 3, Pháo 8 bình 3 thành một mũi tên trúng ba đích: bắt tốt, ép mã, nhòm tượng đáy.'],
          ['p', 'Trong khai cuộc, tượng cao vốn không tốt lắm. Nhưng so với việc để pháo Đỏ đánh sang thì Đen vẫn vui vẻ nhận kết quả này.'],
          ['p', 'Câu hỏi thầy Triệu để lại: nếu Đỏ đi Pháo 8 tiến 4 <em>trước khi</em> Đen bay tượng, thì Đen nên bay tượng nào?'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (3:55–8:14).'],
        ] },

      { nav: 'Phong toả xe nào', title: 'Pháo Đen lên đâu để phong toả?',
        board: { type: 'chips', art: 'riderless', items: [
          { name: 'Pháo 2 tiến 4', pre: P14, moves: V1.concat([[1, 2, 1, 6, 'Pháo 2 tiến 4.']]), ov: [ring(1, 6), { t: 'band', x0: 1, x1: 1, y0: 6, y1: 9, warn: true }],
            say: '<em>Pháo 2 tiến 4</em> là nước bình thường: tạm ngăn Mã 3 tiến 4, đồng thời phong toả được xe lộ 8 của Đỏ.' },
          { name: 'Pháo 8 tiến 4', pre: P14, moves: V1.concat([[7, 2, 7, 6, 'Pháo 8 tiến 4.'], [6, 7, 5, 5, 'Mã 3 tiến 4 bắt pháo, được tiên.']]), ov: [ring(5, 5), arrow([5, 5], [6.7, 5.8], true)],
            say: '<em>Pháo 8 tiến 4</em> thì rõ ràng không được: Đỏ Mã 3 tiến 4 lại là nước tiên, Đen bị bắt hỏng ngay.' },
          { name: 'Pháo 2 tiến 5', pre: P14, moves: V1.concat([[1, 2, 1, 7, 'Pháo 2 tiến 5.'], [6, 7, 5, 5, 'Mã 3 tiến 4 nhảy ra.']]), ov: [ring(5, 5), arrow([5, 5], [3, 4]), arrow([3, 4], [5, 3])],
            say: '<em>Pháo 2 tiến 5</em> không lý tưởng lắm vì giúp Đỏ Mã 3 tiến 4 nhảy ra. Nước sau Mã 4 tiến 6 rồi Mã 6 tiến 4, mã đi như rồng bay, khá nguy hiểm.' },
        ] },
        body: [
          ['p', 'Sau khi Đen có tượng cao, Đỏ có mấy lựa chọn: Pháo 8 bình 7 hoặc Pháo 8 bình 1, đều để chuẩn bị Xe 9 bình 8 ra trực xe; hoặc Mã 3 tiến 4. Biến thứ nhất: Pháo 8 bình 7 ép mã, hai bên cùng ra xe.'],
          ['p', 'Đến lượt Đen, pháo chắc chắn phải động, và sẽ tính chuyện phong toả. Phong toả xe nào?'],
          ['hint', 'Bấm từng nước pháo của Đen.'],
          ['chips'],
          ['say'],
          ['key', 'Xe lộ 8 tạm bị phong toả. Vậy Đỏ phải tính: xe còn lại không thể để bị phong toả nốt.'],
          ['src', 'Video 8:14–9:44.'],
          ['artslot'],
        ] },

      { nav: 'Quá hà hay tuần hà', title: 'Xe lộ 2 lên đâu?',
        board: { type: 'chips', items: [
          { name: 'Xe 2 tiến 6', pre: P18, moves: [[7, 9, 7, 3, 'Xe 2 tiến 6 ép sang.'], [6, 2, 5, 4, 'Mã 7 tiến 6 xông ra.']], ov: [ring(7, 3), ring(5, 4), arrow([6, 4], [4, 2])],
            say: '<em>Xe 2 tiến 6.</em> Tấn công nhanh thì phải ép sang để tỏ thái độ. Nhưng đây là tấn công chậm, áp lực ở các mặt khác không mạnh. Đen mã 7 tiến 6 xông ra, nước sau còn tượng 7 thoái 5 được tiên, nhân tiện giải quyết luôn tượng cao. Không phải không đi được, nhưng tác dụng không rõ.' },
          { name: 'Xe 2 tiến 4', pre: P18, moves: [[7, 9, 7, 5, 'Xe 2 tiến 4: tuần hà.'], [7, 2, 8, 2, 'Pháo 8 bình 9 đòi đổi xe.']], ov: [{ t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }, arrow([7, 0], [7, 4.6], true)],
            say: '<em>Xe 2 tiến 4</em> có hai mục đích: Binh 7 tiến 1 đổi binh rồi xe đánh sang; hoặc Binh 9 tiến 1 rồi Mã 9 tiến 8. Mục đích rõ, nhưng thủ pháp chưa già dặn: Đen bình pháo đòi đổi xe, Đỏ khó xử. Đổi thì xe lộ 8 còn đang bị phong toả. Không đổi thì xe đi đâu?' },
          { name: 'Tránh: Xe 2 bình 4', pre: P18, moves: [[7, 9, 7, 5, 'Xe 2 tiến 4.'], [7, 2, 8, 2, 'Pháo 8 bình 9.'], [7, 5, 5, 5, 'Xe 2 bình 4.'], [7, 0, 7, 6, 'Xe 8 tiến 6 theo vào.']], ov: [ring(7, 6, true), arrow([7, 6], [6.4, 6], true)],
            say: '<em>Xe 2 bình 4</em> thì Đen xe 8 tiến 6 theo vào, nước sau doạ bình xe sang ép mã. Đỏ đi Binh 9 tiến 1 đã không kịp.' },
          { name: 'Tránh: Xe 2 bình 3', pre: P18, moves: [[7, 9, 7, 5, 'Xe 2 tiến 4.'], [7, 2, 8, 2, 'Pháo 8 bình 9.'], [7, 5, 6, 5, 'Xe 2 bình 3 đánh tượng.'], [6, 0, 4, 2, 'Đen cứ bay tượng.'], [0, 6, 0, 5, 'Binh 9 tiến 1.'], [6, 2, 5, 4, 'Đen nhảy mã.'], [0, 7, 1, 5, 'Mã 9 tiến 8.'], [5, 4, 4, 6, 'Mã ăn binh đầu, lại bắt xe.']], ov: [ring(4, 6, true), arrow([4, 6], [5.6, 5.2], true)],
            say: '<em>Xe 2 bình 3</em> đánh tượng, Đen vui vẻ bay tượng. Đỏ tiến binh, nhảy mã thì mã Đen ăn binh đầu rồi bắt luôn xe. Vị trí xe ở lộ 3 rốt cuộc bị đối phương lợi dụng.' },
        ] },
        body: [
          ['p', 'Trực xe trong tấn công chậm làm việc khá giống trong tấn công nhanh, nhưng không hoàn toàn như nhau.'],
          ['hint', 'Bấm từng phương án của Đỏ.'],
          ['chips'],
          ['say'],
          ['key', 'Xe tuần hà là hướng đúng, nhưng nâng xe lên ngay thì Đen đòi đổi được. Vấn đề nằm ở thứ tự nước đi.'],
          ['src', 'Các phương án được đi thử trên bàn cờ trong video (9:44–11:55).'],
        ] },

      { nav: 'Thí binh trước', title: 'Thí binh rồi mới nâng xe',
        board: { type: 'chips', items: [
          { name: 'Thứ tự đúng', pre: P18, moves: SAC, ov: [{ t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }, arrow([7, 5], [2.6, 5]), ring(2, 5, true)],
            say: '<em>Binh 7 tiến 1</em>, Đen phải ăn, rồi <em>Xe 2 tiến 4</em>. Xe lên tuần hà mà đang bắt luôn con tốt vừa qua sông.' },
          { name: 'Đen vẫn đổi xe', pre: P18, moves: SAC.concat([[7, 2, 8, 2, 'Pháo 8 bình 9.'], [7, 5, 2, 5, 'Xe ăn tốt, thuận thế sang cánh trái.']]), ov: [ring(2, 5), arrow([2, 5], [2, 2.6])],
            say: '<em>Đen không còn đổi được nữa.</em> Bình pháo thì Đỏ thuận thế ăn tốt đánh sang, khỏi mất một nước tránh. Hiệu suất rất cao.' },
          { name: 'Tốt 3 tiến 1', pre: P18, moves: SAC.concat([[2, 5, 2, 6, 'Tốt 3 tiến 1 chạy.'], [0, 7, 2, 6, 'Mã ăn tốt.'], [1, 6, 4, 6, 'Pháo đánh binh đầu.'], [6, 7, 4, 6, 'Mã ăn pháo.'], [1, 0, 1, 9, 'Xe ăn xe.'], [4, 6, 2, 7, 'Mã về bắt lại xe. Đen thiếu một quân.']]), ov: [ring(2, 7), arrow([2, 7], [1.2, 8.6])],
            say: '<em>Con tốt chạy không thoát.</em> Tốt 3 tiến 1 thì mã ăn luôn, vì Đen không đánh được binh đầu: pháo đánh, mã ăn, xe ăn xe, mã quay về bắt lại xe, Đen thiếu một quân.' },
          { name: 'Tốt 3 bình 2', pre: P18, moves: SAC.concat([[2, 5, 1, 5, 'Tốt 3 bình 2 né.'], [0, 6, 0, 5, 'Binh 9 tiến 1.']]), ov: [ring(1, 5, true), arrow([0, 5], [0.8, 5])],
            say: '<em>Tốt 3 bình 2</em> né thì Đỏ có nhiều cách: Binh 9 tiến 1 để ăn chết con tốt, khá phổ biến; hoặc Mã 9 tiến 7 nhảy ra cũng được.' },
        ] },
        body: [
          ['p', 'Sau Pháo 2 tiến 4 của Đen, Đỏ đi một nước hiệu suất rất cao: Binh 7 tiến 1.'],
          ['hint', 'Bấm để xem thứ tự đúng và ba cách Đen thử đáp lại.'],
          ['chips'],
          ['say'],
          ['key', 'Nâng xe trước thì Đen chắc chắn đổi. Thí binh trước rồi mới nâng xe thì Đen không đổi được. Điều kiện để thí binh là con tốt ăn binh xong phải chạy không thoát.'],
          ['p', 'Con tốt qua sông của Đen thành ra như gân gà: ăn không ngon, bỏ thì tiếc. Đây là thủ đoạn rất phổ biến của Đỏ để tranh hiệu suất xuất xe.'],
          ['src', 'Video 11:55–13:38.'],
        ] },

      { nav: 'Phản kiềm chế', title: 'Kiềm chế và phản kiềm chế',
        board: { type: 'line', pre: P14, moves: V2, startCap: 'Trở lại thế sau khi Đen có tượng cao. Lần này Đỏ không đi Pháo 8 bình 7 mà đi Mã 3 tiến 4.',
          stages: [
            { from: 1, ov: [ring(5, 5)] },
            { from: 4, ov: [ring(7, 7, true), { t: 'band', x0: 7, x1: 7, y0: 7, y1: 9, warn: true }] },
            { from: 7, ov: [ring(6, 3), arrow([6, 3], [6, 0.5]), arrow([7, 9], [7, 7.5]), ring(7, 7, true)], art: 'duel_cudgels' },
            { from: 8, ov: [ring(4, 2)] },
            { from: 9, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(1, 3), ring(2, 2, true)] },
            { from: 11, ov: [ring(2, 3), ring(2, 2, true)] },
            { from: 13, ov: [ring(3, 4), arrow([3, 4], [5, 3]), ring(2, 3), ring(6, 3)] },
          ] },
        body: [
          ['p', 'Ván minh hoạ là một trận kinh điển Hồ Vinh Hoa đi tiên thắng. Ta vẫn nhìn nó từ góc độ trực xe.'],
          ['moves'],
          ['key', 'Trên các lộ xe, ngoài phong toả và phản phong toả còn có kiềm chế và phản kiềm chế. Xe pháo của anh phong toả tôi, nhưng ngược lại tôi cũng đang ghìm xe pháo của anh. Anh ép tôi, tôi kiềm chế anh; ai mạnh hơn thường không rõ ngay.'],
          ['p', 'Tượng 7 thoái 5 chỉ là lùi một con tượng để đỡ đòn muộn cung, sao lại yếu? Vì Đỏ đáp ngay Xe 8 tiến 6. Bề ngoài hai bên ép nhau ngang ngửa, thực tế Đen rất khó chịu. Người chơi có trình độ nhất định phải tìm ra được nước này.'],
          ['h', 'Tấn công chậm không phải là không tấn công'],
          ['list', [
            'Đỏ giữ nhịp tấn công cân bằng, tiến vững. Trực xe qua sông để kiềm chế, yểm trợ cho quân phía sau tiến lên.',
            'Tấn công nhanh đại thể đánh từ trung lộ; tấn công chậm thì hướng đánh phong phú hơn: mã vào lộ trong, mã ngoạ tào, pháo lộ 3, sau này còn Pháo 5 bình 3 đánh mã.',
            'Nhiều khi chưa cần thành thế công ngay. Xe đang ép mã pháo đối phương là đã lợi về so sánh lực lượng; quân dư đem dùng ở khu vực khác. Có thế công thì tổ chức tấn công, chưa có thì chiếm chút thực lợi cũng tốt.',
          ]],
          ['h', 'Tổng kết ba tác dụng của trực xe'],
          ['list', [
            '<b>Phong toả và phản phong toả:</b> anh không phong toả tôi thì tôi kiềm chế anh; anh phong toả thì tôi phản phong toả.',
            '<b>Kiềm chế và phản kiềm chế:</b> xe pháo đang giữ tôi cũng là đang bị tôi ghìm, có cơ hội là tôi ăn pháo. Trong ván thực chiến, Đỏ nhờ thủ pháp kiềm chế mà ăn được một quân.',
            '<b>Quá hà xa:</b> không gian phát huy lớn nhất vẫn là chiếm hàng tốt đối phương, rồi phối hợp quân phía sau đánh nhiều điểm. Bên cạnh đó là tuần hà xa, với thủ pháp thí binh trước để ra quân nhanh hơn.',
          ]],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (13:43–16:35), tổng kết 18:09–19:26. Từ nước Tượng 7 thoái 5 trở đi là biến giả định do thầy Triệu phân tích, không phải nước thực chiến.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Nếu Đỏ đi Pháo 8 tiến 4 trước khi Đen bay tượng, Đen nên bay tượng nào? (Câu thầy Triệu hỏi người xem.)',
          'Trong thế Ngũ thất pháo tiến tam binh, Đen có những lựa chọn nào? Bài này chưa bàn.',
          'Xe 9 tiến 1 rồi Xe 9 bình 7, Binh 7 tiến 1 đánh thông lộ 7 diễn ra thế nào?',
          'Trong ván thực chiến Đen đi Pháo 2 tiến 5 chứ không lùi tượng. Đỏ đã dùng thủ pháp kiềm chế nào để ăn được quân?',
        ],
        goals: [
          'Kể được ba tác dụng của trực xe trong khai cuộc tấn công chậm.',
          'Thuộc thủ pháp thí binh rồi mới nâng xe tuần hà, và điều kiện để dùng nó.',
          'Gặp một nước bổ sĩ, bay tượng thì biết hỏi: nó để lại ẩn hoạ gì?',
        ],
        mcq: [
          { q: 'Vì sao các khai cuộc tiến tam binh đa số thuộc dạng tấn công chậm?', a: ['Vì Đỏ không ra xe', 'Vì sau Binh 3 tiến 1 và mã biên, Đỏ khó còn tấn công từ trung lộ', 'Vì Đen luôn phản công trước'], ok: 1 },
          { q: 'Bên đi sau không quen một biến lớn thì nên làm gì?', a: ['Cân nhắc đổi nước từ sớm, tìm biến mình nắm chắc hơn', 'Cứ đi theo sách', 'Đổi hết quân chủ lực'], ok: 0 },
          { q: 'Sau khi Đen bay tượng 3 tiến 5, Pháo 8 bình 3 trúng ba đích nào?', a: ['Bắt xe, bắt pháo, chiếu tướng', 'Bắt tốt biên, ép sĩ, nhòm xe', 'Bắt tốt, ép mã, nhòm tượng đáy'], ok: 2 },
          { q: 'Vì sao trong biến 1 Đen đi Pháo 2 tiến 4 chứ không phải Pháo 8 tiến 4?', a: ['Vì Pháo 8 tiến 4 phạm luật', 'Vì Đỏ có Mã 3 tiến 4 được tiên, Đen bị bắt hỏng ngay', 'Vì pháo lộ 8 bị ghim'], ok: 1 },
          { q: 'Thứ tự đúng để đưa xe lộ 2 lên tuần hà là gì?', a: ['Xe 2 tiến 4 rồi Binh 7 tiến 1', 'Xe 2 tiến 6 rồi lùi về', 'Binh 7 tiến 1 thí binh trước, rồi Xe 2 tiến 4'], ok: 2, why: 'Nâng xe trước thì Đen bình pháo đòi đổi. Thí binh trước thì Đen đổi là Đỏ ăn tốt đánh sang ngay.' },
          { q: 'Sau Tượng 7 thoái 5, nước cờ đẳng cấp của Đỏ là gì?', a: ['Xe 8 tiến 6', 'Xe 2 tiến 2 ăn pháo', 'Pháo 5 tiến 4'], ok: 0 },
          { q: 'Tấn công chậm khác tấn công nhanh ở điểm nào?', a: ['Tấn công chậm là không tấn công', 'Tấn công chậm chỉ đánh ở trung lộ', 'Tấn công chậm tiến vững, hướng tấn công phong phú hơn; tấn công nhanh đại thể đánh từ trung lộ'], ok: 2 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
