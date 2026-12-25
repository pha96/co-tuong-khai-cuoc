// Dữ liệu bài 47: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Thế so sánh đầu bài (0:04 và 1:55): Đỏ lên tượng / Đỏ bổ sĩ.
  const FEN_TUONG = 'r..akabnr/........./.cn.b..c./p...p.p.p/..p....../......P../P.P.P...P/.C..B.NC./........./RNBAKA..R';
  const FEN_SI = 'r..akabnr/........./.cn.b..c./p...p.p.p/..p....../......P../P.P.P...P/.C....NC./....A..../RNBAK.B.R';

  // Thuận pháo, Đỏ trực xe (4:31).
  const THUAN = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [7, 2, 4, 2, 'Đen cũng vào pháo đầu cùng bên: Thuận pháo.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [7, 0, 6, 2, 'Đen ra mã.'],
    [8, 9, 7, 9, 'Đỏ ra trực xe.'],
  ];
  // Thuận pháo, Đỏ hoành xe (5:55–6:05).
  const HOANH = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [7, 2, 4, 2, 'Thuận pháo.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [7, 0, 6, 2, 'Đen ra mã.'],
    [8, 9, 8, 8, 'Đỏ nâng hoành xe.'],
    [8, 0, 7, 0, 'Đen ra trực xe.'],
    [8, 8, 3, 8, 'Hoành xe sang lộ 6.'],
    [7, 0, 7, 4, 'Đen nâng xe tuần hà.'],
    [1, 9, 2, 7, 'Đỏ nhảy mã trái.'],
  ];
  // Trung pháo đối Phản cung mã (7:29).
  const PCM = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [1, 0, 2, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [7, 2, 5, 2, 'Pháo kẹp giữa hai mã: Phản cung mã.'],
    [8, 9, 7, 9, 'Đỏ ra trực xe.'],
    [7, 0, 6, 2, 'Đen lên nốt mã còn lại.'],
  ];
  // Quá cung pháo (9:54–9:58).
  const FEN_QCP = 'r.bakabr./........./.cn...n.c/p.p.p...p/......p../...R...../P.P.P.P.P/.C.C..N../........./RNBAKAB..';
  const QCP = [
    [1, 9, 2, 7, 'Đỏ lên mã trái. Xe, mã, pháo của Đỏ dồn cả về cánh trái.'],
    [2, 0, 4, 2, 'Đen lên tượng.'],
    [2, 9, 4, 7, 'Đỏ lên tượng: dùng tượng cánh trái.'],
    [3, 0, 4, 1, 'Đen bổ sĩ.'],
    [3, 9, 4, 8, 'Đỏ bổ sĩ: cũng dùng sĩ cánh trái. Sĩ, tượng cánh phải ở nguyên chỗ.'],
  ];
  // Trung pháo Đen, pháo trái phong xe (12:38).
  const FEN_PHONG = 'rnbakabr./........./....c.n../p.p.p...p/......p../..P....../P...P.PcP/.CN.C.N../........./R.BAKABR.';
  // Đối binh cục (13:58).
  const FEN_DB = 'r.bakabr./........./n.c.c.n../p.p.p...p/......p../..P....../P...P.P.P/.CN.B.C.N/...R...../R..AKAB..';
  const DB2 = [
    [0, 0, 1, 0, 'Đen ra xe, bắt pháo.'],
    [0, 9, 1, 9, 'Đỏ ra xe giữ pháo.'],
  ];
  // Tiên nhân chỉ lộ đối Tốt để pháo (15:38–16:51).
  const TNCL = [
    [2, 6, 2, 5, 'Tiên nhân chỉ lộ.'],
    [1, 2, 2, 2, 'Tốt để pháo: pháo đứng sau tốt 3, chờ tốt tiến lên.'],
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [2, 0, 4, 2, 'Đen lên tượng.'],
    [3, 9, 4, 8, 'Đỏ bổ sĩ khi mới ra được một pháo. Thời kỳ đầu, nước này không được nhiều người công nhận.'],
    [2, 3, 2, 4, 'Thử cho Đen tiến tốt 3 như dự định.'],
    [2, 5, 2, 4, 'Theo thầy Triệu, Đỏ ăn không được con tốt này. Vì vậy Đen không tiến tốt 3 được.'],
  ];

  const art = {
    hooch_courtyard: { file: 'tranh/hooch_courtyard.jpg', w: 1280, h: 1527, tall: true, title: 'Sân trong một ngôi nhà ở Delft', by: 'Pieter de Hooch, 1658',
      comp: 'Bên trái là một lối đi có vòm, xuyên suốt ngôi nhà, nhìn thông ra tận phố. Một người đứng ngay trong lối đi ấy.',
      chess: 'Hàng dưới cùng của bàn cờ cũng là một hành lang thông hai cánh. Bổ sĩ khi xe còn cần đi ngang là đặt một quân đứng chắn giữa lối.',
      ov: [{ t: 'poly', pts: [[12, 27], [37, 27], [37, 81], [12, 81]] }, { t: 'arrow', a: [22, 76], b: [27, 45] }, { t: 'ring', at: [23, 57], r: 7, warn: true }] },
    cardsharps: { file: 'tranh/cardsharps.jpg', w: 1280, h: 921, title: 'Những kẻ bạc bịp', by: 'Caravaggio, khoảng 1594',
      comp: 'Chàng trai bên trái mải nhìn bài của mình. Kẻ đứng sau đã thấy hết và ra hiệu cho đồng bọn ngồi đối diện, kẻ đang giấu sẵn lá bài sau lưng.',
      chess: 'Bổ sĩ quá sớm là để lộ bài: đối phương biết cánh nào của mình sẽ yếu và chọn sẵn hướng đánh, còn mình thì hết đường đổi ý.',
      ov: [{ t: 'ring', at: [35, 53], r: 6 }, { t: 'ring', at: [48, 27], r: 5, warn: true }, { t: 'ring', at: [85, 76], r: 6, warn: true }, { t: 'arrow', a: [42, 20], b: [36, 45], warn: true }] },
    wave: { file: 'tranh/wave.jpg', w: 1280, h: 860, title: 'Sóng lừng ngoài khơi Kanagawa', by: 'Katsushika Hokusai, khoảng 1831',
      comp: 'Con sóng đã dựng lên hết cỡ, sắp đổ. Những người chèo thuyền bên dưới rạp mình xuống trước khi nó ập tới.',
      chess: 'Pháo Đen đã lên hàng binh, đòn đánh trung binh sắp đổ xuống. Bổ sĩ lúc này là cúi mình trước một nhịp: đúng thời cơ.',
      ov: [{ t: 'path', d: 'M 4 62 C 10 20, 34 4, 50 20 C 56 27, 55 36, 50 40' }, { t: 'ring', at: [64, 68], r: 5 }] },
    vermeer_balance: { file: 'tranh/vermeer_balance.jpg', w: 1280, h: 1447, tall: true, title: 'Người đàn bà cầm cân', by: 'Johannes Vermeer, khoảng 1664',
      comp: 'Chiếc cân nhỏ nằm ở đúng giữa tranh, hai đĩa ngang nhau. Người đàn bà đứng yên chờ nó thăng bằng.',
      chess: 'Nước bổ sĩ nào cũng phải đặt lên cân: một bên là chậm ra quân, một bên là điều nó ngăn được. Lợi nặng hơn hại thì đi.',
      ov: [{ t: 'ring', at: [51, 53], r: 8 }, { t: 'line', a: [44, 56.5], b: [58, 56.5] }] },
  };

  g.LESSON = {
    no: 47,
    title: 'Thời cơ bổ sĩ tốt nhất',
    lede: 'Bổ sĩ là đi một quân nhỏ: bốn cái giá phải trả, và những lúc cái giá ấy đáng trả.',
    source: 'Bài 47 – Thời cơ bổ sĩ tốt nhất',
    art,
    sections: [
      { nav: 'Tượng và sĩ', title: 'Cùng là quân phòng thủ, sao số phận khác nhau?',
        board: { type: 'chips', items: [
          { name: 'Đỏ lên tượng', fen: FEN_TUONG, ov: [ring(4, 7), arrow([4, 7], [5.6, 5.4]), ring(4, 2), arrow([4, 2], [2.4, 3.6])],
            say: '<em>Lên tượng.</em> Hai bên đi giống nhau: tiến binh, lên mã, lên tượng. Tượng đỡ lấy con binh vừa tiến; theo thầy Triệu, mã lộ 3 nhờ thế có căn. Nước lên tượng làm cả cấu trúc ổn định.' },
          { name: 'Đỏ bổ sĩ', fen: FEN_SI, ov: [ring(4, 8, true), ring(6, 5, true), ring(6, 7, true), ring(4, 2), arrow([4, 2], [2.4, 3.6])],
            say: '<em>Bổ sĩ thay cho lên tượng.</em> Binh 3 và mã lộ 3 của Đỏ không còn gì đỡ. Nước bổ sĩ không có giá trị về mặt này. Mới ba nước, hình cờ của Đen đã hợp lý hơn.' },
          { name: 'Rồi lên tượng sau', fen: FEN_SI, moves: [[6, 9, 4, 7, 'Đỏ lên tượng bù lại.']], ov: [ring(4, 7), ring(4, 8)],
            say: '<em>Lên tượng bù.</em> Cấu trúc này cũng khá ổn, không thể nói Đỏ thiệt nước. Nếu chỉ là chuyện thứ tự nước đi thì không sao. Nhưng bài giảng không dừng ở đó.' },
          { name: 'Thực chiến: ra mã', fen: FEN_TUONG, moves: [[1, 9, 0, 7, 'Mã 8 tiến 9: ra quân chủ lực.']], ov: [ring(0, 7), ring(5, 9)],
            say: '<em>Trong thực chiến,</em> đã lên tượng rồi thì Đỏ gần như không chọn bổ sĩ nữa. Đỏ nghĩ đến quân chủ lực: Mã 8 tiến 9, sau đó Pháo 8 bình 6 hoặc bình 7 rồi ra xe, hoặc Xe 9 tiến 1 nâng hoành xe.' },
        ] },
        body: [
          ['p', 'Điều quan trọng nhất trong khai cuộc là xuất động quân chủ lực. Vậy mỗi lần đi một quân nhỏ phải rất thận trọng, vì nó chắc chắn làm chậm xe, mã, pháo.'],
          ['p', 'Trong các quân nhỏ, tượng không đáng lo: nước đầu lên tượng là Phi tượng cục, đang rất thịnh hành. Còn nước đầu lên sĩ thì luôn mang màu sắc của khai cuộc ít người chơi. Vì sao?'],
          ['hint', 'Bấm từng mục để so sánh hai thế cờ chỉ khác nhau một nước.'],
          ['chips'],
          ['say'],
          ['key', 'Điểm thứ nhất: trong mấy nước đầu, lên tượng gần như là nước bắt buộc, không đi thì trận hình không vững. Bổ sĩ không bắt buộc. Nước bắt buộc đi trước, nước không bắt buộc tạm hoãn.'],
          ['src', 'Hai thế so sánh ở 0:04 và 1:55; lên tượng bù ở 2:34; Mã 8 tiến 9 ở 3:31.'],
        ] },

      { nav: 'Chặn hàng đáy', title: 'Thuận pháo: bổ sĩ là tự chặn đường xe',
        board: { type: 'chips', items: [
          { name: 'Thường gặp: hoành xe', moves: THUAN.concat([[8, 0, 8, 1, 'Xe 9 tiến 1: hoành xe, sẵn sàng sang cánh bên kia.']]), ov: [arrow([8, 1], [3.4, 1]), ring(8, 1)],
            say: '<em>Nước thường gặp.</em> Đỏ đã ra trực xe, Đen đáp bằng hoành xe. Từ hàng 2, xe này sang được lộ 4, lộ 6, chi viện cho cả hai cánh.' },
          { name: 'Bổ sĩ sớm', moves: THUAN.concat([[3, 0, 4, 1, 'Sĩ 4 tiến 5: đứng đúng vào hàng mà hoành xe cần đi qua.']]), art: 'hooch_courtyard', ov: [ring(4, 1, true), arrow([8, 1], [5.4, 1], true), ring(8, 0)],
            say: '<em>Nếu Đen bổ sĩ.</em> Sau đó vẫn muốn ra hoành xe thì chỉ còn Xe 9 bình 6; sang lộ 4 thì không được nữa. Sĩ đã chặn con đường nối hai cánh, xe không qua chi viện được.' },
        ] },
        body: [
          ['p', 'Bổ sĩ không giúp cục diện nhiều như lên tượng. Nhưng rảnh thì bổ một sĩ, có được không? Nhiều khi không thể đi tuỳ tiện như vậy. Ví dụ là Thuận pháo, Đỏ trực xe.'],
          ['chips'],
          ['say'],
          ['p', 'Tạm gác chuyện chậm ra quân. Chỉ cần hỏi: xe lộ 9 của Đen sau này ra bằng đường nào? Nó không thành trực xe được thì gần như chắc chắn phải ra hoành xe.'],
          ['key', 'Điểm thứ hai: bổ sĩ làm tắc đường ngang ở tuyến đáy, cắt liên kết hai cánh. Ở thế này, nước bổ sĩ không những ít tác dụng mà còn có hại.'],
          ['src', 'Thế cờ ở 4:31; Xe 9 tiến 1 ở 4:39; Sĩ 4 tiến 5 ở 4:44.'],
          ['artslot'],
        ] },

      { nav: 'Khi xe đã tuần hà', title: 'Thuận pháo: lúc nào Đen bổ sĩ được?',
        board: { type: 'chips', items: [
          { name: 'Mã 2 tiến 3', moves: HOANH.concat([[1, 0, 2, 2, 'Mã 2 tiến 3: cách đối phó bình thường.']]), ov: [ring(2, 2)],
            say: '<em>Lối chủ đạo.</em> Đỏ hoành xe sang lộ 6, Đen nâng xe tuần hà, Đỏ nhảy mã. Đen lên mã chính là cách đáp bình thường nhất.' },
          { name: 'Mã biên', moves: HOANH.concat([[1, 0, 0, 2, 'Mã 2 tiến 1: có người thích mã biên hơn.'], [3, 8, 3, 2, 'Xe 6 tiến 6: bắt pháo, tranh tiên.']]), ov: [ring(3, 2, true), arrow([3, 2], [1.6, 2], true), arrow([3, 2], [3.6, 2], true)],
            say: '<em>Nhảy mã biên.</em> Về lý cũng không có vấn đề gì. Nhưng Đen phải đối mặt với Xe 6 tiến 6 bắt pháo tranh tiên, trận hình dễ rối.' },
          { name: 'Sĩ 6 tiến 5', moves: HOANH.concat([[5, 0, 4, 1, 'Sĩ 6 tiến 5: phòng trước nước Xe 6 tiến 6.']]), ov: [ring(4, 1), ring(7, 4), arrow([7, 4], [1.6, 4])],
            say: '<em>Bổ sĩ.</em> Không phải lối chủ đạo nhất, nhưng là một biến được công nhận. Sĩ ngăn nước Xe 6 tiến 6. Quan trọng hơn: xe Đen đã tuần hà, lúc nào cũng sang ngang hỗ trợ được.' },
        ] },
        body: [
          ['p', 'Đã biết bổ sĩ sớm trong Thuận pháo là không ổn, ta hỏi tiếp: vậy khi nào Đen mới bổ sĩ được? Xem biến Đỏ đi hoành xe.'],
          ['chips'],
          ['say'],
          ['key', 'Xe đã lên tuần hà thì Đen không còn phải thông hàng đáy rồi mới nâng hoành xe. Vấn đề liên kết hai cánh không còn, nên nước bổ sĩ lúc này chấp nhận được.'],
          ['src', 'Thế cờ ở 5:55–6:05; mã biên và Xe 6 tiến 6 ở 6:17–6:29; Sĩ 6 tiến 5 ở 6:41.'],
        ] },

      { nav: 'Sai lầm kinh điển', title: 'Trung pháo đối Phản cung mã: bổ sĩ có lý nhưng không nên',
        board: { type: 'chips', items: [
          { name: 'Cái Đỏ sợ', moves: PCM.concat([[1, 9, 2, 7, 'Đỏ nhảy mã trái.'], [5, 2, 5, 7, 'Pháo 6 tiến 5: pháo cắm xuống, nước tiêu chuẩn của Phản cung mã.']]), ov: [arrow([5, 2], [5, 6.5], true), ring(5, 7, true)],
            say: '<em>Cơ sở của nước bổ sĩ.</em> Pháo Đen kẹp ở lộ 6 là để chờ Đỏ nhảy mã rồi đi Pháo 6 tiến 5. Mục đích ấy khá rõ.' },
          { name: 'Đỏ bổ sĩ', moves: PCM.concat([[3, 9, 4, 8, 'Sĩ 6 tiến 5: giữ sẵn điểm mà pháo Đen muốn cắm xuống.']]), ov: [ring(4, 8, true), arrow([4, 8], [4.8, 7.2])],
            say: '<em>Bổ sĩ để không cho pháo cắm xuống.</em> Nghe rất hợp lý, nhưng đây được xem là một sai lầm kinh điển trong khai cuộc. Thầy Triệu không khuyến khích.' },
        ] },
        body: [
          ['chips'],
          ['say'],
          ['p', 'Hai lý do ở các phần trước không giải thích được chỗ này. Đỏ vốn không định lên tượng, nên không có chuyện so tượng với sĩ. Đỏ đã ra trực xe, xe còn lại cũng định đi trực xe, nên hàng đáy tắc cũng không sao.'],
          ['h', 'Lý do thứ ba'],
          ['key', 'Bổ sĩ làm chậm việc xuất động quân chủ lực. Đây là vấn đề chính.'],
          ['p', 'Các khai cuộc trung pháo đặc biệt coi trọng hiệu suất. Đã bổ một sĩ lúc này thì Đỏ khó đi thành các thế tấn công nhanh nữa, vì tấn công nhanh sống nhờ đi trước một bước.'],
          ['p', 'Lý do thứ tư nằm ở phần sau: bổ sĩ định hình thế trận quá sớm.'],
          ['src', 'Thế cờ ở 7:29; Sĩ 6 tiến 5 ở 7:38; Pháo 6 tiến 5 ở 8:02.'],
        ] },

      { nav: 'Định hình quá sớm', title: 'Sĩ tượng bổ về đâu, và vì sao đừng vội',
        board: { type: 'chips', items: [
          { name: 'Quá cung pháo', fen: FEN_QCP, moves: QCP, art: 'cardsharps', ov: [{ t: 'band', x0: 0, x1: 3, y0: 5, y1: 9 }, ring(5, 9), ring(6, 9), ring(4, 8), ring(4, 7)],
            say: '<em>Hướng bổ sĩ tượng.</em> Quân chủ lực của Đỏ tập trung ở cánh trái, nên Đỏ lấy sĩ và tượng cánh trái để bổ. Sĩ, tượng cánh phải ở lại, cánh phải vì thế vẫn chắc. Cấu trúc này rất tốt.' },
          { name: 'Phản cung mã: Đen đáp', moves: PCM.concat([[3, 9, 4, 8, 'Sĩ 6 tiến 5: Đỏ bổ sĩ quá sớm.'], [8, 0, 8, 1, 'Xe 9 tiến 1: hoành xe, chuẩn bị điều sang phía yếu của Đỏ.']]), art: 'cardsharps', ov: [ring(4, 8, true), ring(8, 1), arrow([8, 1], [3.4, 1]), { t: 'band', x0: 0, x1: 3, y0: 5, y1: 9, warn: true }],
            say: '<em>Quay lại thế Phản cung mã.</em> Bổ sĩ sớm là báo trước: quân cánh trái của Đỏ sẽ khó điều sang phải, vì đi hết thì cánh trái trống. Đen thấy rõ hướng phản công: Xe 9 tiến 1 rồi điều sang, nhắm vào phía yếu.' },
        ] },
        body: [
          ['p', 'Thông thường, sĩ tượng được bổ sao cho hai cánh cân nhau: cánh nào nhiều quân chủ lực thì để quân nhỏ giữ cánh bên kia, cho bên kia không quá yếu. Đây là một biểu hiện của nguyên tắc cân bằng hai cánh.'],
          ['chips'],
          ['say'],
          ['key', 'Điểm thứ tư: bổ sĩ quá sớm là định hình quá sớm. Ý đồ của mình bị đối phương nắm hết, còn lựa chọn của mình thì cứng lại.'],
          ['h', 'Bốn vấn đề của nước bổ sĩ'],
          ['list', [
            'Trong phần lớn trường hợp, lên tượng tốt hơn bổ sĩ.',
            'Bổ sĩ cản đường ngang ở tuyến đáy, bất lợi cho việc liên kết hai cánh.',
            'Bổ sĩ làm chậm việc xuất động quân chủ lực.',
            'Bổ sĩ quá sớm thì thế trận định hình quá sớm.',
          ]],
          ['src', 'Quá cung pháo ở 9:47–10:39 (video lướt nhanh phần đầu, thứ tự năm nước cuối dựng lại từ các khung hình); Phản cung mã và Xe 9 tiến 1 ở 10:45–11:38; tổng kết ở 11:40.'],
          ['artslot'],
        ] },

      { nav: 'Phòng pháo đánh', title: 'Nên bổ sĩ (1): trước đòn pháo đánh trung binh',
        board: { type: 'chips', art: 'wave', items: [
          { name: 'Ra xe ngay', fen: FEN_PHONG, moves: [
              [0, 9, 1, 9, 'Đỏ cứ ra xe.'],
              [7, 6, 4, 6, 'Pháo đánh trung binh, chiếu tướng.'],
              [2, 7, 4, 6, 'Mã ăn pháo.'],
              [7, 0, 7, 9, 'Pháo đã rời lộ 8, xe Đen ăn luôn xe Đỏ.'],
              [6, 7, 7, 9, 'Mã ăn lại xe.'],
              [4, 2, 4, 6, 'Pháo còn lại ăn mã, lại chiếu.'],
              [5, 9, 4, 8, 'Đến lúc này Đỏ mới bổ sĩ.'],
            ], ov: [ring(4, 6, true), ring(7, 9), arrow([7, 9], [6.2, 7.4])],
            say: '<em>Để Đen đánh qua.</em> Đen ăn được trung binh, lại bắt được con xe còn kẹt ở nhà, có chút lợi. Chưa thể nói Đỏ thua thiệt: Đỏ vẫn giữ tiên, còn Mã 2 tiến 3 bắt pháo, xe trái đã ra. Nhưng trong thực chiến, Đỏ thường không muốn cho ăn không như vậy.' },
          { name: 'Sĩ 4 tiến 5', fen: FEN_PHONG, moves: [[5, 9, 4, 8, 'Sĩ 4 tiến 5: phòng trước đòn pháo đánh trung binh.']], ov: [ring(4, 8), ring(7, 6, true), arrow([7, 6], [4.6, 6], true)],
            say: '<em>Bổ sĩ trước.</em> Pháo Đen đang phong xe và chực đánh trung binh. Bổ sĩ lúc này là một cách đi rất chính xác.' },
        ] },
        body: [
          ['p', 'Nói bốn vấn đề như vậy không có nghĩa là trong khai cuộc tuyệt đối không được bổ sĩ. Trường hợp thứ nhất khá rõ: Đen vào trung pháo, phối hợp với pháo trái phong xe, và có đòn pháo đánh trung binh.'],
          ['chips'],
          ['say'],
          ['key', 'Khi có một đòn cụ thể đang chờ mà nước bổ sĩ hoá giải được, bổ sĩ là đúng thời cơ.'],
          ['src', 'Thế cờ ở 12:38; biến đánh trung binh ở 12:48–12:56; Sĩ 4 tiến 5 ở 13:47.'],
          ['artslot'],
        ] },

      { nav: 'Ra quân xong', title: 'Nên bổ sĩ (2): khi quân chủ lực đã ra đủ',
        board: { type: 'chips', items: [
          { name: 'Định thức cũ', fen: FEN_DB, ply: 1, moves: DB2.concat([
              [5, 0, 4, 1, 'Đen bổ sĩ, tránh nước Xe 6 tiến 6 tranh tiên của Đỏ.'],
              [3, 9, 4, 8, 'Đỏ cũng bổ sĩ. Một cục diện định thức của hai bên.'],
            ]), ov: [ring(4, 1), ring(4, 8), { t: 'band', x0: 0, x1: 3, y0: 5, y1: 9 }],
            say: '<em>Hai bên cùng bổ sĩ.</em> Song xe, song mã, song pháo của cả hai về cơ bản đã ra, đứng khá đẹp. Đỏ đã tập kết xong ở cánh trái, xe đã qua cung: không chậm ra quân, không tắc hàng đáy, cũng không định hình sớm vì thế trận đã định hình rồi.' },
          { name: 'Lối mới của Đen', fen: FEN_DB, ply: 1, moves: DB2.concat([
              [7, 0, 7, 7, 'Xe 8 tiến 7: không bổ sĩ nữa, nhân lúc sĩ Đỏ chưa bổ mà giành tiên.'],
              [6, 7, 6, 8, 'Pháo Đỏ tránh.'],
              [1, 0, 1, 6, 'Xe 2 tiến 6: xe còn lại cũng đánh thẳng qua.'],
            ]), ov: [ring(7, 7, true), ring(1, 6, true), ring(5, 0)],
            say: '<em>Những năm gần đây.</em> Nước bổ sĩ của Đen về lý không sai, nhưng Đen muốn quyết liệt hơn: để quân chủ lực xuất động triệt để nhất. Lý thuyết hiện đại ngày càng phức tạp, ngày càng quyết liệt.' },
        ] },
        body: [
          ['p', 'Ví dụ thứ hai lấy từ Đối binh cục. Phần đầu ván cờ không đi vào chi tiết: xe Đỏ đã bình sang lộ 6, Đen ra xe bắt pháo, Đỏ ra xe giữ.'],
          ['chips'],
          ['say'],
          ['key', 'Quân chủ lực đã ra, thế trận đã định hình: cả bốn vấn đề của nước bổ sĩ đều không còn. Lúc ấy bổ sĩ hoàn toàn không có vấn đề gì.'],
          ['src', 'Thế cờ ở 13:58; hai bên bổ sĩ ở 14:02–14:03; Xe 8 tiến 7 và Xe 2 tiến 6 ở 15:03–15:12.'],
        ] },

      { nav: 'Cân lợi hại', title: 'Tiên nhân chỉ lộ đối Tốt để pháo: bổ sĩ ở nước thứ ba',
        board: { type: 'line', moves: TNCL, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để đi đến nước bổ sĩ của Đỏ.',
          stages: [
            { from: 1, ov: [ring(2, 5)], art: 'vermeer_balance' },
            { from: 2, ov: [ring(2, 2), arrow([2, 3], [2, 4.4])] },
            { from: 5, ov: [ring(4, 8), ring(2, 3, true)] },
            { from: 6, ov: [ring(2, 4, true)] },
            { from: 7, ov: [ring(2, 4), ring(2, 2, true)] },
          ] },
        body: [
          ['p', 'Biến thịnh hành nhất hiện nay cũng có một nước bổ sĩ rất sớm. Lúc này Đỏ mới ra một trung pháo, các quân chủ lực khác chưa động. Rõ ràng là chậm ra quân.'],
          ['moves'],
          ['dev'],
          ['p', 'Vậy mà hơn mười năm qua biến này cực kỳ thịnh hành. Giải thích thế nào? Nhược điểm là một chuyện; nói cho cùng vẫn là cân giữa lợi và hại.'],
          ['key', 'Bổ sĩ làm Đỏ chậm ra quân một chút, nhưng ngăn được Tốt 3 tiến 1. Tốt 3 không tiến được thì nước Pháo 2 bình 3 của Đen giảm hẳn hiệu suất. Cân cả hai bên, Đỏ chấp nhận được.'],
          ['p', 'Hai bài về tượng và sĩ chắc chắn còn thiếu sót. Điều cần mang theo: đừng đi nước sĩ tuỳ tiện; luôn cân nhắc nhịp ra quân, liên kết hai cánh và ý đồ của cả ván cờ.'],
          ['src', 'Thế cờ ở 15:38; nước bổ sĩ ở 15:41; Tốt 3 tiến 1 và binh ăn tốt ở 16:39–16:48. Lời thoại đọc là “Sĩ 4 tiến 5”; trên bàn cờ trong video, quân sĩ đi lên là sĩ lộ 6.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm',
        openq: [
          'Sĩ và tượng đều là quân phòng thủ. Vì sao nước đầu lên tượng thành trào lưu, còn nước đầu lên sĩ thì ít người chơi?',
          'Trong thế Tiên nhân chỉ lộ đối Tốt để pháo, vì sao sau khi Đỏ bổ sĩ thì Đen tiến tốt 3 lại bị ăn không?',
          'Ở Đối binh cục, Đen bỏ nước bổ sĩ để đi Xe 8 tiến 7. Đen đang đổi sự an toàn lấy điều gì?',
          'Trong ván gần nhất của bạn, nước bổ sĩ đầu tiên có ngăn một đòn cụ thể nào không, hay chỉ đi vì rảnh nước?',
        ],
        goals: [
          'Trước khi bổ sĩ, kiểm bốn điều: có nên lên tượng trước không, có chặn đường xe không, có chậm ra quân không, có lộ ý đồ quá sớm không.',
          'Nhận ra hai lúc nên bổ sĩ: khi nó hoá giải một đòn cụ thể, và khi quân chủ lực đã ra đủ.',
          'Biết chọn sĩ, tượng bên nào để bổ sao cho hai cánh cân nhau.',
        ],
        mcq: [
          { q: 'Vì sao trong mấy nước đầu, lên tượng thường tốt hơn bổ sĩ?', a: ['Vì tượng đi xa hơn sĩ', 'Vì tượng đỡ được binh, giữ cho cấu trúc ổn định; sĩ không làm được việc đó', 'Vì sĩ không được rời cung'], ok: 1 },
          { q: 'Thuận pháo, Đỏ trực xe. Đen bổ sĩ sớm thì hỏng điều gì trước tiên?', a: ['Hoành xe không sang được lộ 4: liên kết hai cánh bị cắt', 'Tướng Đen bị lộ mặt', 'Pháo đầu của Đen mất căn'], ok: 0 },
          { q: 'Cũng Thuận pháo, vì sao sau khi xe Đen đã tuần hà thì Sĩ 6 tiến 5 lại chấp nhận được?', a: ['Vì Đỏ không còn xe', 'Vì sĩ lúc đó bắt được pháo Đỏ', 'Vì xe đã ở trên hà, sang ngang lúc nào cũng được, không cần hàng đáy nữa'], ok: 2 },
          { q: 'Trung pháo đối Phản cung mã, Đỏ bổ sĩ sớm. Lý do chính khiến thầy Triệu không khuyến khích là gì?', a: ['Sĩ bị pháo Đen ăn mất', 'Chậm xuất động quân chủ lực, khó đi thành thế tấn công nhanh', 'Đỏ không còn lên tượng được'], ok: 1, why: 'Lý do nữa là định hình thế trận quá sớm, để Đen thấy rõ hướng phản công.' },
          { q: 'Quân chủ lực của Đỏ dồn về cánh trái. Nên bổ sĩ, tượng thế nào?', a: ['Dùng sĩ, tượng cánh phải, để cánh trái thêm dày', 'Không bổ quân nào', 'Dùng sĩ, tượng cánh trái, giữ sĩ, tượng cánh phải ở lại cho cánh phải khỏi yếu'], ok: 2 },
          { q: 'Đen có pháo phong xe và chực đánh trung binh. Đỏ nên làm gì?', a: ['Bổ sĩ trước: đây là lúc nước sĩ rất chính xác', 'Ra xe ngay, mặc kệ', 'Tiến trung binh'], ok: 0 },
          { q: 'Vì sao nước bổ sĩ sớm trong Tiên nhân chỉ lộ đối Tốt để pháo vẫn thịnh hành?', a: ['Vì nó không làm chậm ra quân', 'Vì cái lợi (ngăn Tốt 3 tiến 1, làm Pháo 2 bình 3 giảm hiệu suất) nặng hơn cái hại', 'Vì Đỏ định chơi phòng thủ cả ván'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
