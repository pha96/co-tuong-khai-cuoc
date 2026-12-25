// Dữ liệu bài 42: thế cờ dựng lại từ khung hình video (vị trí quân) kết hợp lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });
  const band = (x0, x1, y0, y1, warn) => ({ t: 'band', x0, x1, y0, y1, warn });

  // Thế mở đầu video: Trung pháo quá hà xe đối Bình phong mã, Đen đã tiến tốt 7 (thứ tự nước theo định thức).
  const PRE = [
    [7, 7, 4, 7], [7, 0, 6, 2], [7, 9, 6, 7], [8, 0, 7, 0],
    [8, 9, 7, 9], [6, 3, 6, 4], [7, 9, 7, 3], [1, 0, 2, 2],
  ];
  const M87 = [1, 9, 2, 7, 'Mã 8 tiến 7: cứ ra quân lớn trước xem sao, chưa vội tiến binh 7.'];
  // Đen vẫn bình pháo đổi xe như cũ (1:43–3:21).
  const OLD = [
    M87,
    [7, 2, 8, 2, 'Pháo 8 bình 9, bình pháo đổi xe như cũ.'],
    [7, 3, 6, 3, 'Đỏ bình xe vào đè mã.'],
    [8, 2, 8, 1, 'Đen thoái pháo.'],
    [4, 6, 4, 5, 'Đỏ chưa chắc Binh 7 tiến 1 để về thế cũ. Có thể Binh 5 tiến 1 (hoặc Pháo 8 bình 9).'],
    [3, 0, 4, 1, 'Đen vẫn ứng phó như cũ: Sĩ 4 tiến 5.'],
    [4, 5, 4, 4, 'Đỏ tiến tiếp binh 5.'],
    [8, 1, 6, 1, 'Đen bình pháo.'],
    [6, 3, 5, 3, 'Đỏ bình xe.'],
    [6, 4, 6, 5, 'Đen vẫn Tốt 7 tiến 1.'],
    [6, 7, 4, 6, 'Mã 3 tiến 5 nhảy lên.'],
  ];
  // Trực hoành xe đối Bình phong mã lưỡng đầu xà (4:19–5:24).
  const LDX = [
    M87,
    [2, 3, 2, 4, 'Tốt 3 tiến 1: Đen dựng lưỡng đầu xà. Thực chiến nói chung đều đi nước này.'],
    [0, 9, 0, 8, 'Chỉ còn xe trái chưa động. Xe này ra là thành một trực xe, một hoành xe.'],
  ];
  const BASE = PRE.concat(LDX);
  // Pháo 2 tiến 1 đuổi xe (6:52–7:20).
  const P21 = [
    [1, 2, 1, 3, 'Pháo 2 tiến 1 đuổi xe: thủ đoạn ẩn sau lưỡng đầu xà.'],
    [7, 3, 7, 5, 'Xe 2 thoái 2 về tuần hà.'],
    [2, 0, 4, 2, 'Đen bay tượng. Trận tuyến Đen nhờ vậy chắc hơn một chút.'],
  ];
  const BASE2 = BASE.concat(P21);
  // Đổi binh 3 rồi đổi binh 7, tới thế bắt chết mã (7:30–10:31).
  const B3 = [
    [6, 6, 6, 5, 'Binh 3 tiến 1 đòi đổi.'],
    [6, 4, 6, 5, 'Tốt ăn binh.'],
    [7, 5, 6, 5, 'Xe ăn lại. Về hiệu suất ra quân Đỏ vẫn chủ động hơn một chút.'],
    [6, 2, 5, 4, 'Mã 7 tiến 6.'],
    [2, 6, 2, 5, 'Về sau đa số chọn cách đơn giản: đổi luôn binh 7.'],
    [2, 4, 2, 5, 'Tốt ăn binh. Bị đổi quân Đen cũng không còn cách nào: đối phương có xe tuần hà.'],
    [6, 5, 2, 5, 'Một hơi đổi hết cả hai đầu rắn.'],
    [7, 2, 6, 2, 'Pháo 8 bình 7, mượn một nước tiên để đưa xe lộ 8 ra trận.'],
    [0, 8, 5, 8, 'Xe 9 bình 4 bắt mã. Bay tượng ở đây bị xem là yếu đuối, không thể lùi bước.'],
    [7, 0, 7, 4, 'Đen không dám ăn tượng: sẽ mất quân. Nước phổ thông là Xe 8 tiến 4 giữ mã.'],
    [6, 7, 5, 5, 'Mã 3 tiến 4 lại là một nước tiên.'],
    [7, 4, 6, 4, 'Xe 8 bình 7.'],
    [5, 5, 7, 6, 'Mã 4 thoái 2 đuổi xe. Đen vẫn không dám ăn tượng vì mã lộ 3 là gánh nặng lớn.'],
    [6, 4, 7, 4, 'Xe 7 bình 8.'],
    [1, 7, 1, 6, 'Pháo 8 tiến 1 giữ mã lộ 2. Nước sau có Pháo 5 bình 2 đánh xe tiên thủ.'],
    [3, 0, 4, 1, 'Trong thi đấu Đen về cơ bản đều bổ sĩ.'],
    [4, 7, 7, 7, 'Pháo 5 bình 2 đánh xe. Trông như xe Đen đã chết.'],
    [5, 4, 6, 6, 'Giải pháp: Mã 6 tiến 7 chặn đường pháo bên kia.'],
    [7, 7, 7, 4, 'Nhưng Đỏ vẫn còn thủ đoạn: Pháo 2 tiến 3 ăn xe.'],
    [6, 6, 5, 8, 'Mã Đen cũng ăn xe.'],
    [4, 9, 4, 8, 'Tướng 5 tiến 1: bắt chết con mã. Đây là phần tinh hoa nhất của biến này.'],
  ];
  // Đen thí quân; ván Triệu Quốc Vinh – Hứa Ngân Xuyên (10:55–12:09).
  const SAC = [
    [0, 0, 3, 0, 'Xe 1 bình 4.'],
    [4, 8, 5, 8, 'Đỏ ăn mã.'],
    [3, 0, 3, 8, 'Xe 4 tiến 8 chiếu.'],
    [5, 9, 4, 8, 'Đỏ bổ sĩ.'],
    [1, 3, 1, 1, 'Pháo 2 thoái 2. Cái giá Đỏ phải trả: tướng đứng ở vị trí không tốt.'],
    [2, 5, 6, 5, 'Thực chiến: Xe 7 bình 3.'],
    [6, 2, 5, 2, 'Pháo 7 bình 6.'],
    [5, 8, 5, 9, 'Đỏ nhanh chóng đưa tướng về.'],
    [3, 8, 3, 4, 'Xe 4 thoái 4 truy bắt pháo.'],
    [7, 4, 7, 3, 'Đỏ nâng pháo lên một nước.'],
    [1, 1, 2, 1, 'Pháo 2 bình 3 bắt mã trái. Mã không dám nhảy lên, vì Đen ăn tượng đáy là xong.'],
    [2, 7, 0, 8, 'Mã chỉ có thể quay về.'],
    [3, 4, 3, 8, 'Xe 4 tiến 4, cố bắt chết con mã. Hình trận Đen rất ngay ngắn.'],
    [1, 6, 1, 2, 'Pháo 8 tiến 4: nước cờ thần sầu của Triệu Quốc Vinh.'],
  ];
  // Đổi binh 7 trước (12:48–15:26).
  const B7 = [
    [2, 6, 2, 5, 'Binh 7 tiến 1. Có lẽ còn xuất hiện sớm hơn cả biến tiến binh 3.'],
    [7, 2, 7, 4, 'Pháo 8 tiến 2.'],
    [0, 8, 3, 8, 'Xe 9 bình 6: Đỏ chắc chắn phải chiếm lộ sĩ này.'],
    [3, 0, 4, 1, 'Đen bổ sĩ, rất bình thường.'],
    [6, 6, 6, 5, 'Binh 3 tiến 1. Đen nói chung không dám ăn: Đỏ cũng ăn qua, mà Đỏ ra xe nhanh hơn.'],
    [1, 3, 1, 4, 'Pháo 2 tiến 1: hai pháo tuần hà, cố thủ trận tuyến, không vượt rào nửa bước.'],
    [1, 7, 1, 8, 'Pháo 8 thoái 1, định bình 7 rồi thúc binh 7 qua.'],
    [6, 4, 6, 5, 'Một biến thú vị: tốt 7 ăn qua.'],
    [7, 5, 6, 5, 'Xe ăn tốt.'],
    [2, 4, 2, 5, 'Đen ăn tiếp binh 7, tức là thí con mã lộ 7.'],
    [6, 5, 2, 5, 'Cách vững: không ăn mã, cứ yên tâm dùng xe ăn tốt cho xong.'],
    [7, 4, 2, 4, 'Pháo 8 bình 3 cản lại.'],
    [3, 8, 3, 1, 'Xe 6 tiến 7: mở đường cho pháo lộ 8, tiện nhắm vào tượng đáy.'],
    [1, 4, 1, 0, 'Thực chiến: Đen thoái pháo 2 về đáy.'],
    [1, 8, 6, 8, 'Pháo 8 bình 3 đánh mã lộ 7.'],
    [6, 2, 5, 4, 'Mã 7 tiến 6.'],
    [2, 7, 4, 8, 'Mã 7 thoái 5 về cung: nước sau bình xe sang, vì bình ngay thì tượng đáy hở.'],
  ];
  // Biến gặp nhiều nhất gần đây: Tượng 3 tiến 5, không đuổi xe (15:51–16:46).
  const MOD = [
    [2, 0, 4, 2, 'Không đuổi xe nữa, bay thẳng tượng 3.'],
    [0, 8, 3, 8, 'Xe 9 bình 6.'],
    [3, 0, 4, 1, 'Đen bổ sĩ tiếp.'],
  ];
  const B5 = [4, 6, 4, 5, 'Binh 5 tiến 1: hai xe đã chiếm lộ quan trọng, tấn công trung lộ là cách kinh tế nhất.'];
  const DT = BASE.concat(MOD, [B5]);
  // Pháo 2 tiến 4 và diễn biến chính (17:44–22:47).
  const P24 = [1, 2, 1, 6, 'Pháo 2 tiến 4.'];
  const MAIN = [
    P24,
    [4, 7, 4, 6, 'Pháo 5 tiến 1, dứt khoát không cho pháo Đen bình sang đánh binh 3.'],
    [1, 6, 1, 4, 'Đen không dám đổi pháo, thoái về hà.'],
    [7, 3, 6, 3, 'Đỏ bình xe đè mã.'],
    [7, 2, 7, 7, 'Pháo 8 tiến 5, một nước khéo: vừa hay bắt mã.'],
    [4, 6, 4, 7, 'Đỏ thoái pháo để đổi.'],
    [7, 7, 4, 7, 'Đen đổi ngay.'],
    [1, 7, 4, 7, 'Pháo ăn lại.'],
    [7, 0, 7, 2, 'Xe 8 tiến 2 giữ mã. Pháo tuần hà ngăn trung binh qua sông.'],
    [3, 8, 3, 3, 'Xe 6 tiến 5 áp sát, phòng Đen đấu xe rồi Pháo 2 thoái 1 bắt chết xe lộ 3.'],
    [0, 0, 3, 0, 'Xe 1 bình 4 mời đổi.'],
    [3, 3, 2, 3, 'Đỏ từ chối, bình sang lộ 7.'],
    [3, 0, 2, 0, 'Xe 4 bình 3. Sao không bình 3 ngay từ đầu? Xem tiếp sẽ rõ.'],
    [6, 7, 4, 6, 'Mã 3 tiến 5.'],
    [2, 2, 0, 1, 'Mã 3 thoái 1: mục đích thật. Nhất định phải đổi cho được con xe này.'],
    [2, 3, 3, 3, 'Đỏ ăn tốt biên thì Pháo 2 thoái 1 bắt được xe. Thực chiến xe né sang lộ 6.'],
    [2, 0, 3, 0, 'Đen lại bình xe mời đổi. Cứ mời mãi, mà cũng không phạm quy.'],
    [3, 3, 3, 0, 'Đỏ về cơ bản phải đổi.'],
    [4, 0, 3, 0, 'Tướng ăn ra. Nước sau Đen doạ thoái pháo ăn xe.'],
    [6, 3, 8, 3, 'Xe bình 1, tiện tay ăn tốt biên. Bình 4 chạy ra cũng đã gặp trong thực chiến.'],
  ];

  const art = {
    ambassadors: { file: 'tranh/ambassadors.jpg', w: 1280, h: 1261, title: 'Các đại sứ', by: 'Hans Holbein Con, 1533',
      comp: 'Hai người đứng ở hai mép tranh, kẹp chiếc kệ ở giữa. Mỗi người giữ trọn một bên.',
      chess: 'Lưỡng đầu xà là hai tốt lộ 3 và lộ 7 cùng tiến: mỗi tốt mở đường cho một mã nhà và ghìm một mã đối phương. Phần giữa còn bỏ ngỏ.',
      ov: [{ t: 'poly', pts: [[2, 9], [40, 9], [40, 93], [2, 93]] }, { t: 'poly', pts: [[72, 10], [99, 10], [99, 90], [72, 90]] }, { t: 'ring', at: [56, 45], r: 15 }] },
    hydra: { file: 'tranh/hydra.jpg', w: 1280, h: 1498, title: 'Hercules và con rắn Hydra xứ Lerna', by: 'Gustave Moreau, 1875–1876',
      comp: 'Người anh hùng đứng bên trái, đối mặt con rắn nhiều đầu dựng thẳng giữa tranh. Chưa bên nào ra tay.',
      chess: 'Gặp lưỡng đầu xà, thủ đoạn tốt nhất của Đỏ là đưa xe lên tuần hà rồi đổi binh: đổi xong hai tốt đầu đàn là phá được cả hai đầu rắn.',
      ov: [{ t: 'ring', at: [24, 62], r: 9 }, { t: 'ring', at: [63, 43], r: 11, warn: true }, { t: 'arrow', a: [32, 58], b: [53, 47] }] },
    middelharnis: { file: 'tranh/middelharnis.jpg', w: 1280, h: 948, title: 'Đại lộ ở Middelharnis', by: 'Meindert Hobbema, 1689',
      comp: 'Một con đường thẳng giữa hai hàng cây cao, chạy từ mép dưới tranh tới điểm tụ ở chân trời.',
      chess: 'Hai tốt Đen dựng hai bên như hai hàng cây. Đỏ chỉ còn con đường giữa: Binh 5 tiến 1, tấn công trung lộ là cách kinh tế nhất.',
      ov: [{ t: 'line', a: [32, 90], b: [46, 74] }, { t: 'line', a: [64, 92], b: [49, 74] }, { t: 'arrow', a: [46, 96], b: [47, 77] }] },
    cardplayers: { file: 'tranh/cardplayers.jpg', w: 1280, h: 1050, title: 'Những người chơi bài', by: 'Paul Cézanne, khoảng 1894–1895',
      comp: 'Hai người ngồi đối diện qua chiếc bàn, cân nhau; chai rượu làm trục giữa.',
      chess: 'Đen cứ mời đổi xe cho tới khi đổi được. Quân trên bàn thưa dần, thế cờ cân lại: Đỏ hơi tiên, nhưng Đen chống đỡ được.',
      ov: [{ t: 'line', a: [53, 26], b: [53, 56] }, { t: 'ring', at: [47, 53], r: 6 }, { t: 'ring', at: [58, 56], r: 6 }] },
  };

  g.LESSON = {
    no: 42,
    title: 'Lưỡng đầu xà và thế xuất động binh nổi tiếng nhất',
    lede: 'Hai tốt lộ 3 và lộ 7 cùng tiến: mở đường cho hai mã nhà, ghìm hai mã đối phương, đổi lại xe ra chậm.',
    source: 'Bài 42 – Lưỡng đầu xà và thế xuất động binh nổi tiếng nhất',
    art,
    sections: [
      { nav: 'Binh hay mã', title: 'Quân nhỏ lên tiếng: tiến binh hay ra mã',
        board: { type: 'chips', items: [
          { name: 'Binh 7 tiến 1', pre: PRE, moves: [[2, 6, 2, 5, 'Binh 7 tiến 1.']], ov: [ring(2, 5), ring(1, 9, true)],
            say: '<em>Theo thông lệ.</em> Sau đó dù là bình pháo đổi xe hay tả mã bàn hà, diễn biến đều rất bình thường.' },
          { name: 'Mã 8 tiến 7', pre: PRE, moves: [M87], ov: [ring(2, 7), ring(2, 6)],
            say: '<em>Hướng nghĩ khác.</em> Ra quân lớn có quan trọng hơn tiến binh không? Chưa hẳn, vì giá trị của nước tiến binh cũng rất lớn. Nhưng hướng tư duy này khả thi.' },
          { name: 'Đen đi như cũ?', pre: PRE, moves: OLD.concat([
              [6, 5, 6, 6, 'Nếu tốt Đen ăn lên.'],
              [4, 6, 3, 4, 'Mã 5 tiến 6.'],
            ]), ov: [ring(3, 4), ring(2, 7), ring(2, 6, true), ring(2, 2, true)],
            say: '<em>So hai nước.</em> So với khai cuộc tiến binh 7 thông thường, Đỏ ít đi một nước binh và nhiều hơn một nước mã, tức là đầu tư nhiều quân hơn cho tấn công. Ở thế này Xe 8 tiến 8 của Đen cũng vô ích: Đỏ ăn thẳng mã, Đen không có nước đè mã; Đen bình tốt 7 thì Pháo 5 bình 3. Binh 7 có tiến hay chưa cũng như nhau, còn con mã nhảy lên hay chưa là một trời một vực.' },
          { name: 'Tuỳ cơ ứng biến', pre: PRE, moves: OLD.concat([
              [2, 3, 2, 4, 'Tốt 3 tiến 1.'],
            ]), ov: [ring(2, 4), ring(4, 6)],
            say: '<em>Không phải cứ đi cách cũ là hỏng.</em> Khi Đỏ Mã 3 tiến 5, Đen phải đổi cách, ví dụ Tốt 3 tiến 1, không cho Mã 5 tiến 6 nhảy vào. Hướng nghĩ này có thể mở rộng thêm. Nhưng tổng thể, Đỏ đã nhảy thêm một mã thì thế công trung lộ sau này chắc chắn mạnh hơn.' },
        ] },
        body: [
          ['p', 'Khoảng bốn mươi bài đã dành cho xe, pháo, mã; ba nguyên tắc lớn của khai cuộc cũng xoay quanh các quân lớn. Tướng thì trong khai cuộc, không động được là tốt nhất. Còn lại binh, sĩ, tượng. Khi hai bên dùng quân lớn đều đã thuần thục ngang nhau, đó là lúc quân nhỏ phát huy tác dụng.'],
          ['key', 'Chiến thuật khai cuộc về binh nổi tiếng nhất không gì khác ngoài lưỡng đầu xà.'],
          ['p', 'Thế cờ trên bàn là Trung pháo quá hà xe đối Bình phong mã. Đến lượt Đỏ.'],
          ['chips'],
          ['say'],
          ['p', 'Vì vậy sau Mã 8 tiến 7, Đen nói chung không bình pháo đổi xe nữa mà đi <em>Tốt 3 tiến 1</em>.'],
          ['src', 'Video 0:00–4:24. Thế mở đầu lấy từ khung hình đầu video; tám nước dẫn tới nó xếp theo thứ tự định thức.'],
        ] },

      { nav: 'Lưỡng đầu xà', title: 'Trực hoành xe đối Bình phong mã lưỡng đầu xà',
        board: { type: 'line', pre: PRE, moves: LDX, startCap: 'Trung pháo quá hà xe đối Bình phong mã. Đến lượt Đỏ (nước thứ 5).',
          stages: [
            { from: 0, ov: [ring(7, 3)] },
            { from: 1, ov: [ring(2, 7)] },
            { from: 2, ov: [ring(2, 4), ring(6, 4), arrow([2, 2], [3.6, 3.8]), arrow([6, 2], [4.4, 3.8]), ring(2, 7, true), ring(6, 7, true)], art: 'ambassadors' },
            { from: 3, ov: [ring(2, 4), ring(6, 4), arrow([7.4, 9], [7.4, 3.4]), arrow([0, 8], [3.6, 8]), ring(0, 0, true)] },
          ] },
        body: [
          ['moves'],
          ['p', 'Nếu bạn cầm Đỏ, bạn đi nước nào? Xe, song mã, song pháo về cơ bản đã ra. Pháo lộ 8 chưa động, nhưng như đã nhấn mạnh nhiều lần, pháo này ở nguyên vị trí có thể tuỳ cơ ứng biến và vốn đã có tác dụng lớn, ví dụ phong xe Đen. Chỉ còn xe trái. Theo kỳ lý, xe này phải ra.'],
          ['h', 'Thế nào là lưỡng đầu xà'],
          ['p', 'Thông thường là hai tốt <em>lộ 3 và lộ 7</em> cùng tiến. Tiến hai binh biên thì không gọi như vậy, vì cách đi đó hiệu suất rất thấp (xem lại khoá kỳ lý trung cuộc về giá trị của từng lộ).'],
          ['key', 'Lưỡng đầu xà vừa mở đường cho hai mã của mình, vừa kiềm chế hai mã của đối phương. Ở thế này nó đạt hiệu suất cao nhất.'],
          ['p', 'Khiếm khuyết: đã dùng hai nước cho hai con tốt thì xe, ví dụ xe lộ 1 của Đen, tất yếu ra chậm. Chiến thuật nào cũng có được có mất.'],
          ['dev'],
          ['src', 'Video 4:24–6:45.'],
          ['artslot'],
        ] },

      { nav: 'Đổi hai đầu rắn', title: 'Pháo 2 tiến 1, xe tuần hà và hai lần đổi binh',
        board: { type: 'line', pre: BASE, moves: P21.concat(B3), startCap: 'Tiếp từ thế cuối phần 2. Đến lượt Đen.',
          stages: [
            { from: 0, ov: [ring(2, 4), ring(6, 4)] },
            { from: 1, ov: [ring(1, 3), arrow([1, 3], [6.6, 3], true)] },
            { from: 2, ov: [ring(7, 5), band(0, 8, 5, 5)], art: 'hydra' },
            { from: 4, ov: [ring(6, 5), ring(6, 4, true)] },
            { from: 6, ov: [ring(6, 5)] },
            { from: 8, ov: [ring(2, 5), ring(2, 4, true)] },
            { from: 10, ov: [ring(2, 5), band(0, 8, 5, 5)] },
            { from: 12, ov: [ring(5, 8), ring(5, 4, true)] },
            { from: 16, ov: [ring(7, 6)] },
            { from: 20, ov: [ring(7, 7), arrow([7, 7], [7, 4.4], true)] },
            { from: 21, ov: [ring(6, 6), band(1, 7, 6, 6, true)] },
            { from: 24, ov: [ring(4, 8), ring(5, 8, true)] },
          ] },
        body: [
          ['p', 'Đối mặt với lưỡng đầu xà, thủ đoạn tốt nhất nói chung là đưa xe lên tuần hà rồi <em>đổi binh</em>. Đỏ có hai cách: đổi binh 3 hoặc đổi binh 7. Đổi kiểu này nói chung là có lợi. Bắt đầu từ Binh 3 tiến 1.'],
          ['moves'],
          ['p', 'Sau Mã 7 tiến 6, thực chiến cũng từng có Xe 9 bình 4 để chờ Pháo 2 tiến 1 rồi Xe 4 bình 2 (bình thẳng Xe 9 bình 2 thì Mã 6 thoái 8 bắt đôi xe). Biến ấy thịnh hành ở giai đoạn đầu; về sau đa số đổi luôn binh 7.'],
          ['key', 'Mã bị bắt chết, kết luận có lẽ là Đỏ vẫn chiếm thượng phong. Nhưng kết luận ấy không đến dễ dàng: suốt một thời gian dài Đen từng cho rằng vẫn chiến đấu được.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (6:45–10:55).'],
          ['artslot'],
        ] },

      { nav: 'Thí quân', title: 'Đen thí mã và nước Pháo 8 tiến 4',
        board: { type: 'line', pre: BASE2.concat(B3), moves: SAC, startCap: 'Tiếp từ thế cuối phần 3: Tướng 5 tiến 1 đã bắt chết mã. Đến lượt Đen.',
          stages: [
            { from: 0, ov: [ring(4, 8), ring(5, 8, true)] },
            { from: 3, ov: [ring(3, 8), ring(5, 8, true)] },
            { from: 5, ov: [ring(5, 8, true), band(6, 6, 0, 9)] },
            { from: 11, ov: [ring(2, 1), arrow([2, 1], [2, 6.4], true), ring(2, 7, true)] },
            { from: 13, ov: [ring(3, 8), ring(0, 8, true)] },
            { from: 14, ov: [ring(1, 2), ring(2, 1, true), ring(2, 2, true)] },
          ] },
        body: [
          ['p', 'Cụ thể biến này không đi sâu. Chỉ cần hiểu hướng ứng phó của Đỏ, và cái giá Đỏ phải trả sau khi Đen thí quân: tướng Đỏ đứng không tốt, và ở tuyến lộ 3 Đen có thể có vài cơ hội phản công.'],
          ['moves'],
          ['key', 'Nhờ Pháo 8 tiến 4, Triệu Quốc Vinh đánh bại Hứa Ngân Xuyên đang ở thời đỉnh cao và sau đó giành chức vô địch.'],
          ['p', 'Khoảng mười năm trước biến này vô cùng thịnh hành và được bàn luận rất nhiều. Về sau người ta phổ biến cho rằng Đen dù sao cũng thiếu một quân, nhất thời chưa chắc lấy lại được thế trận. Biến này dần nguội đi.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (10:55–12:35).'],
        ] },

      { nav: 'Đổi binh 7', title: 'Đổi binh 7 trước: hai pháo tuần hà cố thủ',
        board: { type: 'line', pre: BASE2, moves: B7, startCap: 'Tiếp sau Pháo 2 tiến 1, Xe 2 thoái 2, Tượng 3 tiến 5. Đến lượt Đỏ.',
          stages: [
            { from: 0, ov: [ring(7, 5)] },
            { from: 1, ov: [ring(2, 5)] },
            { from: 6, ov: [ring(1, 4), ring(7, 4), band(0, 8, 4, 4)] },
            { from: 7, ov: [ring(1, 8), arrow([1, 8], [2, 8])] },
            { from: 10, ov: [ring(6, 2, true), ring(6, 5)] },
            { from: 12, ov: [ring(2, 4), ring(4, 2)] },
            { from: 13, ov: [ring(3, 1), ring(2, 0, true)] },
            { from: 17, ov: [ring(4, 8), ring(7, 0, true), ring(0, 0, true)] },
          ] },
        body: [
          ['p', 'Nếu Đỏ đi Binh 3 tiến 1 trước và Đen đáp Pháo 2 tiến 1, nhiều khả năng cũng thành cục diện tương tự: Đen dựng hai pháo tuần hà, đứng chắn trước quân Đỏ. Đó là tư thế cố thủ trận tuyến của bên đi sau.'],
          ['moves'],
          ['p', 'Ở nước thứ 13 của Đỏ, nếu xe ăn mã thì Đen Pháo 8 bình 3; thao tác ở đó khá cao cấp và phức tạp. Cách vững cho Đỏ là xe ăn tốt như trên. Ván minh hoạ: Uông Dương (đi tiên) thắng Lữ Khâm.'],
          ['key', 'Cảm giác là Đỏ chiếm thượng phong: các quân khác của Đen không sao, nhưng xe lộ 1 đến giờ vẫn chưa phát huy tác dụng.'],
          ['p', 'Cả hai cục diện đổi binh đều là Đỏ có lợi hơn một chút. Vì vậy những năm gần đây bên đi sau ngày càng ít chủ động chọn hai hướng này.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (12:35–15:51).'],
        ] },

      { nav: 'Tượng 3 tiến 5', title: 'Không đuổi xe nữa: định thức hiện nay',
        board: { type: 'chips', art: 'middelharnis', items: [
          { name: 'Đè mã?', pre: BASE, moves: MOD.concat([
              [7, 3, 6, 3, 'Xe 2 bình 3 đè mã.'],
              [0, 0, 3, 0, 'Xe 1 bình 4 đòi đổi xe.'],
              [3, 8, 3, 0, 'Nếu Đỏ đổi.'],
              [2, 2, 3, 0, 'Mã ăn về, tiện thể giữ luôn mã lộ 7.'],
            ]), ov: [ring(3, 0), arrow([3, 0], [5.4, 1.6]), ring(6, 3, true)],
            say: '<em>Tuyệt đối không nên.</em> Đổi xe thì mã Đen lùi về giữ mã. Không đổi thì Đỏ tự bỏ lộ quan trọng, cũng không hợp lý.' },
          { name: 'Binh 5 tiến 1', pre: BASE, moves: MOD.concat([B5]), ov: [arrow([4, 5], [4, 3.6]), ring(2, 4), ring(6, 4), ring(7, 3), ring(3, 8)],
            say: '<em>Cục diện định thức.</em> Hai xe Đỏ đã chiếm lộ quan trọng, giờ phải tính tổ chức thế công. Đen đã dựng lưỡng đầu xà, nên với Đỏ chỉ có tấn công trung lộ là kinh tế nhất. Đen có hai phương án ứng phó.' },
          { name: 'Đổi xe', pre: DT, moves: [
              [0, 0, 3, 0, 'Xe 1 bình 4 đổi xe.'],
              [3, 8, 3, 0, 'Đỏ đổi.'],
              [4, 0, 3, 0, 'Tướng ăn ra.'],
              [1, 7, 1, 3, 'Pháo 8 tiến 4 đè pháo Đen trước, tránh bị tiến pháo đánh xe.'],
              [7, 2, 8, 2, 'Đen bình pháo mời đổi.'],
              [7, 3, 6, 3, 'Xe 2 bình 3.'],
            ], ov: [ring(1, 3), ring(6, 3), ring(3, 0)],
            say: '<em>Phương án thứ nhất.</em> Cách đi tương đối thịnh hành những năm gần đây. Hai bên đều có công có thủ; có thể tự tìm hiểu thêm.' },
          { name: 'Bình pháo ngay?', pre: DT, moves: [
              [7, 2, 8, 2, 'Pháo 8 bình 9 đòi đổi xe ngay.'],
              [7, 3, 6, 3, 'Xe 2 bình 3 đè mã.'],
              [0, 0, 3, 0, 'Vẫn theo chiến lược cũ: Xe 1 bình 4.'],
              [3, 8, 3, 0, 'Đổi xe.'],
              [2, 2, 3, 0, 'Mã ăn về.'],
              [4, 5, 4, 4, 'Binh giữa xông qua.'],
              [4, 3, 4, 4, 'Tốt ăn binh.'],
              [2, 7, 4, 6, 'Mã lên trung lộ.'],
            ], ov: [ring(4, 6), band(0, 3, 0, 3, true), ring(6, 3)],
            say: '<em>Vì sao Đen chưa bình pháo.</em> So với mục "Đè mã?", Đỏ đã có thêm nước tiến trung binh. Trung binh ấy chí mạng: xông qua là Đen có thể vỡ phòng tuyến. Quá hung hãn, cánh phải Đen rất trống, nhiều khả năng không chống nổi. Vì thế Đen nghĩ ra Pháo 2 tiến 4. Xem phần 7.' },
        ] },
        body: [
          ['p', 'Đen vừa nâng pháo đuổi xe, Đỏ thuận thế lùi về rồi phá cả hai đầu rắn; cảm giác không thoải mái. Vì thế biến xuất hiện nhiều nhất hai năm gần đây là không đuổi xe: bay thẳng <em>Tượng 3 tiến 5</em>, Đỏ Xe 9 bình 6, Đen bổ sĩ.'],
          ['hint', 'Bấm lần lượt từ trái sang phải.'],
          ['chips'],
          ['say'],
          ['src', 'Video 15:51–17:44 và 18:19–18:50.'],
          ['artslot'],
        ] },

      { nav: 'Pháo 2 tiến 4', title: 'Pháo 2 tiến 4: nước khó hiểu',
        board: { type: 'chips', items: [
          { name: 'Ý của nước pháo', pre: DT, moves: [P24], ov: [ring(1, 6), arrow([1, 6], [5.6, 6], true), ring(6, 6, true), ring(7, 2)],
            say: '<em>Thoạt nhìn khá khó hiểu.</em> Thứ nhất, cố kiềm chế bàn đầu mã của Đỏ, nhưng đó không phải mục đích chính. Tiếp theo Đen định Pháo 2 bình 7 ăn binh 3. Và mục đích thật sự là đi được Pháo 8 bình 9 để đổi xe.' },
          { name: 'Binh 5 tiến 1, đè mã?', pre: DT, moves: [
              P24,
              [4, 5, 4, 4, 'Nếu Đỏ tiến binh 5.'],
              [7, 2, 8, 2, 'Giờ Đen bình pháo mời đổi xe.'],
              [7, 3, 6, 3, 'Nếu Đỏ đè mã.'],
              [1, 6, 6, 6, 'Pháo 2 bình 7 ăn binh: vừa bắt xe vừa bắt tượng.'],
            ], ov: [ring(6, 6), ring(6, 3, true), ring(6, 9, true)],
            say: '<em>Không đè được nữa.</em> Đen đã thành công.' },
          { name: 'Binh 5 tiến 1, đổi xe', pre: DT, moves: [
              P24,
              [4, 5, 4, 4, 'Đỏ tiến binh 5.'],
              [7, 2, 8, 2, 'Đen bình pháo mời đổi.'],
              [7, 3, 7, 0, 'Đỏ chấp nhận đổi xe.'],
              [6, 2, 7, 0, 'Mã ăn lại.'],
              [4, 7, 4, 3, 'Nếu Đỏ muốn chiếm chút lợi, đánh pháo lên ăn tốt.'],
              [1, 6, 1, 4, 'Đen thuận thế Pháo 2 thoái 2.'],
            ], ov: [ring(1, 4), band(0, 8, 4, 4), ring(4, 4)],
            say: '<em>Áp lực được giải toả.</em> Đổi xe xong, ở trung lộ Đỏ nhất thời khó tổ chức thế công hiệu quả; binh ăn tốt xuống thì mã Đen nhảy lên ăn lại, khá thoải mái. Còn đánh pháo lên thì pháo Đen lùi về kìm thế công trung lộ. Đỏ chưa chắc được lợi gì.' },
          { name: 'Pháo 5 tiến 1, đổi pháo?', pre: DT, moves: [
              P24,
              [4, 7, 4, 6, 'Pháo 5 tiến 1.'],
              [1, 6, 4, 6, 'Nếu Đen đổi pháo.'],
              [2, 7, 4, 6, 'Mã ăn lại.'],
              [6, 2, 5, 4, 'Đen nhảy mã lên.'],
              [4, 5, 4, 4, 'Đỏ chỉ cần tiến binh.'],
            ], ov: [ring(4, 4), ring(5, 4, true), ring(7, 2, true), arrow([7, 3], [7, 0.6], true)],
            say: '<em>Đen không dám đổi pháo.</em> Đổi xong phải đối mặt Xe 2 bình 3, mã lộ 7 bị bắt chết. Mà nhảy mã lên trước thì xe, pháo lộ 8 lại bị kiềm chế; Đỏ tiến binh giải quyết con mã, sau đó pháo Đen nhiều khả năng cũng mất.' },
        ] },
        body: [
          ['p', 'Phương án thứ hai của Đen ở thế định thức. Bài giảng chủ yếu bàn về nước này.'],
          ['hint', 'Bấm lần lượt từ trái sang phải.'],
          ['chips'],
          ['say'],
          ['key', 'Vì vậy khi Đen đi Pháo 2 tiến 4, Đỏ dứt khoát Pháo 5 tiến 1, không cho pháo Đen bình sang đánh binh 3. Đen không dám đổi pháo, đành lùi về hà.'],
          ['src', 'Video 17:44–20:17.'],
        ] },

      { nav: 'Mời đổi xe', title: 'Đổi cho bằng được con xe',
        board: { type: 'line', pre: DT, moves: MAIN, startCap: 'Thế định thức sau Binh 5 tiến 1. Đến lượt Đen.',
          stages: [
            { from: 0, ov: [ring(4, 5)] },
            { from: 1, ov: [ring(1, 6)] },
            { from: 3, ov: [ring(1, 4), band(0, 8, 4, 4)] },
            { from: 5, ov: [ring(7, 7), arrow([7, 7], [2.4, 7], true)] },
            { from: 9, ov: [ring(7, 2), ring(1, 4), band(0, 8, 4, 4)] },
            { from: 10, ov: [ring(3, 3), ring(6, 3), arrow([1, 4], [1, 3.2], true)] },
            { from: 13, ov: [ring(2, 0), ring(2, 3)] },
            { from: 15, ov: [ring(0, 1), arrow([2, 0], [2, 2.6], true), ring(2, 3, true)] },
            { from: 19, ov: [ring(3, 0), ring(6, 3, true)] },
            { from: 20, ov: [ring(8, 3), ring(1, 4)], art: 'cardplayers' },
          ] },
        body: [
          ['moves'],
          ['p', 'Pháo 2 tiến 4 rồi lại thoái về là một lần điều chỉnh nhỏ. Các nước của Đen móc nối với nhau: pháo tuần hà chặn trung binh, xe mời đổi, và khi xe Đỏ ở lộ 6 không còn chắn hàng tốt thì Pháo 2 thoái 1 là bắt được xe lộ 3.'],
          ['key', 'Chỉ khi đổi được con xe này, áp lực bên cánh Đen mới được giải toả. Đỏ về cơ bản rồi cũng phải đổi.'],
          ['p', 'Tổng thể, Đỏ chiếm thượng phong; nhưng quân đã được đơn giản hoá nên Đen phổ biến cho rằng vẫn chống đỡ được. Đó là thái độ của giới cờ chủ lưu hiện nay, và đây cũng là biến được bên đi sau công nhận nhiều nhất.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (19:43–23:13).'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm sau bài giảng',
        openq: [
          'Sau bài này, bạn có tự tin hơn khi dùng hoặc khi gặp lưỡng đầu xà không?',
          'Bạn ấn tượng nhất với biến nào: bắt chết mã bằng Tướng 5 tiến 1, Pháo 8 tiến 4 của Triệu Quốc Vinh, hay chuỗi mời đổi xe?',
          'Xe 4 bình 3 rồi mới Mã 3 thoái 1: nếu Đen bình 3 ngay từ đầu thì khác gì?',
          'Đổi vai: Đỏ dùng lưỡng đầu xà để đối phó Tam bộ hổ ra sao? Đó là đề tài bài sau.',
        ],
        goals: [
          'Nói được lưỡng đầu xà là gì, được gì và mất gì.',
          'Cầm Đỏ, nhớ kế hoạch chung: xe tuần hà rồi đổi binh 3, binh 7.',
          'Cầm Đen, biết định thức hiện nay: Tượng 3 tiến 5, bổ sĩ, rồi Pháo 2 tiến 4 để đổi cho được xe.',
        ],
        mcq: [
          { q: 'Lưỡng đầu xà thường chỉ điều gì?', a: ['Hai binh biên cùng tiến', 'Hai tốt lộ 3 và lộ 7 cùng tiến', 'Hai pháo cùng qua sông'], ok: 1 },
          { q: 'Ý nghĩa quan trọng của lưỡng đầu xà là gì?', a: ['Mở đường cho hai mã của mình và kiềm chế hai mã đối phương', 'Bảo vệ tướng', 'Mở đường cho hai xe'], ok: 0 },
          { q: 'Khiếm khuyết đầu tiên của lưỡng đầu xà?', a: ['Mất tốt', 'Tượng bị hở', 'Dùng hai nước cho tốt nên xe ra chậm'], ok: 2 },
          { q: 'Đối mặt với lưỡng đầu xà, thủ đoạn tốt nhất nói chung của Đỏ là gì?', a: ['Tiến hai binh biên', 'Đưa xe lên tuần hà rồi đổi binh', 'Đổi xe ngay'], ok: 1 },
          { q: 'Trong biến đổi binh 3, Đỏ bắt chết con mã Đen bằng nước nào?', a: ['Tướng 5 tiến 1', 'Sĩ 4 tiến 5', 'Xe 4 tiến 1'], ok: 0 },
          { q: 'Ở thế định thức, vì sao Đỏ chọn Binh 5 tiến 1?', a: ['Vì binh 3 và binh 7 đã mất', 'Vì muốn đổi binh giữa', 'Vì Đen đã dựng lưỡng đầu xà, tấn công trung lộ là cách kinh tế nhất'], ok: 2 },
          { q: 'Mục đích thật sự của Pháo 2 tiến 4 là gì?', a: ['Ăn binh 3', 'Để sau đó đi được Pháo 8 bình 9 đổi xe', 'Chiếu tướng'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
