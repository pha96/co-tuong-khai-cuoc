// Dữ liệu bài 30: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Ngũ thất pháo tiến tam binh đối Phản cung mã (1:58–3:13).
  const OPEN = [
    [7, 7, 4, 7, 'Pháo đầu.'],
    [1, 0, 2, 2, 'Đen lên mã trái.'],
    [7, 9, 6, 7, 'Đỏ lên mã.'],
    [7, 2, 5, 2, 'Pháo sang lộ 6: Phản cung mã.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [7, 0, 6, 2, 'Đen lên nốt mã.'],
    [6, 6, 6, 5, 'Đỏ tiến binh 3.'],
    [2, 3, 2, 4, 'Đen tiến tốt 3.'],
    [1, 9, 0, 7, 'Mã ra biên.'],
    [6, 0, 4, 2, 'Đen lên tượng 7.'],
    [1, 7, 2, 7, 'Pháo 8 bình 7: Ngũ thất pháo. Tới đây đều là nước sách vở.'],
    [0, 0, 1, 0, 'Đen ra xe.'],
    [0, 9, 1, 9, 'Đỏ ra xe trái.'],
    [1, 2, 1, 6, 'Pháo 2 tiến 4, đơn pháo phong xe: gần như bắt buộc. Xe kia của Đen đã khó ra, không thể để xe Đỏ ra thoải mái.'],
  ];
  // Song khí binh (6:28–7:11) và ví dụ Đen phớt lờ (7:43–8:27).
  const SKB = [
    [2, 6, 2, 5, 'Binh 7 tiến 1: chủ động thí binh thứ nhất.'],
    [2, 4, 2, 5, 'Đen ăn binh.'],
    [6, 5, 6, 4, 'Thí luôn binh 3, bán cưỡng bức: để Đỏ ăn tiếp xuống thì mã lộ 7 gần như bị vô hiệu.'],
    [6, 3, 6, 4, 'Đen buộc phải ăn.'],
    [7, 9, 7, 5, 'Xe 2 tiến 4. Chướng ngại đã dọn xong: xe sẽ sang cánh trái đánh vào cánh phải của Đen.'],
  ];
  const IGNORE = [
    [5, 0, 4, 1, 'Ví dụ Đen không đối phó, chỉ bổ sĩ gia cố trung lộ.'],
    [7, 5, 2, 5, 'Xe bình sang ăn tốt.'],
    [2, 2, 3, 4, 'Mã 3 tiến 4.'],
    [4, 7, 4, 3, 'Pháo ăn tốt giữa, tiên thủ rất lớn: đang có nước pháo đánh tượng đáy.'],
    [4, 0, 5, 0, 'Đen ra tướng.'],
    [4, 6, 4, 5, 'Binh giữa lấn tới. Thêm một bước nữa là mã lộ 4 của Đen bị bắt.'],
  ];
  const BASE = OPEN.concat(SKB);
  // Cách thứ nhất: Tốt 3 bình 2 (8:38–11:29).
  const T32 = [
    [2, 5, 1, 5, 'Tốt 3 bình 2. Không thể tiến tốt xuống: mã biên ăn ngay, Đen mất quân.'],
    [0, 6, 0, 5, 'Theo quán tính, Đỏ tiến binh biên.'],
    [5, 2, 5, 6, 'Đen không ăn binh biên mà Pháo 6 tiến 4 giữ pháo: việc của pháo lộ 2 quan trọng hơn.'],
    [7, 5, 1, 5, 'Xe ăn tốt.'],
    [1, 0, 1, 5, 'Đen đổi xe.'],
    [0, 7, 1, 5, 'Mã ăn lại.'],
    [5, 6, 6, 6, 'Pháo 6 bình 7 đè mã. Không bình ra thì Đỏ tiến binh giữa, pháo lộ 2 hết chỗ đi.'],
    [1, 5, 2, 3, 'Mã 8 tiến 7. Lên tượng lúc này bị coi là chậm; Đỏ không sợ mất tượng, tiến lên quyết chiến.'],
    [4, 2, 2, 4, 'Về sau Đen hay thoả hiệp trước: Tượng 5 tiến 3.'],
    [6, 9, 8, 7, 'Đỏ cũng thoả hiệp, tượng ra biên. Mỗi bên nhường một bước; cuộc chiến sau đó rất phức tạp.'],
  ];
  // Cách thứ hai: Pháo 2 bình 3 (11:34–15:42).
  const P23 = [
    [1, 6, 2, 6, 'Pháo 2 bình 3: xem Đỏ có ăn xe không. Đỏ bình xe về thì Đen được lợi.'],
    [1, 9, 1, 0, 'Đa số trường hợp Đỏ vẫn ăn xe.'],
    [2, 6, 2, 9, 'Pháo ăn tượng, chiếu.'],
    [3, 9, 4, 8, 'Đỏ bổ sĩ.'],
    [2, 2, 1, 0, 'Mã thoái ăn lại xe.'],
    [4, 7, 4, 3, 'Tốt giữa rất quan trọng, Đỏ phải ăn.'],
    [5, 0, 4, 1, 'Đen bổ sĩ.'],
    [4, 3, 4, 4, 'Pháo 5 thoái 1. Lên tượng đuổi pháo ở đây là suy nghĩ ngây thơ.'],
    [1, 0, 2, 2, 'Mã Đen nhảy trở ra.'],
    [2, 7, 3, 7, 'Pháo 7 bình 6: lối đánh trực diện. Cũng từng có Xe 2 bình 4 bắt pháo.'],
    [2, 9, 2, 7, 'Pháo 3 thoái 2, rất kinh nghiệm: xem pháo Đỏ đi đâu, tránh về sau bị đuổi qua đuổi lại.'],
    [3, 7, 3, 8, 'Đỏ cũng lùi pháo một bước. Nhảy Mã 3 tiến 4 lúc này sẽ chắn đường xe.'],
    [2, 5, 2, 6, 'Đen tiến tốt 3 chỉnh lại hình.'],
    [0, 7, 2, 6, 'Mã ăn tốt.'],
    [8, 0, 7, 0, 'Xe 9 bình 8 mời đổi. Quân xe này không ra nữa thì thật sự không kịp.'],
    [7, 5, 5, 5, 'Xe 2 bình 4 tránh đổi.'],
    [5, 2, 5, 4, 'Pháo 6 tiến 2: chắn xe Đỏ khỏi hàng tốt, và giữ cho mã lộ 3 chưa phải nhảy.'],
    [3, 8, 2, 8, 'Pháo 6 bình 7.'],
    [2, 2, 4, 3, 'Mã 3 tiến 5.'],
    [6, 7, 7, 5, 'Mã 3 tiến 2. Ván Từ Siêu tiên thắng Vu Ấu Hoa tới đây; Đen đi Xe 8 tiến 3 và thua.'],
  ];
  // Biến về sau: Tốt 7 tiến 1 (17:00–17:41).
  const T71 = [
    [6, 4, 6, 5, 'Tốt 7 tiến 1: điều chỉnh ngay.'],
    [7, 5, 6, 5, 'Xe ăn tốt.'],
    [6, 2, 5, 4, 'Đen nhảy mã.'],
    [6, 5, 2, 5, 'Xe ăn nốt tốt kia. Đen coi như thí lại cả hai tốt.'],
    [8, 0, 6, 0, 'Xe 9 bình 7 ghìm mã Đỏ: đó là thứ Đen đổi lấy.'],
    [2, 7, 2, 2, 'Đỏ ăn mã thì sau đó Đen ăn lại mã. Hai bên không thiệt.'],
  ];

  const art = {
    eismeer: { file: 'tranh/eismeer.jpg', w: 1280, h: 957, title: 'Biển băng', by: 'Caspar David Friedrich, 1823–1824',
      comp: 'Các tảng băng chồng lên nhau thành khối nhọn. Bên phải, một con tàu bị băng kẹp nghiêng, không nhúc nhích được.',
      chess: 'Sau nước pháo phong xe, cả hai bên đều có một xe mắc kẹt: xe lộ 9 của Đen không biết ra hướng nào, xe lộ 2 của Đỏ bị pháo chặn và binh 3 cản lối tuần hà.',
      ov: [{ t: 'poly', pts: [[26, 56], [38, 14], [53, 26], [72, 56]] }, { t: 'ring', at: [82, 47], r: 6, warn: true }] },
    rain_steam: { file: 'tranh/rain_steam.jpg', w: 1280, h: 956, title: 'Mưa, hơi nước và tốc độ', by: 'J. M. W. Turner, 1844',
      comp: 'Đoàn tàu lao chéo trên cầu về phía người xem. Mọi thứ quanh nó nhoè đi trong mưa; chỉ còn tốc độ là rõ.',
      chess: 'Song khí binh bỏ lại hai binh, kể cả binh 3 rất quý, để đổi lấy một thứ: xe sang cánh trái thật nhanh. Tiền đề của nó là tốc chiến tốc thắng.',
      ov: [{ t: 'ring', at: [66, 60], r: 5 }, { t: 'arrow', a: [66, 64], b: [74, 94] }] },
    cardplayers: { file: 'tranh/cardplayers.jpg', w: 1280, h: 1050, title: 'Những người chơi bài', by: 'Paul Cézanne, khoảng 1894–1895',
      comp: 'Hai người ngồi đối diện qua bàn, cân nhau, chưa ai hạ bài. Chai rượu làm trục giữa.',
      chess: 'Tốt 3 bình 2 hay Pháo 2 bình 3, Đỏ ưu hay Đen lợi: giới cờ mỗi người một ý. Đây là thế trận mà kết luận vẫn chưa ngã ngũ.',
      ov: [{ t: 'line', a: [53, 26], b: [53, 56] }, { t: 'ring', at: [47, 53], r: 6 }, { t: 'ring', at: [58, 56], r: 6 }, { t: 'arrow', a: [28, 36], b: [41, 50] }, { t: 'arrow', a: [76, 34], b: [63, 52] }] },
  };

  g.LESSON = {
    no: 30,
    title: 'Ngũ thất pháo và đòn song khí binh kinh điển',
    lede: 'Ngũ thất pháo đánh Phản cung mã: thí liền hai binh để xe ra kịp, và hai cách Đen thường dùng để chống lại.',
    source: 'Bài 30 – Ngũ thất pháo và đòn song khí binh kinh điển',
    art,
    sections: [
      { nav: 'Ngũ thất pháo', title: 'Ngũ thất pháo đối Phản cung mã',
        board: { type: 'line', moves: OPEN, startCap: 'Thế xuất phát. Biến kinh điển nhất của Ngũ thất pháo, theo lựa chọn của giảng viên.',
          stages: [
            { from: 0, ov: [] },
            { from: 11, ov: [ring(4, 7), ring(2, 7)] },
            { from: 13, ov: [ring(8, 0, true), ring(5, 2)] },
            { from: 14, ov: [ring(1, 6, true), ring(1, 9, true), ring(7, 9, true), ring(6, 5, true), ring(8, 0, true)], art: 'eismeer' },
          ] },
        body: [
          ['p', 'Nhắc đến Ngũ thất pháo là nghĩ ngay tới Ngũ thất pháo tiến tam binh, Biên mã Ngũ thất pháo; cả thế cái mã tam chuỳ trong loạt bài về mã cũng là một biến thể. Trong các khai cuộc tấn công chậm, nó gần như là lựa chọn mặc định.'],
          ['p', 'Dùng Ngũ thất pháo đánh Phản cung mã là một trong ba phương án hàng đầu; Ngũ lục pháo của bài trước, theo giảng viên, cũng xứng đáng trong tốp ba.'],
          ['moves'],
          ['dev'],
          ['h', 'Vì sao Đen phải phong xe'],
          ['p', 'Xe lộ 9 của Đen ra rất chậm. Chậm chưa phải vấn đề chính; vấn đề là không biết ra hướng nào. Tượng 7 đã lên nên cánh phải trống, Xe 9 tiến 1 sang phải sẽ làm cánh trái càng yếu. Bổ sĩ để ra thiếp thân xe thì quân pháo lộ 6 chắn mất đường.'],
          ['key', 'Xuất động quân xe này luôn là bài toán nan giải của Phản cung mã. Vì thế Đen hay phải chịu thiệt một tiên để đấu xe: không phải vì nước ấy hay, mà vì bất đắc dĩ.'],
          ['p', 'Một xe đã khó, thì cánh kia không thể để xe Đỏ qua sông áp chế. Đen phải đưa pháo lên phong xe.'],
          ['src', 'Phần này: 1:06–5:21.'],
          ['artslot'],
        ] },

      { nav: 'Song khí binh', title: 'Song khí binh: không có điều kiện thì tạo ra điều kiện',
        board: { type: 'line', pre: OPEN, moves: SKB.concat(IGNORE), startCap: 'Đen vừa đưa pháo lên phong xe.',
          stages: [
            { from: 0, ov: [ring(1, 6, true), ring(6, 5, true), arrow([7, 9], [7, 5.6], true)] },
            { from: 1, ov: [ring(2, 5)] },
            { from: 3, ov: [ring(6, 4)] },
            { from: 5, ov: [ring(7, 5), arrow([7, 5], [2.6, 5])], art: 'rain_steam' },
            { from: 6, ov: [ring(7, 5), arrow([7, 5], [2.6, 5])] },
            { from: 7, ov: [ring(2, 5)] },
            { from: 9, ov: [ring(4, 3), arrow([2, 7], [2, 0.6])] },
            { from: 11, ov: [ring(4, 5), ring(3, 4, true), ring(8, 0, true)] },
          ] },
        body: [
          ['p', 'Bị phong xe thế này, thường ta nâng xe lên tuần hà, rồi tiến binh 9, lên mã 9. Nhưng Đỏ đã tiến binh 3, xe có lên cũng vô dụng. Rất khó xử.'],
          ['key', 'Có điều kiện thì tận dụng. Không có điều kiện thì phải tạo ra điều kiện.'],
          ['moves'],
          ['p', 'Thí binh 7 thường dùng khi nước sau đi ngay được Xe 2 tiến 4. Ở đây chưa đi được, nên Đỏ thí tiếp binh 3. Theo giảng viên, Ngũ thất pháo đánh Phản cung mã lọt tốp ba phần lớn là nhờ đòn này.'],
          ['p', 'Sáu nước cuối là ví dụ Đen phớt lờ. Vấn đề lớn nhất vẫn là xe chính của Đen ra quá chậm; trước thế công tổng lực, Đen chưa chắc chống nổi.'],
          ['src', 'Phần này: 5:21–8:30.'],
          ['artslot'],
        ] },

      { nav: 'Tốt 3 bình 2', title: 'Cách chống thứ nhất: Tốt 3 bình 2',
        board: { type: 'line', pre: BASE, moves: T32, startCap: 'Sau Xe 2 tiến 4. Đen phải có đối sách.',
          stages: [
            { from: 0, ov: [ring(7, 5), ring(2, 5, true)] },
            { from: 1, ov: [ring(1, 5), ring(1, 6)] },
            { from: 2, ov: [ring(0, 5)] },
            { from: 3, ov: [ring(5, 6), arrow([5, 6], [1.6, 6])] },
            { from: 6, ov: [ring(1, 5)] },
            { from: 7, ov: [ring(6, 6), ring(6, 7, true), ring(6, 9, true)] },
            { from: 8, ov: [ring(2, 3), ring(6, 9, true)] },
            { from: 10, ov: [ring(2, 4), ring(8, 7)] },
          ] },
        body: [
          ['p', 'Trực quan hơn cả là bình tốt ra.'],
          ['moves'],
          ['list', [
            '<b>Vì sao không tiến tốt xuống?</b> Mã biên ăn tốt ngay. Đen tưởng pháo ăn binh giữa chiếu tướng là bắt lại được xe, nhưng Đỏ Pháo 5 tiến 4 ăn tốt, chiếu lại. Đen mất quân.',
            '<b>Vì sao không ăn binh biên?</b> Xe Đỏ ăn lại là qua được cánh trái, quá thuận. Đổi một binh biên chẳng có mấy ý nghĩa.',
            '<b>Nếu Đỏ tiến binh giữa sau Pháo 6 bình 7?</b> Đen ăn tượng rồi rút pháo về: nước bình pháo đã để dành sẵn lối đi ấy.',
          ]],
          ['key', 'Nhìn chung Đỏ có thế công. Đen, do xe ra chậm, trước mắt phải đối mặt vài thử thách.'],
          ['p', 'Video nhắc hai ván tham khảo: một ván kinh điển mà Đen ăn tượng rồi Pháo 2 bình 3, bị Mã 7 tiến 5 ăn thẳng vào tượng; và ván Từ Siêu thắng Tưởng Xuyên năm 2017.'],
          ['src', 'Biến này: 8:30–11:34. Tên kỳ thủ của ván thứ nhất nghe không rõ trong video.'],
        ] },

      { nav: 'Pháo 2 bình 3', title: 'Cách chống thứ hai: Pháo 2 bình 3',
        board: { type: 'line', pre: BASE, moves: P23, startCap: 'Vẫn thế cờ sau Xe 2 tiến 4.',
          stages: [
            { from: 0, ov: [ring(7, 5), ring(1, 6)] },
            { from: 1, ov: [ring(2, 6), arrow([1, 9], [1, 0.6])] },
            { from: 3, ov: [ring(2, 9, true)] },
            { from: 6, ov: [ring(4, 3)] },
            { from: 8, ov: [ring(4, 4)] },
            { from: 10, ov: [ring(3, 7), ring(5, 2, true)] },
            { from: 11, ov: [ring(2, 7)] },
            { from: 15, ov: [ring(7, 0)] },
            { from: 17, ov: [ring(5, 4), ring(5, 5)] },
            { from: 20, ov: [ring(7, 5), ring(4, 3), ring(5, 4)] },
          ] },
        body: [
          ['p', 'Theo giảng viên, đây là phương án còn phổ biến hơn, và là thủ pháp hay gặp để chống những chiến thuật tương tự.'],
          ['moves'],
          ['h', 'Vì sao không lên tượng ở nước 14?'],
          ['p', 'Lên tượng doạ pháo, pháo chạy thì có đòn muộn cung: nghe hay. Nhưng Đen đâu để Đỏ ăn quân dễ thế. Đen Mã 2 tiến 3, một nước tiên, lại tránh luôn đòn muộn cung. Đỏ đổi quân thì mã ăn pháo, Đỏ hết uy hiếp mà còn mất tượng. Vẫn phải thoái pháo, và khi ấy Đen Tốt 3 tiến 1 là hoá giải xong thế công.'],
          ['h', 'Ở nước 18 của Đen'],
          ['p', 'Nếu Đen đi Mã 3 tiến 5 ngay: Đỏ Xe 4 tiến 2 được tiên, pháo Đen phải thoái về, rồi Mã 7 tiến 6 xông lên, doạ Mã 6 tiến 8 vào ngoạ tào gần như tuyệt sát. Vì thế Đen Pháo 6 tiến 2 trước.'],
          ['key', 'Ở thế cuối, Xe 8 tiến 3 bị coi là nước thua. Tốt hơn là Tốt 7 tiến 1, “tráng sĩ chặt tay”: Đỏ ăn tốt, Đen Pháo 6 thoái 3, tạm ổn định cục diện và còn cơ hội phản công.'],
          ['src', 'Biến này: 11:34–16:10.'],
        ] },

      { nav: 'Tốt 7 tiến 1', title: 'Biến về sau: thí lại hai tốt',
        board: { type: 'line', pre: BASE, moves: T71, startCap: 'Vẫn thế cờ sau Xe 2 tiến 4.',
          stages: [
            { from: 0, ov: [ring(7, 5)] },
            { from: 1, ov: [ring(6, 5)] },
            { from: 4, ov: [ring(2, 5), ring(2, 2, true)] },
            { from: 5, ov: [ring(6, 0), arrow([6, 0], [6, 6.4]), ring(6, 7, true)] },
            { from: 6, ov: [ring(2, 2), ring(6, 7, true)] },
          ] },
        body: [
          ['p', 'Về sau còn xuất hiện một cách nữa, ít gặp hơn nhưng có lẽ chắc chắn hơn.'],
          ['moves'],
          ['key', 'Đen trả lại cả hai tốt để có Xe 9 bình 7: quân xe khó ra nhất đã ra, lại ghìm ngay mã Đỏ.'],
          ['src', 'Biến này: 17:00–17:44.'],
        ] },

      { nav: 'Tổng kết', title: 'Dùng song khí binh: nên thận trọng',
        board: { type: 'views', moves: BASE, views: [
          { label: 'Cái giá', ov: [ring(2, 5, true), ring(6, 4, true)],
            cap: '<b>Cái giá:</b> hai binh, trong đó binh 3 là quân rất quan trọng. Đòn này mà không hiệu quả thì tổn thất cực lớn; vì thế trong thực chiến nó xuất hiện rất ít.' },
          { label: 'Thứ đổi được', ov: [ring(7, 5), arrow([7, 5], [1.6, 5]), { t: 'band', x0: 0, x1: 2, y0: 0, y1: 3, warn: true }, ring(8, 0, true)],
            cap: '<b>Thứ đổi được:</b> tốc độ. Xe sang ngay cánh trái đánh vào cánh phải của Đen, trong khi xe lộ 9 của Đen chưa ra.' },
          { label: 'Ba cách đáp', art: 'cardplayers', ov: [arrow([2, 5], [1.4, 5]), arrow([1, 6], [1.7, 6]), arrow([6, 4], [6, 4.7])],
            cap: '<b>Ba cách đáp:</b> Tốt 3 bình 2 và Pháo 2 bình 3 là hai cách được giới cờ công nhận, nhiều người chơi; Tốt 7 tiến 1 xuất hiện muộn hơn.' },
        ] },
        body: [
          ['p', 'Song khí binh có cái giá khá lớn. Chỉ trong những hình cờ đặc biệt như thế này mới nên cân nhắc dùng.'],
          ['key', 'Về hiệu quả, mỗi bên một ý: nhiều người cho Đỏ ưu hơn một chút, số khác cho Đen có lợi. Kết luận chưa ngã ngũ; hãy chọn theo sở thích và phong cách của mình.'],
          ['p', 'Biến hoá này vô cùng phức tạp, bài giảng chỉ nói được tổng quan. Hai ván làm ví dụ đều do đặc cấp đại sư Từ Siêu cầm quân Đỏ.'],
          ['src', 'Tổng kết: 16:10–18:24.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Giảng viên xếp Ngũ thất pháo và Ngũ lục pháo vào tốp ba phương án đánh Phản cung mã. Phương án thứ ba là gì? Còn với Trung pháo đối Bình phong mã, tốp ba của bạn là gì?',
          'Sau song khí binh, bạn tin Đỏ ưu hay Đen lợi? Kết luận trong giới cờ vẫn chưa ngã ngũ.',
          'Sau Pháo 5 thoái 1 và Mã 2 tiến 3, ngoài Pháo 7 bình 6 còn có Xe 2 bình 4 bắt pháo. Đen đáp Mã 3 tiến 5 hay Xe 9 bình 6?',
          'Trong những khai cuộc bạn chơi, có quân binh nào đang cản đường xe của chính mình không?',
        ],
        goals: [
          'Hiểu vì sao quân xe lộ 9 của Đen trong Phản cung mã khó ra, và vì sao Đen phải phong xe.',
          'Thuộc trình tự song khí binh: Binh 7 tiến 1, Binh 3 tiến 1, Xe 2 tiến 4, và biết nó đổi hai binh lấy cái gì.',
          'Cầm Đen, nhớ được hai cách đáp chính Tốt 3 bình 2 và Pháo 2 bình 3, cùng cái bẫy khi tiến tốt 3 xuống.',
        ],
        mcq: [
          { q: 'Vì sao Pháo 2 tiến 4 phong xe gần như là nước bắt buộc của Đen?', a: ['Vì pháo đang bị bắt', 'Vì xe lộ 9 của Đen đã khó ra, không thể để xe Đỏ qua sông áp chế nốt cánh kia', 'Vì Đen muốn đổi pháo'], ok: 1 },
          { q: 'Trình tự song khí binh là gì?', a: ['Binh 7 tiến 1, Binh 3 tiến 1, rồi Xe 2 tiến 4', 'Binh 5 tiến 1, Binh 9 tiến 1, rồi Xe 2 tiến 6', 'Binh 3 tiến 1, Binh 1 tiến 1, rồi Xe 1 tiến 2'], ok: 0 },
          { q: 'Tiền đề chiến thuật của song khí binh là gì?', a: ['Hơn quân ở tàn cuộc', 'Giữ chắc trung lộ', 'Tốc chiến tốc thắng: đưa xe thật nhanh sang đánh cánh phải của Đen'], ok: 2 },
          { q: 'Sau Xe 2 tiến 4, vì sao Đen không tiến tốt 3 xuống?', a: ['Vì mã biên ăn tốt, và Đỏ có Pháo 5 tiến 4 chiếu lại: Đen mất quân', 'Vì tốt sẽ bị pháo ăn', 'Vì tốt chắn đường xe Đen'], ok: 0 },
          { q: 'Trong biến Pháo 2 bình 3, sau khi ăn tốt giữa, vì sao Đỏ thoái pháo chứ không lên tượng?', a: ['Vì tượng bị ghim', 'Vì Đen có Mã 2 tiến 3 vừa được tiên vừa tránh đòn muộn cung', 'Vì pháo sắp bị xe bắt'], ok: 1 },
          { q: 'Tốt 7 tiến 1 (thí lại hai tốt) cho Đen điều gì?', a: ['Một tốt qua sông', 'Đổi được xe', 'Nước Xe 9 bình 7: xe khó ra nhất đã ra và ghìm mã Đỏ'], ok: 2 },
          { q: 'Lời khuyên chung về song khí binh là gì?', a: ['Nên dùng trong mọi khai cuộc', 'Thận trọng: cái giá lớn, chỉ cân nhắc trong hình cờ đặc biệt như thế này', 'Chỉ dùng khi cầm Đen'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
