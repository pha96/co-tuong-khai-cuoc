// Dữ liệu bài 35: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Thuận pháo hoành xe đối trực xe, đến Xe 6 tiến 5 (2:01–2:24).
  const HX = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [7, 2, 4, 2, 'Đen cũng vào pháo đầu cùng phía: Thuận pháo.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [7, 0, 6, 2, 'Đen ra mã.'],
    [8, 9, 8, 8, 'Đỏ lên xe, chuẩn bị ra hoành xe.'],
    [8, 0, 7, 0, 'Đen ra trực xe.'],
    [8, 8, 3, 8, 'Hoành xe sang lộ 6.'],
    [7, 0, 7, 4, 'Đen đưa xe lên tuần hà.'],
    [1, 9, 2, 7, 'Đỏ nhảy mã trái.'],
    [1, 0, 2, 2, 'Đen cũng nhảy mã: song chính mã. Quân mã lộ 3 này không có căn.'],
    [3, 8, 3, 3, 'Xe tiến lên hàng tốt, tạo áp lực vào mã 3. Một tư duy tấn công rất chính xác.'],
  ];
  const P22 = [1, 2, 1, 4, 'Nước chính xác, được giới cờ công nhận rộng rãi, dù thoạt nhìn hơi khó hiểu.'];
  // Đỏ ăn tốt, Đen nâng xe rồi thoái pháo (3:01–4:37).
  const EAT = [
    P22,
    [3, 3, 2, 3, 'Giả sử Đỏ ăn tốt, đè lên mã.'],
    [0, 0, 0, 2, 'Nâng xe giữ mã. Từ đây Đen luôn có Pháo 2 bình 3 bắt mã Đỏ.'],
    [2, 6, 2, 5, 'Đỏ lên binh 7 để pháo Đen không bắt được mã.'],
    [1, 4, 1, 1, 'Pháo thoái về hàng 2, nằm phía dưới để quấy rối.'],
    [2, 7, 3, 5, 'Đỏ nhảy mã lên hà.'],
    [1, 1, 2, 1, 'Bình pháo bắt xe. Còn Xe 8 bình 4 đè mã thì vô nghĩa: Đỏ chỉ cần Pháo 8 tiến 2.'],
    [2, 3, 1, 3, 'Xe tránh sang lộ 8.'],
    [2, 2, 1, 4, 'Mã nhảy ra phản công. Đỏ hơi chủ động, nhưng đòn đánh trả của Đen cũng có sức sát thương.'],
  ];
  // Thuận pháo trực xe đối hoành xe, Lưỡng đầu xà (11:10–11:25).
  const TX = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [7, 2, 4, 2, 'Thuận pháo.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [7, 0, 6, 2, 'Đen ra mã.'],
    [8, 9, 7, 9, 'Lần này Đỏ ra trực xe.'],
    [8, 0, 8, 1, 'Đen lên xe, chuẩn bị ra hoành xe.'],
    [1, 9, 2, 7, 'Đỏ nhảy mã trái: vẫn là song chính mã.'],
    [1, 0, 2, 2, 'Đen cũng song chính mã.'],
    [6, 6, 6, 5, 'Đỏ tiến binh 3.'],
    [8, 1, 3, 1, 'Hoành xe sang lộ 4, sau này sẽ Xe 4 tiến 5 rồi Xe 4 bình 3 đánh vào mã 7 của Đỏ.'],
    [2, 6, 2, 5, 'Binh 7 cũng lên: Lưỡng đầu xà.'],
    [0, 0, 0, 1, 'Đen nâng nốt xe còn lại. Song xe, song mã, song pháo của Đen đều xuất động rất kịp thời.'],
  ];
  const PLAN1 = TX.concat([
    [3, 9, 4, 8, 'Phương án phổ biến: bổ sĩ trước.'],
    [3, 1, 3, 6, 'Xe Đen xông xuống, chuẩn bị bình 3 đè mã.'],
    [4, 7, 5, 7, 'Tháo pháo đầu. Lúc này bình pháo không còn gánh nặng tâm lý: đó là nước chỉnh hình cần thiết.'],
    [0, 1, 5, 1, 'Đen đưa xe còn lại sang lộ 6.'],
    [2, 9, 4, 7, 'Đỏ lên tượng.'],
    [4, 3, 4, 4, 'Nếu Đen đánh vào trung lộ.'],
    [1, 7, 1, 5, 'Pháo lên tuần hà. Hình trận rất vững, công thủ đều tốt; nước sau là Mã 3 tiến 4, vẫn giữ tiên.'],
    [4, 4, 4, 5, 'Nếu Đen tiến tốt tiếp.'],
    [1, 5, 4, 5, 'Pháo ăn tốt giữa. Không có vấn đề gì, hình trận rất đẹp.'],
  ]);
  // Tượng biên (13:29–16:08).
  const EDGE = TX.concat([
    [2, 9, 0, 7, 'Lên tượng biên: cũng là thủ pháp thường gặp để đối phó xe đè mã.'],
    [3, 1, 3, 6, 'Đen vẫn tiến xe.'],
    [6, 7, 5, 5, 'Mã nhảy lên bắt lại xe.'],
    [3, 6, 2, 6, 'Đen bình xe đè mã.'],
    [0, 9, 2, 9, 'Xe ra giữ mã. Trông hơi cứng, nhưng nhờ tượng biên mà Đen không ăn binh được nữa. Đỏ doạ Mã 4 tiến 6 bắt đôi.'],
    [2, 3, 2, 4, 'Đen phải tính đến Tốt 3 tiến 1. Đỏ ăn tốt này thì quá yếu.'],
  ]);
  // Liệt pháo (17:02–17:38).
  const LP = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [1, 2, 4, 2, 'Đen vào pháo đầu ngược phía: Liệt pháo.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [7, 0, 6, 2, 'Lý thuyết hiện đại: Đen nhiều khả năng đi Mã 8 tiến 7, thành dạng tương đương Bán đồ liệt pháo.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [7, 9, 7, 3, 'Xe quá hà. Mâu thuẫn chủ yếu vẫn nằm ở quân mã 7.'],
    [7, 2, 8, 2, 'Đen bình pháo mời đổi xe.'],
  ];
  const LP2 = LP.concat([
    [7, 3, 6, 3, 'Đỏ có thể ăn tốt, đè mã.'],
    [7, 0, 7, 2, 'Đen nâng xe giữ mã.'],
  ]);

  const art = {
    horatii: { file: 'tranh/horatii.jpg', w: 1280, h: 998, title: 'Lời thề của anh em Horatius', by: 'Jacques-Louis David, 1784',
      comp: 'Ba cánh tay cùng vươn về một điểm: chùm kiếm trong tay người cha. Mọi đường nét trong tranh đều dẫn mắt về đó.',
      chess: 'Thuận pháo có rất nhiều biến, nhưng biến nào cũng quy về một điểm: quân mã không có căn. Đỏ nhắm vào nó, Đen lo giữ nó.',
      ov: [{ t: 'arrow', a: [22, 47], b: [41, 43] }, { t: 'ring', at: [46, 36], r: 6 }] },
    wave: { file: 'tranh/wave.jpg', w: 1280, h: 860, title: 'Sóng lừng ngoài khơi Kanagawa', by: 'Katsushika Hokusai, khoảng 1831',
      comp: 'Con sóng được vẽ ở đúng khoảnh khắc sắp đổ. Sớm hơn thì chưa thành hình, muộn hơn thì đã vỡ.',
      chess: 'Pháo 5 bình 6 cũng là chuyện thời điểm. Đi ngay thì quá sớm; chờ Đỏ tiến binh 3 hoặc mình bổ sĩ xong thì nước ấy thành tự nhiên.',
      ov: [{ t: 'path', d: 'M 4 62 C 10 20, 34 4, 50 20 C 56 27, 55 36, 50 40' }, { t: 'ring', at: [64, 68], r: 5 }] },
    icarus: { file: 'tranh/icarus.jpg', w: 1280, h: 818, title: 'Phong cảnh với Icarus rơi', by: 'theo Pieter Bruegel Cha, khoảng 1560',
      comp: 'Người cày ruộng chiếm giữa tranh. Chi tiết quyết định câu chuyện, đôi chân Icarus, lại nằm ở góc dưới, sát mép.',
      chess: 'Tượng 7 tiến 9 cũng nằm sát mép bàn và trông cứng nhắc. Nhưng chính nó khiến xe Đen không ăn được binh và cho Pháo 5 bình 3 đòn bắt xe.',
      ov: [{ t: 'ring', at: [41, 60], r: 13 }, { t: 'ring', at: [87, 91], r: 5, warn: true }] },
  };

  g.LESSON = {
    no: 35,
    title: 'Thuận pháo và Liệt pháo: cuộc chiến quanh quân mã yếu',
    lede: 'Thay vì học thuộc từng biến, tìm một mâu thuẫn chủ yếu: quân mã không có căn, bên công nhắm vào, bên thủ lo giữ.',
    source: 'Bài 35 – Thuận pháo, Liệt pháo',
    art,
    sections: [
      { nav: 'Mâu thuẫn chủ yếu', title: 'Song chính mã và quân mã không có căn',
        board: { type: 'line', moves: HX, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để vào Thuận pháo hoành xe đối trực xe.',
          stages: [
            { from: 1, ov: [arrow([4, 7], [4, 3.6])], art: 'horatii' },
            { from: 2, ov: [arrow([4, 7], [4, 3.6]), arrow([4, 2], [4, 5.4])] },
            { from: 3, ov: [] },
            { from: 10, ov: [ring(2, 2, true)] },
            { from: 11, ov: [ring(2, 2, true), arrow([3, 3], [2.4, 2.4], true), { t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }] },
          ] },
        body: [
          ['p', 'Thuận pháo là một biến hoá chủ đạo, xưa nay vẫn được yêu thích; không thể nói đi Thuận pháo là chịu thiệt. Biến của nó rất nhiều, một bài không nói hết. Bài này chỉ tìm <em>một mâu thuẫn chủ yếu</em> rồi xem hai bên xử lý nó ra sao.'],
          ['key', 'Mâu thuẫn chủ yếu của Thuận pháo là vấn đề của song chính mã: quân mã rất dễ bị tấn công.'],
          ['moves'],
          ['p', 'Bị tấn công không phải là vấn đề. Không ai bảo đảm được mình không bao giờ bị tấn công. Trạng thái thông thường là: anh công, tôi thủ, đồng thời tôi tìm cơ hội phản công. Mấu chốt là <em>cách xử lý</em>.'],
          ['src', 'Thế cờ và chuỗi nước đi nhận dạng từ video (0:17–2:58).'],
          ['artslot'],
        ] },

      { nav: 'Pháo 2 tiến 2', title: 'Nâng xe, thoái pháo: bộ chiêu thức tiêu chuẩn',
        board: { type: 'line', pre: HX, moves: EAT, startCap: 'Xe Đỏ đang đè mã 3. Đến lượt Đen.',
          stages: [
            { from: 0, ov: [ring(2, 2, true), arrow([3, 3], [2.4, 2.4], true)] },
            { from: 1, ov: [ring(1, 4)] },
            { from: 3, ov: [ring(0, 2), arrow([1, 4], [2, 4]), ring(2, 7, true)] },
            { from: 4, ov: [ring(0, 2)] },
            { from: 5, ov: [ring(0, 2), ring(1, 1)] },
            { from: 7, ov: [arrow([2, 1], [2, 2.6]), ring(2, 3, true)] },
            { from: 8, ov: [] },
            { from: 9, ov: [ring(1, 4)] },
          ] },
        body: [
          ['p', 'Nước Pháo 2 tiến 2 nghĩa là gì? Xem trường hợp Đỏ ăn tốt.'],
          ['moves'],
          ['key', 'Dùng xe hoặc pháo tạo căn cho mã, rồi đặt một pháo ở phía dưới để quấy rối: đó là bộ chiêu thức tiêu chuẩn đối phó xe đè mã.'],
          ['p', 'Cách điều quân này cũng gặp thường xuyên trong Bình phong mã đối trực xe và nhiều loại khai cuộc khác. Cục diện cuối cả hai bên đều chấp nhận được.'],
          ['src', 'Video 3:01–4:37.'],
        ] },

      { nav: 'Hai nước khác', title: 'Vì sao không thoái pháo ngay, không tháo pháo đầu ngay?',
        board: { type: 'chips', items: [
          { name: 'Pháo 2 thoái 1', pre: HX, moves: [
              [1, 2, 1, 1, 'Đen thoái pháo ngay, chờ Đỏ ăn tốt.'],
              [0, 9, 0, 8, 'Đỏ không ăn, nâng xe lên trước. Đen rất đau đầu.'],
            ], ov: [ring(1, 1, true), ring(3, 3), ring(0, 8)],
            say: '<em>Pháo 2 thoái 1</em> rồi Đỏ <em>Xe 9 tiến 1</em>. Đỏ nhất quyết không ăn tốt. Đen không thể đi Xe 1 tiến 2 nữa, vì Đỏ càng không có lý do để ăn. Pháo 2 vừa đi xong, nâng lại là phí một nước. Tiến tốt 3 cũng ít ý nghĩa: mục đích của Đỏ là đè mã chứ không phải ăn tốt. Đi một nước chỉ trông đối phương ăn vào, kết quả là bị hớ.' },
          { name: 'Pháo 5 bình 6', pre: HX, moves: [
              [4, 2, 5, 2, 'Tháo pháo đầu: thủ pháp kinh điển, rất hiệu quả để đối phó xe đè mã.'],
              [4, 6, 4, 5, 'Đỏ có thể đánh ngay vào trung lộ.'],
              [2, 0, 4, 2, 'Đen lên tượng.'],
              [2, 7, 4, 6, 'Đỏ đưa mã vào giữa.'],
              [3, 0, 4, 1, 'Đen bổ sĩ. Hai bên vẫn đối kháng được.'],
            ], ov: [ring(5, 2), arrow([4, 7], [4, 4.6]), { t: 'band', x0: 4, x1: 4, warn: true }],
            say: '<em>Pháo 5 bình 6</em> là thủ pháp kinh điển. Có điều pháo vừa vào giữa chưa nóng chỗ đã phải đi ra, cảm giác còn quá sớm. Đó là vấn đề tâm lý; ai vượt qua được thì vẫn đi được, không có gì quá lớn. Nhưng Đen phải sẵn sàng đón Đỏ đánh vào trung lộ: Binh 5 tiến 1, Tượng 3 tiến 5, Mã 7 tiến 5, Sĩ 4 tiến 5.' },
        ] },
        body: [
          ['p', 'Sau biến vừa rồi còn lại nhiều câu hỏi. Đằng nào Đen cũng thoái pháo để quấy nhiễu, sao không thoái ngay từ đầu? Và còn một cách khác là tháo pháo đầu.'],
          ['chips'],
          ['say'],
          ['key', 'Vì vậy Pháo 2 tiến 2 trở thành lựa chọn tất yếu.'],
          ['src', 'Video 4:42–7:16.'],
        ] },

      { nav: 'Đỏ không ăn tốt', title: 'Đỏ để xe đứng yên: Pháo 2 bình 3 và Pháo 2 bình 6',
        board: { type: 'chips', items: [
          { name: 'Xe 9 tiến 1', pre: HX.concat([P22]), moves: [
              [0, 9, 0, 8, 'Đỏ chờ thêm một nước.'],
              [1, 4, 2, 4, 'Không chỉ Đỏ mới được đánh mã: pháo Đen cũng bắt mã lộ 7 của Đỏ.'],
              [2, 7, 4, 8, 'Mã thoái về thành mã quy tâm ngay từ đầu, không đáng hài lòng.'],
              [0, 0, 1, 0, 'Đen thuận thế ra xe.'],
            ], ov: [arrow([2, 4], [2, 6.6]), ring(4, 8, true)],
            say: '<em>Xe 9 tiến 1</em> là không hay. Đen đi Pháo 2 bình 3 bắt mã; Đỏ thoái mã thì thành mã quy tâm, Đen lại thuận thế ra xe.' },
          { name: 'Binh 7 tiến 1, Đỏ ăn tốt', pre: HX.concat([P22]), moves: [
              [2, 6, 2, 5, 'Hợp lý hơn: lên binh, không cho pháo bắt mã.'],
              [1, 4, 5, 4, 'Nước hay của Đen.'],
              [3, 3, 2, 3, 'Nếu Đỏ ăn tốt.'],
              [5, 4, 5, 7, 'Pháo xuống đánh vào mã lộ 7. Quân mã này không dám nhảy lung tung.'],
              [2, 3, 2, 2, 'Đỏ ăn mã.'],
              [5, 7, 2, 7, 'Đen thuận thế ăn lại mã và còn tiên thủ. Đổi quân như vậy Đen rất hài lòng.'],
            ], ov: [ring(2, 7), ring(2, 2, true)],
            say: 'Sau <em>Binh 7 tiến 1</em>, Đen đi <em>Pháo 2 bình 6</em>. Nếu Đỏ ăn tốt thì Pháo 6 tiến 3 đánh vào mã lộ 7. Đỏ ăn mã, Đen ăn lại mã và vẫn còn tiên thủ.' },
          { name: 'Binh 7 tiến 1, Đỏ nhảy mã', pre: HX.concat([P22]), moves: [
              [2, 6, 2, 5, 'Lên binh, không cho pháo bắt mã.'],
              [1, 4, 5, 4, 'Pháo 2 bình 6.'],
              [2, 7, 1, 5, 'Đỏ không ăn, nhảy mã ra ngoài.'],
              [5, 4, 5, 3, 'Pháo thoái một bước, đuổi xe đi.'],
              [3, 3, 3, 5, 'Xe lùi về.'],
              [3, 0, 4, 1, 'Đen bổ sĩ. Cục diện đối công; thế đè mã đã được hoá giải.'],
            ], ov: [ring(5, 3), ring(3, 5), ring(2, 2)],
            say: 'Đỏ không ăn mà <em>Mã 7 tiến 8</em>. Đen thoái pháo đuổi xe, rồi bổ sĩ. Cách vận quân của Đen khá hoa mỹ, nhưng Đỏ cũng không sai nước nào, vẫn triển khai bài bản. Tổng thể Đỏ nhỉnh hơn một chút; cả hai bên đều chấp nhận được.' },
        ] },
        body: [
          ['p', 'Đỏ ăn tốt thì đã rõ. Hướng khác: Đỏ cứ để xe ở hàng tốt, không động. Khi đó pháo tuần hà của Đen mới lộ công dụng: nó sang được lộ 3 hoặc lộ 6 tuỳ theo Đỏ đi gì.'],
          ['chips'],
          ['say'],
          ['key', 'Thực chất vẫn là thủ pháp kinh điển: tạo căn cho mã, rồi dùng pháo quấy nhiễu quân đang đè mã.'],
          ['src', 'Video 7:18–9:17.'],
        ] },

      { nav: 'Thời điểm', title: 'Đỏ chưa vội tiến xe: Pháo 5 bình 6 đúng lúc',
        board: { type: 'chips', art: 'wave', items: [
          { name: 'Binh 3 tiến 1', pre: HX.slice(0, 10), moves: [
              [6, 6, 6, 5, 'Vì Đen có Pháo 2 tiến 2, Đỏ thường chưa tiến xe ngay mà lên binh 3 trước.'],
              [2, 3, 2, 4, 'Đen có thể lên tốt 3.'],
              [3, 8, 3, 3, 'Lúc này Đỏ mới xông xe lên.'],
              [4, 2, 5, 2, 'Tháo pháo đầu. So với lúc nãy, Đen đã có thêm một nước đi.'],
            ], ov: [ring(5, 2), ring(6, 5), { t: 'band', x0: 4, x1: 4 }],
            say: 'Đỏ đi <em>Binh 3 tiến 1</em> trước, Đen Tốt 3 tiến 1, rồi Đỏ mới Xe 6 tiến 5. Giờ <em>Pháo 5 bình 6</em> dễ chấp nhận hơn: Đen đã thêm được một nước. Quan trọng hơn, Đỏ đã tiến binh 3 thì nhiều khả năng không tiến trung binh nữa, vì như thế nước binh 3 thành vô vị.' },
          { name: 'Rồi Xe 9 tiến 1', pre: HX.slice(0, 10).concat([[6, 6, 6, 5, ''], [2, 3, 2, 4, '']]), moves: [
              [0, 9, 0, 8, 'Sau Binh 3 tiến 1 và Tốt 3 tiến 1, Đỏ nâng xe trái thay vì tiến xe ngay.'],
              [3, 0, 4, 1, 'Đen bổ sĩ.'],
              [3, 8, 3, 3, 'Đỏ tiến xe đè mã.'],
              [4, 2, 5, 2, 'Gần như bắt buộc, và không còn rào cản tâm lý nào.'],
            ], ov: [ring(5, 2), ring(4, 1)],
            say: 'Huống chi nếu Đỏ lại đi <em>Xe 9 tiến 1</em>, Đen bổ sĩ, Đỏ mới Xe 6 tiến 5: lúc này Đen gần như buộc phải <em>Pháo 5 bình 6</em>. Hướng đi tiếp theo là lên tượng rồi xuất thiếp thân xe để đổi quân. Một phương án đối phó khá bình thường.' },
        ] },
        body: [
          ['p', 'Nước Pháo 5 bình 6 là một sách lược hay, chỉ là ở thế vừa rồi còn quá sớm. Trong nhiều biến, Đỏ chưa chắc tiến xe ngay: vì Đen có Pháo 2 tiến 2, Đỏ hay chọn Binh 3 tiến 1 (Xe 9 tiến 1 cũng là biến bình thường). Khi đó câu chuyện khác đi.'],
          ['chips'],
          ['say'],
          ['src', 'Video 9:19–10:58.'],
          ['artslot'],
        ] },

      { nav: 'Trực xe đối hoành xe', title: 'Đổi vai: Đen là bên đè mã',
        board: { type: 'line', moves: PLAN1, startCap: 'Thế xuất phát. Lần này Đỏ ra trực xe, Đen ra hoành xe.',
          stages: [
            { from: 10, ov: [arrow([3, 1], [3, 5.6]), ring(2, 7, true)] },
            { from: 11, ov: [ring(2, 5), ring(6, 5), ring(2, 7, true)] },
            { from: 12, ov: [ring(3, 1), ring(0, 1), ring(2, 7, true)] },
            { from: 13, ov: [] },
            { from: 14, ov: [arrow([3, 6], [2.4, 6]), ring(2, 7, true)] },
            { from: 15, ov: [ring(5, 7)] },
            { from: 17, ov: [ring(4, 7), ring(5, 7), ring(4, 8)] },
            { from: 19, ov: [ring(1, 5)] },
            { from: 21, ov: [ring(4, 5)] },
          ] },
        body: [
          ['p', 'Nhìn ngược lại cũng thấy một hình tương tự. Thuận pháo trực xe đối hoành xe là một trong những biến kinh điển nhất, người chơi Thuận pháo nào cũng gặp. Nếu binh 3 không lên mà đổi thành Xe 2 tiến 4 thì rất giống ví dụ trước.'],
          ['dev'],
          ['moves'],
          ['p', 'Cách đi của hai bên rất hợp kỳ lý: đều xuất động quân chủ lực. Xe lộ 4 của Đen đang lăm le Xe 4 tiến 5 rồi Xe 4 bình 3. Đỏ có khoảng hai phương án; phương án thứ nhất là <em>Sĩ 6 tiến 5</em> rồi <em>Pháo 5 bình 4</em>.'],
          ['key', 'Hiểu rõ biến này thì khi thực chiến bị đối phương đè mã, tâm lý sẽ không còn hoang mang.'],
          ['src', 'Video 11:01–13:27. Các biến sau Pháo 5 bình 4 còn nhiều, giảng viên để người học tự nghiên cứu.'],
        ] },

      { nav: 'Tượng biên', title: 'Phương án hai: Tượng 7 tiến 9',
        board: { type: 'chips', art: 'icarus', items: [
          { name: 'Xe 2 tiến 5, Đen ăn binh', pre: EDGE, moves: [
              [7, 9, 7, 4, 'Xe mạnh mẽ xông lên.'],
              [2, 4, 2, 5, 'Nếu Đen ăn binh.'],
              [7, 4, 2, 4, 'Xe kéo sang lộ 7. Đi lòng vòng, Đỏ vẫn đánh vào quân mã 3.'],
            ], ov: [arrow([2, 4], [2, 2.6], true), ring(2, 2, true), ring(0, 7)],
            say: 'Thế cờ sau <em>Tượng 7 tiến 9</em>, Xe 4 tiến 5, Mã 3 tiến 4, Xe 4 bình 3, Xe 9 bình 7, Tốt 3 tiến 1. Đỏ đi <em>Xe 2 tiến 5</em>; Đen ăn binh thì Xe 2 bình 7. Điểm yếu đã ở đó, không tấn công thì lãng phí.' },
          { name: 'Xe 2 tiến 5, Đen không ăn', pre: EDGE, moves: [
              [7, 9, 7, 4, 'Xe 2 tiến 5.'],
              [0, 1, 5, 1, 'Đen không ăn, bình xe bắt mã.'],
              [1, 7, 1, 5, 'Pháo lên giữ mã.'],
              [6, 3, 6, 4, 'Đen phản công bằng tốt 7.'],
              [7, 4, 6, 4, 'Xe ăn tốt.'],
              [6, 2, 5, 4, 'Mã Đen xông lên. Đỏ vẫn ưu, nhưng biến hoá rất phức tạp.'],
            ], ov: [ring(5, 4), ring(6, 4), ring(5, 5)],
            say: 'Đen không ăn binh mà <em>Xe 1 bình 6</em>. Đỏ Pháo 8 tiến 2, Đen Tốt 7 tiến 1, Đỏ ăn tốt, mã Đen xông lên. Nhìn chung Đỏ chiếm ưu, nhưng thế cờ phức tạp, Đỏ cũng sợ không kiểm soát được.' },
          { name: 'Pháo 5 bình 3', pre: EDGE, moves: [
              [4, 7, 6, 7, 'Cách đi trực diện hơn, thường thấy trong thực chiến.'],
              [0, 1, 5, 1, 'Đen bình xe bắt mã.'],
              [6, 7, 6, 6, 'Pháo tiến một bước, bắt sống xe.'],
              [2, 6, 2, 7, 'Thực chiến đã có ván Đen chọn một xe đổi hai quân cho xong.'],
              [2, 9, 2, 7, 'Xe ăn lại.'],
              [5, 1, 5, 5, 'Xe ăn nốt mã. Đen hơi thiệt, bù lại Đỏ mất song mã, trung lộ trống trải.'],
            ], ov: [{ t: 'band', x0: 4, x1: 4, warn: true }, ring(6, 6), ring(5, 5)],
            say: '<em>Pháo 5 bình 3</em> rõ ràng muốn bắt chết xe. Vì sao xe Đen không chạy trước? Vì không tiện: chỉ có thể bình 1 hoặc bình 2, mà tốt 3 đã tiến nên binh 7 của Đỏ qua sông dễ dàng. Đen bình xe bắt mã thì pháo tiến bắt xe; Đen đành một xe đổi hai. Một xe đổi hai là hơi thiệt, nhưng trung lộ Đỏ trống nên vẫn chơi được.' },
        ] },
        body: [
          ['p', 'Lên tượng biên nhìn qua hơi cứng nhắc, nhưng trong cục bộ này nó có cái hay: sau khi xe Đỏ ra giữ mã, xe Đen không ăn binh được nữa, và Đỏ còn doạ Mã 4 tiến 6 bắt đôi. Đen phải tính Tốt 3 tiến 1, và Đỏ có hai cách.'],
          ['chips'],
          ['say'],
          ['p', 'Về sau người ta cho rằng Đỏ đã chuẩn bị quá kỹ, Xe 4 tiến 5 lúc này hơi giống tự chui đầu vào rọ. Đen đổi chiến thuật sang <em>Tốt 1 tiến 1</em>, phản công từ cánh, nhắm đích hơn. Bài này chỉ xoay quanh công mã nên không mở rộng biến đó.'],
          ['key', 'Dù hoành xe đối trực xe hay trực xe đối hoành xe, hai bên đều xoay quanh quân mã yếu để tạo sóng gió.'],
          ['src', 'Video 13:29–16:58. Đoạn 15:33–15:50 giảng viên đi thử các nước xe chạy rồi lùi lại; ở đây chỉ thuật bằng lời.'],
          ['artslot'],
        ] },

      { nav: 'Liệt pháo', title: 'Liệt pháo, và vì sao phải nhấn vào quân mã',
        board: { type: 'chips', items: [
          { name: 'Xe 9 tiến 1', moves: LP2.concat([
              [0, 9, 0, 8, 'Cấp tốc điều xe trái sang.'],
              [8, 2, 8, 1, 'Nếu Đen thoái pháo.'],
              [0, 8, 5, 8, 'Xe sang lộ 4.'],
              [8, 1, 6, 1, 'Pháo sang lộ 7 phản công.'],
              [6, 3, 5, 3, 'Xe 3 bình 4 là một nước doạ sát. Đen buộc phải ứng phó.'],
            ]), ov: [arrow([5, 8], [5, 3.6]), arrow([5, 3], [5, 0.6], true)],
            say: '<em>Liệt pháo.</em> Sau khi Đỏ ăn tốt và Đen Xe 8 tiến 2, Đỏ có thể cứ ra quân theo bài (Mã 8 tiến 7). Nhắm vào cục bộ này có hai cách đi khá lạ. Cách thứ nhất là <em>Xe 9 tiến 1</em>: Đen có phản công, nhưng Xe 3 bình 4 doạ sát trước; Đen ứng phó xong thì Đỏ ung dung đối phó đòn phản công.' },
          { name: 'Pháo 8 tiến 2', moves: LP2.concat([
              [1, 7, 1, 5, 'Pháo lên tuần hà.'],
              [8, 2, 8, 1, 'Nếu Đen thoái pháo.'],
              [1, 5, 6, 5, 'Pháo sang lộ 3.'],
              [8, 1, 6, 1, 'Pháo Đen sang lộ 7.'],
              [6, 3, 5, 3, 'Xe tránh sang lộ 4.'],
            ]), ov: [ring(6, 5), { t: 'band', x0: 6, x1: 6 }],
            say: 'Cách thứ hai là <em>Pháo 8 tiến 2</em> rồi Pháo 8 bình 3: Đỏ tăng phòng thủ trên lộ 3, làm suy yếu đáng kể sức phản công của Đen trên lộ này. Cũng là cách đi có tính nhắm đích cao.' },
          { name: 'Đổi xe', moves: LP.concat([
              [7, 3, 7, 0, 'Xe 2 bình 3 khá quyết liệt; để ổn định, nhiều kỳ thủ chọn đổi xe. Cách này gặp nhiều hơn ở giải chính thức.'],
              [6, 2, 7, 0, 'Mã ăn lại.'],
              [1, 9, 2, 7, 'Đỏ nhảy mã.'],
              [1, 0, 2, 2, 'Đen nhảy mã.'],
              [0, 9, 1, 9, 'Đỏ ra xe.'],
              [0, 0, 0, 1, 'Nếu Đen ra hoành xe.'],
              [1, 7, 1, 1, 'Pháo xuống phong toả. Đỏ đã tính trước là tạm khoá được quân xe này.'],
            ]), ov: [ring(1, 1), ring(0, 1, true)],
            say: '<em>Đổi xe.</em> Sau khi đổi, Đen ra hoành xe thì Đỏ Pháo 8 tiến 6 phong toả. Đỏ vẫn giữ tiên thủ nhất định, hai bên đều có cơ hội công thủ.' },
          { name: 'So với Bình phong mã', moves: [
              [7, 7, 4, 7, 'Pháo đầu.'],
              [7, 0, 6, 2, 'Đen lên mã.'],
              [7, 9, 6, 7, 'Đỏ ra mã.'],
              [8, 0, 7, 0, 'Đen ra xe.'],
              [8, 9, 7, 9, 'Đỏ ra xe.'],
              [1, 0, 2, 2, 'Bình phong mã: thế trận bày ra là mã đã có căn.'],
            ], ov: [ring(6, 2), ring(2, 2), arrow([7, 2], [6.5, 2]), arrow([1, 2], [1.5, 2])],
            say: '<em>Bình phong mã.</em> Đỏ vẫn có quá hà xe đè mã, nhưng thế trận vừa bày ra thì mã đã có căn. Có thể tấn công nó, không thể ăn nó ngay. Đó là do cấu trúc của khai cuộc.' },
          { name: 'So với Phản cung mã', moves: [
              [7, 7, 4, 7, 'Pháo đầu.'],
              [1, 0, 2, 2, 'Đen lên mã.'],
              [7, 9, 6, 7, 'Đỏ nhảy mã.'],
              [7, 2, 5, 2, 'Pháo 8 bình 6.'],
              [8, 9, 7, 9, 'Đỏ ra xe.'],
              [7, 0, 6, 2, 'Phản cung mã.'],
              [7, 9, 7, 3, 'Đỏ cũng có Xe 2 tiến 6.'],
              [8, 0, 8, 2, 'Xe 9 tiến 2 giữ mã luôn: cách đi tương đối ung dung.'],
            ], ov: [ring(6, 2), arrow([8, 2], [6.6, 2])],
            say: '<em>Phản cung mã</em> cũng tương tự: Đỏ có Xe 2 tiến 6, nhưng Đen đi thẳng Xe 9 tiến 2 là giữ được mã, khá ung dung.' },
          { name: 'Thuận pháo', moves: HX, ov: [ring(2, 2, true), ring(1, 2), ring(4, 2), arrow([0, 0], [0, 1.6])],
            say: '<em>Thuận pháo</em> thì khác. Quân mã nằm giữa hai pháo, Đen không thể bảo vệ nó ngay; kể cả Xe 1 tiến 2 lúc này cũng chưa giữ trực tiếp được. Đen buộc phải tốn thêm một nước để ứng phó. Đó là lý do trong Thuận pháo phải nhấn mạnh việc công kích mã.' },
        ] },
        body: [
          ['p', 'Liệt pháo cũng tương tự. Đỏ nhảy mã, Đen theo lý thuyết hiện đại sẽ đi Mã 8 tiến 7; hình trận vừa bày ra là biết mâu thuẫn chủ yếu ở đâu: vẫn là quân mã 7. Đen bình pháo mời đổi xe, và Đỏ chọn ăn tốt đè mã hoặc đổi xe.'],
          ['chips'],
          ['say'],
          ['key', 'Hiểu vì sao một nước cờ được đi quan trọng hơn việc chỉ nhớ nó được đi thế nào.'],
          ['src', 'Liệt pháo: video 17:02–19:07. So sánh với Bình phong mã, Phản cung mã: 19:28–20:57.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Sau Sĩ 6 tiến 5 và Pháo 5 bình 4 ở phần 6, các biến tiếp theo còn rất nhiều. Đen nên tiếp tục thế nào?',
          'Ở phần 7, Đen đổi Xe 4 tiến 5 thành Tốt 1 tiến 1 để phản công từ cánh. Ý đồ đó triển khai ra sao?',
          'Một xe đổi hai mã, đổi lại trung lộ Đỏ trống trải: bạn có dám chơi bên Đen không?',
          'Trong Liệt pháo, Đỏ nên ăn tốt đè mã hay đổi xe cho ổn định?',
        ],
        goals: [
          'Chỉ ra được quân mã không có căn trong một thế Thuận pháo hoặc Liệt pháo, và biết bên nào đang nhắm vào nó.',
          'Thuộc bộ chiêu thức đối phó xe đè mã: tạo căn cho mã bằng xe hoặc pháo, rồi đặt pháo ở phía dưới quấy rối; hoặc tháo pháo đầu đúng lúc.',
          'Gặp một nước lạ như Pháo 2 tiến 2, biết tự hỏi: nếu đối phương ăn thì sao, nếu không ăn thì sao.',
        ],
        mcq: [
          { q: 'Mâu thuẫn chủ yếu của Thuận pháo và Liệt pháo là gì?', a: ['Quân mã thường thành điểm yếu, hai bên xoay quanh nó', 'Ai tiến trung binh trước', 'Ai đổi được xe trước'], ok: 0 },
          { q: 'Xe Đỏ đè mã 3 ở phần 1. Nước đáp chính xác của Đen là gì?', a: ['Pháo 2 thoái 1', 'Tốt 3 tiến 1', 'Pháo 2 tiến 2'], ok: 2, why: 'Pháo lên tuần hà: Đỏ ăn tốt thì nâng xe rồi thoái pháo; Đỏ không ăn thì pháo sang lộ 3 hoặc lộ 6.' },
          { q: 'Vì sao thoái pháo ngay (Pháo 2 thoái 1) lại không ổn?', a: ['Vì mất pháo', 'Vì Đỏ không ăn tốt mà nâng xe chờ, Đen hết nước hay để đi', 'Vì Đỏ chiếu tướng được'], ok: 1 },
          { q: 'Pháo 5 bình 6 ngay sau khi bị đè mã có điểm gì chưa ổn?', a: ['Là nước sai hẳn', 'Mất tốt đầu ngay', 'Còn quá sớm, và phải sẵn sàng đón Đỏ đánh trung lộ'], ok: 2, why: 'Khi Đỏ đã tiến binh 3 hoặc Đen đã bổ sĩ, nước này mới tự nhiên.' },
          { q: 'Trong biến Tượng 7 tiến 9, Pháo 5 bình 3 nhằm vào đâu?', a: ['Bắt quân xe Đen đang đè mã', 'Đổi pháo', 'Giữ binh 3'], ok: 0 },
          { q: 'Vì sao Bình phong mã ít bị nhấn mạnh chuyện công mã như Thuận pháo?', a: ['Vì Đỏ không có xe quá hà', 'Vì thế trận vừa bày ra là mã đã có căn', 'Vì Đen có hai pháo đầu'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
