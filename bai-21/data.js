// Dữ liệu bài 21: thế cờ dựng lại từ khung hình video và lời thoại (nhận dạng quân của bài này nhiễu, chỉ tin được vị trí ô).
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });
  const centre = { t: 'band', x0: 3, x1: 5, y0: 3, y1: 6 };

  // Trung pháo binh 7 đối Bình phong mã, bình pháo đổi xe, rồi Ngũ cửu pháo (2:16–2:54).
  const B7 = [
    [7, 7, 4, 7, 'Pháo đầu.'], [7, 0, 6, 2, 'Đen lên mã.'], [7, 9, 6, 7, 'Mã phải của Đỏ lên chính mã.'], [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'], [1, 0, 2, 2, 'Bình phong mã.'], [2, 6, 2, 5, 'Khai cuộc binh 7.'], [6, 3, 6, 4, 'Đen tiến tốt 7.'],
    [7, 9, 7, 3, 'Xe quá hà.'], [7, 2, 8, 2, 'Bình pháo đổi xe.'], [7, 3, 6, 3, 'Xe sang ép mã.'], [8, 2, 8, 1, 'Pháo lùi.'],
    [1, 9, 2, 7, 'Nhảy mã: phổ biến nhất ở đây. Cấp tiến trung binh là ngoại lệ, mà sau đó vẫn dễ thành song chính mã.'],
    [3, 0, 4, 1, 'Đen bổ sĩ.'], [1, 7, 0, 7, 'Ngũ cửu pháo kinh điển cũng là song chính mã.'],
  ];
  const B3 = [
    [7, 7, 4, 7, 'Pháo đầu.'], [7, 0, 6, 2, 'Đen lên mã.'], [7, 9, 6, 7, 'Đỏ lên mã.'], [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'], [1, 0, 2, 2, 'Bình phong mã.'], [6, 6, 6, 5, 'Khai cuộc binh 3.'], [2, 3, 2, 4, 'Đen tiến tốt 3.'],
    [1, 9, 2, 7, 'Nhảy thẳng mã: nước phổ biến mấy năm gần đây.'],
  ];
  const PCM = [
    [7, 7, 4, 7, 'Pháo đầu.'], [1, 0, 2, 2, 'Đen lên mã.'], [7, 9, 6, 7, 'Đỏ lên mã.'], [7, 2, 5, 2, 'Phản cung mã.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'], [7, 0, 6, 2, 'Đen cũng thành song chính mã.'],
    [1, 9, 2, 7, 'Nếu Đỏ nhảy ngay song chính mã.'], [5, 2, 5, 7, 'Pháo 6 tiến 5: ý đồ ban đầu của Phản cung mã.'],
  ];

  // Thế tán thủ nối từ bài về lộ 3 và lộ 7 (5:13). Đỏ vừa đi Mã 2 tiến 3, đến lượt Đen.
  const P = '..baka..r/.....r.../nc..b.nc./p.p.p...p/........./..P...R../P...P...P/.CN.B.NC./........./..BAKA..R';
  const S65 = [5, 0, 4, 1, 'Sĩ 6 tiến 5: nước rất bình thường, củng cố trung lộ, sau này có Xe 9 bình 6.'];
  const M34 = [6, 7, 5, 5, 'Mã 3 tiến 4. Mã này nhảy lên, cả hình cờ Đen bị ép rất bí.'];
  // Thế trước đó một nhịp (12:24), đến lượt Đen.
  const Q = 'r.baka..r/........./nc..b.nc./p.p.p...p/......p../..P....../P...P.P.P/.CN.B..C./......R../..BAKA.NR';

  const art = {
    last_supper: { file: 'tranh/last_supper.jpg', w: 1280, h: 696, title: 'Bữa ăn tối cuối cùng', by: 'Leonardo da Vinci, 1495–1498',
      comp: 'Mọi đường xà trần và mép tường đều chạy về một điểm tụ ngay sau đầu nhân vật ngồi giữa.',
      chess: 'Mắt nhìn thế cờ cũng phải dồn về khu trung tâm: càng gần trung tâm càng quan trọng. Hai chính mã là hai quân với tới đó nhanh nhất.',
      ov: [{ t: 'line', a: [3, 8], b: [50, 51] }, { t: 'line', a: [97, 8], b: [50, 51] }, { t: 'line', a: [3, 95], b: [50, 51] }, { t: 'line', a: [97, 95], b: [50, 51] }, { t: 'line', a: [30, 8], b: [50, 51] }, { t: 'line', a: [70, 8], b: [50, 51] }, { t: 'ring', at: [50, 51], r: 4 }] },
    fankuan: { file: 'tranh/fankuan.jpg', w: 1280, h: 2567, tall: true, title: 'Khê sơn hành lữ đồ', by: 'Phạm Khoan, đầu thế kỷ 11',
      comp: 'Một khối núi dựng đứng chiếm gần hết bức tranh. Đoàn lữ hành dưới chân núi nhỏ đến mức phải tìm mới thấy.',
      chess: 'Con mã Đỏ giữa bàn cũng như khối núi ấy: không cần đi tiếp, chỉ đứng đó đã khiến xe Đen không dám hoạt động ở khu trung tâm.',
      ov: [{ t: 'poly', pts: [[20, 60], [22, 12], [50, 3], [80, 12], [82, 60]] }, { t: 'line', a: [50, 3], b: [50, 97] }, { t: 'ring', at: [72, 88], r: 9 }] },
    horsefair: { file: 'tranh/horsefair.jpg', w: 1280, h: 606, title: 'Chợ ngựa', by: 'Rosa Bonheur, 1852–1855',
      comp: 'Đàn ngựa cuộn thành một dòng chạy ngang qua giữa tranh. Cặp ngựa trắng ở trung tâm sáng nhất, người dắt phải ghì cương mới giữ nổi.',
      chess: 'Vận mã như rồng: hai mã Đỏ thay nhau lao vào giữa bàn, hết con này đuổi lại đến con kia. Xe Đen chỉ còn biết chạy.',
      ov: [{ t: 'path', d: 'M 6 62 C 25 40, 45 38, 62 52 C 72 60, 84 58, 94 52' }, { t: 'ring', at: [68, 56], r: 11 }] },
  };

  g.LESSON = {
    no: 21,
    title: 'Chính mã – cách xuất mã tốt nhất',
    lede: 'Mã chỉ có ba điểm để ra quân; chính mã tốt nhất vì từ đó hai mã vươn được vào khu trung tâm.',
    source: 'Bài 21 – Chánh mã, cách xuất mã tốt nhất',
    art,
    sections: [
      { nav: 'Ba điểm', title: 'Nước đầu tiên của mã chỉ có ba điểm',
        board: { type: 'chips', items: [
          { name: 'Chính mã', moves: [[7, 9, 6, 7, 'Mã 2 tiến 3.']], ov: [ring(6, 7), arrow([6, 7], [5.3, 5.4]), arrow([6, 7], [6.7, 5.4])],
            say: '<em>Chính mã.</em> Nghe tên đã thấy chuẩn kỳ lý: chơi cờ là phải đi cho có bài bản. Lần này thầy Triệu không trả lời “tuỳ tình huống” mà khẳng định: vị trí tốt nhất của mã là chính mã.' },
          { name: 'Biên mã', moves: [[7, 9, 8, 7, 'Mã 2 tiến 1.']], ov: [ring(8, 7)],
            say: '<em>Biên mã.</em> Thực chiến nhảy biên mã cũng rất nhiều. Vì sao, các bài sau sẽ nói.' },
          { name: 'Quải giác mã', moves: [[6, 9, 4, 7, 'Đỏ lên tượng.'], [6, 0, 4, 2, 'Đen lên tượng.'], [7, 9, 5, 8, 'Mã 2 tiến 4.']], ov: [ring(5, 8)],
            say: '<em>Quải giác mã.</em> Mã nhảy vào góc sĩ. Thế này cũng gặp nhiều, có bài riêng về sau.' },
        ] },
        body: [
          ['p', 'Xuất động quân chủ lực là nói xe, mã, pháo. Nói xong xe thì đến mã. Hãy mang theo một câu hỏi lớn: <em>mã trong khai cuộc rốt cuộc đóng vai trò gì?</em> Hết bài, thử so với suy nghĩ ban đầu của mình.'],
          ['p', 'Mã không linh hoạt như xe và pháo. Nước đi đầu tiên của nó thực ra chỉ có ba điểm.'],
          ['chips'],
          ['say'],
          ['src', 'Ba điểm của mã: 0:40–1:38.'],
        ] },

      { nav: 'Song chính mã', title: 'Song chính mã: thế trận gặp nhiều nhất',
        board: { type: 'chips', items: [
          { name: 'Bình phong mã', moves: [[7, 7, 4, 7, 'Pháo đầu.'], [7, 0, 6, 2, 'Đen lên mã.'], [7, 9, 6, 7, 'Đỏ lên mã.'], [1, 0, 2, 2, 'Bình phong mã.']], ov: [ring(2, 2), ring(6, 2)],
            say: '<em>Bình phong mã chính là song chính mã.</em> Đen đáp Trung pháo bằng thế này nhiều nhất, không cần nói thêm.' },
          { name: 'Binh 7', moves: B7, ov: [ring(2, 7), ring(6, 7), ring(2, 2), ring(6, 2)],
            say: '<em>Đỏ tấn công cũng hay dùng song chính mã.</em> Đã tiến binh 7 mà không nhảy mã thì không hay. Ngũ cửu pháo kinh điển là một thế song chính mã.' },
          { name: 'Binh 3', moves: B3, ov: [ring(2, 7), ring(6, 7)],
            say: '<em>Khai cuộc binh 3.</em> Song chính mã ít hơn một chút, vì kinh điển nhất vẫn là Ngũ thất pháo tiến tam binh với mã biên. Nhưng các biến chính thống vẫn có: nhảy thẳng mã, hoặc Ngũ bát pháo rồi nhảy mã.' },
          { name: 'Phản cung mã', moves: PCM, ov: [ring(2, 2), ring(6, 2), ring(5, 7, true), ring(2, 7, true)],
            say: '<em>Phản cung mã.</em> Đen vẫn là song chính mã. Tinh tuý của thế này là quân pháo kẹp ở lộ trong: Đỏ muốn nhảy song chính mã ngay thì gặp Pháo 6 tiến 5. Biến này đặc cấp đại sư Từ Siêu đã phân tích kỹ.' },
        ] },
        body: [
          ['p', 'Trong khai cuộc, thế trận xuất hiện nhiều nhất có lẽ là <em>song chính mã</em>. Bấm từng khai cuộc để xem.'],
          ['chips'],
          ['say'],
          ['key', 'Trong khai cuộc Trung pháo, Đen đa số là song chính mã; Đỏ tấn công cũng song chính mã chiếm đa số. Nó phổ biến nhất, tức cũng là cách đánh hiệu quả hơn. Nếu không, sao mọi người đều đi?'],
          ['src', 'Các ví dụ lướt qua ở 1:53–4:30.'],
        ] },

      { nav: 'Thế cờ', title: 'Chỉ nhảy hai chính mã mà đã ưu?',
        board: { type: 'views', fen: P, ply: 1, views: [
          { label: '1 · Hai chính mã', ov: [ring(2, 7), ring(6, 7)],
            cap: 'Thế tán thủ từ bài về lộ 3 và lộ 7. Đen không có biện pháp nào trên lộ 7, nên <b>Mã 2 tiến 3</b> của Đỏ nhảy lên rất thoải mái. Đỏ thành song chính mã, cả hai đều linh hoạt.' },
          { label: '2 · Khu trung tâm', art: 'last_supper', ov: [centre, arrow([2, 7], [3, 5.4]), arrow([6, 7], [5, 5.4])],
            cap: 'Ánh mắt phải dồn vào <b>khu trung tâm</b>. Nói chung vị trí càng gần trung tâm càng quan trọng. Đỏ đã có hai chính mã, cuộc tranh đoạt sắp tới ở khu này Đen sẽ rất yếu thế.' },
          { label: '3 · Mã của Đen', ov: [ring(6, 2), ring(0, 2, true), ring(4, 3, true)],
            cap: 'Đen một chính mã, một biên mã. Trong cờ tán thủ đó là cấu trúc chính thống. Nhưng biên mã có nhược điểm: chính mã duy nhất mà nhảy đi thì <b>tốt giữa</b> không còn ai giữ.' },
        ] },
        body: [
          ['p', 'Thầy Triệu nói thế này Đỏ ưu khá lớn. Nhiều người sẽ ngờ: chỉ đơn giản nhảy một song chính mã, có nói quá không?'],
          ['p', 'Cờ tán thủ tương đối trừu tượng, khó dùng một thủ đoạn trực quan để nói thế cờ tốt hay xấu. Vì vậy ba phần tiếp theo lần lượt thử các cách đối phó của Đen.'],
          ['key', 'Song chính mã mạnh vì cả hai mã cùng hướng vào khu trung tâm, nơi mục tiêu của ván cờ nằm.'],
          ['src', 'Thế cờ dựng từ khung hình 5:13–6:56.'],
          ['artslot'],
        ] },

      { nav: 'Xe tuần hà', title: 'Cách 1: Đen đưa xe lên tuần hà',
        board: { type: 'line', fen: P, ply: 1, moves: [
            [5, 1, 5, 4, 'Xe 6 tiến 3: cách trực quan nhất, chiếm tuần hà.'],
            [2, 7, 3, 5, 'Mã 7 tiến 6 doạ bắt xe: một nước tiên tuyệt đối. Xe Đen không có chỗ nào tốt để đi.'],
            [5, 4, 3, 4, 'Xe 6 bình 4 cản mã.'],
            [1, 7, 3, 7, 'Pháo 8 bình 6 đuổi tiếp.'],
            [3, 4, 1, 4, 'Xe chỉ còn cách bình 2.'],
            [6, 7, 5, 5, 'Mã 3 tiến 4 lao lên. Đường của hai mã rất thông thoáng.'],
          ], startCap: 'Đến lượt Đen. Xe lộ 6 đã ra, thử đưa nó lên tuần hà.',
          stages: [
            { from: 1, ov: [ring(5, 4)] },
            { from: 2, ov: [arrow([3, 5], [4.6, 4.2], true), ring(5, 4, true)] },
            { from: 4, ov: [arrow([3, 7], [3, 4.6], true), ring(3, 4, true)] },
            { from: 6, ov: [centre, ring(3, 5), ring(5, 5), ring(1, 4, true)] },
          ] },
        body: [
          ['moves'],
          ['p', 'Tiếp theo mã có thể ăn tốt giữa, hoặc nhờ pháo lộ 6 yểm trợ mà đi Mã 4 tiến 6 rồi Mã 6 tiến 4. Tất cả đều diễn ra ở khu trung tâm, và thủ đoạn tấn công rất nhiều.'],
          ['key', 'Đen rơi vào trạng thái bị tấn công, thế là đã thiệt. Xe 6 tiến 3 rõ ràng tạo cơ hội cho mã Đỏ nhảy lên bắt, không thể đi như vậy.'],
          ['src', 'Biến ở 6:56–7:59.'],
        ] },

      { nav: 'Bổ sĩ', title: 'Cách 2: Đen bổ sĩ, củng cố trung lộ',
        board: { type: 'chips', art: 'horsefair', items: [
          { name: 'Mã 3 tiến 4', fen: P, ply: 1, moves: [S65, M34], ov: [centre, ring(5, 5)],
            say: '<em>Đỏ đổi mã khác để nhảy.</em> Mã 3 tiến 4 rất lợi hại: quân Đen không ra được. Ba mục bên cạnh là ba cách Đen thử gỡ.' },
          { name: 'Sao không Mã 7 tiến 6?', fen: P, ply: 1, moves: [S65, [2, 7, 3, 5, 'Nếu vẫn Mã 7 tiến 6 như cách 1.'], [7, 2, 7, 0, 'Pháo 8 thoái 2.']], ov: [ring(7, 0), ring(3, 5, true)],
            say: '<em>Không lý tưởng.</em> Đen lùi pháo, sau khi đuổi xe xong lúc nào cũng có Pháo 2 tiến 3 kiềm chế con mã này.' },
          { name: 'Xe 9 bình 6', fen: P, ply: 1, moves: [S65, M34,
              [8, 0, 5, 0, 'Xe 9 bình 6, hai xe cùng bắt mã.'],
              [7, 7, 5, 7, 'Pháo 2 bình 4 đánh lại.'],
              [5, 1, 5, 5, 'Nếu xe ăn mã.'],
              [5, 7, 5, 0, 'Pháo ăn xe phía sau. Xe Đỏ có tượng giữ nên Đen không ăn được.'],
              [5, 5, 5, 0, 'Đen chỉ còn cách ăn lại pháo.'],
            ], ov: [ring(5, 0), ring(6, 5), ring(4, 7)],
            say: '<em>Bị ép đổi một xe lấy hai quân.</em> Ở giai đoạn khai cuộc, đổi như vậy là thiệt, chắc chắn không chấp nhận được.' },
          { name: 'Xe 6 tiến 3', fen: P, ply: 1, moves: [S65, M34,
              [5, 1, 5, 4, 'Xe lên tuần hà, kẻo bị pháo vào bắt phải chạy vào chỗ tối.'],
              [2, 7, 3, 5, 'Mã 7 tiến 6 đuổi xe.'],
              [5, 4, 4, 4, 'Xe 6 bình 5.'],
              [3, 5, 2, 3, 'Mã ăn tốt, lại đuổi xe.'],
              [4, 4, 4, 6, 'Xe ăn binh giữa.'],
              [5, 5, 3, 4, 'Mã 4 tiến 6 đuổi tiếp.'],
            ], ov: [ring(2, 3), ring(3, 4), ring(4, 6, true)],
            say: '<em>Vận mã như rồng.</em> Hai mã Đỏ thay nhau đuổi, xe Đen không kịp trở tay và vẫn thiệt. Đến mức xe này không dám lên nữa.' },
          { name: 'Mã 7 tiến 8', fen: P, ply: 1, moves: [S65, M34,
              [6, 2, 7, 4, 'Không lên xe nữa: Mã 7 tiến 8 đòi đổi pháo, tiện thể uy hiếp con mã.'],
              [7, 7, 7, 2, 'Đỏ chắc chắn đổi.'],
              [1, 2, 7, 2, 'Pháo ăn lại.'],
              [5, 5, 4, 3, 'Mã 4 tiến 5 ăn tốt giữa.'],
            ], ov: [ring(4, 3), ring(0, 2, true), ring(7, 4, true), { t: 'band', x0: 4, x1: 4, y0: 0, y1: 3, warn: true }],
            say: '<em>Nhược điểm của biên mã.</em> Chính mã duy nhất vừa nhảy đi, tốt giữa không ai giữ. Tốt giữa không chỉ là chuyện quân số: mất nó, phòng tuyến trung lộ thiếu một lớp, dễ bị tấn công hơn. Ưu thế của Đỏ không nhỏ.' },
        ] },
        body: [
          ['p', 'Đen bổ sĩ thì Đỏ không đi Mã 7 tiến 6 nữa. Bấm lần lượt các mục.'],
          ['chips'],
          ['say'],
          ['key', 'Ở đây không nói biên mã là xấu. Một chính mã, một biên mã vẫn là cấu trúc chính thống của cờ tán thủ. Nhưng lúc này biên mã lộ ra nhược điểm của nó.'],
          ['src', 'Các biến ở 8:02–10:57.'],
          ['artslot'],
        ] },

      { nav: 'Lùi pháo muộn', title: 'Cách 3: mất bò mới lo làm chuồng',
        board: { type: 'line', fen: P, ply: 1, moves: [
            [7, 2, 7, 0, 'Pháo 8 thoái 2. Trước đó không lùi, giờ mới lùi thì đã muộn.'],
            [6, 7, 5, 5, 'Đỏ thuận thế Mã 3 tiến 4.'],
            [7, 0, 6, 0, 'Bình pháo đuổi xe.'],
            [6, 5, 7, 5, 'Xe tránh sang lộ 2. Đuổi xe chẳng được gì, vì mã Đỏ đã nhảy lên rồi.'],
          ], startCap: 'Quay lại thế ban đầu. Đen thử lùi pháo trước.',
          stages: [
            { from: 1, ov: [ring(7, 0)] },
            { from: 2, ov: [centre, ring(5, 5)] },
            { from: 3, ov: [arrow([6, 0], [6, 4.4], true)] },
            { from: 4, ov: [centre, ring(5, 5), arrow([5, 5], [3.3, 4.2]), arrow([1, 7], [1, 3.6]), ring(4, 3, true), ring(5, 1, true)], art: 'fankuan' },
          ] },
        body: [
          ['moves'],
          ['h', 'Con mã ở vị trí này có những hướng nào'],
          ['list', [
            'Mã 4 tiến 6 rồi Mã 6 tiến 4: thành mã ngoạ tào.',
            'Phối hợp với Pháo 8 tiến 4 hoặc Xe 2 tiến 2 để thu tốt giữa vào túi.',
            'Cứ đứng yên, đánh lối khống chế: xe Đen không dám hoạt động ở khu trung tâm.',
          ]],
          ['key', 'Song mã ở khu trung tâm tạo uy hiếp cực lớn. Nếu vẫn thấy Đỏ chưa ưu, hãy đứng về phía Đen mà nghĩ: ra quân thế nào, phản công thế nào. Sẽ cảm được sự bất lực của Đen.'],
          ['src', 'Biến ở 11:02–12:18.'],
          ['artslot'],
        ] },

      { nav: 'Sách cờ', title: 'Vì sao sách cờ lùi pháo trước rồi mới ra xe',
        board: { type: 'line', fen: Q, ply: 1, moves: [
            [7, 2, 7, 0, 'Sách chính thống: Đen nói chung phải thoái pháo trước.'],
            [6, 6, 6, 5, 'Đỏ tiến binh 3.'],
            [6, 4, 6, 5, 'Đen ăn.'],
            [6, 8, 6, 5, 'Xe tiến ăn tốt.'],
            [7, 0, 6, 0, 'Pháo 8 bình 7 đuổi xe ngay, không cho Đỏ thuận lợi đi Mã 2 tiến 3.'],
            [6, 5, 7, 5, 'Xe tránh sang lộ 2.'],
            [0, 0, 0, 1, 'Giờ Đen mới Xe 1 tiến 1.'],
            [8, 9, 8, 8, 'Đỏ cũng nâng hoành xe.'],
            [0, 1, 3, 1, 'Xe Đen ra lộ trong.'],
            [8, 8, 5, 8, 'Xe Đỏ ra lộ trong. Mỗi bên được việc của mình.'],
          ], startCap: 'Lùi lại một nhịp, trước khi Đỏ có song chính mã. Đến lượt Đen.',
          stages: [
            { from: 0, ov: [ring(7, 9), ring(7, 2), ring(0, 0)] },
            { from: 1, ov: [ring(7, 0)] },
            { from: 4, ov: [ring(6, 5)] },
            { from: 5, ov: [arrow([6, 0], [6, 4.4], true), ring(6, 7, true)] },
            { from: 6, ov: [ring(7, 9, true), ring(7, 5)] },
            { from: 10, ov: [ring(7, 9, true), ring(3, 1), ring(5, 8)] },
          ] },
        body: [
          ['p', 'Đến đây thì thấy song chính mã quả có chỗ lợi hại. Vì vậy ở thế trước đó, sách cờ không để Đỏ có nó.'],
          ['moves'],
          ['p', 'Thế cờ đầu bài sinh ra khi Đen đi <em>Xe 1 tiến 1</em> thay cho lùi pháo. Hai nước trông không khác nhau mấy. Ra xe là xuất động quân chủ lực, nghe còn hợp kỳ lý hơn.'],
          ['key', 'Phải xét tổng hợp nhiều yếu tố và hiểu nguyên lý đứng sau từng nước trong sách. Đó mới là cách học khai cuộc đúng.'],
          ['p', 'Bài sau: một thế trận khác mà nhiều kỳ thủ còn ưa hơn song chính mã.'],
          ['src', 'Biến sách ở 12:22–13:15, đối chiếu khung hình 12:55.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Mã trong khai cuộc rốt cuộc đóng vai trò gì? Câu trả lời của bạn trước và sau bài có khác nhau không?',
          'Chính mã tốt nhất, vậy vì sao thực chiến vẫn rất nhiều biên mã và quải giác mã?',
          'Ở thế đầu bài, đứng về phía Đen: ra quân thế nào, phản công thế nào?',
          'Thế trận nào được nhiều kỳ thủ ưa hơn cả song chính mã?',
        ],
        goals: [
          'Kể được ba điểm ra quân của mã và lý do chính mã được ưu tiên.',
          'Nhìn một thế cờ, đánh giá được mã mỗi bên với tới khu trung tâm nhanh đến đâu.',
          'Đọc một nước trong sách, biết hỏi nó ngăn đối phương điều gì.',
        ],
        mcq: [
          { q: 'Nước đi đầu tiên của một con mã có mấy điểm đến?', a: ['Hai: chính mã và biên mã', 'Ba: chính mã, biên mã, quải giác mã', 'Bốn'], ok: 1 },
          { q: 'Bình phong mã thuộc dạng nào?', a: ['Song chính mã', 'Một chính mã, một biên mã', 'Song biên mã'], ok: 0 },
          { q: 'Vì sao song chính mã của Đỏ ở thế đầu bài tạo ưu thế lớn?', a: ['Vì hai mã giữ được hai binh biên', 'Vì Đỏ hơn quân', 'Vì cả hai mã đều vươn vào khu trung tâm, nơi Đen yếu thế'], ok: 2 },
          { q: 'Đen đi Xe 6 tiến 3 lên tuần hà thì gặp vấn đề gì?', a: ['Mất xe ngay', 'Bị Mã 7 tiến 6 đuổi, Đỏ tiến quân với tiên thủ', 'Bị chiếu bí'], ok: 1 },
          { q: 'Sau Mã 7 tiến 8 đổi pháo, vì sao Đen mất tốt giữa?', a: ['Vì chính mã duy nhất đã nhảy đi, mã còn lại là biên mã không giữ được trung lộ', 'Vì tượng bị bắt', 'Vì xe Đen bị ghim'], ok: 0 },
          { q: 'Theo sách, trước khi Đỏ kịp có song chính mã, Đen nên đi gì?', a: ['Xe 1 tiến 1', 'Sĩ 6 tiến 5', 'Pháo 8 thoái 2, để sau đó bình pháo đuổi xe'], ok: 2, why: 'Đuổi xe đi thì Đỏ không còn thuận lợi nhảy Mã 2 tiến 3.' },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
