// Dữ liệu bài 12: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Đối binh cục chuyển sang tán thủ (0:27–1:16).
  const OPEN = [
    [2, 6, 2, 5, 'Tiên nhân chỉ lộ.'],
    [6, 3, 6, 4, 'Đen cũng tiến tốt: đối binh cục.'],
    [1, 9, 2, 7, 'Đỏ ra mã.'],
    [7, 0, 6, 2, 'Đen ra mã.'],
    [0, 9, 0, 8, 'Đỏ nâng một hoành xe.'],
    [6, 0, 4, 2, 'Đen bay tượng.'],
    [6, 9, 4, 7, 'Đỏ cũng bay tượng: ván cờ từ Tiên nhân chỉ lộ chuyển sang tán thủ. Nếu đi Pháo 2 bình 5 dựng trung pháo thì thế trận khác hẳn.'],
    [1, 0, 0, 2, 'Mã 2 tiến 1. Lúc này Đen chắc chắn phải nhảy mã biên, để sau đó nâng hoành xe.'],
  ];
  // Xe 9 bình 3, Đen ra xe bình thường (2:45–3:52).
  const X3_THUONG = [
    [0, 8, 6, 8, 'Xe 9 bình 3: chuẩn bị đánh thông lộ 3.'],
    [0, 0, 0, 1, 'Đen ra xe bình thường.'],
    [6, 6, 6, 5, 'Binh 3 tiến 1, đòi đổi.'],
    [6, 4, 6, 5, 'Đen ăn.'],
    [6, 8, 6, 5, 'Xe ăn lại. Qua một lần đổi quân, xe Đỏ ra thuận lợi và đứng ngay ở tuần hà.'],
    [0, 1, 5, 1, 'Đen đưa xe sang chiếm lộ trong.'],
    [7, 9, 6, 7, 'Mã nhảy lên rất thoải mái. Đỏ thành hình bình phong mã, cấu trúc rất tốt. Đến đây Đen đã có phần thiệt.'],
  ];
  // Xe 9 bình 3, Đen Pháo 8 thoái 2 (3:52–5:34).
  const X3_CHINH = [
    [0, 8, 6, 8, 'Xe 9 bình 3.'],
    [7, 2, 7, 0, 'Pháo 8 thoái 2: Đen đại khái phải đi nước này.'],
    [6, 6, 6, 5, 'Đỏ đổi.'],
    [6, 4, 6, 5, 'Đen ăn.'],
    [6, 8, 6, 5, 'Xe ăn lại.'],
    [7, 0, 6, 0, 'Pháo 8 bình 7 đánh xe: coi như Đen giành lại lộ này.'],
    [6, 5, 7, 5, 'Đỏ không sợ: Xe 3 bình 2, chặn luôn đường Xe 9 bình 8 của Đen.'],
    [0, 0, 0, 1, 'Xe lộ 9 nhất thời khó ra, Đen phải đưa xe lộ 1 ra.'],
    [8, 9, 8, 8, 'Đỏ chắc chắn cũng phải ra xe.'],
    [0, 1, 3, 1, 'Xe 1 bình 4.'],
    [8, 8, 5, 8, 'Xe 1 bình 4. Mỗi bên chiếm một lộ trong, mỗi bên được việc của mình.'],
  ];
  // Mã 2 tiến 4 rồi Xe 1 bình 3 (5:39–9:57).
  const QUAI = [
    [7, 9, 5, 8, 'Mã 2 tiến 4: nhảy quải giác mã. Biến này phổ biến hơn trong các giải đấu.'],
    [0, 0, 0, 1, 'Đen vẫn ra xe.'],
    [8, 9, 6, 9, 'Xe 1 bình 3: lần này xe lộ 1 ra bằng lộ 3.'],
    [0, 1, 5, 1, 'Đen chiếm lộ trong.'],
    [6, 6, 6, 5, 'Đỏ đổi binh.'],
    [6, 4, 6, 5, 'Đen ăn.'],
    [6, 9, 6, 5, 'Xe 3 tiến 4. So với Xe 9 tiến 1, Xe 9 bình 3 rồi Xe 3 tiến 4, cách này nhanh hơn một nước.'],
    [5, 0, 4, 1, 'Đen bổ sĩ. Đừng bỏ qua nước này: nó chuẩn bị Xe 9 bình 6 bắt quải giác mã.'],
    [2, 7, 3, 5, 'Mã 7 tiến 6. Mã rời đi thì pháo lộ 8 có đường sang, Đỏ sẵn Pháo 2 bình 4 để cản.'],
    [7, 2, 7, 1, 'Pháo 8 thoái 1, vẫn tư duy cũ: bình 7 đuổi xe.'],
    [6, 5, 7, 5, 'Xe 3 bình 2.'],
    [7, 1, 6, 1, 'Pháo 8 bình 7.'],
    [3, 5, 2, 3, 'Mã 6 tiến 7 ăn tốt 3. Khai cuộc này đại khái diễn biến đến đây.'],
  ];
  // Xe 9 bình 4, Đen ra xe, Đỏ lên mã (10:33–10:56).
  const LO_TRONG = OPEN.concat([
    [0, 8, 5, 8, 'Xe 9 bình 4: hoành xe chiếm lộ trong. Chín phần mười trường hợp đây không phải lựa chọn sai.'],
    [0, 0, 0, 1, 'Đen ra xe.'],
    [7, 9, 6, 7, 'Mã 2 tiến 3.'],
  ]);
  const X13 = [[0, 1, 2, 1, 'Xe 1 bình 3: cách kín đáo. Nó cho Đỏ một cơ hội lựa chọn.']];
  // Đỏ nâng xe bình thường (11:48–12:08).
  const D_NANG = X13.concat([
    [5, 8, 5, 5, 'Đỏ thoả hiệp, nâng xe như bình thường.'],
    [2, 3, 2, 4, 'Tốt 3 tiến 1.'],
    [2, 5, 2, 4, 'Đỏ ăn.'],
    [2, 1, 2, 4, 'Xe Đen ra thuận lợi bằng lộ 3.'],
    [2, 7, 3, 5, 'Đỏ cũng đã lên mã, xe chiếm tuần hà.'],
  ]);
  // Mã 7 tiến 6 (12:37–13:37).
  const D_MA = X13.concat([
    [2, 7, 3, 5, 'Mã 7 tiến 6: cũng khá phổ biến.'],
    [2, 3, 2, 4, 'Đen tiến tốt.'],
    [1, 7, 2, 7, 'Pháo 8 bình 7, định dùng pháo kiềm chế.'],
    [2, 1, 3, 1, 'Xe 3 bình 4: nước tiên của Đen.'],
    [3, 5, 2, 3, 'Bình thường mã nhảy vào.'],
    [3, 1, 3, 7, 'Xe 4 tiến 6 bắt pháo. Pháo chạy thì tốt 3 ăn qua; Đỏ khó xử.'],
  ]);
  // Binh 5 tiến 1 (13:38–15:57).
  const D_BINH5 = X13.concat([
    [4, 6, 4, 5, 'Binh 5 tiến 1: thao tác cao cấp, nhắm đúng vào nước Xe 1 bình 3.'],
    [2, 3, 2, 4, 'Đen khả năng cao sẽ tiến tốt.'],
    [6, 7, 4, 6, 'Mã 3 tiến 5: giữ binh 7.'],
    [2, 4, 2, 5, 'Nếu Đen ăn qua.'],
    [4, 6, 2, 5, 'Mã 5 tiến 7 thuận thế nhảy lên một vị trí cực tốt.'],
    [2, 1, 2, 4, 'Ví dụ Đen nâng xe.'],
    [8, 9, 6, 9, 'Xe 1 bình 3. Hình cờ này Đỏ rất thoải mái.'],
  ]);
  // Tốt 3 tiến 1 ngay (15:59–16:13).
  const T3 = [
    [2, 3, 2, 4, 'Tốt 3 tiến 1: xông lên ngay, không cho Đỏ cơ hội lựa chọn khác.'],
    [2, 5, 2, 4, 'Đỏ ăn.'],
    [0, 1, 2, 1, 'Xe 1 bình 3. Lúc này Đỏ tiến binh giữa thì không kịp nữa.'],
  ];
  // Mã 7 tiến 6, Mã 6 thoái 8, Đen giữ pháo (16:49–20:31).
  const LUI_XE = T3.concat([
    [2, 7, 3, 5, 'Mã 7 tiến 6.'],
    [2, 1, 2, 4, 'Xe ăn lại binh: đoạt sau.'],
    [3, 5, 1, 6, 'Mã 6 thoái 8: mã bắt xe, pháo sau lưng mã đánh pháo. Thủ đoạn phổ biến nhất sau khi lộ 3, lộ 7 được đánh thông.'],
    [2, 4, 2, 2, 'Bắt mã thì mất quân. Đen lùi xe giữ pháo.'],
    [1, 7, 1, 2, 'Đỏ đổi pháo.'],
    [2, 2, 1, 2, 'Xe ăn lại.'],
    [1, 6, 3, 7, 'Mã 8 thoái 6: mã về sĩ giác, một vị trí rất tốt.'],
    [1, 2, 1, 4, 'Xe Đen vẫn phải nâng lên.'],
    [5, 8, 5, 3, 'Xe 4 tiến 5 chiếm giữ.'],
    [0, 2, 2, 3, 'Mã 1 tiến 3: con mã này sớm muộn cũng phải ra.'],
    [5, 9, 4, 8, 'Đỏ bổ trước một sĩ.'],
    [2, 3, 3, 5, 'Mã lại nhảy.'],
    [5, 3, 6, 3, 'Xe 4 bình 3 ép vào mã không có căn.'],
    [8, 0, 6, 0, 'Đen phải Xe 9 bình 7 để giữ.'],
    [8, 9, 5, 9, 'Xe 1 bình 4, không phải Pháo 2 bình 1. Đen lùi pháo định bình sang thì xe lên cản ngay.'],
  ]);
  const DEN_AN = T3.concat([
    [2, 7, 3, 5, 'Mã 7 tiến 6.'],
    [2, 1, 2, 4, 'Xe ăn lại binh.'],
    [3, 5, 1, 6, 'Mã 6 thoái 8.'],
  ]);
  // Pháo 2 tiến 5 (20:54–21:19).
  const P25 = DEN_AN.concat([
    [1, 2, 1, 7, 'Pháo 2 tiến 5 ăn pháo.'],
    [1, 6, 2, 4, 'Mã ăn xe.'],
    [4, 2, 2, 4, 'Tượng ăn mã.'],
    [8, 9, 6, 9, 'Xe 1 bình 3.'],
  ]);
  // Xe 3 bình 6 (21:24–22:06).
  const X36 = DEN_AN.concat([
    [2, 4, 5, 4, 'Xe 3 bình 6 đổi xe: nước cờ rất tinh tế.'],
    [5, 8, 5, 4, 'Đỏ chỉ có thể đổi.'],
    [6, 2, 5, 4, 'Mã ăn lại.'],
    [1, 7, 1, 2, 'Nếu Đỏ đổi tiếp pháo.'],
    [7, 2, 1, 2, 'Pháo ăn lại. Hình trận Đen không còn điểm yếu nào.'],
  ]);
  // Binh tiến trước rồi Mã 7 tiến 8 (22:09–24:40).
  const M78 = T3.concat([
    [2, 4, 2, 3, 'Đỏ không nhảy mã vội, tiến binh xuống trước.'],
    [2, 1, 2, 3, 'Xe ăn binh.'],
    [2, 7, 1, 5, 'Mã 7 tiến 8: vẫn là bắt xe và mở pháo đánh pháo.'],
    [1, 2, 1, 7, 'Có lẽ tốt nhất: Pháo 2 tiến 5 đánh pháo.'],
    [1, 5, 2, 3, 'Mã ăn xe.'],
    [0, 2, 2, 3, 'Mã biên ăn lại, thế là đã nhảy ra.'],
    [8, 9, 6, 9, 'Xe 1 bình 3.'],
  ]);

  const art = {
    rainyday: { file: 'tranh/rainyday.jpg', w: 1280, h: 970, title: 'Phố Paris, ngày mưa', by: 'Gustave Caillebotte, 1877',
      comp: 'Cột đèn chia đôi bức tranh. Phía sau, từ một ngã tư, các con phố toả đi nhiều hướng quanh toà nhà hình mũi tàu.',
      chess: 'Hoành xe vừa nâng lên cũng đứng trước một ngã tư: bình 6, bình 4 hay bình 3. Mỗi lộ dẫn tới một ván cờ khác.',
      ov: [{ t: 'line', a: [50, 3], b: [50, 74] }, { t: 'arrow', a: [40, 72], b: [13, 40] }, { t: 'arrow', a: [40, 72], b: [47, 45] }, { t: 'ring', at: [30, 28], r: 9 }] },
    middelharnis: { file: 'tranh/middelharnis.jpg', w: 1280, h: 948, title: 'Đại lộ ở Middelharnis', by: 'Meindert Hobbema, 1689',
      comp: 'Một con đường thẳng chạy từ mép dưới tranh tới chân trời, hai hàng cây cao viền hai bên. Không có gì chắn ngang.',
      chess: 'Đổi xong binh 3, lộ 3 thành một con đường trống. Xe theo đó lên tuần hà, mã cũng có chỗ nhảy lên.',
      ov: [{ t: 'line', a: [32, 90], b: [46, 74] }, { t: 'line', a: [64, 92], b: [49, 74] }, { t: 'arrow', a: [46, 96], b: [47, 77] }] },
    ambassadors: { file: 'tranh/ambassadors.jpg', w: 1280, h: 1261, title: 'Các đại sứ', by: 'Hans Holbein Con, 1533',
      comp: 'Hai người đứng ở hai mép tranh, ngang hàng nhau, mỗi người tựa một đầu chiếc kệ bày đầy dụng cụ.',
      chess: 'Mỗi bên chiếm một lộ trong, mỗi bên được việc của mình. Đó là cấu trúc cơ bản của khai cuộc này: hai bên đều đủ sức giao tranh.',
      ov: [{ t: 'poly', pts: [[2, 9], [40, 9], [40, 93], [2, 93]] }, { t: 'poly', pts: [[72, 10], [99, 10], [99, 90], [72, 90]] }] },
    cardsharps: { file: 'tranh/cardsharps.jpg', w: 1280, h: 921, title: 'Những kẻ bạc bịp', by: 'Caravaggio, khoảng 1594',
      comp: 'Chàng trai mải nhìn bài của mình. Kẻ đứng sau liếc bài và ra hiệu; kẻ ngồi trước thò tay ra sau lưng rút lá bài giấu sẵn.',
      chess: 'Mã 6 thoái 8 là một nước mang hai mối đe doạ: con mã bắt xe, còn khẩu pháo nấp sau lưng nó đánh pháo. Đen chỉ đỡ được một.',
      ov: [{ t: 'ring', at: [35, 53], r: 6 }, { t: 'ring', at: [48, 27], r: 5, warn: true }, { t: 'ring', at: [85, 76], r: 6, warn: true }, { t: 'arrow', a: [42, 20], b: [36, 45], warn: true }] },
  };

  g.LESSON = {
    no: 12,
    title: 'Xuất xe lộ 3 và lộ 7',
    lede: 'Trong cờ tán thủ, đổi một binh để mở lộ 3 hoặc lộ 7 là cách ra xe chính thống: xe lên tuần hà, mã có đường nhảy.',
    source: 'Bài 12 – Xuất xe lộ 3 và lộ 7',
    art,
    sections: [
      { nav: 'Thế trận', title: 'Từ đối binh cục sang tán thủ',
        board: { type: 'line', moves: OPEN, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để đi tám nước mở đầu.',
          stages: [
            { from: 1, ov: [ring(2, 5)] },
            { from: 2, ov: [ring(2, 5), ring(6, 4)] },
            { from: 5, ov: [ring(0, 8)] },
            { from: 7, ov: [ring(4, 7), ring(4, 2)] },
            { from: 8, ov: [ring(0, 8), ring(8, 9)] },
          ] },
        body: [
          ['p', 'Bài trước nói về đại xuất xe. Bài này nói về một cách ra xe phổ biến hơn, có thể coi là chính thống, và phần lớn xuất hiện trong cờ tán thủ: <em>ra xe bằng lộ 3, lộ 7</em>.'],
          ['moves'],
          ['dev'],
          ['p', 'Đến đây Đỏ có một lựa chọn quan trọng. Xét theo nguyên tắc khai cuộc thì hướng đi khá rõ, vẫn là chuyện của xe:'],
          ['list', ['hoặc đưa <b>xe lộ 1</b> ra,', 'hoặc cho <b>xe lộ 9</b> đã nâng lên đi tranh chiếm yếu đạo.']],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (0:27–1:40), đối chiếu với khung hình.'],
        ] },

      { nav: 'Ba ngả', title: 'Hoành xe đi đâu: lộ 6, lộ 4 hay lộ 3?',
        board: { type: 'chips', art: 'rainyday', items: [
          { name: 'Xe 9 bình 6', moves: OPEN.concat([[0, 8, 3, 8, 'Xe 9 bình 6.']]), ov: [ring(3, 8, true), ring(2, 7), arrow([2, 7], [3, 5.3], true)],
            say: '<em>Không khuyến khích.</em> Vị trí này hơi kỳ lạ. Sau này Mã 7 tiến 6 nhảy lên thì mã ở trước, xe ở sau, dễ bị kiềm chế. Còn nếu Xe 6 tiến 3 thì lúc nào cũng có thể gặp nước tiên Mã 7 tiến 6 của Đen. Xét về hình cờ là không hợp lý.' },
          { name: 'Xe 9 bình 4', moves: OPEN.concat([[0, 8, 5, 8, 'Xe 9 bình 4.']]), ov: [ring(5, 8), { t: 'band', x0: 5, x1: 5, y0: 1, y1: 8 }],
            say: '<em>Chiếm lộ trong.</em> Ai đã học về hoành xe đều thấy ngay yếu đạo này. Biến Xe 9 bình 4 để dành đến nửa sau của bài.' },
          { name: 'Xe 9 bình 3', moves: OPEN.concat([[0, 8, 6, 8, 'Xe 9 bình 3.']]), ov: [ring(6, 8), arrow([6.4, 8], [6.4, 4.6]), ring(6, 6)],
            say: '<em>Đề xuất của bài này.</em> Xe đứng sau binh 3, chuẩn bị Binh 3 tiến 1 để đánh thông lộ 3.' },
        ] },
        body: [
          ['p', 'Muốn cho hoành xe tranh chiếm yếu đạo thì trước hết nghĩ đến lộ trong. Chiếm lộ trong có hai hình thức: Xe 9 bình 6 và Xe 9 bình 4. Nhưng còn một ngả thứ ba.'],
          ['chips'],
          ['say'],
          ['src', 'Video 1:40–2:55.'],
          ['artslot'],
        ] },

      { nav: 'Thông lộ 3', title: 'Lợi ích thứ nhất: mở đường cho mã',
        board: { type: 'line', pre: OPEN, moves: X3_THUONG, startCap: 'Thế trận sau tám nước, lượt Đỏ.',
          stages: [
            { from: 0, ov: [], art: 'middelharnis' },
            { from: 1, ov: [ring(6, 8), ring(6, 6)] },
            { from: 3, ov: [ring(6, 5)] },
            { from: 5, ov: [{ t: 'band', x0: 6, x1: 6, y0: 3, y1: 9 }, ring(6, 5)] },
            { from: 7, ov: [{ t: 'band', x0: 6, x1: 6, y0: 3, y1: 9 }, ring(6, 7), ring(2, 7)] },
          ] },
        body: [
          ['p', 'Xem trường hợp đơn giản trước: sau Xe 9 bình 3, Đen cứ ra xe bình thường.'],
          ['moves'],
          ['key', 'Chỉ bằng một lần đổi quân, Đỏ đánh thông lộ 3 rất nhanh, và mã chính nhảy lên rất thoải mái.'],
          ['p', 'Hai mã chính sẽ phát huy tác dụng gì trong diễn biến sau đó là chuyện của chuyên đề về mã. Lúc này chỉ cần nhớ: đi đến đây Đen đã có phần thiệt.'],
          ['src', 'Video 2:59–3:52.'],
          ['artslot'],
        ] },

      { nav: 'Phong toả', title: 'Lợi ích thứ hai: phong toả đường xe đối phương',
        board: { type: 'line', pre: OPEN, moves: X3_CHINH, startCap: 'Thế trận sau tám nước, lượt Đỏ. Lần này Đen đề phòng trước.',
          stages: [
            { from: 2, ov: [ring(7, 0), arrow([7, 0], [6.2, 0])] },
            { from: 6, ov: [arrow([6, 0], [6, 4.4], true), ring(6, 5, true)] },
            { from: 7, ov: [{ t: 'band', x0: 7, x1: 7, y0: 0, y1: 7 }, ring(7, 5), ring(7, 7), ring(8, 0, true)] },
            { from: 10, ov: [{ t: 'band', x0: 7, x1: 7, y0: 0, y1: 7 }, ring(3, 1)] },
            { from: 11, ov: [{ t: 'band', x0: 3, x1: 3, y0: 1, y1: 8 }, { t: 'band', x0: 5, x1: 5, y0: 1, y1: 8 }, ring(8, 0, true)], art: 'ambassadors' },
          ] },
        body: [
          ['p', 'Vì vậy khi Đỏ đi Xe 9 bình 3, Đen đại khái phải lùi pháo, chờ xe Đỏ lên là bình pháo đuổi.'],
          ['moves'],
          ['p', 'Bình thường muốn chiếm lộ 2, lộ 8 ta phải Xe 1 bình 2 rồi lại bình pháo để lộ xe. Ở đây Đỏ đi đường vòng: xe ra bằng lộ 3, sang lộ 2 đứng ở tuần hà, còn pháo lộ 2 vẫn nguyên chỗ và phát huy tác dụng lớn.'],
          ['key', 'Ngoài việc mở đường cho mã, ra xe lộ 3, lộ 7 còn phong toả được đường xe của đối phương.'],
          ['p', 'Ẩn hoạ nhỏ duy nhất của Đen là xe lộ 9 nhất thời chưa triển khai được. Nhìn tổng thể, hình trận Đen vẫn vững, hai bên đủ sức giao tranh.'],
          ['src', 'Video 3:52–5:34.'],
          ['artslot'],
        ] },

      { nav: 'Xe 1 bình 3', title: 'Quải giác mã rồi Xe 1 bình 3: nhanh hơn một nước',
        board: { type: 'line', pre: OPEN, moves: QUAI, startCap: 'Thế trận sau tám nước, lượt Đỏ. Biến thứ hai: đưa xe lộ 1 ra.',
          stages: [
            { from: 1, ov: [ring(5, 8)] },
            { from: 3, ov: [ring(6, 9), arrow([6.4, 9], [6.4, 5.6])] },
            { from: 7, ov: [{ t: 'line', a: [0.5, 8], b: [4.5, 8] }, ring(5, 8), ring(6, 5)] },
            { from: 8, ov: [arrow([5.4, 1], [5.4, 7.4], true), ring(5, 8, true), ring(8, 0)] },
            { from: 9, ov: [ring(3, 5), arrow([7, 7], [5.6, 7])] },
            { from: 12, ov: [ring(6, 1), ring(7, 5)] },
            { from: 13, ov: [ring(2, 3), ring(7, 5), ring(5, 8, true), ring(6, 1)] },
          ] },
        body: [
          ['p', 'Biến phổ biến hơn trong các giải đấu là <em>Mã 2 tiến 4</em>. Sau đó xe lộ 1 không lên mà bình ngang sang lộ 3. Hoành xe lộ 9 ở tuyến dưới thì đứng yên bảo vệ quải giác mã.'],
          ['moves'],
          ['p', 'Đen không thua thiệt. Đỏ ra xe lộ 3 nhanh, nhưng để lại điểm yếu là quải giác mã. Nếu Đen đi Xe 9 bình 6, Đỏ có Pháo 2 bình 4 cản lại. Đổi một xe lấy hai pháo ở đó thì sao? Trong khai cuộc pháo dễ phát huy hơn mã, nên có quan điểm cho rằng đổi được. Thầy Triệu vẫn cho là Đỏ lợi, và thực tế ít kỳ thủ chọn cách đổi này.'],
          ['key', 'Mỗi nước cờ đều có mục đích. Một nước bổ sĩ trông không đáng kể cũng đang chuẩn bị cho nước bắt mã phía sau.'],
          ['h', 'Thế trận cuối'],
          ['list', [
            '<b>Đỏ:</b> xe ra từ lộ 3 đã tới vị trí phong toả đường xe, mã ăn được tốt 3. Được chút lợi nhỏ.',
            '<b>Đen:</b> hình trận vững, luôn có uy hiếp với quải giác mã. Pháo 8 bình 7 còn giấu thủ đoạn: có dịp thì Mã 7 tiến 6, Đỏ cản thì pháo xuống đáy chiếu tướng. Hướng tiếp theo có thể là Pháo 2 tiến 4, chờ thời cơ đánh sang cánh phải khá yếu của Đỏ.',
          ]],
          ['p', 'Khai cuộc này phổ biến, nên chắc chắn là một thế trận cả hai bên đều chơi được.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (5:39–9:57). Biến đổi xe lấy hai pháo (7:02–8:28) chỉ thuật lại bằng lời.'],
        ] },

      { nav: 'Đen thông lộ 3', title: 'Đến lượt Đen: Xe 1 bình 3 và ba cách đáp của Đỏ',
        board: { type: 'chips', items: [
          { name: 'Đỏ nâng xe', pre: LO_TRONG, moves: D_NANG, ov: [ring(2, 4), ring(5, 5), ring(3, 5)],
            say: '<em>Thoả hiệp.</em> Đen thuận lợi ra xe bằng lộ 3. Đỏ cũng lên được mã, xe chiếm tuần hà, mã đứng vững. Đỏ hơi tốt hơn một chút, Đen hoàn toàn chấp nhận được.' },
          { name: 'Mã 7 tiến 6', pre: LO_TRONG, moves: D_MA, ov: [ring(3, 7), arrow([3, 7], [2.5, 7], true), ring(2, 7, true), ring(2, 4)],
            say: '<em>Không sáng suốt.</em> Đỏ định bình pháo kiềm chế, nhưng gặp ngay nước tiên Xe 3 bình 4 rồi Xe 4 tiến 6 bắt pháo. Pháo chạy thì tốt 3 ăn qua; lùi mã về lại càng khó xử. Đỏ không giành được tiên thủ, dễ thiệt.' },
          { name: 'Binh 5 tiến 1', pre: LO_TRONG, moves: D_BINH5, ov: [ring(2, 5), ring(4, 5), ring(6, 9), arrow([6.4, 9], [6.4, 6.6])],
            say: '<em>Đề xuất.</em> Đen tiến tốt thì Mã 3 tiến 5 giữ binh 7; Đen ăn qua thì Mã 5 tiến 7 nhảy lên vị trí cực tốt, lại nhường lộ cho Xe 1 bình 3. Tiếp theo Đỏ có Binh 3 tiến 1 đánh thông, hoặc Pháo 8 bình 7 đuổi xe rồi mã chiếu ngoạ tào. Người cầm quân đi sau trình độ bình thường rất khó chống đỡ.' },
        ] },
        body: [
          ['p', 'Đen có cơ hội ra xe bằng lộ 3, lộ 7 không? Có, và rất nhiều. Ví dụ Đỏ đi Xe 9 bình 4 chiếm lộ trong, Đen ra xe, Đỏ Mã 2 tiến 3. Lúc này ngoài Xe 1 bình 4, Đen còn có thể đánh thông lộ 3 theo hai cách: <em>Xe 1 bình 3</em> kín đáo, hoặc <em>Tốt 3 tiến 1</em> xông lên ngay. Nhìn qua tưởng giống nhau, thực ra khác nhau một trời một vực.'],
          ['p', 'Với Xe 1 bình 3, vấn đề bản chất là: Đỏ có để Đen thuận lợi tiến tốt 3 hay không?'],
          ['chips'],
          ['say'],
          ['key', 'Khi không có trung pháo, đa số trường hợp đừng tiến binh giữa. Ở đây là ngoại lệ, vì Đen đã đi trước Xe 1 bình 3 và không thể lại bình sang lộ 4: như thế là mất trắng một nước.'],
          ['p', 'Binh 5 tiến 1 có làm tổn hại hình trận một chút, nhưng đi vẫn tốt hơn không đi. Gặp tình huống khác thì phải rất thận trọng.'],
          ['src', 'Video 10:00–15:57.'],
        ] },

      { nav: 'Tốt 3 tiến 1', title: 'Tốt 3 tiến 1: thí trước, đoạt sau',
        board: { type: 'line', pre: LO_TRONG, moves: LUI_XE, startCap: 'Đỏ đã chiếm lộ trong và lên mã. Lượt Đen.',
          stages: [
            { from: 1, ov: [ring(2, 4)] },
            { from: 3, ov: [arrow([2, 1], [2, 3.4]), ring(2, 4, true)] },
            { from: 5, ov: [ring(2, 4), ring(3, 5)] },
            { from: 6, ov: [arrow([1, 6], [1.8, 4.5], true), arrow([1.35, 7], [1.35, 2.6], true), ring(2, 4, true), ring(1, 2, true)], art: 'cardsharps' },
            { from: 7, ov: [ring(2, 2), ring(1, 2)] },
            { from: 10, ov: [ring(3, 7), ring(6, 2, true), { t: 'band', x0: 5, x1: 5, y0: 1, y1: 8 }] },
            { from: 12, ov: [ring(5, 3), ring(6, 2, true), ring(3, 7)] },
            { from: 16, ov: [ring(6, 3), ring(6, 2, true), ring(3, 7)] },
            { from: 18, ov: [ring(5, 9), ring(7, 2), arrow([7, 2], [7, 1.3]), ring(3, 7), ring(6, 2, true)] },
          ] },
        body: [
          ['p', 'Bản chất của Tốt 3 tiến 1 là không cho Đỏ lựa chọn. Tiền đề của nó: binh Đỏ ăn tốt xong thì chạy không thoát. Nhưng trong chiến thuật thí trước đoạt sau có một quan niệm rất quan trọng: <em>lúc đoạt lại, mình có bị đối thủ lợi dụng không?</em>'],
          ['moves'],
          ['p', 'Sau khi đổi pháo và mã lùi về, hai bên trông tương tự nhau. Thực ra Đen đã thiệt rất lớn:'],
          ['list', [
            'Mã Đỏ về sĩ giác là vị trí công thủ song toàn. Mã Đen nhảy lên trông lợi hại, nhưng có sĩ giác mã giữ nên nước chiếu ngoạ tào không đi được.',
            'Đổi pháo xong, cánh trái Đen lộ điểm yếu: mã 7 không có căn, xe Đỏ tiến 5 rồi bình 3 ép vào.',
          ]],
          ['key', 'Xe, mã, pháo hai bên đứng na ná nhau. Đỏ hơn vì xe Đỏ đã chiếm lộ trong. Nếu lộ trong thuộc về xe Đen, ưu thế có thể đảo ngược.'],
          ['p', 'Vì sao nước cuối là Xe 1 bình 4 mà không phải Pháo 2 bình 1? Bình pháo thì Đen có Mã 4 tiến 6, và quan trọng hơn, Đen kịp điều chỉnh hình trận: lùi pháo rồi Pháo 8 bình 4 sang đánh xe, đổi đi sĩ giác mã. Xe 1 bình 4 chặn đúng đường đó.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (15:59–20:48), đối chiếu với khung hình.'],
          ['artslot'],
        ] },

      { nav: 'Đen đáp lại', title: 'Đen đáp Mã 6 thoái 8 thế nào? Và nếu Đỏ tiến binh trước?',
        board: { type: 'chips', items: [
          { name: 'Pháo 2 tiến 5', pre: LO_TRONG, moves: P25, ov: [ring(1, 7), ring(2, 4), ring(0, 2, true), ring(6, 9)],
            say: '<em>Tương đối thiệt.</em> Một xe đổi hai, bên có xe chiếm lợi thế: Đỏ ưu rõ. Hãy nhớ cục diện này: tượng Đen lên cao, mã vẫn nằm ở biên.' },
          { name: 'Xe 3 bình 6', pre: LO_TRONG, moves: X36, ov: [ring(5, 4), ring(1, 2), ring(6, 7, true)],
            say: '<em>Nước cờ khéo.</em> Đỏ buộc phải đổi xe. Đổi tiếp pháo thì hình trận Đen không còn điểm yếu, ngược lại mã lộ 3 của Đỏ khá yếu. Đen giành lại tiên thủ. Nhờ nước này, chiến lược Mã 7 tiến 6 rồi Mã 6 thoái 8 không còn hợp thời.' },
          { name: 'Đỏ tiến binh trước', pre: LO_TRONG, moves: M78, ov: [ring(2, 3), ring(4, 2), ring(1, 7), ring(8, 0, true)],
            say: '<em>Mã 7 tiến 8.</em> Đen lùi xe thì Mã 8 tiến 6 lại được tiên, đuổi bắt còn tệ hơn. Tốt nhất là Pháo 2 tiến 5, lại một xe đổi hai. Khác cục diện trước ở chỗ mã Đen đã nhảy ra, tượng đứng đẹp. Đếm nước thì Đen dẫn trước, nhưng xe còn lại của Đen ra chậm. Thầy Triệu vẫn chấm Đỏ hơi tốt hơn, và nói rõ đây là cục diện còn tranh cãi.' },
        ] },
        body: [
          ['p', 'Lùi xe giữ pháo như phần trước là thiệt. Đen còn hai cách khác; và Đỏ cũng còn một thủ đoạn khác với Mã 7 tiến 6.'],
          ['chips'],
          ['say'],
          ['h', 'Tổng kết'],
          ['p', 'Cả Xe 1 bình 3 lẫn Tốt 3 tiến 1, Đỏ đều có cách đối phó khá tốt. Điều đó không phủ định tư duy đánh thông lộ 3 của Đen: trong thực chiến nó vẫn là một biến chính thống.'],
          ['key', 'Ra xe lộ 3, lộ 7 giống đại xuất xe ở một điểm: tiền đề là đối phương không thể mặc kệ khi mình đòi đổi tốt. Điều đó chỉ có khi nhịp tấn công của hai bên chậm. Trong cấp tiến trung binh, Đen tiến tốt 7 qua sông, Đỏ phần lớn không thèm đối phó.'],
          ['src', 'Video 20:48–26:02.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Đỏ thành hình bình phong mã sau khi thông lộ 3. Hai mã chính ấy sẽ phát huy tác dụng gì về sau?',
          'Trong khai cuộc, đổi một xe lấy hai pháo có đáng không? Thầy Triệu cho là Đỏ lợi; bạn nghĩ sao?',
          'Hai cục diện một xe đổi hai trong phần 8 khác nhau ở mã biên và con tượng. Chừng đó đã đủ cho Đen chưa?',
          'Vì sao một nước Binh 5 tiến 1 "vô cớ" lại đúng trong thế này mà sai trong đa số thế khác?',
        ],
        goals: [
          'Biết cách mở lộ 3, lộ 7 bằng một lần đổi binh để đưa xe lên tuần hà và lấy chỗ cho mã.',
          'Trước khi thí tốt để đoạt lại, tự hỏi: lúc đoạt lại mình có bị lợi dụng không?',
          'Hiểu vì sao cách ra xe này thuộc về cờ tán thủ: đối phương phải không thể mặc kệ.',
        ],
        mcq: [
          { q: 'Trong ba ngả của hoành xe, vì sao Xe 9 bình 6 không được khuyến khích?', a: ['Vì xe bị bắt ngay', 'Vì mã 7 nhảy lên sẽ đứng trước xe, dễ bị kiềm chế', 'Vì lộ 6 không phải lộ trong'], ok: 1 },
          { q: 'Hai lợi ích của việc ra xe lộ 3, lộ 7 là gì?', a: ['Mở đường cho mã và phong toả đường xe của đối phương', 'Ăn được tượng và bắt được pháo', 'Bảo vệ tướng và giữ binh giữa'], ok: 0 },
          { q: 'Sau Mã 2 tiến 4, Xe 1 bình 3 rồi Xe 3 tiến 4 nhanh hơn cách ra xe lộ 9 bao nhiêu?', a: ['Không nhanh hơn', 'Hai nước', 'Một nước'], ok: 2, why: 'Xe lộ 9 phải tiến 1, bình 3 rồi mới tiến 4: ba nước. Xe lộ 1 chỉ cần bình 3 rồi tiến 4.' },
          { q: 'Vì sao Binh 5 tiến 1 khả thi khi Đen đã đi Xe 1 bình 3?', a: ['Vì Đỏ đang có trung pháo', 'Vì Đen không thể lại bình xe sang lộ 4 mà không mất trắng một nước', 'Vì binh giữa đang bị bắt'], ok: 1 },
          { q: 'Mã 6 thoái 8 tạo ra điều gì?', a: ['Mã bắt xe, đồng thời mở pháo đánh pháo', 'Mã chiếu tướng', 'Mã về giữ binh 7'], ok: 0 },
          { q: 'Sau khi đổi pháo và mã về sĩ giác, hai bên trông tương tự. Vì sao Đỏ ưu?', a: ['Vì Đỏ hơn một binh', 'Vì Đen mất tượng', 'Vì xe Đỏ đã chiếm lộ trong'], ok: 2 },
          { q: 'Nước nào giúp Đen hoá giải Mã 6 thoái 8?', a: ['Xe 3 thoái 2', 'Xe 3 bình 6 đổi xe', 'Pháo 2 tiến 5'], ok: 1, why: 'Đỏ buộc phải đổi xe; sau đó hình trận Đen không còn điểm yếu và Đen giành lại tiên thủ.' },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
