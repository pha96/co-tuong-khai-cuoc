// Dữ liệu bài 37: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Ván Triệu Hâm Hâm tiên thắng Vũ Tuấn Cường, chung kết Bảo An Bôi 2020 (5:00–16:30).
  const G1 = [
    [1, 9, 2, 7, 'Khởi mã.'],
    [2, 3, 2, 4, 'Đen tiến tốt 3.'],
    [7, 7, 5, 7, 'Thay vì tiến binh mở đường cho pháo, Đỏ chuyển sang Sĩ giác pháo.'],
    [1, 0, 2, 2, 'Đen nhảy mã.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã: song chính mã.'],
    [7, 0, 8, 2, 'Đen nhảy mã biên: một mã chính, một mã biên.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [8, 0, 7, 0, 'Đen ra xe. Đỏ thực chất đã bày ra thế Phản cung mã.'],
  ];
  const G2 = [
    [2, 9, 4, 7, 'Đỏ lên tượng trước. Trước kia cũng có cách đi Binh 3 tiến 1.'],
    [7, 2, 6, 2, 'Đen chịu thiệt một nước để đổi xe, đổi lại pháo nhắm được vào mã lộ 3.'],
    [7, 9, 7, 0, 'Đổi xe.'],
    [8, 2, 7, 0, 'Mã ăn lại. Giờ Đỏ tiến binh 3 thì Đen Tốt 7 tiến 1, mã lộ 3 khó xử.'],
    [0, 9, 0, 8, 'Nâng xe: nước đi không thể bình thường hơn, nhưng ẩn một tầng ý sâu hơn.'],
    [2, 0, 4, 2, 'Đen lên tượng, gia cố trung lộ.'],
    [6, 6, 6, 5, 'Vô cùng cứng rắn. Đen đã tốn một nước để nhắm vào mã, Đỏ vẫn không thèm đếm xỉa.'],
  ];
  const G3 = [
    [3, 0, 4, 1, 'Thực chiến Đen không dám tiến tốt 7, đành nuốt trái đắng. Ý đồ Pháo 8 bình 7 coi như thất bại.'],
    [6, 7, 5, 5, 'Mã ung dung nhảy ra hà khẩu, có pháo yểm trợ phía sau.'],
    [0, 0, 3, 0, 'Đen ra xe lộ 4.'],
    [1, 7, 0, 7, 'Mở đường biên, rất linh hoạt. Đen bổ sĩ tượng bên này, nên Đỏ dồn thêm sức sang cánh kia: tránh thực đánh hư.'],
    [1, 2, 1, 3, 'Đen không thoải mái, và đã xảy ra vấn đề.'],
    [0, 8, 1, 8, 'Xe sang bắt pháo.'],
    [3, 0, 1, 0, 'Đen đành kéo xe về giữ: một thế trận con rùa.'],
  ];
  const G4 = [
    [1, 8, 1, 5, 'Vẫn theo bài bản: xe lên tuần hà, sau này đổi binh để giải phóng mã lộ 7. Rất tự nhiên.'],
    [6, 2, 7, 2, 'Đen rất khó triển khai, bình pháo định khống chế xe mã Đỏ.'],
    [5, 7, 7, 7, 'Đỏ bình pháo.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 7, 7, 3, 'Kỹ xảo cục bộ lão luyện: pháo lên chặn. Trận tuyến Đen càng thêm tồi tệ.'],
    [1, 3, 2, 3, 'Đen hết cách, mời đổi xe. Đỏ đổi cũng ưu, ăn vài con tốt là được.'],
    [2, 6, 2, 5, 'Nhưng Đỏ đi còn lão luyện hơn. Một nước hay cục bộ, rất đáng nghiền ngẫm.'],
    [2, 4, 2, 5, 'Đen không đổi xe mà ăn binh.'],
    [1, 5, 2, 5, 'Thật khéo: tránh được đổi quân, lại mở thông lộ 7. Một nước hai tác dụng.'],
    [2, 3, 2, 7, 'Pháo ăn mã.'],
    [2, 5, 2, 2, 'Xe ăn lại mã.'],
    [2, 7, 2, 4, 'Pháo thoái về vai tượng.'],
    [0, 7, 0, 3, 'Pháo ăn tốt biên. Quân Đỏ toàn tuyến áp lên; ván cờ Đỏ thắng nhẹ nhàng.'],
  ];
  // Sĩ giác pháo trực tiếp đối Pháo 2 bình 5 (17:55–19:15).
  const SG = [
    [7, 7, 5, 7, 'Sĩ giác pháo.'],
    [1, 2, 4, 2, 'Đen lên trung pháo, và phải đi lệch phía với pháo Đỏ.'],
    [1, 9, 2, 7, 'Đỏ ra mã.'],
    [1, 0, 2, 2, 'Đen ra mã.'],
    [0, 9, 1, 9, 'Đỏ ra xe.'],
    [0, 0, 1, 0, 'Đen ra xe.'],
    [7, 9, 6, 7, 'Đỏ ra mã phải.'],
    [7, 0, 8, 2, 'Đen ra mã biên.'],
    [8, 9, 7, 9, 'Đỏ ra xe phải.'],
    [8, 0, 7, 0, 'Đen ra xe. Đỏ thành thế Phản cung mã ngược.'],
  ];
  // Sĩ giác pháo đối Tốt 7 tiến 1 (20:27–20:55).
  const S7 = [
    [7, 7, 5, 7, 'Sĩ giác pháo.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7. Đỏ không tiện đi Mã 2 tiến 3 nữa, vì sẽ bị tốt này áp chế.'],
    [7, 9, 8, 7, 'Thông thường là mã biên.'],
    [7, 0, 6, 2, 'Đen nhảy mã.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
  ];

  const art = {
    meninas: { file: 'tranh/meninas.jpg', w: 1280, h: 1473, title: 'Las Meninas', by: 'Diego Velázquez, 1656',
      comp: 'Hoạ sĩ không đứng giữa tranh. Ông lùi về mép trái, nửa khuất sau khung vải, và từ chỗ ấy nhìn bao quát cả căn phòng.',
      chess: 'Pháo ở góc sĩ cũng lùi khỏi trung lộ một bước. Từ đó nó giữ mã, mã lại giữ binh: cả hình cờ được ổn định mà không phô trương.',
      ov: [{ t: 'ring', at: [24, 60], r: 8 }, { t: 'arrow', a: [28, 61], b: [43, 71] }, { t: 'ring', at: [47, 74], r: 8 }] },
    fankuan: { file: 'tranh/fankuan.jpg', w: 1280, h: 2567, tall: true, title: 'Khê sơn hành lữ đồ', by: 'Phạm Khoan, đầu thế kỷ 11',
      comp: 'Khối núi chủ chiếm hơn nửa tranh, đứng thẳng và đặc. Đoàn lữ hành nhỏ xíu ở góc dưới đi ngang qua mà không lay chuyển được gì.',
      chess: 'Hình cờ Phản cung mã của Đỏ cũng đặc như vậy: mã lộ 7 có pháo đứng cạnh, thêm một tượng là không ai bắt nổi. Đen phải tốn nước mới tìm ra chỗ để nhắm.',
      ov: [{ t: 'poly', pts: [[20, 60], [22, 12], [50, 3], [80, 12], [82, 60]] }, { t: 'ring', at: [72, 88], r: 9 }] },
    liberty: { file: 'tranh/liberty.jpg', w: 1280, h: 1013, title: 'Nữ thần Tự do dẫn dắt nhân dân', by: 'Eugène Delacroix, 1830',
      comp: 'Cả đám đông dồn thành một tam giác, đỉnh là lá cờ. Không nhân vật nào đứng ngoài hướng tiến chung.',
      chess: 'Cuối ván, xe, mã, song pháo của Đỏ đều đã áp lên. Hình cờ đẹp từ khai cuộc cho phép mọi quân cùng tiến; quân Đen co cụm thì không lên nổi.',
      ov: [{ t: 'poly', pts: [[4, 97], [50, 3], [97, 97]] }, { t: 'arrow', a: [52, 70], b: [51, 14] }] },
  };

  g.LESSON = {
    no: 37,
    title: 'Sĩ giác pháo: vị trí tốt nhất của pháo trong cờ chậm',
    lede: 'Trong khai cuộc tấn công chậm, hình cờ đẹp mới là vương đạo, và pháo ở góc sĩ là mảnh ghép giữ cho hình cờ không có điểm yếu.',
    source: 'Bài 37 – Sĩ giác pháo: vị trí tốt nhất của pháo trong cờ tán thủ',
    art,
    sections: [
      { nav: 'Hình cờ đẹp', title: 'Vì sao hình cờ quan trọng, và pháo nên đứng ở đâu',
        board: { type: 'chips', art: 'meninas', items: [
          { name: 'Khởi mã', moves: G1.slice(0, 3), ov: [ring(5, 7), ring(2, 7)],
            say: '<em>Khởi mã.</em> Đen Tốt 3 tiến 1; Đỏ có thể tiến binh mở đường cho pháo, nhưng hướng chuyển sang Sĩ giác pháo giữ vai trò cực kỳ quan trọng trong cả hệ thống khởi mã. So với đi Sĩ giác pháo trực tiếp, nó dễ dẫn ván cờ về khai cuộc chậm hơn.' },
          { name: 'Đối binh', moves: [
              [2, 6, 2, 5, 'Binh 7 tiến 1.'],
              [6, 3, 6, 4, 'Tốt 7 tiến 1: đối binh.'],
              [1, 7, 3, 7, 'Nước thứ hai, Đỏ bày thẳng Sĩ giác pháo.'],
            ], ov: [ring(3, 7)],
            say: '<em>Đối binh cục.</em> Nước thứ hai Đỏ đi Pháo 8 bình 6. Đây cũng là một biến rất quan trọng của khai cuộc đối binh.' },
          { name: 'Phi tượng', moves: [
              [6, 9, 4, 7, 'Phi tượng.'],
              [7, 2, 3, 2, 'Pháo 8 bình 4: Quá cung pháo. Sĩ giác pháo ở bên nào Đen cũng đi được.'],
              [7, 7, 5, 7, 'Pháo 2 bình 4 của Đỏ: gần như biến thịnh hành nhất những năm gần đây.'],
            ], ov: [ring(5, 7), ring(3, 2)],
            say: '<em>Phi tượng.</em> Để đối phó Phi tượng, Sĩ giác pháo là biến chủ đạo hiện nay; còn có Quá cung pháo. Trong Phi tượng đối Quá cung pháo, Pháo 2 bình 4 của Đỏ thịnh hành đến mức không hiểu nó thì chưa thể nói là hiểu thế trận này.' },
        ] },
        body: [
          ['p', 'Danh thủ Nhật Bản Oyama Yasuharu từng nói đại ý: giữa thắng thua và vẻ đẹp của ván cờ, ông thà thua chứ không bày ra một hình cờ xấu. Hình cờ đẹp nghĩa là ít điểm yếu. Hình cờ xấu thì trước mắt chưa sao, nhưng vấn đề nhỏ dần thành vấn đề lớn, và khi đó nước đổ khó hốt.'],
          ['p', 'Trong cấp công, hình cờ không còn quan trọng đến thế: quan trọng nhất là tấn công, và tấn công nhanh nhất. Cờ chậm thì khác. Ta lo bày hình cờ tốt hơn; khi hình cờ đối phương lộ vấn đề mới ra đòn.'],
          ['key', 'Vị trí đẹp nhất của quân pháo trong khai cuộc chậm là góc sĩ.'],
          ['hint', 'Bấm từng khai cuộc để xem Sĩ giác pháo xuất hiện ở đâu.'],
          ['chips'],
          ['say'],
          ['src', 'Video 0:00–4:54.'],
          ['artslot'],
        ] },

      { nav: 'Phản cung mã', title: 'Một hình cờ vào tốp ba về vẻ đẹp',
        board: { type: 'line', moves: G1, startCap: 'Thế xuất phát. Ván Triệu Hâm Hâm đi tiên gặp Vũ Tuấn Cường, chung kết Bảo An Bôi 2020.',
          stages: [
            { from: 3, ov: [ring(5, 7)], art: 'fankuan' },
            { from: 5, ov: [ring(5, 7), ring(2, 7), ring(6, 7)] },
            { from: 8, ov: [ring(2, 7), ring(6, 7, true), arrow([5, 7], [5.5, 7]), arrow([6, 6], [6, 5.3])] },
          ] },
        body: [
          ['p', 'Sĩ giác pháo thịnh hành trong cờ chậm, nhưng vì sao nó tốt? Phải phân tích bằng kỳ lý. Xem vài nước đầu của ván cờ.'],
          ['moves'],
          ['dev'],
          ['list', [
            '<b>Ưu điểm của song chính mã:</b> khống chế khu trung tâm rất mạnh.',
            '<b>Nhược điểm quen thuộc:</b> quân mã nằm giữa hai pháo dễ bị tấn công. Ở đây thì không: mã lộ 7 vô cùng vững, Đỏ chỉ cần lên một tượng là không ai bắt được.',
            '<b>Điểm yếu duy nhất có thể có:</b> mã lộ 3. Nhưng nó dễ xử lý: Binh 3 tiến 1 rồi Mã 3 tiến 4; bị xe đánh thì lúc nào cũng tiến xe lên giữ được.',
          ]],
          ['key', 'Tấn công quyết liệt, tính toán: trong cờ chậm những điều đó không phải vương đạo. Hình cờ có đẹp hay không mới là vương đạo.'],
          ['src', 'Video 4:55–7:16.'],
          ['artslot'],
        ] },

      { nav: 'Xe 9 tiến 1', title: 'Nước nâng xe bình thường và Binh 3 tiến 1 cứng rắn',
        board: { type: 'line', pre: G1, moves: G2, startCap: 'Thế Phản cung mã của Đỏ. Đến lượt Đỏ.',
          stages: [
            { from: 2, ov: [arrow([6, 2], [6, 6.6], true), ring(6, 7, true)] },
            { from: 4, ov: [arrow([6, 2], [6, 6.6], true), ring(6, 7, true)] },
            { from: 5, ov: [ring(0, 8), ring(6, 7, true)] },
            { from: 7, ov: [ring(0, 8), ring(6, 5), arrow([6, 3], [6, 3.8], true)] },
          ] },
        body: [
          ['p', 'Trong trận hình của Đỏ, chỗ duy nhất có thể coi là điểm yếu là mã lộ 3. Đen nhắm đúng vào đó.'],
          ['moves'],
          ['p', 'Xe 9 tiến 1 thì có gì huyền bí? Chẳng qua để chiếm yếu đạo, rồi bình 2 hoặc bình 4. Nhưng sau Binh 3 tiến 1, theo lý Đen phải Tốt 7 tiến 1 ngay, vậy mà thực chiến Đen không dám. Lý do nằm ở chính nước nâng xe này: xem phần sau.'],
          ['key', 'Trong mắt cao thủ, một nước nâng xe rất bình thường cũng có thể chứa sẵn một đòn chiến thuật.'],
          ['src', 'Video 7:16–9:12.'],
        ] },

      { nav: 'Bỏ trước lấy sau', title: 'Nếu Đen Tốt 7 tiến 1: Xe 9 bình 3',
        board: { type: 'chips', items: [
          { name: 'Pháo 7 bình 8', pre: G1.concat(G2), moves: [
              [6, 3, 6, 4, 'Đen tiến tốt 7.'],
              [6, 5, 6, 4, 'Đỏ chủ động ăn tốt luôn.'],
              [6, 2, 6, 7, 'Pháo ăn mã.'],
              [0, 8, 6, 8, 'Mục đích thật của nước nâng xe: sang lộ 3 đuổi bắt pháo.'],
              [6, 7, 7, 7, 'Pháo chạy sang lộ 8.'],
              [6, 8, 7, 8, 'Xe bình thêm một nước, quân pháo vẫn bị bắt lại. Đỏ còn hơn một binh 3 đã qua sông.'],
            ], ov: [ring(7, 7, true), ring(6, 4), arrow([7, 8], [7, 7.5], true)],
            say: 'Đen <em>Tốt 7 tiến 1</em>, Đỏ ăn tốt, pháo ăn mã, rồi <em>Xe 9 bình 3</em>. Pháo không thể bình 8: xe bình theo, quân bị bắt lại, Đỏ rõ ràng ưu.' },
          { name: 'Pháo ăn tượng', pre: G1.concat(G2), moves: [
              [6, 3, 6, 4, 'Đen tiến tốt 7.'],
              [6, 5, 6, 4, 'Đỏ ăn tốt.'],
              [6, 2, 6, 7, 'Pháo ăn mã.'],
              [0, 8, 6, 8, 'Xe 9 bình 3.'],
              [6, 7, 4, 7, 'Đen đổi lấy một tượng.'],
            ], ov: [ring(6, 4), ring(0, 0, true), ring(4, 7, true)],
            say: 'Đen cũng có thể ăn tượng. Đỏ mất một tượng nhưng binh 3 đã qua sông. Quan trọng hơn, xe Đen xuất động chậm: Đỏ sẽ <em>lấy nhanh đánh chậm</em>, nhanh chóng mở rộng thành quả. Đen cũng khó chấp nhận.' },
        ] },
        body: [
          ['p', 'Binh 3 tiến 1 kết hợp với Xe 9 tiến 1 chứa một thủ đoạn ngầm: bỏ quân trước, lấy lại sau.'],
          ['chips'],
          ['say'],
          ['key', 'Ý đồ Pháo 8 bình 7 của Đen thất bại: Đen đã thiệt một nước khi đổi xe mà không khai thác được mã lộ 3.'],
          ['src', 'Video 9:12–10:41.'],
        ] },

      { nav: 'Hà khẩu mã', title: 'Mã ra hà khẩu, pháo mở biên: đi cờ thoải mái',
        board: { type: 'line', pre: G1.concat(G2), moves: G3, startCap: 'Đỏ vừa đi Binh 3 tiến 1. Đến lượt Đen.',
          stages: [
            { from: 2, ov: [ring(5, 5), arrow([5, 7], [5, 5.6])] },
            { from: 4, ov: [ring(0, 7), { t: 'band', x0: 0, x1: 2, y0: 0, y1: 4 }, { t: 'band', x0: 3, x1: 5, y0: 0, y1: 2, warn: true }] },
            { from: 5, ov: [ring(1, 3, true)] },
            { from: 6, ov: [arrow([1, 8], [1, 3.6]), ring(1, 3, true)] },
            { from: 7, ov: [{ t: 'band', x0: 0, x1: 2, y0: 0, y1: 3, warn: true }] },
          ] },
        body: [
          ['moves'],
          ['p', 'Hà khẩu mã là vị trí cực kỳ đắc địa, chắc chắn trong tốp ba vị trí tốt của mã; ứng dụng thực tế có lẽ chỉ sau mã ở góc tượng. Nó lại chỉ cần hai bước là tới, nên gặp nhiều nhất trong thực chiến. Có một pháo yểm trợ phía sau như ở đây là tốt nhất; nếu không, bị xe tuần hà chặn lại cũng khó xử.'],
          ['key', 'Khó nói ưu thế của Đỏ lớn đến đâu. Nhưng trận hình tốt thì đi cờ thoải mái, và khi thoải mái thì dễ mở rộng ưu thế.'],
          ['list', [
            'Đen không thể Mã 3 tiến 2 để phong toả: mã Đỏ ăn thẳng tốt giữa.',
            'Xe 4 tiến 5 bắt mã thì mã Đỏ ăn tốt 7, sau đó còn Binh 7 tiến 1 là một nước tiên.',
            'Sau Xe 9 bình 8, Đen không dám Pháo 2 bình 3: Đỏ Xe 8 tiến 5 đuổi, pháo ăn binh thì mã Đỏ ăn tốt giữa, phá vỡ trận hình.',
          ]],
          ['p', 'Xe 4 bình 2 giữ tốt bằng pháo và chặn Xe 8 tiến 5, nhưng thấp đến mức yếu đuối. Người như Oyama Yasuharu nhìn thấy hẳn mất ăn mất ngủ: thà nhận thua còn hơn.'],
          ['src', 'Video 10:41–14:27. Ba biến trong danh sách được giảng viên đi thử trên bàn rồi lùi lại.'],
        ] },

      { nav: 'Binh 7 tiến 1', title: 'Toàn tuyến áp lên',
        board: { type: 'line', pre: G1.concat(G2, G3), moves: G4, startCap: 'Đen vừa kéo xe về lộ 2 giữ pháo. Đến lượt Đỏ.',
          stages: [
            { from: 1, ov: [{ t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }], art: 'liberty' },
            { from: 2, ov: [ring(7, 2)] },
            { from: 5, ov: [ring(7, 3), arrow([7, 3], [7, 2.5], true)] },
            { from: 6, ov: [ring(2, 3)] },
            { from: 7, ov: [ring(2, 5), arrow([2, 7], [1.3, 5.4])] },
            { from: 9, ov: [{ t: 'band', x0: 2, x1: 2 }] },
            { from: 11, ov: [ring(2, 2)] },
            { from: 13, ov: [ring(0, 3), ring(2, 2), ring(7, 3), ring(5, 5), ring(1, 0, true), ring(2, 4, true)] },
          ] },
        body: [
          ['moves'],
          ['p', 'Vì sao Binh 7 tiến 1 lợi hại? Nếu Đen đổi xe, mã Đỏ ăn lại đồng thời bắt pháo; pháo chạy thì binh ăn tốt qua sông, Đen tan tác. Đen ăn binh thì xe ăn lại, vừa tránh đổi quân vừa mở thông lộ 7.'],
          ['p', 'Thế cuối: pháo cánh trái của Đen đứng cực kỳ khó chịu, xe lộ 2 không dám lên vì Đỏ có pháo chìm đáy, pháo lộ 3 lại bị nhắm vào.'],
          ['key', 'Hình cờ đẹp hay không không phải chuyện sở thích. Trong cờ chậm, tính toán khó cho kết luận rõ; không có khái niệm đúng về hình cờ thì rất khó phán đoán một biến là tốt hay xấu.'],
          ['p', 'Nhiều kỳ thủ thiên về tấn công chơi cờ chậm không tốt vì quá chú trọng tính toán mà coi nhẹ hình cờ. Muốn lên trình độ thì phải nắm cả hai lối tư duy.'],
          ['src', 'Video 14:28–17:47.'],
          ['artslot'],
        ] },

      { nav: 'Đi thẳng Sĩ giác pháo', title: 'Pháo 2 bình 4 ngay nước đầu',
        board: { type: 'chips', items: [
          { name: 'Pháo 2 bình 5', moves: SG, ov: [ring(5, 7), ring(4, 2), ring(2, 7), ring(6, 7)],
            say: 'Đối phó Sĩ giác pháo, nhiều nhất là lên trung pháo, và khi đó ván cờ có hơi hướng khai cuộc tấn công, chỉ là Đen muốn công. Đen phải <em>đi lệch</em>: Đỏ Pháo 2 bình 4 thì Đen Pháo 2 bình 5; Đỏ Pháo 8 bình 6 thì Đen Pháo 8 bình 5. Như vậy Đỏ thành Phản cung mã ngược, thế mà bên đi hậu rất ít khi gặp, nên Đen có thể được chút lợi. Dù thuận hay ngược, trận hình Phản cung mã vẫn không tồi, khá ổn định.' },
          { name: 'Pháo 8 tiến 4', pre: SG, moves: [
              [1, 7, 1, 3, 'Đơn pháo phong xe.'],
              [2, 3, 2, 4, 'Đen tiến tốt 3.'],
              [7, 9, 7, 4, 'Xe lên kiềm chế. Một chiến lược tích cực, biến hoá khá phức tạp.'],
            ], ov: [ring(1, 3), ring(7, 4)],
            say: 'Từ thế Phản cung mã ngược, biến hoá rất đa dạng. Ví dụ <em>Pháo 8 tiến 4</em> phong xe; Đen Tốt 3 tiến 1 thì Xe 2 tiến 5. Ngoài ra Binh 7 tiến 1 hay Binh 3 tiến 1 đều chấp nhận được.' },
          { name: 'Pháo 4 tiến 5', pre: SG, moves: [
              [5, 7, 5, 2, 'Chiến pháp đặc định của thế này, rất phổ biến ở các giải.'],
            ], ov: [ring(5, 2, true)],
            say: '<em>Pháo 4 tiến 5</em>: pháo từ góc sĩ lao lên, phá hoại hình cờ của Đen.' },
          { name: 'Tốt 7 tiến 1: Ngũ lục pháo', moves: S7.concat([
              [1, 7, 4, 7, 'Chuyển thành trung pháo: cấu trúc Ngũ lục pháo.'],
            ]), ov: [ring(4, 7), ring(5, 7)],
            say: 'Đen còn có thể đáp <em>Tốt 7 tiến 1</em>. Đỏ đi mã biên, hai bên ra xe, rồi Đỏ có thể vào pháo đầu thành Ngũ lục pháo. Cách này khá phổ biến trong thực chiến.' },
          { name: 'Tốt 7 tiến 1: Xe 2 tiến 6', moves: S7.concat([
              [7, 9, 7, 3, 'Xe sang áp chế trước.'],
              [1, 0, 2, 2, 'Đen nhảy mã.'],
              [1, 9, 2, 7, 'Mã 8 tiến 7: một mã chính, một mã biên.'],
            ]), ov: [ring(7, 3), ring(2, 7), ring(8, 7), arrow([5, 7], [2.6, 7])],
            say: 'Hoặc <em>Xe 2 tiến 6</em> áp chế trước rồi Mã 8 tiến 7. Vẫn là một thế Sĩ giác pháo kinh điển, chỉ có cấu trúc là một mã chính, một mã biên.' },
        ] },
        body: [
          ['p', 'Vì sao không giảng thế này trước? Vì Sĩ giác pháo trực tiếp hay gặp trung pháo nhất, và khi đó ván cờ ngả sang kiểu tấn công. Dù sao Đỏ vẫn đi trước, lợi thế tiên vẫn nắm được.'],
          ['chips'],
          ['say'],
          ['key', 'Pháo ở góc sĩ là bộ ổn áp của cả hình cờ: nó giữ mã, mã lại giữ binh. Toàn bộ cấu trúc về cơ bản không có điểm yếu.'],
          ['src', 'Video 17:48–21:49.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm',
        openq: [
          'Vì sao trong cấp công hình cờ gần như không quan trọng, còn trong cờ chậm lại là vấn đề cốt lõi?',
          'Ở phần 5, sau Pháo 8 bình 9, Đen có phương án nào dễ chịu hơn Pháo 2 tiến 1 không?',
          'Trước khi xem phần 4: bạn có tự thấy được mục đích của Xe 9 tiến 1 không?',
          'Đỏ đi Phản cung mã thuận và Phản cung mã ngược khác nhau thế nào về thực chất?',
        ],
        goals: [
          'Giải thích được vì sao pháo ở góc sĩ làm hình cờ ít điểm yếu: pháo giữ mã, mã giữ binh.',
          'Kể được ba khai cuộc chậm dùng Sĩ giác pháo: khởi mã, đối binh, Phi tượng.',
          'Đánh giá một thế cờ chậm bằng hình cờ, không chỉ bằng tính toán.',
        ],
        mcq: [
          { q: 'Theo bài giảng, vị trí đẹp nhất của pháo trong khai cuộc chậm là đâu?', a: ['Góc sĩ', 'Trung lộ', 'Tuần hà'], ok: 0 },
          { q: 'Trong hình cờ Phản cung mã của Đỏ ở phần 2, điểm yếu duy nhất có thể có là gì?', a: ['Mã lộ 7', 'Pháo lộ 8', 'Mã lộ 3'], ok: 2, why: 'Mã lộ 7 có pháo ở góc sĩ đứng cạnh; mã lộ 3 thì xử lý được bằng Binh 3 tiến 1 rồi Mã 3 tiến 4.' },
          { q: 'Mục đích thật của Xe 9 tiến 1 là gì?', a: ['Chỉ để bình 4', 'Sau khi pháo Đen ăn mã, Xe 9 bình 3 bắt lại pháo', 'Giữ binh biên'], ok: 1 },
          { q: 'Vì sao hà khẩu mã ở phần 5 đứng tốt?', a: ['Vì có pháo yểm trợ phía sau, không sợ xe tuần hà chặn', 'Vì nó ăn được xe', 'Vì Đen hết tốt'], ok: 0 },
          { q: 'Nước Binh 7 tiến 1 ở phần 6 hay ở chỗ nào?', a: ['Đổi được xe', 'Chiếu tướng', 'Đen đổi xe thì mã ăn lại kèm bắt pháo; Đen ăn binh thì xe ăn lại, mở thông lộ 7'], ok: 2 },
          { q: 'Gặp Sĩ giác pháo Pháo 2 bình 4, vì sao Đen đi Pháo 2 bình 5 chứ không phải Pháo 8 bình 5?', a: ['Vì pháo 8 bị ghim', 'Để đi lệch phía, buộc Đỏ vào thế Phản cung mã ngược', 'Vì luật không cho'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
