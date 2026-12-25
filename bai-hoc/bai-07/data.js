// Dữ liệu bài 7: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Tiên nhân chỉ lộ đối Tốt để pháo (0:18).
  const BASE = [
    [2, 6, 2, 5, 'Tiên nhân chỉ lộ: tiến một binh để thăm dò, sau đó mới quyết định công hay đi vững.'],
    [1, 2, 2, 2, 'Tốt để pháo: một cách đáp rất có chủ đích. Nước sau Đen rõ ràng muốn Tốt 3 tiến 1.'],
  ];
  // Pháo 8 bình 5 đối trung pháo, Đỏ mặc kệ lộ 7 (3:27–5:16).
  const P8 = BASE.concat([
    [1, 7, 4, 7, 'Pháo 8 bình 5. Về bản chất nước này cũng nhằm giải quyết phản công ở lộ 3 của Đen.'],
    [7, 2, 4, 2, 'Nhưng Đen có thể dựng trung pháo đáp lại.'],
    [7, 9, 6, 7, 'Mã 8 tiến 7 thì tránh được Tốt 3 tiến 1. Mã 2 tiến 3 là yêu cầu Đen phải tiến tốt.'],
    [7, 0, 6, 2, 'Đen ra mã.'],
    [8, 9, 7, 9, 'Đỏ ra xe, chỉ chờ Đen xông lên.'],
    [2, 3, 2, 4, 'Không xông lên thì đi Tốt để pháo để làm gì?'],
    [1, 9, 0, 7, 'Đỏ mặc kệ, ra mã biên.'],
    [2, 4, 2, 5, 'Tốt ăn binh, qua sông.'],
    [0, 9, 1, 9, 'Thành định thức. Đỏ ra hai trực xe. Nước này không thể xem thường: nước sau là Xe 8 tiến 8 ép mã.'],
    [1, 0, 0, 2, 'Đen ra mã biên (cũng có Xe 9 tiến 1). Xe Đen ra chậm vì đã tốn ba nước cho một pháo và hai nước tốt.'],
    [7, 7, 7, 3, 'Một công đôi việc: nhường đường cho Xe 2 tiến 4 bắt tốt, và doạ pháo đánh tốt đầu.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7, gỡ ngòi cho tốt đầu.'],
    [7, 9, 7, 5, 'Xe chiếm tuần hà, bắt con tốt đã qua sông.'],
  ]);
  // Pháo 2 bình 5, Đỏ không đối phó (7:10–9:33).
  const MAIN = BASE.concat([
    [7, 7, 4, 7, 'Pháo 2 bình 5: biến nổi tiếng nhất và phức tạp nhất của khai cuộc này.'],
    [2, 0, 4, 2, 'Nước Đen đi nhiều nhất: lên tượng, thành thế pháo giăng.'],
    [7, 9, 6, 7, 'Không đối phó: Đỏ cứ đi cờ của mình, triển khai cánh phải.'],
    [2, 3, 2, 4, 'Người ta đã cho cơ hội, mình lại đã đi Tốt để pháo, lúc này không tiến thì có vẻ yếu thế.'],
    [8, 9, 7, 9, 'Đỏ tiếp tục không đối phó, ra xe.'],
    [2, 4, 2, 5, 'Tốt ăn binh.'],
    [1, 9, 0, 7, 'Mã 8 tiến 9, rất phổ biến mấy chục năm gần đây. Cũng có Tượng 7 tiến 9.'],
    [8, 0, 8, 1, 'Biến chính thống của Đen: đưa xe ra bằng đường ngang.'],
    [0, 9, 1, 9, 'Đỏ ra nốt xe trái.'],
    [8, 1, 3, 1, 'Xe Đen chiếm lộ 4.'],
    [7, 9, 7, 5, 'Xe 2 tiến 4 bắt tốt. Tiêu điểm tranh đoạt của hai bên nằm ở con tốt 3 này.'],
  ]);
  // Tốt chạy xuống (11:00–11:55).
  const RUN = [
    [2, 5, 2, 6, 'Dứt khoát tiến thẳng xuống. Nước này không tốt, vì nó kéo theo vấn đề.'],
    [1, 7, 1, 5, 'Lại là một nước tiên: pháo đi khỏi thì mã biên hết bị cản chân và bắt tốt.'],
    [2, 6, 2, 7, 'Tốt không thể biếu không, đành chạy tiếp.'],
    [0, 7, 2, 6, 'Mã 9 tiến 7, rất sắc bén. Đen đi hai nước hạ tốt, đổi lấy cho Đỏ một nước mã và một nước pháo.'],
    [3, 0, 4, 1, 'Ví dụ Đen cần củng cố trung lộ.'],
    [2, 6, 1, 4, 'Mã 7 tiến 8. Mã sắp bắt pháo giăng; còn có Pháo 8 bình 9 đánh xe và Pháo 8 bình 3. Đen khó đối phó.'],
  ];
  // Tốt 3 bình 4 (12:33–13:52).
  const SIDE = [
    [2, 5, 2, 6, 'Tốt tiến xuống.'],
    [1, 7, 1, 5, 'Pháo 8 tiến 2, mở chân mã để bắt tốt.'],
    [2, 6, 3, 6, 'Đen hiểu ra không thể để mã nhảy ra, nên bình tốt. Tốt hơn tiến tiếp một chút.'],
    [4, 7, 4, 3, 'Đỏ đánh thẳng tốt đầu.'],
    [3, 0, 4, 1, 'Đen bổ sĩ.'],
    [1, 5, 6, 5, 'Pháo 8 bình 3, doạ sát. Vì đang giữ pháo giăng, Đen không thể nhảy mã: nhảy là mất quân.'],
    [6, 0, 8, 2, 'Chỉ có thể bay tượng. Hình trận đã tan rã.'],
    [6, 5, 4, 5, 'Pháo 3 bình 5, đánh tượng.'],
    [8, 2, 6, 0, 'Đen chỉ có thể nghe lệnh, lại lùi. Coi như cho Đỏ bày không một trung pháo.'],
    [4, 3, 8, 3, 'Đỏ không khoan nhượng, đánh tiếp tốt biên. Nước sau doạ xuống đáy sát cờ: thế thiên địa pháo.'],
    [7, 0, 8, 2, 'Đen phải nhảy mã để cản.'],
    [4, 5, 0, 5, 'Pháo 5 bình 9 đánh xe. Đen không thể Pháo 3 bình 1 đỡ, vì xe Đỏ sẽ ăn mất pháo còn lại.'],
    [1, 0, 0, 2, 'Chỉ có thể nhảy mã ra che.'],
    [8, 3, 0, 3, 'Pháo ăn tốt, đánh xe. Chiến thuật này rất hữu hiệu.'],
    [0, 0, 3, 0, 'Xe đi đâu thì con mã cũng bị ăn không.'],
    [0, 5, 0, 2, 'Đỏ được quân.'],
  ];
  // Xe 4 tiến 4 đổi xe (14:07–14:58).
  const SWAP = [
    [3, 1, 3, 5, 'Xe 4 tiến 4 mời đổi xe. Nếu Đỏ đổi, tốt ăn lại, không có vấn đề gì. Trông thoải mái hơn nhiều.'],
    [1, 7, 1, 5, 'Pháo 8 tiến 2, một trong những thủ đoạn tinh hoa của khai cuộc này. Pháo đánh xe qua ngòi là con tốt.'],
    [3, 5, 7, 5, 'Tốt ăn pháo thì mất xe; xe lùi thì nước Xe 4 tiến 4 thành hỏng. Đen phải cứng rắn ăn xe.'],
    [1, 5, 7, 5, 'Pháo ăn lại, và đang đánh mã.'],
    [7, 0, 6, 2, 'Mã lên, tiện giữ tốt đầu.'],
    [6, 6, 6, 5, 'Binh 3 tiến 1. Binh thành ngòi, pháo vẫn đánh con tốt 3: tốt này rốt cuộc không giữ được.'],
  ];
  // Xe 4 tiến 2 (15:13–15:59).
  const SOLID = [
    [3, 1, 3, 3, 'Nước của các cao thủ: không đổi xe, xe lên hàng tốt giữ tốt đầu. Rất quan trọng với toàn bộ cấu trúc.'],
    [7, 5, 2, 5, 'Đỏ ăn tốt.'],
    [1, 0, 3, 1, 'Mã 2 tiến 4. Sau này lúc nào cũng có các nước tiên như Mã 4 tiến 3.'],
  ];

  const art = {
    fogwarning: { file: 'tranh/fogwarning.jpg', w: 1280, h: 801, title: 'Báo hiệu sương mù', by: 'Winslow Homer, 1885',
      comp: 'Người đánh cá ngừng tay chèo, ngoái đầu nhìn dải sương và con tàu ở chân trời. Con thuyền chưa ngả hẳn về hướng nào.',
      chess: 'Tiên nhân chỉ lộ là nước thăm dò. Đen đáp Tốt để pháo, và Đỏ phải chọn: đối phó với Tốt 3 tiến 1, hay mặc kệ.',
      ov: [{ t: 'ring', at: [39, 22], r: 5 }, { t: 'arrow', a: [44, 22], b: [76, 32] }, { t: 'ring', at: [80, 33], r: 3.5 }] },
    wanderer: { file: 'tranh/wanderer.jpg', w: 1280, h: 1639, title: 'Kẻ lữ hành trên biển sương mù', by: 'Caspar David Friedrich, khoảng 1818', tall: true,
      comp: 'Một người đứng một mình trên mỏm đá nhô ra, quay lưng lại. Phía trước chỉ có biển mây; không ai đứng cạnh.',
      chess: 'Con tốt 3 của Đen đã qua sông trong khi hai mã và xe lộ 1 còn ở nhà. Nó là trọng điểm của Đen, và cũng là mục tiêu của xe Đỏ.',
      ov: [{ t: 'ring', at: [50, 49], r: 15 }, { t: 'poly', pts: [[22, 72], [50, 62], [74, 74], [98, 88], [2, 92]] }] },
    conjurer: { file: 'tranh/conjurer.jpg', w: 1280, h: 1064, title: 'Người làm trò ảo thuật', by: 'Hieronymus Bosch (xưởng), khoảng 1502',
      comp: 'Người xem cúi xuống nhìn hạt ngọc trên tay ảo thuật gia. Kẻ đứng ngay sau lưng đang móc túi ông ta.',
      chess: 'Người mới học chỉ thấy: đổi xe là giữ được tốt. Cao thủ thấy sau Pháo 8 tiến 2 vài nước, con tốt ấy vẫn mất.',
      ov: [{ t: 'ring', at: [72.5, 41], r: 3 }, { t: 'arrow', a: [40, 41], b: [68, 41] }, { t: 'ring', at: [12, 54], r: 5, warn: true }] },
    tribute_money: { file: 'tranh/tribute_money.jpg', w: 1280, h: 591, title: 'Nộp thuế', by: 'Masaccio, khoảng 1425',
      comp: 'Nhóm người đứng quây chặt quanh nhân vật giữa tranh. Ở mép phải, một đồng tiền được trao cho người thu thuế, và chuyện dừng ở đó.',
      chess: 'Xe 4 tiến 2: Đen nộp con tốt 3 cho xe Đỏ, đổi lại giữ được tốt đầu và củng cố hình trận. Một cuộc trao đổi bình thường, không bên nào thiệt.',
      ov: [{ t: 'poly', pts: [[17, 37], [65, 37], [65, 93], [17, 93]] }, { t: 'ring', at: [83, 65], r: 5, warn: true }, { t: 'ring', at: [4, 65], r: 4 }] },
  };

  g.LESSON = {
    no: 7,
    title: 'Trực xe trong Tiên nhân chỉ lộ',
    lede: 'Khi Đỏ mặc kệ cho tốt 3 của Đen qua sông, hai trực xe là công cụ để lấy nhanh đánh chậm và bắt lại con tốt ấy.',
    source: 'Bài 7 – Trực xe trong Tiên nhân chỉ lộ',
    art,
    sections: [
      { nav: 'Hai luồng tư duy', title: 'Đối phó hay mặc kệ',
        board: { type: 'chips', art: 'fogwarning', items: [
          { name: 'Tượng 3 tiến 5', moves: BASE.concat([[6, 9, 4, 7]]), ov: [ring(4, 7), arrow([2, 3], [2, 4.4], true)],
            say: '<em>Đối phó.</em> Cách giới nghiệp dư hay đi: lên tượng thì Tốt 3 tiến 1 không xông lên được nữa. Tượng 7 tiến 5 cũng cùng tư duy.' },
          { name: 'Mã 8 tiến 9', moves: BASE.concat([[1, 9, 0, 7]]), ov: [ring(0, 7)],
            say: '<em>Đối phó.</em> Ra mã biên trước, cách đi dần phổ biến những năm gần đây.' },
          { name: 'Pháo 8 bình 5', moves: BASE.concat([[1, 7, 4, 7], [6, 0, 4, 2], [1, 9, 2, 7]]), ov: [arrow([4, 7], [4, 3.6]), ring(2, 7)],
            say: '<em>Đối phó.</em> Đen dù lên tượng nào cũng phải lo tốt đầu trước. Đỏ kịp Mã 8 tiến 7, và Đen không còn nước tiên Tốt 3 tiến 1.' },
          { name: 'Mã 2 tiến 3', moves: BASE.concat([[7, 9, 6, 7], [2, 3, 2, 4], [7, 7, 8, 7], [2, 4, 2, 5], [1, 9, 0, 7]]), ov: [ring(2, 5, true), ring(6, 7), ring(0, 7), ring(8, 7)],
            say: '<em>Mặc kệ.</em> Cứ chờ Đen xông lên, thậm chí ép Đen xông lên. Đen ăn binh thì Đỏ nhảy mã, nước sau Xe 1 bình 2, triển khai rất nhanh. Đen đã đi hai nước tốt, một nước pháo nên thiệt về hiệu suất ra quân.' },
          { name: 'Mã 8 tiến 7', moves: BASE.concat([[1, 9, 2, 7], [2, 3, 2, 4], [2, 7, 3, 5], [2, 4, 2, 5], [3, 5, 4, 3]]), ov: [ring(4, 3), ring(2, 5, true)],
            say: '<em>Mặc kệ, cứng rắn hơn.</em> Nước này càng khiêu khích. Đen xông tốt, Đỏ nhảy mã lên ăn tốt đầu. Vô cùng cấp tiến, và rất phức tạp.' },
        ] },
        body: [
          ['p', 'Tiên nhân chỉ lộ đối Tốt để pháo là một khai cuộc rất tiêu biểu. Trước thách thức Tốt 3 tiến 1, Đỏ đại khái có hai phương án: tìm cách đối phó với nước ấy, hoặc mặc kệ.'],
          ['hint', 'Bấm từng nước thứ hai của Đỏ để xem thế cờ.'],
          ['chips'],
          ['say'],
          ['key', 'Mặc kệ là loại khai cuộc quyết liệt. Đỏ phải nắm lấy ưu thế ra quân nhanh; còn Đen nếu củng cố được ưu thế ở lộ 3 thì cũng không tệ.'],
          ['p', 'Bài này liệt kê các biến thường gặp trong thực chiến để trả lời một câu: quân xe phát huy tác dụng thế nào.'],
          ['src', 'Video 0:13–3:18.'],
          ['artslot'],
        ] },

      { nav: 'Pháo 8 bình 5', title: 'Pháo 8 bình 5: hai trực xe ra trước',
        board: { type: 'line', moves: P8, startCap: 'Thế xuất phát. Hai nước đầu là Tiên nhân chỉ lộ đối Tốt để pháo.',
          stages: [
            { from: 1, ov: [ring(2, 5)] },
            { from: 2, ov: [arrow([2, 3], [2, 4.4], true)] },
            { from: 3, ov: [arrow([4, 7], [4, 3.6])] },
            { from: 5, ov: [ring(6, 7)] },
            { from: 8, ov: [ring(2, 4, true)] },
            { from: 10, ov: [ring(2, 5, true)] },
            { from: 11, ov: [arrow([1, 9], [1, 1.6]), ring(7, 9), ring(1, 9)] },
            { from: 13, ov: [arrow([7, 3], [4.6, 3]), ring(7, 3)] },
            { from: 15, ov: [arrow([7, 5], [2.6, 5]), ring(2, 5, true), { t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }] },
          ] },
        body: [
          ['p', 'Ở nước thứ ba lại là cuộc va chạm của hai luồng tư duy. Mã 8 tiến 7 để tránh Tốt 3 tiến 1; Mã 2 tiến 3 để yêu cầu Đen phải đi nước đó.'],
          ['moves'],
          ['dev'],
          ['key', 'Xe Đen ra chậm cũng có lý do: lộ 3 đã tốn một nước pháo và hai nước tốt. Đây là chuyện có được, có mất.'],
          ['p', 'Ở nước thứ 8 Đỏ còn một cách khác là bổ sĩ rồi Xe 8 tiến 5 qua sông, trận chiến nổ ra ngay. Phần sau xem cả hai.'],
          ['src', 'Video 3:24–5:32.'],
        ] },

      { nav: 'Ba việc của xe', title: 'Trực xe làm được ba việc',
        board: { type: 'chips', items: [
          { name: 'Ép mã', moves: P8.slice(0, 11), ov: [arrow([1, 9], [1, 1.6]), ring(1, 0, true)],
            say: '<em>Thứ nhất.</em> Sau Xe 9 bình 8 có thể Xe 8 tiến 8 để ép mã. Nước này rất thường gặp.' },
          { name: 'Bắt tốt: Đen ăn pháo', moves: P8.concat([[8, 0, 7, 0], [7, 5, 2, 5], [7, 0, 7, 3], [2, 5, 2, 2]]), ov: [ring(2, 2), ring(7, 3)],
            say: '<em>Thứ hai: Xe 2 tiến 4 bắt tốt.</em> Đen Xe 9 bình 8, Đỏ ăn tốt. Đen đơn giản ăn pháo, Đỏ ăn lại pháo. Biến này tương đối vững, cả hai bên đều chấp nhận được.' },
          { name: 'Bắt tốt: Đen ăn tượng', moves: P8.concat([[8, 0, 7, 0], [7, 5, 2, 5], [2, 2, 2, 9], [1, 9, 2, 9], [7, 0, 7, 3]]), ov: [ring(2, 9, true), ring(7, 3)],
            say: '<em>Cũng sau Xe 2 tiến 4.</em> Đen ăn không một tượng trước rồi mới đổi. Đen cũng khả thi, nhưng quyết liệt hơn: dù sao cũng đã ăn mất một tượng của người ta.' },
          { name: 'Qua sông', moves: P8.slice(0, 14).concat([[3, 9, 4, 8], [8, 0, 7, 0], [1, 9, 1, 4]]), ov: [arrow([1, 9], [1, 4.6]), ring(1, 4), { t: 'band', x0: 0, x1: 2, y0: 0, y1: 4, warn: true }],
            say: '<em>Thứ ba: Xe 8 tiến 5.</em> Đỏ bổ sĩ, Đen Xe 9 bình 8, xe trái của Đỏ qua sông. Qua đó hoàn thành việc điều quân, gây áp lực lên cánh trái của Đen.' },
        ] },
        body: [
          ['p', 'Qua ví dụ vừa rồi, có thể liệt kê trực xe của Đỏ đại khái phát huy những tác dụng gì.'],
          ['chips'],
          ['say'],
          ['key', 'Toàn bộ cục diện là một cuộc đấu lấy nhanh đánh chậm: Đỏ hy sinh lợi ích ở lộ 7 để đổi lấy việc ra quân nhanh.'],
          ['p', 'Việc thứ hai, Xe 2 tiến 4 bắt tốt, đáng để lĩnh hội kỹ. Phần còn lại của bài xoay quanh nó.'],
          ['src', 'Video 5:17–6:59. Đoạn 5:29–6:12 hình nhận dạng bị nhiễu; hai biến sau Xe 2 tiến 4 dựng lại theo lời giảng và vị trí quân.'],
        ] },

      { nav: 'Pháo 2 bình 5', title: 'Pháo 2 bình 5: Đen đi ngược sách vở',
        board: { type: 'line', moves: MAIN, startCap: 'Thế xuất phát. Sau hai nước đầu, Đỏ vào pháo đầu bằng pháo phải.',
          stages: [
            { from: 3, ov: [arrow([4, 7], [4, 3.6])] },
            { from: 4, ov: [{ t: 'line', a: [2, 2], b: [7, 2] }, ring(2, 2), ring(7, 2)] },
            { from: 6, ov: [ring(2, 4, true)] },
            { from: 8, ov: [ring(2, 5, true)], art: 'wanderer' },
            { from: 12, ov: [ring(2, 5, true), ring(3, 1)] },
            { from: 13, ov: [arrow([7, 5], [2.6, 5]), ring(2, 5, true), { t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }] },
          ] },
        body: [
          ['p', 'Sau Tượng 3 tiến 5, Đỏ vẫn chỉ có hai luồng tư duy. Đối phó thì có Mã 8 tiến 9, Sĩ 6 tiến 5, gần đây thêm Tượng 7 tiến 9 để sau này nhảy mã góc thay cho mã biên; cũng có cách đánh ngay tốt đầu rồi lên tượng. Không đối phó thì ít biến hơn: cứ triển khai cánh phải.'],
          ['moves'],
          ['dev'],
          ['p', 'Đỏ đã xuất động song xe, song mã, song pháo, hai cánh cân bằng. Đen thì có vẻ đi ngược thông lệ: một xe đã chiếm yếu đạo, nhưng hai mã và xe lộ 1 chưa ra; chỉ lên một tượng thành pháo giăng, và đi nhiều nhất là con tốt 3.'],
          ['key', 'Đây không phải khai cuộc ra quân kiểu sách giáo khoa. Học khai cuộc bắt đầu từ biến bài bản, hợp nguyên lý; nhưng dần dần cũng phải tìm hiểu những biến phi chính thống.'],
          ['p', 'Với Đen, lộ 3 là trọng điểm. Vậy con tốt 3 quan trọng thế thì chắc không thể cho không? Ba phần sau thử ba cách giữ.'],
          ['src', 'Video 7:07–10:56.'],
          ['artslot'],
        ] },

      { nav: 'Tốt chạy', title: 'Cách 1: tốt chạy xuống',
        board: { type: 'line', pre: MAIN, moves: RUN, startCap: 'Xe Đỏ đang bắt tốt 3. Đen thử cho tốt chạy.',
          stages: [
            { from: 1, ov: [ring(2, 6, true)] },
            { from: 2, ov: [arrow([0, 7], [1.6, 6.2]), ring(2, 6, true), ring(1, 5)] },
            { from: 3, ov: [ring(2, 7, true)] },
            { from: 4, ov: [ring(2, 6), ring(1, 5)] },
            { from: 6, ov: [arrow([1, 4], [1.8, 2.5], true), ring(2, 2, true), arrow([1, 5], [0.3, 5]), ring(0, 0, true)] },
          ] },
        body: [
          ['p', 'Nước tiến tốt này có tốt không? Hãy tự ngẫm trước khi bấm, để luyện độ nhạy với khai cuộc.'],
          ['moves'],
          ['p', 'Toàn bộ hàng phòng thủ của Đen dựa vào pháo giăng. Mã Đỏ lên là nhắm ngay vào đó; mất pháo giăng thì có thể không giữ nổi.'],
          ['key', 'Tốt chạy thì Đỏ được liền hai nước tiên: Pháo 8 tiến 2 và Mã 9 tiến 7. Áp lực lên Đen rất lớn.'],
          ['src', 'Video 11:00–12:27.'],
        ] },

      { nav: 'Tốt bình 4', title: 'Cách 1, sửa lại: Tốt 3 bình 4',
        board: { type: 'line', pre: MAIN, moves: SIDE, startCap: 'Xe Đỏ đang bắt tốt 3. Lần này Đen sẽ bình tốt để mã Đỏ không nhảy ra được.',
          stages: [
            { from: 2, ov: [arrow([0, 7], [1.6, 6.2]), ring(2, 6, true)] },
            { from: 3, ov: [ring(3, 6)] },
            { from: 4, ov: [arrow([4, 7], [4, 3.6]), ring(4, 3)] },
            { from: 6, ov: [ring(6, 5), arrow([6, 5], [6, 0.6], true)] },
            { from: 7, ov: [ring(8, 2, true)] },
            { from: 8, ov: [ring(4, 5), ring(4, 3), ring(4, 2, true)] },
            { from: 10, ov: [arrow([8, 3], [8, 0.4], true), ring(4, 5)] },
            { from: 11, ov: [ring(8, 2)] },
            { from: 12, ov: [arrow([0, 5], [0, 0.6], true), ring(0, 0, true)] },
            { from: 13, ov: [ring(0, 2, true)] },
            { from: 14, ov: [ring(0, 3), ring(0, 5), ring(0, 2, true), ring(0, 0, true)] },
            { from: 16, ov: [ring(0, 2)] },
          ] },
        body: [
          ['moves'],
          ['key', 'Tốt không thể chạy. Chạy là cho Đỏ rất nhiều nước tiên.'],
          ['p', 'Hai pháo Đỏ lần lượt đánh tốt đầu, đánh tượng, đánh tốt biên, đánh xe; nước nào Đen cũng phải đáp. Đến cuối, xe đi đâu thì mã cũng mất.'],
          ['src', 'Video 12:27–14:02.'],
        ] },

      { nav: 'Đổi xe', title: 'Cách 2: Xe 4 tiến 4 và cạm bẫy Pháo 8 tiến 2',
        board: { type: 'line', pre: MAIN, moves: SWAP, startCap: 'Xe Đỏ đang bắt tốt 3. Đen thử đưa xe lên giữ tốt và mời đổi xe.',
          stages: [
            { from: 1, ov: [ring(3, 5), ring(7, 5), { t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }] },
            { from: 2, ov: [arrow([1, 5], [3, 5], true), ring(1, 5), ring(3, 5, true)], art: 'conjurer' },
            { from: 4, ov: [arrow([7, 5], [7, 0.6], true), ring(7, 0, true)] },
            { from: 5, ov: [ring(7, 5)] },
            { from: 6, ov: [arrow([7, 5], [2.6, 5], true), ring(6, 5), ring(2, 5, true)] },
          ] },
        body: [
          ['p', 'Đổi xe trông dễ chịu hơn hẳn. Vậy mà trong các giải đấu, Xe 4 tiến 4 gần như không xuất hiện.'],
          ['moves'],
          ['key', 'Người mới học chỉ thấy: tôi đổi xe, tôi giữ được tốt. Cao thủ thấy sau Pháo 8 tiến 2 vài nước, con tốt vẫn không giữ được.'],
          ['p', 'Con tốt 3 rõ ràng rất quan trọng, vậy mà khi bị bắt lại phải coi như không thấy. Trong đó có rất nhiều bài bản và cạm bẫy, và Pháo 8 tiến 2 là một cạm bẫy như vậy.'],
          ['src', 'Video 14:02–15:43.'],
          ['artslot'],
        ] },

      { nav: 'Bỏ tốt', title: 'Cách của cao thủ: bỏ tốt, giữ hình',
        board: { type: 'line', pre: MAIN, moves: SOLID, startCap: 'Xe Đỏ đang bắt tốt 3. Tốt đã không giữ được thì dứt khoát đừng đổi xe.',
          stages: [
            { from: 1, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(3, 3), ring(4, 3)] },
            { from: 2, ov: [ring(2, 5)], art: 'tribute_money' },
            { from: 3, ov: [ring(3, 1), ring(3, 3), arrow([3, 1], [2.2, 2.6])] },
          ] },
        body: [
          ['moves'],
          ['key', 'Tư tưởng cốt lõi của thế trận Đen: bỏ con tốt này, rồi củng cố lại hình trận của mình.'],
          ['p', 'Lộ 3 là để phản công mà lại bị ăn tốt dễ dàng, vậy Đen có thiệt không? Không hẳn. Đây là một cuộc trao đổi bình thường: Đỏ ăn lại được tốt, giải toả áp lực lộ 7 và giữ tiên thủ; Đen cũng không thiệt gì. Thế trận vững, Đỏ muốn mở rộng ưu thế không hề dễ.'],
          ['h', 'Vì sao luôn là trực xe'],
          ['p', 'Khi Đỏ chọn không đối phó với Tốt 3 tiến 1, đa số trường hợp Đỏ đều ra trực xe. Đạo lý rất đơn giản: tôi để tốt anh qua sông, nhưng tương lai vẫn phải tiêu diệt nó. Cách hiệu quả và tiện nhất là ra trực xe rồi chiếm tuần hà để bắt.'],
          ['list', [
            '<b>Pháo 2 bình 5:</b> Xe 2 tiến 4 bắt tốt, như vừa xem.',
            '<b>Pháo 8 bình 5:</b> sau khi ra quân, Đỏ vẫn có Xe 2 tiến 4 để thu hồi con tốt.',
            '<b>Mã 2 tiến 3:</b> Đen tiến tốt, Đỏ ra quân, Xe 1 bình 2; Đen Mã 2 tiến 1, Đỏ vẫn là Xe 2 tiến 4.',
          ]],
          ['src', 'Video 15:04–18:18.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm',
        openq: [
          'Sau Mã 8 tiến 7, tốt xông, Mã 7 tiến 6 rồi mã ăn tốt đầu: biến “vô cùng cấp tiến” này tiếp diễn ra sao?',
          'Tượng 7 tiến 9 thay cho Mã 8 tiến 9: mã góc linh hoạt hơn mã biên ở điểm nào?',
          'Sau Xe 4 tiến 2, Xe ăn tốt, Mã 2 tiến 4: Đỏ làm gì để mở rộng tiên thủ trong một thế trận vững như vậy?',
          'Trong Tiên nhân chỉ lộ, khi nào Đỏ phải dùng đến hoành xe? (Chủ đề bài sau.)',
        ],
        goals: [
          'Phân biệt được hai luồng tư duy của Đỏ trước Tốt 3 tiến 1: đối phó và mặc kệ.',
          'Nhớ ba việc của trực xe: tiến 8 ép mã, tiến 4 tuần hà bắt tốt, tiến 5 qua sông.',
          'Hiểu vì sao Đen không cho tốt chạy, không đổi xe, mà bỏ tốt để giữ hình.',
        ],
        mcq: [
          { q: 'Tốt để pháo (Pháo 2 bình 3) chuẩn bị cho nước nào?', a: ['Tốt 3 tiến 1', 'Xe 1 bình 2', 'Mã 2 tiến 3'], ok: 0 },
          { q: 'Khi Đỏ “mặc kệ” cho tốt 3 qua sông, Đỏ đổi lại được gì?', a: ['Hơn một quân', 'Ra quân nhanh hơn: lấy nhanh đánh chậm', 'Một tốt đầu'], ok: 1 },
          { q: 'Sau Xe 9 bình 8 trong biến Pháo 8 bình 5, Đỏ doạ nước gì?', a: ['Xe 8 tiến 4', 'Pháo 5 tiến 4', 'Xe 8 tiến 8 ép mã'], ok: 2 },
          { q: 'Vì sao tốt 3 không nên chạy xuống khi bị xe bắt?', a: ['Vì tốt sẽ bị xe ăn ngay', 'Vì Đỏ được liền nhiều nước tiên: Pháo 8 tiến 2, Mã 9 tiến 7', 'Vì tốt cản đường xe Đen'], ok: 1 },
          { q: 'Sau Xe 4 tiến 4, nước nào của Đỏ khiến việc đổi xe thành hỏng?', a: ['Pháo 8 tiến 2', 'Xe 2 bình 6', 'Binh 3 tiến 1'], ok: 0, why: 'Pháo đánh xe qua ngòi là con tốt; tốt ăn pháo thì mất xe. Sau khi đổi, tốt 3 vẫn mất.' },
          { q: 'Xe 4 tiến 2 của Đen nhằm mục đích gì?', a: ['Giữ tốt 3', 'Bắt pháo Đỏ', 'Giữ tốt đầu, bỏ tốt 3 và củng cố hình trận'], ok: 2 },
          { q: 'Vì sao khi không đối phó với Tốt 3 tiến 1, Đỏ thường ra trực xe?', a: ['Vì trực xe ra nhanh hơn hoành xe một nước', 'Vì trực xe lên tuần hà là cách tiện nhất để bắt lại con tốt qua sông', 'Vì hoành xe bị pháo Đen cản'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
