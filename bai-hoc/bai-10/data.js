// Dữ liệu bài 10: thế cờ dựng lại từ khung hình video và lời giảng.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Khởi mã cục, Đỏ ra song hoành xe (0:39–1:56).
  const OPEN = [
    [7, 9, 6, 7, 'Khởi mã cục. Mã 2 tiến 3 hay Mã 8 tiến 7 đều tương tự; bài này thống nhất một cách đi.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7.'],
    [2, 6, 2, 5, 'Đỏ tiến binh 7.'],
    [7, 0, 6, 2, 'Đen ra mã.'],
    [1, 9, 2, 7, 'Đỏ dựng thế Bình phong mã chính tông.'],
    [8, 0, 8, 1, 'Đen ra hoành xe. Nhiều khả năng sau này xe sẽ bình sang lộ 3 để khai thông lộ đó.'],
    [8, 9, 8, 8, 'Đỏ cũng ra một hoành xe.'],
    [2, 0, 4, 2, 'Đen lên tượng.'],
    [0, 9, 0, 8, 'Đỏ nâng thêm một hoành xe nữa: thế song hoành xe.'],
  ];
  // Ván 1: Hồng Trí (Đỏ) – Hứa Ngân Xuyên, Bích Quế Viên bôi 2012 (5:07–6:19).
  const G1 = [
    [1, 0, 3, 1, 'Quải giác mã. Xe ngang đang giữ mã này; về sau Đen có thể Xe 1 bình 3 đánh thông lộ 3.'],
    [0, 8, 3, 8, 'Đã ra hoành xe thì Đỏ nhắm ngay vào quải giác mã.'],
    [6, 2, 7, 4, 'Đen chọn nhảy mã lên để đổi quân.'],
    [7, 7, 7, 2, 'Đỏ đổi pháo.'],
    [1, 2, 7, 2, 'Đen dùng pháo ăn lại.'],
    [2, 7, 1, 5, 'Đỏ nhảy mã lên để phong toả.'],
    [0, 3, 0, 4, 'Đen chuẩn bị đưa xe cắt vào từ đường biên. Ý tưởng tương đối bình thường.'],
    [3, 8, 3, 3, 'Xe tiến lên chiếm hàng tốt.'],
    [7, 2, 7, 3, 'Pháo lên đuổi xe. Nhưng đây chính là điều Đỏ muốn: pháo ở trên không bằng ở dưới, hình trận Đen lộn xộn.'],
    [3, 3, 3, 5, 'Xe lùi về hà.'],
    [0, 4, 0, 5, 'Đen xung tốt biên.'],
    [0, 6, 0, 5, 'Đỏ ăn tốt.'],
    [0, 0, 0, 5, 'Xe Đen ăn lại và bắt mã. Nhìn qua thì Đen được lợi: mã Đỏ không vào được, chỉ có thể quay về.'],
    [1, 5, 2, 7, 'Mã về. Giờ Đỏ doạ Xe 1 bình 6, song xe chiếm lộ 6 đánh quải giác mã. Đen bắt đầu đau đầu.'],
  ];
  // Ván 1, đoạn kết (7:26–8:48).
  const G1B = [
    [3, 1, 1, 0, 'Mã tiến rồi lại thoái: rất tủi thân, và chắc chắn thiệt thòi.'],
    [8, 8, 3, 8, 'Song xe chiếm lộ 6.'],
    [5, 0, 4, 1, 'Đen bổ sĩ. Nếu Đỏ Pháo 8 tiến 4 thì Đen định Mã 2 tiến 3 giữ tốt đầu.'],
    [2, 5, 2, 4, 'Nước cờ sắc bén. Binh lên, xe Đỏ lộ mặt bắt xe Đen: Đen buộc phải đổi, nếu không binh qua sông không mất gì.'],
    [0, 5, 3, 5, 'Đen đổi xe.'],
    [2, 7, 3, 5, 'Đỏ ăn lại. Cánh phải của Đen giờ hoàn toàn trống trải.'],
    [2, 3, 2, 4, 'Giả sử Đen ăn binh này.'],
    [3, 5, 1, 4, 'Pháo Đỏ bắt mã qua ngòi là con mã vừa nhảy lên, mà mã Đen không chạy lên được vì pháo Đen đã bị dụ lên hàng tốt. Mã bị bắt chết.'],
  ];
  // Ván 2: Đen chiếm lộ 4 bằng xe (9:28–12:19).
  const G2 = [
    [8, 1, 3, 1, 'Đen đưa xe ngang sang chiếm lộ 4. Nước này chắc chắn không có vấn đề gì.'],
    [8, 8, 3, 8, 'Anh chiếm thì tôi cũng chiếm: Đỏ mời đổi xe, xem ai đứng vững hơn.'],
    [3, 0, 4, 1, 'Đen bổ sĩ, chờ một nước.'],
    [6, 9, 4, 7, 'Đỏ cũng lên tượng chờ một nước. Hai bên so kiên nhẫn.'],
    [3, 1, 3, 8, 'Đen mất kiên nhẫn, chủ động ăn xe.'],
    [0, 8, 3, 8, 'Đỏ ăn lại. Lộ 6 về cơ bản đã thuộc về Đỏ.'],
    [1, 0, 2, 2, 'Đen ra mã đường đường chính chính. Hình hai bên tương tự, nhưng xe Đỏ đã mở.'],
    [7, 7, 7, 3, 'Nước quyết định. Ngoài đánh tốt, pháo còn doạ bình sang lộ 3: vừa ép mã vừa nhòm tượng.'],
    [6, 2, 5, 4, 'Mã phải nhảy ra để khỏi bị ép.'],
    [7, 3, 2, 3, 'Pháo vớt trước một tốt.'],
    [1, 2, 0, 2, 'Đen không muốn đổi quân đơn giản để chịu thiệt, bình pháo để đưa xe ra.'],
    [2, 3, 8, 3, 'Đỏ lại vớt thêm một tốt.'],
    [0, 0, 1, 0, 'Xe Đen ra.'],
    [1, 7, 1, 3, 'Pháo lên phong toả. Xe Đỏ giữ lộ 6; xe Đen bị hai pháo phong toả, vẫn là xe chưa mở. Đỏ hơn hai binh.'],
  ];
  // Phi tượng đối Sĩ giác pháo, đã gặp ở bài trước (15:45–16:04).
  const LOOSE = [
    [6, 9, 4, 7], [1, 2, 3, 2], [2, 6, 2, 5], [1, 0, 0, 2], [1, 9, 2, 7], [0, 0, 1, 0], [0, 9, 1, 9], [1, 0, 1, 4],
    [1, 7, 0, 7], [1, 4, 3, 4], [7, 9, 6, 7], [6, 3, 6, 4], [7, 7, 8, 7], [7, 0, 6, 2], [8, 9, 7, 9], [8, 0, 7, 0],
  ];
  const LIFT = [
    [7, 9, 7, 5, 'Xe phải lên tuần hà.'],
    [7, 2, 8, 2, 'Đen bình pháo, đòi đổi xe.'],
    [7, 5, 7, 0, 'Đỏ đổi xe.'],
    [6, 2, 7, 0, 'Mã ăn lại. Sau khi đổi, Đỏ thành thế mạnh trái, yếu phải.'],
    [1, 9, 1, 8, 'Nước then chốt. Xe 9 bình 8 rồi Xe 8 tiến 1: xe đi từng bước như tốt, mất hẳn một nước.'],
    [7, 0, 6, 2, 'Đen ra mã lại.'],
    [1, 8, 7, 8, 'Xe sang cánh phải, đúng chỗ đang trống.'],
    [6, 0, 4, 2, 'Đen thường lên tượng.'],
    [7, 8, 7, 5, 'Xe lên tuần hà.'],
    [0, 3, 0, 4, 'Đen tiến tốt biên.'],
    [6, 6, 6, 5, 'Binh 3 lên để mã lộ 3 nhảy ra tấn công. Thế này tỉ lệ thắng của Đỏ tương đối cao.'],
  ];

  const art = {
    bruegel_games: { file: 'tranh/bruegel_games.jpg', w: 1280, h: 930, title: 'Trò chơi trẻ em', by: 'Pieter Bruegel Cha, 1560',
      comp: 'Hàng trăm đứa trẻ rải khắp quảng trường, mỗi nhóm một trò. Mắt người xem không có một điểm nào để dừng lại.',
      chess: 'Thế song hoành xe cũng vậy: Đen có sáu, bảy nước đi đều hợp lý, không nước nào nhìn là biết đúng sai. Đó là cái khó của cờ tán thủ.',
      ov: [[12, 30], [22, 62], [30, 45], [38, 78], [45, 55], [52, 30], [58, 70], [63, 48], [70, 82], [76, 35], [83, 60], [88, 22], [92, 80], [18, 85], [48, 88]].map(p => ({ t: 'dot', at: p })) },
    third_may: { file: 'tranh/third_may.jpg', w: 1280, h: 989, title: 'Ngày 3 tháng 5 năm 1808', by: 'Francisco de Goya, 1814',
      comp: 'Một hàng súng chĩa thẳng cùng một hướng vào người áo trắng. Toàn bộ sức nặng của tranh dồn vào một điểm.',
      chess: 'Hai xe ngang cùng bình sang lộ 6 và chĩa vào quải giác mã. Mã chỉ có một quân giữ, nên không chịu nổi.',
      ov: [{ t: 'arrow', a: [68, 51], b: [44, 48] }, { t: 'ring', at: [32, 45], r: 9, warn: true }] },
    cardsharps: { file: 'tranh/cardsharps.jpg', w: 1280, h: 921, title: 'Những kẻ bạc bịp', by: 'Caravaggio, khoảng 1594',
      comp: 'Chàng trai mải nhìn bài của mình. Kẻ đứng sau lưng ra hiệu, kẻ ngồi trước giấu lá bài sau lưng. Không có cử chỉ nào ồn ào.',
      chess: 'Xe 6 tiến 5 trông như một nước bị đuổi về. Thật ra nó dụ pháo Đen lên hàng tốt, để mấy nước sau con mã mất đường lên.',
      ov: [{ t: 'ring', at: [35, 53], r: 6 }, { t: 'ring', at: [48, 27], r: 5, warn: true }, { t: 'ring', at: [85, 76], r: 6, warn: true }, { t: 'arrow', a: [42, 20], b: [36, 45], warn: true }] },
    vermeer_balance: { file: 'tranh/vermeer_balance.jpg', w: 1280, h: 1447, title: 'Người đàn bà cầm cân', by: 'Johannes Vermeer, khoảng 1664',
      comp: 'Chiếc cân nhỏ nằm gần đúng giữa tranh, hai đĩa ngang nhau. Người đàn bà đứng yên chờ nó thăng bằng; chuỗi ngọc trên bàn nằm yên một bên.',
      chess: 'Xe 8 tiến 1 bỏ một nước đi để đưa xe sang cánh đang trống. Lợi ích cục bộ phục tùng toàn cục: cái cần giữ là sự cân bằng của cả thế trận.',
      ov: [{ t: 'ring', at: [51, 53], r: 8 }, { t: 'line', a: [44, 56.5], b: [58, 56.5] }] },
  };

  g.LESSON = {
    no: 10,
    title: 'Hoành xe trong khai cuộc tán thủ',
    lede: 'Thế song hoành xe của Khởi mã cục, hai ván thực chiến đầy cạm bẫy, và một nguyên tắc: xe phải đến chỗ giữ được cân bằng cho cả thế trận.',
    source: 'Bài 10 – Hoành xe trong khai cục tán thủ',
    art,
    sections: [
      { nav: 'Song hoành xe', title: 'Khởi mã cục: hai xe cùng ra ngang',
        board: { type: 'line', moves: OPEN, startCap: 'Thế xuất phát. Đỏ mở đầu bằng một nước mã.',
          stages: [
            { from: 1, ov: [ring(6, 7)] },
            { from: 6, ov: [arrow([8.4, 1], [2.6, 1])] },
            { from: 7, ov: [ring(8, 8)] },
            { from: 9, ov: [{ t: 'band', x0: 0, x1: 8, y0: 8, y1: 8 }, ring(0, 8), ring(8, 8)] },
          ] },
        body: [
          ['p', 'Trong cờ tán thủ, đứng đầu vẫn là Phi tượng. Nhưng những năm gần đây <em>Khởi mã cục</em> cũng được nhiều kỳ thủ chuyên nghiệp ưa dùng.'],
          ['moves'],
          ['dev'],
          ['p', 'Soi bằng ba nguyên tắc: Đỏ đã xuất động song xe, song mã, thêm một binh 7. Hai cánh có hình gần như giống nhau, ra quân cực kỳ cân bằng.'],
          ['key', 'Còn tranh chiếm yếu đạo thế nào thì phải xem thái độ của Đen. Song hoành xe là thế chờ: đối phương đi gì, ta chọn nước phù hợp.'],
          ['src', 'Video 0:35–2:32.'],
        ] },

      { nav: 'Đen chọn gì', title: 'Quá nhiều lựa chọn',
        board: { type: 'chips', art: 'bruegel_games', items: [
          { name: 'Mã 2 tiến 3', pre: OPEN, moves: [[1, 0, 2, 2]], ov: [ring(2, 2)],
            say: '<em>Mã chính thống.</em> Chắc chắn không có gì để chê.' },
          { name: 'Mã 2 tiến 4', pre: OPEN, moves: [[1, 0, 3, 1]], ov: [ring(3, 1), arrow([8, 1], [3.6, 1])],
            say: '<em>Quải giác mã.</em> Cũng không tồi: xe ngang đã giữ mã này, sau đó Xe 1 bình 3 đánh thông lộ 3.' },
          { name: 'Mã 7 tiến 8', pre: OPEN, moves: [[6, 2, 7, 4], [7, 7, 7, 2], [1, 2, 7, 2]], ov: [ring(7, 4), ring(7, 2)],
            say: '<em>Nhảy mã mời đổi pháo.</em> Nếu Đỏ đổi, Đen ăn lại rồi mới Mã 2 tiến 3: như vậy danh chính ngôn thuận hơn, cấu trúc có thể tốt hơn.' },
          { name: 'Mã 7 tiến 6', pre: OPEN, moves: [[6, 2, 5, 4]], ov: [ring(5, 4)],
            say: '<em>Mã nhảy ra hà.</em> Cũng rất bình thường, không thể nói là sai.' },
          { name: 'Xe 9 bình 4', pre: OPEN, moves: [[8, 1, 3, 1]], ov: [ring(3, 1), { t: 'band', x0: 3, x1: 3 }],
            say: '<em>Xe ngang ép chiếm yếu đạo.</em> Xe đã nâng lên thì bình 4, bình 6 đều được.' },
          { name: 'Xe 9 bình 3', pre: OPEN, moves: [[8, 1, 2, 1]], ov: [ring(2, 1), { t: 'band', x0: 2, x1: 2 }],
            say: '<em>Xe sang lộ 3.</em> Cũng là một cách dùng xe ngang.' },
        ] },
        body: [
          ['p', 'Đến lượt Đen. Có ít nhất ba luồng tư duy: xuất động quân cánh phải, động đến con mã lộ 7, hoặc dùng xe ngang ép chiếm một lộ.'],
          ['hint', 'Bấm từng nước để xem thế cờ.'],
          ['chips'],
          ['say'],
          ['key', 'Lựa chọn quá nhiều, và không lựa chọn nào phán đoán được đúng sai một cách trực quan. Đây là điểm khó nhất của cờ tán thủ.'],
          ['p', 'Chỉ có một cách: học thông kỳ lý, hiểu dần từng bước, để có cảm nhận nhạy hơn về hình cờ. Việc này khó đến mức kỳ thủ chuyên nghiệp xử lý cờ tán thủ cũng thường phạm sai lầm sơ đẳng.'],
          ['src', 'Video 2:57–5:02. Bài giảng chọn hai trong số các nước này, mỗi nước một ván thực chiến.'],
          ['artslot'],
        ] },

      { nav: 'Ván 1: quải giác mã', title: 'Ván 1: xe ngang nhắm vào quải giác mã',
        board: { type: 'line', pre: OPEN, moves: G1, startCap: 'Thế song hoành xe. Đen đi <b>Mã 2 tiến 4</b>.',
          stages: [
            { from: 1, ov: [ring(3, 1)] },
            { from: 2, ov: [arrow([3, 8], [3, 1.6]), ring(3, 1, true)] },
            { from: 3, ov: [ring(7, 4)] },
            { from: 6, ov: [ring(1, 5)] },
            { from: 8, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(3, 3)] },
            { from: 9, ov: [arrow([7, 3], [3.6, 3]), ring(7, 3, true)] },
            { from: 10, ov: [ring(7, 3, true)] },
            { from: 13, ov: [arrow([0, 5], [0.6, 5])] },
            { from: 14, ov: [arrow([8, 8], [3.6, 8]), arrow([3, 5], [3, 1.6]), ring(3, 1, true)], art: 'third_may' },
          ] },
        body: [
          ['p', 'Ván giữa Hồng Trí (Đỏ) và Hứa Ngân Xuyên (Đen) tại giải Bích Quế Viên bôi 2012.'],
          ['moves'],
          ['p', 'Tác dụng đầu tiên của xe ngang Đỏ là tấn công quải giác mã. Mà Đỏ có tới hai xe ngang: xe thứ hai sắp bình sang lộ 6. Một khi song xe cùng bắt, Đen có thể sụp đổ.'],
          ['key', 'Xe 6 tiến 5 không nhằm ăn gì cả. Nó muốn pháo Đen nâng lên hàng tốt: vị trí pháo ở trên thật ra không bằng ở dưới.'],
          ['src', 'Video 5:07–6:44. Tên kỳ thủ Đen nghe không rõ trong bản lồng tiếng, ghi theo âm gần nhất.'],
          ['artslot'],
        ] },

      { nav: 'Mã chạy đi đâu', title: 'Con mã không có chỗ chạy',
        board: { type: 'chips', items: [
          { name: 'Mã 4 tiến 6', pre: OPEN.concat(G1), moves: [[3, 1, 5, 2], [1, 7, 1, 0], [3, 0, 4, 1], [8, 8, 3, 8]],
            ov: [ring(1, 0, true), arrow([3, 5], [3, 0.6], true), ring(3, 8)],
            say: '<em>Không được.</em> Xe Đen ở góc đã rời đi, nên pháo Đỏ xuống thẳng đáy chiếu. Đen chỉ có thể lên sĩ, và Xe 1 bình 6 là giết.' },
          { name: 'Mã 4 tiến 2', pre: OPEN.concat(G1), moves: [[3, 1, 1, 2], [8, 8, 3, 8], [3, 0, 4, 1], [1, 7, 1, 3]],
            ov: [arrow([1, 3], [3.6, 3], true), ring(4, 3, true), ring(3, 8)],
            say: '<em>Cũng rất không tốt.</em> Đỏ bình xe doạ trước, Đen bổ sĩ, rồi Pháo 8 tiến 4. Nước sau pháo bình 5 đánh tốt đầu, lại còn đòn thiết môn thuyên.' },
          { name: 'Mã 4 thoái 2', pre: OPEN.concat(G1), moves: [[3, 1, 1, 0]], ov: [ring(1, 0), arrow([3, 1], [1.5, 0.3])],
            say: '<em>Nước trong ván đấu.</em> Mã tiến rồi lại thoái, rất tủi thân. Dù thế nào đây cũng là thiệt thòi.' },
        ] },
        body: [
          ['p', 'Đỏ doạ Xe 1 bình 6. Mã ở lộ 4 không thể đứng yên, nhưng cũng không thể chạy loạn.'],
          ['chips'],
          ['say'],
          ['p', 'Hoành xe của Đỏ đã làm đúng việc của nó: ép quải giác mã phải quay về chỗ cũ, Đen mất trắng hai nước đi.'],
          ['src', 'Video 6:44–7:29.'],
        ] },

      { nav: 'Cạm bẫy', title: 'Binh 7 tiến 1 và cái bẫy đã giăng từ trước',
        board: { type: 'line', pre: OPEN.concat(G1), moves: G1B, startCap: 'Đỏ doạ song xe bắt mã. Đen đi <b>Mã 4 thoái 2</b>.',
          stages: [
            { from: 1, ov: [ring(1, 0)] },
            { from: 2, ov: [{ t: 'band', x0: 3, x1: 3 }] },
            { from: 4, ov: [arrow([2, 5], [2, 4.4]), arrow([3, 5], [0.6, 5], true)], art: 'cardsharps' },
            { from: 6, ov: [{ t: 'band', x0: 0, x1: 2, y0: 0, y1: 4, warn: true }] },
            { from: 7, ov: [ring(2, 4)] },
            { from: 8, ov: [arrow([1, 7], [1, 0.6], true), ring(1, 0, true), ring(7, 3, true), ring(1, 4)] },
          ] },
        body: [
          ['moves'],
          ['p', 'Vì sao Đen không ăn được binh? Sau Mã 6 tiến 8, pháo Đỏ bắt con mã ở góc. Mã muốn nhảy lên thì các ô ấy đều bị khống chế, còn pháo Đen đã rời hàng dưới nên không giữ giúp được.'],
          ['key', 'Một nước Xe 6 tiến 5 đơn giản, dụ Pháo tiến 1, lại tính sâu đến vậy. Nhiều thủ đoạn không phô trương, không nổi bật, nhưng uy lực rất mạnh.'],
          ['p', 'Ván này Đỏ thắng dễ dàng. Song hoành xe đã làm hai việc: song xe chiếm lộ 6 đánh quải giác mã, và Binh 7 tiến 1 đổi mất xe Đen, khiến cánh phải của Đen hoàn toàn trống trải.'],
          ['src', 'Video 7:29–9:20. Hai nước cuối là biến giảng viên đưa ra để giải thích, không phải nước trong ván đấu.'],
          ['artslot'],
        ] },

      { nav: 'Ván 2: tranh lộ', title: 'Ván 2: tranh một lộ, mất hai tốt',
        board: { type: 'line', pre: OPEN, moves: G2, startCap: 'Thế song hoành xe. Đen đi <b>Xe 9 bình 4</b>.',
          stages: [
            { from: 1, ov: [{ t: 'band', x0: 3, x1: 3 }, ring(3, 1)] },
            { from: 2, ov: [{ t: 'band', x0: 3, x1: 3 }, ring(3, 1), ring(3, 8)] },
            { from: 6, ov: [{ t: 'band', x0: 3, x1: 3 }, ring(3, 8)] },
            { from: 8, ov: [arrow([7, 3], [6.5, 3]), ring(6, 2, true), ring(6, 0, true)] },
            { from: 9, ov: [] },
            { from: 10, ov: [ring(2, 3)] },
            { from: 12, ov: [ring(8, 3)] },
            { from: 14, ov: [{ t: 'band', x0: 3, x1: 3 }, ring(1, 3), ring(8, 3), ring(1, 0, true)] },
          ] },
        body: [
          ['p', 'Một cách đi khác, cũng rất bình thường: Đen dùng xe ngang chiếm lộ 4. Hai bên cùng tranh một lộ.'],
          ['moves'],
          ['p', 'Giảng viên có xét cho Đen một cách đổi quân đơn giản ở nước thứ 10, nhưng Đỏ vẫn đánh được binh biên rồi đưa pháo, mã lên ép mã lộ 3; ở giải chuyên nghiệp khả năng Đen thua vẫn rất lớn.'],
          ['key', 'Trong cờ tán thủ, thiếu hai binh là rất phiền. Hai bên đều ổn định, khó tổ chức tấn công ngay, nên nhiều khả năng đi đến tàn cuộc. Mà vào tàn cuộc, thiếu hai binh thường là chí mạng.'],
          ['src', 'Video 9:20–12:33.'],
        ] },

      { nav: 'Nhìn lại', title: 'Nhìn lại hai ván: Đen sai ở đâu',
        board: { type: 'chips', items: [
          { name: 'Ván 1: Xe 1 bình 3', pre: OPEN.concat(G1.slice(0, 2)), moves: [[0, 0, 2, 0]], ov: [ring(2, 0), { t: 'band', x0: 2, x1: 2 }],
            say: '<em>Thay cho Mã 7 tiến 8.</em> Xét về hình cờ, quải giác mã quả thực dễ có vấn đề. Cách đi cân bằng hơn có lẽ là Xe 1 bình 3: cấu trúc bình thường, tốt hơn thực chiến một chút. Sau đó biến hoá vẫn cực kỳ nhiều.' },
          { name: 'Ván 2: Mã 7 tiến 8', pre: OPEN.concat(G2.slice(0, 4)), moves: [[6, 2, 7, 4], [7, 7, 7, 2], [1, 2, 7, 2], [3, 8, 3, 1], [1, 0, 3, 1]], ov: [ring(7, 2), ring(3, 1)],
            say: '<em>Thay cho việc chủ động ăn xe.</em> Hai bên đang tranh lộ này mà Đen lại tự bỏ thì không lý tưởng. Mã 7 tiến 8 có lẽ tốt hơn: dù Đỏ đổi cả pháo lẫn xe, Đen ít nhất không thiếu binh, cấu trúc dễ chịu hơn thực chiến nhiều.' },
        ] },
        body: [
          ['p', 'Thế giới của cao thủ toàn là cạm bẫy. Đỏ chỉ đi vài nước bình thường, đi qua đi lại, Đen đã bị thiệt. Vậy phải làm sao? Chỉ có thể tăng cường hiểu biết về cục diện.'],
          ['chips'],
          ['say'],
          ['p', 'Những biến hoá này đều tinh vi, rất khó nói thẳng cái nào đúng, cái nào sai. Mỗi người dựa vào hiểu biết riêng mà chọn.'],
          ['src', 'Video 12:37–14:32.'],
        ] },

      { nav: 'Xe 8 tiến 1', title: 'Mất một nước để giữ cân bằng',
        board: { type: 'line', pre: LOOSE, moves: LIFT, startCap: 'Phi tượng đối Sĩ giác pháo, thế đã gặp ở bài trước. Sáu quân chủ lực của Đỏ, trừ pháo lộ 8, đều đã động.',
          stages: [
            { from: 0, ov: [ring(0, 7)] },
            { from: 1, ov: [arrow([7, 9], [7, 5.6])] },
            { from: 4, ov: [{ t: 'band', x0: 0, x1: 2, y0: 5, y1: 9 }, { t: 'band', x0: 6, x1: 8, y0: 5, y1: 9, warn: true }] },
            { from: 5, ov: [ring(1, 8), { t: 'band', x0: 6, x1: 8, y0: 5, y1: 9, warn: true }], art: 'vermeer_balance' },
            { from: 7, ov: [arrow([1, 8], [6.4, 8]), ring(7, 8)] },
            { from: 9, ov: [ring(7, 5)] },
            { from: 11, ov: [ring(7, 5), arrow([6, 7], [5.2, 5.4])] },
          ] },
        body: [
          ['p', 'Dù trực xe hay hoành xe, phải rõ mục đích của nó trong cờ tán thủ, nếu không sẽ không biết khi nào ra kiểu nào. Biến cuối cùng trả lời câu hỏi đó.'],
          ['moves'],
          ['zone', { q: 'Sau khi đổi xe ở lộ 2, cánh nào của Đỏ trống trải?', answer: 'phải', ok: 'Đúng. Đỏ đã lên tượng 3, xe cánh phải lại vừa đổi mất: mạnh trái, yếu phải.', no: 'Chưa đúng. Hãy xem cánh nào vừa mất xe.' }],
          ['p', 'Với người mới học, xe đi từng bước như tốt thường bị coi là hình cờ xấu, và giảng viên không khuyến khích dùng. Nhưng ở đẳng cấp cao thủ nước này lại khá phổ biến. Nếu Đỏ lên tượng 7 thì không thể rút xe trái đi, vì cánh trái sẽ trống. Ở đây Đỏ lên tượng 3, cánh phải trống, nên giải pháp là điều xe từ trái sang phải.'],
          ['key', 'Lợi ích cục bộ phải phục tùng lợi ích toàn cục. Mất một nước đi, nhưng so với toàn cục thì không đáng kể.'],
          ['p', 'Trình độ tiến bộ từ cụ thể đến trừu tượng. Cụ thể là “tôi hơn quân nên tôi ưu”. Trừu tượng là “vị trí của tôi tốt hơn”, mà vì sao tốt hơn thì khó nói rõ. Muốn lên trình phải tìm cách hiểu những khái niệm hình cờ ấy.'],
          ['key', 'Ra trực xe hay hoành xe, điểm xuất phát cuối cùng vẫn là sự cân bằng của cục diện: làm sao điều xe đến vị trí thích hợp nhất.'],
          ['src', 'Video 15:41–19:45. Mười sáu nước đầu của thế Phi tượng đối Sĩ giác pháo được đi lướt trong video nên không liệt kê lại.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm',
        openq: [
          'Ở thế song hoành xe, sau Xe 1 bình 3 của Đen (thay cho Mã 7 tiến 8), ván cờ sẽ đi tiếp thế nào?',
          'Ván 2: nếu Đen không ăn xe mà tiếp tục chờ, bên nào hết nước chờ trước?',
          'Xe 9 bình 8 rồi Xe 8 tiến 1 mất một nước so với Xe 9 tiến 1. Khi nào cái giá ấy đáng trả, khi nào không?',
          'Vì sao một vị trí “tốt hơn một chút” lại khó giải thích hơn chuyện hơn quân?',
        ],
        goals: [
          'Biết tác dụng của song hoành xe: bình vào lộ 6 đánh quải giác mã, hoặc tranh lộ với xe đối phương.',
          'Trước một nước đuổi quân, biết hỏi: quân đuổi mình sẽ đứng ở đâu, và chỗ đó có xấu đi không?',
          'Khi chọn cách ra xe trong cờ tán thủ, xét cánh nào của mình đang trống trước khi xét tốc độ.',
        ],
        mcq: [
          { q: 'Ở thế song hoành xe, Đỏ tranh chiếm yếu đạo theo cách nào?', a: ['Luôn bình cả hai xe vào lộ 6', 'Chờ xem Đen đi gì rồi mới chọn nước phù hợp', 'Luôn đưa xe lên hàng tốt'], ok: 1 },
          { q: 'Ván 1: mục đích thật của Xe 6 tiến 5 là gì?', a: ['Dụ pháo Đen lên hàng tốt, nơi nó đứng kém hơn', 'Ăn tốt 3', 'Đổi xe'], ok: 0, why: 'Vị trí pháo ở trên không bằng ở dưới; về sau con mã ở góc mất quân giữ.' },
          { q: 'Ván 1: vì sao Binh 7 tiến 1 buộc Đen phải đổi xe?', a: ['Vì binh chiếu tướng', 'Vì binh bắt mã', 'Vì binh lên thì xe Đỏ bắt xe Đen; không đổi thì binh qua sông không mất gì'], ok: 2 },
          { q: 'Ván 2: nước nào được gọi là nước quyết định?', a: ['Tượng 3 tiến 5', 'Pháo 2 tiến 4', 'Xe 1 bình 6'], ok: 1, why: 'Pháo vừa đánh tốt vừa doạ bình sang ép mã, nhòm tượng; sau đó vớt liền hai tốt.' },
          { q: 'Vì sao thiếu hai binh trong cờ tán thủ là rất nặng?', a: ['Vì binh là quân mạnh nhất', 'Vì thiếu binh thì không lên tượng được', 'Vì thế cờ ổn định, dễ đi đến tàn cuộc, nơi thiếu hai binh thường là chí mạng'], ok: 2 },
          { q: 'Xe 8 tiến 1 trong thế Phi tượng mất một nước. Đỏ được gì?', a: ['Đưa xe sang cánh phải đang trống, giữ cân bằng toàn cục', 'Bắt được mã Đen', 'Mở đường cho pháo lộ 8'], ok: 0 },
          { q: 'Giảng viên khuyên người mới học thế nào về kiểu Xe 9 bình 8 rồi Xe 8 tiến 1?', a: ['Nên dùng thường xuyên', 'Không khuyến khích, vì người mới khó nắm lợi ích toàn cục', 'Chỉ dùng khi đi hậu'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
