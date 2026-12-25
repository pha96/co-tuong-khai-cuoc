// Dữ liệu bài 33: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Tuần hà pháo hoãn khai xe của Đỏ (0:27–1:14).
  const TH = [
    [7, 7, 4, 7, 'Trung pháo.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã phải.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7.'],
    [2, 6, 2, 5, 'Đỏ cũng tiến binh 7.'],
    [8, 0, 7, 0, 'Đen xuất xe.'],
    [1, 9, 2, 7, 'Mã 8 tiến 7.'],
    [1, 0, 2, 2, 'Mã 2 tiến 3. Giờ Xe 1 tiến 1 là hoành xe thất lộ mã, Mã 7 tiến 6 là tiên phong mã.'],
    [1, 7, 1, 5, 'Pháo 8 tiến 2: Tuần hà pháo. Xe chưa vội ra nên gọi là Tuần hà pháo hoãn khai xe.'],
  ];
  const NGOAI = [6, 2, 7, 4, 'Mã 7 tiến 8, ngoại mã phong xe: Đỏ đã không muốn ra trực xe thì Đen phong luôn.'];
  // Đen đi Tuần hà pháo: khai cuộc ít gặp (7:30–7:41).
  const BL = [
    [7, 7, 4, 7, 'Trung pháo.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [6, 3, 6, 4, 'Tốt 7 tiến 1.'],
    [8, 9, 7, 9, 'Xe 1 bình 2.'],
    [7, 2, 7, 4, 'Pháo 8 tiến 2 tuần hà: một nước ít gặp. Đen vốn ra xe được mà lại không ra.'],
  ];
  // Phương án Ngũ lục pháo và cạm bẫy Pháo 2 thoái 1 (13:14–15:49).
  const NL = [
    [1, 7, 3, 7, 'Ngũ lục pháo: phương án giảng viên cho là dễ nắm bắt hơn cả.'],
    [1, 0, 2, 2, 'Đen nhảy mã.'],
    [1, 9, 2, 7, 'Đỏ nhảy mã.'],
    [1, 2, 1, 1, 'Pháo 2 thoái 1: thủ đoạn kinh điển, chuẩn bị dồn pháo sang cánh kia để phản công.'],
    [7, 9, 7, 5, 'Xe 2 tiến 4.'],
    [1, 1, 6, 1, 'Pháo 2 bình 7: tư duy điển hình của khai cuộc ít gặp. Nước này có tính lừa phỉnh.'],
  ];
  const GOOD = NL.concat([
    [7, 5, 5, 5, 'Xe 2 bình 4 đi trước: doạ Xe 4 tiến 3 bắt đôi.'],
    [6, 0, 4, 2, 'Đen chắc chắn phải lên tượng.'],
    [0, 9, 1, 9, 'Xe 9 bình 8: quân xe này ai ra trước người đó có lợi.'],
  ]);
  const T3 = GOOD.concat([
    [2, 3, 2, 4, 'Tốt 3 tiến 1: muốn mở đường cho mã, nhưng bỏ qua chuyện hai xe chưa ra.'],
    [1, 9, 1, 2, 'Xe 8 tiến 7 bắt mã: đòn đánh chính xác.'],
  ]);
  const M34 = T3.concat([
    [2, 2, 3, 4, 'Mã 3 tiến 4.'],
    [5, 5, 3, 5, 'Xe 4 bình 6 chặn lại.'],
  ]);
  const SI = GOOD.concat([
    [5, 0, 4, 1, 'Sĩ 6 tiến 5 củng cố phòng tuyến: cách đi lý trí nhất.'],
    [2, 6, 2, 5, 'Binh 7 tiến 1: mở đường cho mã, thuận theo tự nhiên.'],
  ]);

  const art = {
    leonidas: { file: 'tranh/leonidas.jpg', w: 1280, h: 944, title: "Leonidas ở Thermopylae", by: "Jacques-Louis David, 1814",
      comp: "Nhà vua ngồi yên giữa tranh, tự mình trấn giữ con đèo hẹp. Quân sĩ chuyển động xung quanh ông.",
      chess: "Quân nào của đối phương muốn vào trận địa ta cũng phải đi qua tuyến tuần hà. Pháo đứng ở đó như người giữ đèo: pháo Đen không qua sông được.",
      ov: [{t:'ring',at:[51,57],r:11},{t:'poly',pts:[[24,8],[40,8],[46,38],[18,38]]}] },
    babel: { file: 'tranh/babel.jpg', w: 1280, h: 937, title: "Tháp Babel", by: "Pieter Bruegel Cha, 1563",
      comp: "Tháp được xây từng tầng, tầng dưới xong mới lên tầng trên. Quanh chân tháp, thợ vẫn đang đẽo đá.",
      chess: "Tuần hà pháo là lối trận địa chiến: ra xe, chiếm yếu đạo, vận quân ở tuyến trong từng bước một, không xông thẳng lên khi hai xe còn nằm nhà.",
      ov: [{t:'poly',pts:[[21,76],[30,13],[50,2],[70,12],[86,70]]},{t:'ring',at:[17,83],r:8}] },
    conjurer: { file: 'tranh/conjurer.jpg', w: 1280, h: 1064, title: "Người làm trò ảo thuật", by: "Hieronymus Bosch (xưởng), khoảng 1502",
      comp: "Người xem cúi nhìn hạt ngọc trên tay ảo thuật gia. Sau lưng người xem ấy, một kẻ đang lặng lẽ móc túi.",
      chess: "Pháo 2 bình 7 có tính lừa phỉnh: Đỏ mải ra xe theo thói quen thì Tốt 7 tiến 1 và bình pháo sẽ bắt mất quân xe tuần hà.",
      ov: [{t:'ring',at:[72.5,41],r:3},{t:'arrow',a:[40,41],b:[68,41]},{t:'ring',at:[12,54],r:5,warn:true}] },
    blind: { file: 'tranh/blind.jpg', w: 1280, h: 710, title: "Người mù dắt người mù", by: "Pieter Bruegel Cha, 1568",
      comp: "Sáu người bám nhau thành một đường chéo đổ dốc. Người đi đầu đã ngã, kéo cả hàng theo.",
      chess: "Chỉ một chỗ hỏng trong trận hình, quân pháo chặn mất mắt tượng, mà song xe, song mã, song pháo của Đen đều không nhúc nhích được.",
      ov: [{t:'arrow',a:[9,20],b:[84,58]},{t:'ring',at:[83,68],r:9,warn:true}] },
  };

  g.LESSON = {
    no: 33,
    title: 'Tuần hà pháo, và cách đối mặt với khai cuộc ít gặp',
    lede: 'Pháo đứng ở tuyến tuần hà như một pháo đài; và khi đối thủ dùng chính nó làm khai cuộc lạ, cứ đi theo kỳ lý.',
    source: 'Bài 33 – Tuần hà pháo: lô cốt được xây dựng kiên cố',
    art,
    sections: [
      { nav: 'Ba giá trị', title: 'Tuần hà pháo: ba giá trị',
        board: { type: 'line', moves: TH, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để đi tới thế Tuần hà pháo.',
          stages: [
            { from: 8, ov: [] },
            { from: 9, ov: [ring(1, 5), { t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }, arrow([6, 6], [6, 5.4]), ring(2, 7)], art: 'leonidas' },
          ] },
        body: [
          ['p', 'Sau bốn biến hoá của pháo đầu là Ngũ lục, Ngũ thất, Ngũ bát và Ngũ cửu pháo, bài này nói về một cách dùng pháo đậm tính chiến thuật: <em>Tuần hà pháo</em>.'],
          ['moves'],
          ['p', 'Về tên gọi: vì xe chưa vội xuất động nên đây là Tuần hà pháo hoãn khai xe. Nếu Đen không đi ngoại mã phong xe mà lên tượng, Đỏ có thể ra trực xe, thành trực xe Tuần hà pháo.'],
          ['h', 'Giá trị của Tuần hà pháo'],
          ['list', [
            '<b>Đổi binh 3.</b> Đen đã tiến tốt 7, nên sau khi tiến pháo Đỏ có Binh 3 tiến 1 để đổi quân. Đổi xong, mã lộ 3 trở nên linh hoạt. Trong khai cuộc, vấn đề chủ yếu của mã chính là phải linh hoạt.',
            '<b>Chặn ở tuyến tuần hà.</b> Quân đối phương muốn vào trận địa ta chắc chắn phải qua tuyến này. Pháo 8 tiến 2 có mục đích ngầm: không cho pháo Đen đi qua.',
            '<b>Yểm trợ mã lộ 7.</b> Sau này mã lộ 7 nhảy lên, quân pháo sẽ bảo vệ cho mã. Một cấu trúc tương đối ổn định.',
          ]],
          ['key', 'Nước này bày ra một thế muốn đánh kiểu trận địa chiến: chặn tất cả quân đối phương ở bên kia. Quân tuần hà pháo tương đương một pháo đài.'],
          ['src', 'Video 0:53–4:13.'],
          ['artslot'],
        ] },

      { nav: 'Phong xe', title: 'Không có Tuần hà pháo thì sao, và vì sao Đỏ chưa đổi binh',
        board: { type: 'chips', items: [
          { name: 'Xe 1 bình 2 (so sánh)', pre: TH.slice(0, 8), moves: [[8, 9, 7, 9, 'Xe 1 bình 2 thay cho Pháo 8 tiến 2.'], [1, 2, 1, 6, 'Pháo 2 tiến 4, chuẩn bị ăn binh.'], [4, 6, 4, 5, 'Binh 5 tiến 1.'], [7, 2, 7, 6, 'Pháo 8 tiến 4 phong toả.']], ov: [ring(1, 6, true), ring(7, 6, true), { t: 'band', x0: 0, x1: 8, y0: 6, y1: 6, warn: true }],
            say: '<em>Nếu Đỏ ra xe thay vì tuần hà pháo.</em> Đen có Pháo 2 tiến 4, Đỏ nhiều khả năng Binh 5 tiến 1, rồi Đen Pháo 8 tiến 4 phong toả. Đây là thế song pháo quá hà kinh điển, sẽ được phân tích trọng điểm ở một bài sau. Pháo 8 tiến 2 chính là để chặn điều này.' },
          { name: 'Binh 3 tiến 1?', pre: TH, moves: [NGOAI, [6, 6, 6, 5, 'Đỏ đổi binh 3.'], [6, 4, 6, 5, 'Tốt ăn binh.'], [1, 5, 6, 5, 'Pháo ăn lại.'], [0, 0, 0, 1, 'Xe 1 tiến 1: hoành xe có mục đích.'], [0, 9, 1, 9, 'Đỏ ra xe.'], [0, 1, 6, 1, 'Xe 1 bình 7 bắt pháo: một nước tiên.'], [6, 9, 8, 7, 'Đỏ phải lên tượng biên giữ pháo.'], [7, 4, 6, 6, 'Mã 8 tiến 7 nhắm vào tượng biên.']], ov: [ring(8, 7, true), ring(6, 6), arrow([6.4, 1], [6.4, 4.6], true)],
            say: '<em>Ngoại mã phong xe còn một mục đích nữa.</em> Nếu Đỏ đổi binh 3, Đen nhanh chóng Xe 1 tiến 1 rồi Xe 1 bình 7 bắt pháo. Ép được tượng Đỏ ra biên đã là một thắng lợi cục bộ. Đen còn Mã 8 tiến 7 nhắm tượng biên, ép đổi tượng rồi dùng xe ăn pháo: dễ thành phản công nhanh. Vì vậy sau Mã 7 tiến 8, Đỏ thông thường không đi Binh 3 tiến 1.' },
        ] },
        body: [
          ['p', 'Sau Pháo 8 tiến 2, biến chủ đạo của Đen là <em>Mã 7 tiến 8</em>, ngoại mã phong xe.'],
          ['chips'],
          ['say'],
          ['src', 'Song pháo quá hà: 3:14–3:41. Ngoại mã phong xe và Binh 3 tiến 1: 4:16–5:20.'],
        ] },

      { nav: 'Trận địa chiến', title: 'Mã 7 tiến 6, rồi ra xe trước khi tấn công',
        board: { type: 'line', pre: TH, moves: [NGOAI,
            [2, 7, 3, 5, 'Mã 7 tiến 6: ngoại mã phong xe thì trung lộ thường trống trải.'],
            [2, 0, 4, 2, 'Đen lên tượng.'],
            [8, 9, 8, 8, 'Xe 1 tiến 1. Không nhảy mã ăn tốt: hai xe còn chưa ra mà đã tấn công là ngây thơ.'],
            [7, 4, 6, 6, 'Mã 8 tiến 7 ăn binh. Không thế thì quân bên này của Đen không triển khai được.'],
            [4, 7, 2, 7, 'Đỏ có thể tạm chưa chạy pháo; nếu chạy thì bình 6 hoặc bình 7, như trên bàn.'],
          ], startCap: 'Sau Pháo 8 tiến 2. Đến lượt Đen.',
          stages: [
            { from: 1, ov: [ring(7, 4), arrow([7.4, 9], [7.4, 4.6], true)] },
            { from: 2, ov: [ring(3, 5), ring(1, 5), { t: 'band', x0: 3, x1: 5, y0: 0, y1: 4, warn: true }] },
            { from: 3, ov: [ring(3, 5), ring(4, 3, true)] },
            { from: 4, ov: [ring(8, 8), arrow([8, 8], [5.4, 8])], art: 'babel' },
            { from: 5, ov: [ring(6, 6, true)] },
            { from: 6, ov: [ring(2, 7), ring(6, 6, true)] },
          ] },
        body: [
          ['p', 'Theo lý đã nói, ngoại mã phong xe thường để trung lộ trống trải. Đỏ Mã 7 tiến 6 xông lên là hợp lý. Nhưng Đen lên tượng rồi thì Đỏ không cứ thế xông thẳng: tấn công cũng phải xem nhịp độ.'],
          ['moves'],
          ['key', 'Khi hai xe còn chưa ra mà đã chuẩn bị tấn công thì chỉ có thể gọi là ngây thơ. Cách đi chuẩn theo kỳ lý là ra xe: Xe 1 tiến 1 hoặc Xe 9 tiến 1.'],
          ['p', 'Giai đoạn đầu người ta đi Xe 1 tiến 1 nhiều hơn, về sau có thêm Xe 9 tiến 1; cả hai đều khả thi. Hướng phát triển là Xe 1 bình 4 chiếm yếu đạo.'],
          ['p', 'Khí chất của Tuần hà pháo là trận địa chiến, hợp với người thích vận quân ở tuyến trong, từ từ đánh thái cực quyền. Người ưa đối công sát phạt nhìn thế này có lẽ hơi buồn ngủ. Nó khá giống cờ tán thủ: biến hoá nhiều, nhưng chủ yếu so sự am hiểu cuộc diện.'],
          ['src', 'Video 5:20–7:25.'],
          ['artslot'],
        ] },

      { nav: 'Khai cuộc lạ', title: 'Đen đi Tuần hà pháo: nhìn một khai cuộc ít gặp cho công bằng',
        board: { type: 'views', moves: BL, views: [
          { label: '1 · Chỗ không hợp lý', ov: [ring(7, 4, true), ring(8, 0, true), ring(1, 2), arrow([8, 0], [7.2, 0], true)],
            cap: '<b>Nhược điểm:</b> Đen vốn ra xe được mà không ra; xe lộ 9 về sau khó phát huy. Pháo 8 lại định hình quá sớm: mất các ý Pháo 8 tiến 4 phong toả, bình pháo đổi xe, và thế pháo gánh với pháo kia.' },
          { label: '2 · Chỗ hợp lý', ov: [ring(7, 4), { t: 'band', x0: 0, x1: 8, y0: 4, y1: 4 }, arrow([7.4, 9], [7.4, 4.6], true), ring(6, 2)],
            cap: '<b>Ưu điểm:</b> pháo tuần hà chặn pháo Đỏ qua sông. Xe 2 tiến 6 của Đỏ cũng không đi được, nên trong một thời gian dài Đỏ khó đánh vào mã lộ 7. Ngoài ra Đen còn giấu một thủ đoạn nhỏ.' },
        ] },
        body: [
          ['p', 'Trọng tâm của bài: Trung pháo đối Bình phong mã, Đen tiến tốt 7, Đỏ Xe 1 bình 2, và Đen đi một nước ít gặp là Pháo 8 tiến 2 tuần hà.'],
          ['p', 'Giảng viên nói thẳng là khá phản đối khai cuộc ít gặp. Tâm lý dùng nó là lừa đối phương không biết rồi ra đòn bất ngờ. Thỉnh thoảng làm thì không sao, người xưa cũng nói "dĩ chính hợp, dĩ kỳ thắng". Nhưng coi đó như cơm bữa thì không tốt: học kỳ lý phải theo đường chính quy.'],
          ['h', 'Khi mình là người gặp nó'],
          ['list', [
            'Đừng bực tức, đừng nghĩ đối thủ không tôn trọng mình. Giữ tâm thế bình thường.',
            'Cũng đừng cho rằng nó chắc chắn có điểm yếu chí mạng để thắng trong một đòn. Đó là viển vông. Đôi khi chỉ là đổi thứ tự nước đi, đi một hồi lại về thế trận chính quy.',
          ]],
          ['p', 'Nếu Đen ra hoành xe thì cánh trái trống; ra trực xe thì hơi kỳ. Hướng thực tế có lẽ là lên tượng rồi đi thiếp thân xe, nhưng cách xuất quân ấy khá chậm.'],
          ['key', 'Mọi việc đều có lợi và có hại. Khai cuộc ít gặp cũng có tính hợp lý của nó; không thể chỉ nhìn vào nhược điểm.'],
          ['src', 'Video 7:25–11:48.'],
        ] },

      { nav: 'Đi bình thường', title: 'Kinh nghiệm: cứ đi như bình thường',
        board: { type: 'chips', items: [
          { name: 'Ngũ lục pháo', pre: BL, moves: [[1, 7, 3, 7, 'Pháo 8 bình 6.']], ov: [ring(3, 7), ring(4, 7)],
            say: '<em>Ngũ lục pháo</em> không có vấn đề gì. Đây cũng là phương án giảng viên đề xuất, cho là dễ nắm bắt hơn trong cuộc diện này.' },
          { name: 'Ngũ cửu pháo', pre: BL, moves: [[1, 9, 2, 7, 'Mã 8 tiến 7.'], [1, 0, 2, 2, 'Đen cũng nhảy mã.'], [1, 7, 0, 7, 'Pháo 8 bình 9.']], ov: [ring(0, 7), ring(4, 7)],
            say: '<em>Mã 8 tiến 7 rồi Pháo 8 bình 9</em>, thành Ngũ cửu pháo. Cũng được, cũng sẽ không sai.' },
          { name: 'Ngũ thất pháo', pre: BL, moves: [[1, 9, 0, 7, 'Mã biên.'], [1, 0, 2, 2, 'Đen nhảy mã.'], [1, 7, 2, 7, 'Pháo 8 bình 7.']], ov: [ring(2, 7), ring(4, 7)],
            say: '<em>Mã biên rồi Ngũ thất pháo</em> cũng không có vấn đề gì.' },
          { name: 'Ngũ bát pháo', pre: BL, moves: [[1, 7, 1, 3, 'Pháo 8 tiến 4.'], [1, 0, 2, 2, 'Đen nhảy mã lên.']], ov: [ring(1, 3, true)],
            say: '<em>Ngũ bát pháo</em> lúc này hơi thiếu ý đồ: pháo qua đó, người ta nhảy mã lên, mình cũng không biết muốn làm gì. Tạm không xét.' },
        ] },
        body: [
          ['p', 'Vậy Đỏ nên làm gì? Một câu thôi: <em>cứ đi như bình thường</em>. Đừng xem nó là khai cuộc ít gặp, cứ xem là một khai cuộc bình thường và đi theo kỳ lý.'],
          ['p', 'Theo lẽ thường, xe, mã, pháo cánh phải của Đỏ đã xuất động thì cánh trái cũng nên xuất động.'],
          ['chips'],
          ['say'],
          ['src', 'Video 11:48–13:18.'],
        ] },

      { nav: 'Cạm bẫy', title: 'Pháo 2 thoái 1, Pháo 2 bình 7: tính lừa phỉnh',
        board: { type: 'chips', art: 'conjurer', items: [
          { name: 'Sập bẫy: Xe 9 bình 8', pre: BL, moves: NL.concat([[0, 9, 1, 9, 'Đỏ ra xe theo thói quen.'], [6, 4, 6, 5, 'Tốt 7 tiến 1: nước khéo.'], [6, 6, 6, 5, 'Binh ăn tốt. Ăn pháo thì bị ăn lại.'], [6, 1, 7, 1, 'Bình pháo đuổi xe.'], [7, 5, 8, 5, 'Xe chỉ còn chạy ra biên.'], [8, 3, 8, 4, 'Tốt biên xông lên: xe này mất.']]), ov: [ring(8, 5, true), arrow([8, 4], [8, 4.6], true), arrow([7.4, 1], [7.4, 3.6], true)],
            say: '<em>Kỳ lý nói xe nên tranh thủ ra, ai ra trước người đó chiếm ưu.</em> Nhưng lúc này ra xe là có chuyện. Tốt 7 tiến 1: xe không ăn pháo được vì bị ăn lại; binh ăn tốt thì Đen bình pháo đuổi, xe chỉ chạy được ra biên, và tốt biên xông lên bắt mất. Đây là thủ đoạn kinh điển của Tuần hà pháo bên Đen.' },
          { name: 'Đúng: Xe 2 bình 4', pre: BL, moves: GOOD, ov: [ring(5, 5), arrow([5, 5], [5, 2.5]), ring(1, 9), ring(4, 2)],
            say: '<em>Trò trẻ con này Đỏ nhìn ra được.</em> Đi trước Xe 2 bình 4, doạ Xe 4 tiến 3 bắt đôi, Đen sụp. Vì vậy Đen phải lên tượng, và Đỏ kịp Xe 9 bình 8. Nếu Xe 2 bình 4 không phải là nước tiên, để Đen đi được Xe 1 bình 2, thì giảng viên đã không giới thiệu biến này.' },
        ] },
        body: [
          ['p', 'Sau Ngũ lục pháo, hai bên nhảy mã. Đen về cơ bản chưa ra xe: nếu ra xe, Đỏ cũng ra xe, và khi đó quân pháo tuần hà đi lên hơi khó hiểu. Ba mục đích của nó đều hụt: binh 7 Đỏ chưa lên nên không đổi quân được; yểm trợ mã lộ 7 cũng không, vì pháo lộ 8 là gánh nặng khiến mã không đi được. Chỉ còn việc chặn qua sông. Hiệu suất khá thấp.'],
          ['p', 'Nhưng Đen có thủ đoạn: <em>Pháo 2 thoái 1</em> rồi <em>Pháo 2 bình 7</em>. Khai cuộc ít gặp dám đi những nước kỳ quặc, vi phạm kỳ lý, chính vì nó có tính lừa phỉnh.'],
          ['chips'],
          ['say'],
          ['key', 'Đỏ đã ra đủ song xe, song mã, song pháo, hình thế rất chính thống. Chưa đánh trúng đòn nào, nhưng đi theo kỳ lý thì ít nhất không có vấn đề gì. Đen còn hai xe chưa động, hơi thiệt. Dù vậy không thể đánh bại ngay; cờ vẫn phải từ từ mà đi.'],
          ['src', 'Video 13:18–16:33.'],
          ['artslot'],
        ] },

      { nav: 'Trừng phạt', title: 'Đen đi lệch thêm một nước: Tốt 3 tiến 1',
        board: { type: 'chips', art: 'blind', items: [
          { name: 'Đổi xe · mã ăn binh', pre: BL, moves: T3.concat([[0, 0, 0, 2, 'Xe 1 tiến 2 mời đổi xe.'], [1, 2, 0, 2, 'Đỏ ăn.'], [2, 0, 0, 2, 'Tượng ăn lại.'], [5, 5, 5, 2, 'Xe 4 tiến 3: bên này ăn mã, bên kia ăn tượng.'], [6, 2, 5, 4, 'Đen phải Mã 7 tiến 6 giữ tượng.'], [5, 2, 7, 2, 'Xe 4 bình 2 bắt pháo tuần hà.'], [5, 4, 6, 6, 'Mã ăn binh thì bỏ tượng.'], [7, 2, 4, 2, 'Xe ăn tượng: trung lộ bị xuyên thủng.']]), ov: [ring(4, 2), arrow([4, 7], [4, 3.6])],
            say: '<em>Xe 1 tiến 2 đổi xe.</em> Đổi một xe chưa ra lấy xe Đỏ, trông có lợi. Nhưng Đỏ cứ ăn, rồi Xe 4 tiến 3 bắt cả mã lẫn tượng. Mã lên giữ tượng, xe lại bình sang bắt pháo. Tuần hà pháo lập tức thành điểm yếu, còn con mã không giữ nổi nhiều thứ như vậy: ăn binh thì trung lộ thủng.' },
          { name: 'Đổi xe · pháo ra biên', pre: BL, moves: T3.concat([[0, 0, 0, 2, ''], [1, 2, 0, 2, ''], [2, 0, 0, 2, ''], [5, 5, 5, 2, ''], [6, 2, 5, 4, ''], [5, 2, 7, 2, 'Xe bắt pháo.'], [7, 4, 8, 4, 'Pháo bình ra biên.'], [8, 6, 8, 5, 'Binh biên xông lên: mất pháo.']]), ov: [ring(8, 4, true), arrow([8, 6], [8, 5]), ring(7, 2)],
            say: '<em>Không ăn binh thì quân pháo làm sao?</em> Bình ra biên, Đỏ xông binh biên lên là mất pháo. Vì vậy Xe 4 tiến 3 là đòn chí mạng, và Đen không thể đổi xe.' },
          { name: 'Mã 3 tiến 4 rồi lùi', pre: BL, moves: M34.concat([[3, 4, 5, 3, 'Mã thoái về.'], [3, 7, 3, 0, 'Pháo ăn sĩ, phá vỡ phòng tuyến.']]), ov: [ring(3, 0, true), arrow([3, 7], [3, 0.5])],
            say: '<em>Mã 3 tiến 4.</em> Đỏ Xe 4 bình 6 chặn lại, lộ này bị xuyên. Mã thoái về thì pháo ăn thẳng sĩ. Đen ra xe chậm; cứ thế này thì xe lộ 1 chưa động đã bị đánh tan.' },
          { name: 'Pháo 7 bình 4', pre: BL, moves: M34.concat([[6, 1, 3, 1, 'Pháo 7 bình 4: dường như có một nước tiên nhỏ.'], [1, 2, 3, 2, 'Xe 8 bình 6 chặn tiếp.'], [8, 0, 8, 1, 'Xe 9 tiến 1 bảo vệ pháo.'], [3, 5, 7, 5, 'Xe 6 bình 2: bình ra trước.'], [0, 0, 0, 1, 'Xe 1 tiến 1: hai xe cùng giữ, tưởng đã qua kiếp nạn.'], [6, 6, 6, 5, 'Binh 3 tiến 1. Đen không còn nước đi.'], [6, 4, 6, 5, 'Tốt ăn binh.'], [7, 5, 6, 5, 'Xe ăn lại, bắt mã.'], [6, 2, 5, 4, 'Mã nhảy lên.'], [4, 7, 4, 3, 'Pháo đánh vào trung lộ. Vấn đề đã giải quyết xong.']]), ov: [ring(3, 1, true), ring(4, 3), arrow([4, 7], [4, 3.6])],
            say: '<em>Pháo 7 bình 4.</em> Đỏ chặn tiếp bằng xe, rồi bình xe kia ra. Hai xe Đen bị giam chân giữ pháo; pháo lộ 4 chạy thì mất sĩ; mã lộ 4 chạy thì mất pháo và trung tượng bị đánh, vì pháo đã chặn mắt tượng; pháo lộ 8 từ khai cuộc đến giờ không động được; mã lộ 7 gánh quá nặng. Song xe, song mã, song pháo đều đứng im. Đỏ chỉ cần xông binh 3.' },
        ] },
        body: [
          ['p', 'Trận hình Đen xem như tương đối vững, nhưng tuyệt đối không được chủ quan. Giả sử Đen muốn Tốt 3 tiến 1 để sau này Mã 3 tiến 4 tranh tiên.'],
          ['key', 'Kỳ lý khai cuộc, đi lệch một chút có thể là lách luật. Cứ đi lệch mãi thì phiền phức: quân lực đã tụt lại mà không gia cố phòng thủ thì dễ xảy ra vấn đề.'],
          ['chips'],
          ['say'],
          ['p', 'Trận hình Đen hỏng ở đâu? Quân pháo ở hàng dưới chặn mất mắt tượng, một hình cờ rất kỳ quặc, đến nỗi các quân khác đều không động được. Thử nghĩ: nếu tượng Đen là tượng ở lộ 7 thì không sao cả, Đen ung dung Mã 4 tiến 3 ăn qua.'],
          ['p', 'Trận hình không tốt thì nhiều lúc chưa thấy đối phương có thủ đoạn rõ ràng nào, dễ mất cảnh giác. Nhưng không chủ động điều chỉnh, sớm muộn cũng xảy ra vấn đề.'],
          ['src', 'Video 16:33–21:36.'],
          ['artslot'],
        ] },

      { nav: 'Sĩ 6 tiến 5', title: 'Nước lý trí của Đen, và Đỏ vẫn chỉ ưu một chút',
        board: { type: 'chips', items: [
          { name: 'Đen đổi xe', pre: BL, moves: SI.concat([[8, 0, 5, 0, 'Xe 9 bình 6 đổi xe: xe ra quá chậm thì đổi đi.'], [5, 5, 5, 0, 'Đỏ đổi.'], [4, 1, 5, 0, 'Sĩ ăn lại.'], [2, 7, 3, 5, 'Mã 7 tiến 6 thuận thế xông lên.'], [2, 3, 2, 4, 'Đen thúc tốt 3 đổi quân, dùng thủ đoạn của tuần hà pháo.'], [2, 5, 2, 4, 'Binh ăn tốt.'], [7, 4, 2, 4, 'Pháo ăn lại.'], [1, 9, 1, 2, 'Xe 8 tiến 7 bắt trước một nước.'], [0, 0, 0, 2, 'Xe 1 tiến 2.'], [1, 2, 1, 3, 'Xe lùi một bước: Đen không đi được Xe 1 bình 2 đổi xe nữa.']]), ov: [ring(1, 3), ring(3, 5), ring(0, 2, true)],
            say: '<em>Ý nghĩ đầu tiên của Đen là đổi xe.</em> Đổi xong, xe Đỏ tốt hơn xe Đen, mã Đỏ đứng đẹp: Đỏ vẫn ưu. Đen thúc tốt 3 đổi quân thì Đỏ bắt mã trước rồi lùi xe một bước, một thủ pháp tương đối cao cấp. Xe Đen không biết xuất động thế nào. Sau này thời cơ chín, mã ăn tốt giữa, đổi quân lớn, xe mã pháo đấu xe song pháo: một tàn cuộc ưu.' },
          { name: 'Đen Tốt 3 tiến 1', pre: BL, moves: SI.concat([[2, 3, 2, 4, 'Không đổi xe, tiến tốt 3 ngay.'], [5, 5, 5, 1, 'Xe 4 tiến 4 bắt pháo.'], [8, 0, 6, 0, 'Xe 9 bình 7 bảo vệ pháo.'], [1, 9, 1, 2, 'Xe 8 tiến 7 bắt mã. Mã không dám nhảy.'], [0, 0, 0, 2, 'Đen đổi xe.'], [1, 2, 0, 2, 'Đỏ ăn.'], [2, 0, 0, 2, 'Tượng ăn lại.'], [3, 7, 3, 1, 'Pháo 6 tiến 6: nước tiên, doạ bắt pháo.'], [6, 1, 8, 1, 'Pháo 7 bình 9: nước duy nhất.'], [2, 5, 2, 4, 'Binh ăn tốt.'], [7, 4, 2, 4, 'Pháo ăn lại.'], [2, 7, 3, 5, 'Mã 7 tiến 6 xông lên, vẫn tương đối có lợi.']]), ov: [ring(3, 1), ring(5, 1), ring(3, 5)],
            say: '<em>Tiến tốt 3 ngay cũng khả thi,</em> nhưng Đỏ có thủ đoạn sắc bén: Xe 4 tiến 4 bắt pháo. Cục bộ của Đen vẫn kỳ quặc. Thoái pháo thì xe lộ 9 không phát huy được, Đỏ còn có Xe 4 bình 3 đánh mã; nên Đen phải bình xe giữ pháo. Sau khi đổi xe, Đỏ còn Pháo 6 tiến 6. Đen nhìn chung chịu áp lực.' },
        ] },
        body: [
          ['p', 'Đen đã ra xe chậm thì phải tính đến rủi ro: <em>Sĩ 6 tiến 5</em>. Đỏ nhất thời chưa chắc có thủ đoạn gì hay, vậy cứ ra quân bình thường: Binh 7 tiến 1, sau này Mã 7 tiến 6. Tâm lý đừng cực đoan, đừng tham.'],
          ['p', 'Đến đây thực ra đã sang trung cuộc. Đi tiếp vài nước để hiểu sâu hơn.'],
          ['chips'],
          ['say'],
          ['key', 'Gặp khai cuộc ít gặp, ưu thế của ta dường như không lớn. Đúng vậy: nó có chỗ không hợp lý, nhưng ta không thể một đòn kết liễu. Tránh các cạm bẫy nhỏ, rồi dùng lối đánh chính thống, từ từ tiến công.'],
          ['p', 'Điều quan trọng nhất: đã là khai cuộc ít gặp thì khó tránh vài vấn đề nhỏ về trận hình, nên xác suất phạm lỗi của bên dùng nó lớn hơn. Trận hình Đỏ vững, Đen muốn đánh vào không dễ. Độ khó của bên chơi khai cuộc ít gặp lớn hơn bên tấn công rất nhiều.'],
          ['src', 'Video 21:36–26:21.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm sau bài giảng',
        openq: [
          'Sau Mã 8 tiến 7 ăn binh ở phần 3, Đỏ nên để yên pháo, bình 6 hay bình 7? Mỗi cách được gì, mất gì?',
          'Xe 1 tiến 1 và Xe 9 tiến 1 trong thế Tuần hà pháo khác nhau ở đâu?',
          'Ở phần 7, nếu tượng Đen là tượng lộ 7 thay vì lộ 3, thế cờ thay đổi thế nào?',
          'Lần gần nhất bạn gặp một khai cuộc lạ, bạn đã đi theo kỳ lý hay đi tìm một đòn kết liễu?',
        ],
        goals: [
          'Nêu được ba giá trị của Tuần hà pháo: đổi binh 3, chặn tuyến tuần hà, yểm trợ mã lộ 7.',
          'Gặp khai cuộc ít gặp: giữ tâm thế bình thường, ra quân theo kỳ lý, và soát các cạm bẫy nhỏ trước khi đi.',
          'Nhận ra một trận hình xấu (pháo chặn mắt tượng, xe ra chậm) và biết nó sẽ bị phạt thế nào.',
        ],
        mcq: [
          { q: 'Giá trị nào KHÔNG phải của Tuần hà pháo (Pháo 8 tiến 2)?', a: ['Chuẩn bị Binh 3 tiến 1 đổi quân cho mã lộ 3 linh hoạt', 'Ăn ngay tốt đầu của Đen', 'Chặn pháo Đen qua sông và yểm trợ mã lộ 7'], ok: 1 },
          { q: 'Sau Mã 7 tiến 8 của Đen, vì sao Đỏ thường không đi Binh 3 tiến 1?', a: ['Vì Đen có Xe 1 tiến 1 rồi Xe 1 bình 7 bắt pháo, ép tượng Đỏ ra biên', 'Vì mất binh', 'Vì mã lộ 3 bị bắt'], ok: 0 },
          { q: 'Ở phần 3, vì sao Đỏ không nhảy mã ăn tốt đầu ngay?', a: ['Vì mã sẽ bị bắt', 'Vì tốt đầu có pháo giữ', 'Vì hai xe chưa ra: tấn công lúc đó là ngây thơ'], ok: 2 },
          { q: 'Gặp khai cuộc ít gặp, lời khuyên của giảng viên là gì?', a: ['Tìm ngay một đòn kết liễu', 'Cứ đi như bình thường, theo kỳ lý', 'Cũng đáp lại bằng một nước lạ'], ok: 1 },
          { q: 'Sau Pháo 2 bình 7 của Đen, vì sao Đỏ chưa nên Xe 9 bình 8 ngay?', a: ['Vì xe ấy bị pháo ăn', 'Vì Đen sẽ đổi xe', 'Vì Tốt 7 tiến 1 rồi bình pháo sẽ bắt mất xe tuần hà của Đỏ'], ok: 2, why: 'Phải đi Xe 2 bình 4 trước, có nước tiên doạ bắt đôi.' },
          { q: 'Trong biến Pháo 7 bình 4 ở phần 7, trận hình Đen hỏng vì đâu?', a: ['Quân pháo hàng dưới chặn mất mắt tượng, kéo theo các quân khác không động được', 'Đen thiếu một xe', 'Tướng Đen lộ mặt'], ok: 0 },
          { q: 'Đen ra xe chậm thì nước lý trí nhất là gì?', a: ['Tốt 3 tiến 1 mở đường cho mã', 'Sĩ 6 tiến 5 củng cố phòng tuyến', 'Đưa pháo tuần hà sang ăn binh'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
