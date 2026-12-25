// Dữ liệu bài 26: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Trung pháo quá hà xa đối Bình phong mã; Đen đi Tả mã bàn hà (1:24–1:43).
  const B = [
    [7, 7, 4, 7, 'Trung pháo.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [1, 0, 2, 2, 'Bình phong mã.'],
    [2, 6, 2, 5, 'Đỏ tiến binh 7.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7.'],
    [7, 9, 7, 3, 'Xe quá hà.'],
    [6, 2, 5, 4, 'Tả mã bàn hà: mã trái nhảy lên bờ sông, không bình pháo đổi xe.'],
  ];
  const M = [1, 9, 2, 7, 'Ra quân bình thường, hợp kỳ lý: cân bằng hai cánh, sau này xe trái phát huy tác dụng.'];
  // Tốt 7 tiến 1, Xe 2 thoái 1 và phương án đổi quân (5:56–9:20).
  const A = [
    M,
    [6, 4, 6, 5, 'Đòn phản kích của Tả mã bàn hà: tốt 7 xông lên.'],
    [7, 3, 7, 4, 'Xe lùi một bước bắt mã. Lúc này nước này thoả đáng hơn Xe 2 bình 4.'],
    [6, 5, 6, 6, 'Phương án thứ nhất: tốt ăn thẳng lên, mở cuộc đổi quân. Thủ pháp cực kỳ phổ biến.'],
    [7, 4, 5, 4, 'Đỏ vui vẻ nhận lời: xe ăn mã.'],
    [6, 6, 6, 7, 'Tốt ăn mã.'],
    [2, 7, 3, 5, 'Một nước tiên thủ: mã lên, Đỏ sắp bắt được con tốt 7.'],
    [6, 7, 6, 8, 'Mọi nước đi của Đen đã dồn vào con tốt này, nên phải ép tiếp xuống.'],
    [1, 7, 2, 7, 'Hướng dễ nắm bắt: pháo sang lộ 7, sắp Binh 7 tiến 1 đánh mã lộ 3.'],
    [2, 0, 4, 2, 'Đen phải bay tượng.'],
    [0, 9, 1, 9, 'Nước then chốt, bắt buộc phải đi: tranh tiên ra xe.'],
    [0, 0, 1, 0, 'Đen cũng ra xe.'],
    [5, 4, 7, 4, 'Xe quay sang khống chế nốt cặp xe pháo bên kia.'],
  ];
  const A8 = B.concat(A.slice(0, 8)); // tới lúc tốt Đen xuống hàng 8
  // Phi tượng đối tả trung pháo (17:49–18:22).
  const F = [
    [6, 9, 4, 7, 'Phi tượng.'],
    [7, 2, 4, 2, 'Đen vào tả trung pháo.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [7, 0, 6, 2, 'Đen nhảy mã.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [6, 6, 6, 5, 'Đỏ tiến binh 3.'],
    [1, 0, 2, 2, 'Đen ra mã.'],
    [1, 9, 2, 7, 'Đỏ ra mã.'],
    [7, 0, 7, 6, 'Giả sử Đen đưa xe xuống phong toả ngay.'],
    [6, 7, 5, 5, 'Mã 3 tiến 4: một hình thức của mã bàn hà. Mục đích cũng rõ: Binh 3 tiến 1 để phản kích.'],
  ];

  const art = {
    whistlejacket: { file: 'tranh/whistlejacket.jpg', w: 1280, h: 1535, tall: true, title: 'Whistlejacket', by: 'George Stubbs, khoảng 1762',
      comp: 'Một con ngựa chồm lên giữa nền trống trơn. Không cảnh, không người cưỡi: cả bức tranh chỉ có nó.',
      chess: 'Mã 7 tiến 6: con mã rời đội hình, một mình nhảy lên bờ sông và thành nhân vật chính của cả khai cuộc.',
      ov: [{ t: 'ring', at: [48, 58], r: 42 }] },
    liberty: { file: 'tranh/liberty.jpg', w: 1280, h: 1013, title: 'Nữ thần Tự do dẫn dắt nhân dân', by: 'Eugène Delacroix, 1830',
      comp: 'Bố cục tam giác, đỉnh là lá cờ giương cao. Cả đám đông bước qua chiến luỹ theo một người đi đầu.',
      chess: 'Tả mã bàn hà không cho Đỏ cầu ổn định: mã lên trước, tốt 7 theo sau, cuộc chiến nổ ra ngay từ khai cuộc.',
      ov: [{ t: 'poly', pts: [[4, 97], [50, 3], [97, 97]] }, { t: 'arrow', a: [52, 70], b: [51, 14] }] },
    hunters: { file: 'tranh/hunters.jpg', w: 1280, h: 911, title: 'Thợ săn trong tuyết', by: 'Pieter Bruegel Cha, 1565',
      comp: 'Nhóm thợ săn và đàn chó lầm lũi về làng. Đi cả một vòng, chiến lợi phẩm chỉ có một con cáo.',
      chess: 'Mã bàn hà nhảy mãi, cuối cùng chỉ đổi được một trung pháo. Đếm số nước đi hiệu quả, Đen thiệt rất nhiều.',
      ov: [{ t: 'ring', at: [31, 71], r: 11 }, { t: 'arrow', a: [36, 72], b: [66, 62] }] },
  };

  g.LESSON = {
    no: 26,
    title: 'Tả mã bàn hà: chiến thuật kinh điển của mọi thời đại',
    lede: 'Mã trái nhảy lên bờ sông rồi thí tốt 7 phản kích: không cho đối phương cầu ổn định.',
    source: 'Bài 26 – Tả mã bàn hà: Chiến thuật kinh điển của mọi thời đại',
    art,
    sections: [
      { nav: 'Mã 7 tiến 6', title: 'Mã nhảy lên bờ sông',
        board: { type: 'line', moves: B, startCap: 'Thế xuất phát. Trung pháo đối Bình phong mã, Đỏ sẽ đưa xe quá hà.',
          stages: [
            { from: 0, ov: [] },
            { from: 9, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(7, 3)] },
            { from: 10, ov: [ring(5, 4), arrow([6, 4], [6, 5.3]), ring(7, 3)], art: 'whistlejacket' },
          ] },
        body: [
          ['p', 'Cai mã tam chùy ở bài trước rất mạnh nhưng không dễ hình thành nên không thật nổi danh. Bài này nói về chiến thuật dùng mã nổi tiếng bậc nhất: <em>Tả mã bàn hà</em>.'],
          ['moves'],
          ['dev'],
          ['p', 'Gặp xe quá hà, các bài trước chủ yếu nói về Pháo 8 bình 9 đổi xe. Mã 7 tiến 6 cùng với nó là hai biến chủ đạo để đối phó quá hà xa, vị thế ngang nhau.'],
          ['key', 'Xét về độ nổi tiếng, Tả mã bàn hà mà đứng thứ hai thì không thế trận nào dám nhận thứ nhất. Dương Quan Lân đã vận dụng nó đến mức lô hoả thuần thanh và làm rạng danh biến này.'],
          ['p', 'Nó là cả một hệ thống tư duy: không cam chịu bị động, sẵn sàng đối công, chấp nhận phức tạp để tìm chiến thắng. Ngày nay nó vẫn được dùng ở mọi cấp độ, và các phương án đối phó của Đỏ cũng đã rất hoàn thiện.'],
          ['src', 'Thế cờ ở 1:24–2:18 trong video; phần mở đầu 0:00–1:24.'],
          ['artslot'],
        ] },

      { nav: 'Không cho chọn', title: 'Vì sao Đỏ khó nhượng bộ',
        board: { type: 'chips', art: 'liberty', items: [
          { name: 'So sánh: Pháo 8 bình 9', pre: B.slice(0, 9), moves: [
              [7, 2, 8, 2, 'Bình pháo đổi xe: cách đi hoàn toàn bình thường.'],
            ], ov: [ring(8, 2), arrow([7, 3], [6.3, 3]), arrow([7, 3], [7, 0.4])],
            say: '<em>Pháo 8 bình 9 cho Đỏ quyền lựa chọn.</em> Muốn tấn công mạnh thì Đỏ ép xe vào; muốn ổn định thì đổi xe. Công hay thủ là do Đỏ quyết.' },
          { name: 'Xe 2 thoái 2', pre: B, moves: [
              [7, 3, 7, 5, 'Đã Xe 2 tiến 6 rồi lại Xe 2 thoái 2: rõ ràng thiệt nước đi.'],
            ], ov: [arrow([7, 3], [7, 4.7], true), ring(7, 5)],
            say: '<em>Nhượng bộ thứ nhất.</em> Về kỳ lý, nước này khó được chấp nhận. Nó không bị phủ nhận hoàn toàn: mã Đen đã nhảy lên thì xe pháo Đen cũng bị kiềm chế, Đỏ bù lại được chút ít. Nhưng có bù nổi một nước tiên không thì khó nói chắc. Thực chiến hiếm người chủ động chọn, và thầy Triệu không khuyến khích.' },
          { name: 'Xe 2 bình 4', pre: B, moves: [
              [7, 3, 5, 3, 'Xe sang lộ 4 đè mã.'],
              [5, 4, 6, 6, 'Mã ăn thẳng binh 3.'],
            ], ov: [ring(6, 6, true), ring(5, 3)],
            say: '<em>Nhượng bộ thứ hai, cũng không khuyến khích.</em> Đỏ coi như tự chặn đường mình, không thu được gì, lại không kiềm chế được xe pháo của đối phương.' },
        ] },
        body: [
          ['p', 'Vì sao Mã 7 tiến 6 được coi là cách đi cấp tiến? Vì nó không cho Đỏ cơ hội cầu ổn định mà trực tiếp khơi mào một cuộc chiến nảy lửa.'],
          ['chips'],
          ['say'],
          ['p', 'Sau khi nhảy mã, mục đích đầu tiên của Đen là Tốt 7 tiến 1 phản kích. Đỏ hoặc đối phó, hoặc mặc kệ. Đối phó thì có phần tỏ ra yếu thế, không tự nhiên như chuyện “bạn bình pháo đổi xe, tôi cũng đổi”.'],
          ['key', 'Lúc Đen nhảy mã, Đỏ muốn nhượng bộ cũng không dễ. Đó chính là sức hấp dẫn của Tả mã bàn hà.'],
          ['src', 'Các biến ở 2:18–4:37 trong video.'],
          ['artslot'],
        ] },

      { nav: 'Tốt 7 tiến 1', title: 'Mã 8 tiến 7 và phương án đổi quân',
        board: { type: 'line', pre: B, moves: A, startCap: 'Đen vừa nhảy mã lên bờ sông. Đến lượt Đỏ.',
          stages: [
            { from: 1, ov: [ring(2, 7)] },
            { from: 2, ov: [ring(6, 5), ring(5, 4)] },
            { from: 3, ov: [arrow([7, 4], [5.4, 4], true), ring(5, 4, true)] },
            { from: 4, ov: [ring(6, 6)] },
            { from: 7, ov: [ring(3, 5), ring(6, 7, true)] },
            { from: 9, ov: [arrow([2, 7], [2, 2.6], true), ring(2, 2, true), arrow([2, 5], [2, 4.3])] },
            { from: 11, ov: [ring(1, 9), ring(1, 2, true)] },
            { from: 13, ov: [ring(7, 4), ring(1, 9), ring(7, 2, true), ring(1, 2, true), arrow([4, 7], [6.6, 7])] },
          ] },
        body: [
          ['p', 'Đã tiến binh 7 từ trước tức là Đỏ đã xác định một trận chiến ác liệt. Theo lẽ thường, nước nên đi là <em>Mã 8 tiến 7</em>.'],
          ['p', 'Kỳ lý là một chuyện, mâu thuẫn cục bộ cũng phải tính: Đỏ phải đánh giá xem đòn Tốt 7 tiến 1 có chống đỡ nổi không. Nhận định cơ bản: lúc này đòn ấy uy hiếp không quá lớn.'],
          ['moves'],
          ['hint', 'Nên nhớ: gặp Tả mã bàn hà, khi tốt 7 xông lên thì hoặc Xe 2 thoái 1, hoặc Xe 2 bình 4.'],
          ['p', 'Ở nước thứ 8, Đỏ cũng có thể thoái mã vào tâm thay vì ăn mã, nhưng chưa chắc muốn, vì Đen lại Mã 6 thoái 7.'],
          ['key', 'Trong cục diện Tả mã bàn hà, một khi con mã ấy bị đổi đi, hễ có cơ hội thì Đỏ nhất định phải kiềm chế cặp xe pháo của Đen, nhất là khi xe pháo cánh phải của Đen cũng đã bị kiềm chế.'],
          ['p', 'Sau Xe 4 bình 2, áp lực lên Đen cực lớn. Một: Đỏ bất cứ lúc nào cũng có Pháo 5 bình 2 bắt chết pháo. Hai: Đỏ thí Binh 7 tiến 1; pháo bị kiềm nên tốt 3 không ăn được, tượng phải bay lên thành tượng cao như bài trước, trung lộ trống, mã Đỏ ăn tốt đầu càng lợi hại.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (4:50–10:01).'],
        ] },

      { nav: 'Ngã rẽ', title: 'Hai ngã rẽ Đỏ không nên vội',
        board: { type: 'chips', items: [
          { name: 'Mã 6 tiến 5 ăn tốt', pre: A8, moves: [
              [3, 5, 4, 3, 'Ăn luôn tốt trung lộ. Đen không ăn lại được: thế pháo trống rất lợi hại.'],
              [6, 0, 4, 2, 'Đen chỉ có thể bay tượng 7.'],
            ], ov: [ring(4, 3), ring(4, 2)],
            say: '<em>Ăn tốt trung lộ cũng không tệ.</em> Đỏ vẫn chiếm ưu thế chiến lược, nhưng cách tấn công này không dễ khống chế. Thầy Triệu đề xuất Pháo 8 bình 7, hướng dễ nắm bắt hơn.' },
          { name: '…nếu bay tượng 3', pre: A8, moves: [
              [3, 5, 4, 3, 'Mã ăn tốt trung lộ.'],
              [2, 0, 4, 2, 'Đen bay nhầm tượng 3.'],
              [4, 3, 6, 2, 'Mã 5 tiến 3 doạ sát. Đỏ sẽ ăn không con xe.'],
            ], ov: [ring(6, 2), arrow([6, 2], [7, 0.3], true), ring(7, 0, true), ring(4, 0, true)],
            say: '<em>Vì sao phải là tượng 7.</em> Bay tượng 3 thì mã Đỏ nhảy vào doạ sát, Đen phải lo cho tướng và mất không con xe.' },
          { name: 'Kiềm chế quá sớm', pre: A8, moves: [
              [5, 4, 7, 4, 'Đỏ kiềm chế xe pháo ngay. Nước này không phải là không tốt.'],
              [0, 0, 0, 1, 'Nhưng Đen có Xe 1 tiến 1, sau này sang liên kết thành bá vương xe rồi bình pháo đổi quân.'],
              [3, 5, 4, 3, 'Ví dụ Đỏ ăn tốt trung lộ.'],
              [6, 0, 4, 2, 'Đen vẫn không ăn lại, bay tượng 7.'],
              [4, 3, 2, 2, 'Đỏ ăn được mã.'],
              [0, 1, 7, 1, 'Đen đã chuẩn bị thí quân: hai xe liên kết, quay lại bắt mã.'],
              [2, 2, 4, 3, 'Mã phải rút về.'],
              [6, 8, 5, 8, 'Tốt 7 bình 6 áp sát cửu cung.'],
              [0, 9, 0, 8, 'Đỏ nâng xe uy hiếp tốt.'],
              [7, 1, 5, 1, 'Xe sang giữ chắc lộ này, sau có thể đánh sĩ bất cứ lúc nào.'],
              [3, 9, 4, 8, 'Đỏ bổ sĩ.'],
              [7, 0, 6, 0, 'Đen lại có Xe 8 bình 7.'],
            ], ov: [ring(5, 8, true), ring(5, 1), ring(6, 0)],
            say: '<em>Vì sao phải đợi.</em> Thí mã, Đen đưa được xe cánh phải xuất trận rồi tốt áp vào cửu cung. Trong hệ thống Tả mã bàn hà, tốt đã ép tới đây thì áp lực lên Đỏ rất lớn. Đỏ hơn quân, Đen có phản kích, khó nói ai hơn. Đỏ vốn có thể vững vàng khống chế cuộc diện, đi thành thế này thì chưa chắc hài lòng.' },
        ] },
        body: [
          ['p', 'Trong phần trước, sau khi tốt Đen ép xuống, Đỏ đi Pháo 8 bình 7 rồi mới ra xe và kiềm chế. Có hai câu hỏi: sao không ăn luôn tốt trung lộ, và sao không kiềm chế xe pháo ngay?'],
          ['chips'],
          ['say'],
          ['key', 'Thứ tự đúng: Pháo 8 bình 7 buộc Đen bay tượng 3, Xe 9 bình 8 kiềm cặp xe pháo cánh phải, rồi mới Xe 4 bình 2 kiềm cặp còn lại. Bỏ sót, Đen có thể phản tiên bằng cách chìm pháo xuống đáy, phối hợp xe pháo tốt.'],
          ['src', 'Các biến ở 7:39–8:18 và 10:03–11:54 trong video.'],
        ] },

      { nav: 'Hai cách khác', title: 'Mã 6 tiến 7 và Mã 6 thoái 7',
        board: { type: 'chips', art: 'hunters', items: [
          { name: 'Mã 6 tiến 7', pre: B.concat(A.slice(0, 3)), moves: [
              [5, 4, 6, 6, 'Mã ăn binh: thủ đoạn khá phổ biến sau khi tốt 7 qua sông, nhưng lúc này không hợp lắm.'],
              [7, 4, 6, 4, 'Xe 2 bình 3 bắt tốt, rất thoải mái.'],
              [6, 0, 4, 2, 'Đen không muốn đổi pháo, bay tượng 7.'],
              [6, 4, 6, 5, 'Xe ăn tốt.'],
              [7, 0, 6, 0, 'Đen mời đổi xe.'],
              [6, 5, 6, 0, 'Đỏ nhận lời.'],
              [4, 2, 6, 0, 'Tượng ăn lại.'],
              [1, 7, 1, 6, 'Pháo 8 tiến 1 ép mã phải đổi; thoái về thì Đen cũng không muốn.'],
              [6, 6, 4, 7, 'Mã đổi trung pháo.'],
              [2, 9, 4, 7, 'Tượng ăn mã.'],
            ], ov: [ring(2, 7), ring(6, 7), ring(1, 6), ring(4, 7), ring(2, 5), ring(2, 2, true)],
            say: '<em>Đếm nước đi hiệu quả.</em> Đỏ đã ra song mã, pháo, bay một tượng, tiến binh 7. Đen chỉ có đúng một nước Mã 2 tiến 3. Con mã bàn hà vận dụng mãi, cuối cùng chỉ đổi được một trung pháo. Thiệt hại này vô cùng nghiêm trọng.' },
          { name: 'Mã 6 thoái 7, ăn binh', pre: B.concat(A.slice(0, 3)), moves: [
              [5, 4, 6, 2, 'Mã lùi về: cách đi bình thường, vốn là thủ đoạn phổ biến và hiệu quả khi gặp Xe 2 thoái 1.'],
              [7, 4, 6, 4, 'Nhưng Đen chưa bay trung tượng, nên Đỏ có Xe 2 bình 3, làm yếu sức phản kích ở lộ 7.'],
              [6, 5, 6, 6, 'Giữ tốt hay không? Cách một: ăn binh.'],
              [6, 4, 6, 6, 'Xe thuận thế ăn lại.'],
            ], ov: [ring(6, 6), ring(2, 7), ring(6, 7)],
            say: '<em>Ăn đi.</em> Về bố cục Đen rõ ràng thiệt: mới ra hai mã một xe. Đỏ đã có song mã, pháo, binh là bốn nước, cộng thêm con xe đi không biết bao nhiêu nước.' },
          { name: 'Mã 6 thoái 7, Pháo 8 thoái 1', pre: B.concat(A.slice(0, 3)), moves: [
              [5, 4, 6, 2, 'Mã 6 thoái 7.'],
              [7, 4, 6, 4, 'Xe 2 bình 3.'],
              [7, 2, 7, 1, 'Cách hai: lùi pháo, thí con tốt.'],
              [6, 6, 6, 5, 'Binh ăn tốt.'],
              [7, 1, 6, 1, 'Pháo bình sang đuổi xe.'],
              [6, 4, 1, 4, 'Xe 3 bình 8, tiếp tục mời đổi quân.'],
            ], ov: [ring(1, 4), ring(6, 5), ring(6, 1)],
            say: '<em>Thí tốt.</em> Cuộc đổi quân sau đó vẫn là Đỏ hơi ưu. Đòn phản kích Pháo 8 thoái 1 không hiệu quả lắm, Đen cũng không hài lòng.' },
        ] },
        body: [
          ['p', 'Sau Xe 2 thoái 1 bắt mã, ngoài việc đánh tốt xuống đổi quân, Đen còn hai phương án.'],
          ['chips'],
          ['say'],
          ['key', 'Tóm lại, sau Mã 8 tiến 7 ra quân bình thường của Đỏ, nước Tốt 7 tiến 1 không có hiệu quả phản kích thật sự mạnh. Đỏ không có gì đáng lo. Phản kích bằng Tốt 7 tiến 1 lúc này là quá sớm.'],
          ['src', 'Các biến ở 12:00–14:51 trong video.'],
          ['artslot'],
        ] },

      { nav: 'Tượng 3 tiến 5', title: 'Cách đi hiệu quả hơn của Đen, và lựa chọn của Đỏ',
        board: { type: 'chips', items: [
          { name: 'Ngũ cửu pháo', pre: B.concat([M, [2, 0, 4, 2, 'Bay tượng trước.']]), moves: [
              [1, 7, 0, 7, 'Pháo ra biên, ra quân bình thường.'],
            ], ov: [ring(0, 7), ring(4, 7), ring(4, 2)],
            say: '<em>Ngũ cửu pháo.</em> Hiện được cho là một trong những chiến thuật hiệu quả nhất để đối phó Tả mã bàn hà. Cách tấn công của nó sẽ được giới thiệu ở bài về Ngũ cửu pháo.' },
          { name: 'Pháo 8 tiến 1', pre: B.concat([M, [2, 0, 4, 2, 'Bay tượng trước.']]), moves: [
              [1, 7, 1, 6, 'Pháo lên một bước.'],
            ], ov: [ring(1, 6), ring(4, 2)],
            say: '<em>Pháo 8 tiến 1.</em> Biến xuất hiện tương đối sớm, rất thịnh hành vào thời của đại sư Dương Quan Lân.' },
          { name: 'Tuần hà pháo', pre: B.concat([M, [2, 0, 4, 2, 'Bay tượng trước.']]), moves: [
              [1, 7, 1, 5, 'Pháo 8 tiến 2.'],
            ], ov: [ring(1, 5), ring(4, 2)],
            say: '<em>Pháo 8 tiến 2.</em> Pháo lên tuần hà, cũng là một lựa chọn.' },
          { name: 'Xe 9 tiến 1', pre: B.concat([M, [2, 0, 4, 2, 'Bay tượng trước.']]), moves: [
              [0, 9, 0, 8, 'Nâng xe, ra xe bình thường.'],
            ], ov: [ring(0, 8), ring(4, 2)],
            say: '<em>Xe 9 tiến 1.</em> Ra hoành xe.' },
          { name: 'Binh 5 tiến 1', pre: B.concat([M, [2, 0, 4, 2, 'Bay tượng trước.']]), moves: [
              [4, 6, 4, 5, 'Tấn công thẳng vào trung lộ.'],
            ], ov: [ring(4, 5), arrow([4, 5], [4, 3.4]), ring(4, 2)],
            say: '<em>Binh 5 tiến 1.</em> Đánh thẳng trung lộ, quyết chiến một phen. Ngoài ra còn Xe 2 thoái 2, Xe 2 bình 4 là những cách đi nhượng bộ. Lựa chọn của Đỏ ở đây vô cùng nhiều.' },
          { name: 'Đen: Xe 1 tiến 1', pre: B.concat([M]), moves: [
              [0, 0, 0, 1, 'Không bay tượng mà nâng xe.'],
            ], ov: [ring(0, 1), arrow([0, 1], [3.6, 1])],
            say: '<em>Xe 1 tiến 1.</em> Biến vô cùng cấp tiến và phức tạp, rất thịnh hành vài năm gần đây, được xem là phản kích hiệu quả hơn cả Tượng 3 tiến 5. Đây là một trong những biến chủ đạo nhất hiện nay.' },
        ] },
        body: [
          ['p', 'Thông thường Đen có hai cách hiệu quả hơn Tốt 7 tiến 1. Cách thứ nhất là <em>Tượng 3 tiến 5</em>.'],
          ['p', 'Bay tượng rồi mới Tốt 7 tiến 1 thì một số thủ đoạn của Đỏ hết hiệu quả. Ví dụ sau Xe 2 thoái 1, Mã 6 thoái 7, Đỏ không còn Xe 2 bình 3 ăn tốt được nữa, vì trung tượng đã giữ. Vì vậy bay một tượng là cần thiết.'],
          ['hint', 'Năm mục đầu là lựa chọn của Đỏ sau Tượng 3 tiến 5; mục cuối là cách đi thứ hai của Đen.'],
          ['chips'],
          ['say'],
          ['src', 'Các lựa chọn giảng viên liệt kê ở 15:19–17:23; video chỉ bày nước đầu của mỗi biến.'],
        ] },

      { nav: 'Phi tượng', title: 'Mã bàn hà là một chiến thuật',
        board: { type: 'line', moves: F, startCap: 'Thế xuất phát. Phi tượng đối tả trung pháo.',
          stages: [
            { from: 0, ov: [] },
            { from: 10, ov: [ring(7, 6, true), { t: 'band', x0: 0, x1: 8, y0: 6, y1: 6, warn: true }] },
            { from: 11, ov: [ring(5, 5), arrow([6, 5], [6, 4.3]), ring(7, 6, true)] },
          ] },
        body: [
          ['p', 'Tả mã bàn hà nổi tiếng nhất trong biến Trung pháo quá hà xa, nhưng theo thầy Triệu nó không chỉ giới hạn ở đó. Là một chiến thuật, tức <em>nhảy mã lên bờ sông rồi thí tốt để phản kích</em>, nó áp dụng được trong mọi loại hình khai cuộc.'],
          ['moves'],
          ['dev'],
          ['key', 'Lần này chính Đỏ, bên bị xe đối phương đè xuống, đi mã bàn hà. Những thủ đoạn chiến thuật như thế mới là cốt lõi cần nắm.'],
          ['p', 'Mấy bài vừa qua đã nói về các cách xuất mã: chính mã, biên mã, quải giác mã, song chính mã, cai mã tam chùy, tả mã bàn hà. Các bài tới đổi góc nhìn: làm thế nào để tấn công con mã của đối phương.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (17:49–18:22).'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Trong thực chiến của mình, bạn đã gặp chiến thuật mã bàn hà ở những khai cuộc nào, và đã ứng phó ra sao?',
          'Ngũ cửu pháo tấn công Tả mã bàn hà như thế nào? (Bài về Ngũ cửu pháo sẽ trả lời.)',
          'Biến Xe 1 tiến 1 được coi là phản kích hiệu quả hơn Tượng 3 tiến 5. Bạn thử nghĩ xem vì sao.',
          'Xe 2 thoái 2 thiệt nước đi nhưng kiềm chế được xe pháo Đen. Phần bù ấy có đủ một nước tiên không?',
        ],
        goals: [
          'Hiểu vì sao Mã 7 tiến 6 không cho Đỏ quyền lựa chọn công hay thủ như Pháo 8 bình 9.',
          'Nhớ hai cách đáp khi tốt 7 xông lên (Xe 2 thoái 1, Xe 2 bình 4) và nguyên tắc kiềm chế cả hai cặp xe pháo.',
          'Biết đếm số nước đi hiệu quả để đánh giá một cuộc đổi quân.',
        ],
        mcq: [
          { q: 'Tả mã bàn hà là nước nào?', a: ['Pháo 8 bình 9', 'Mã 7 tiến 6 đáp lại xe quá hà', 'Mã 2 tiến 1'], ok: 1 },
          { q: 'Vì sao nói Mã 7 tiến 6 cấp tiến hơn Pháo 8 bình 9?', a: ['Vì nó không cho Đỏ cơ hội chọn ổn định, khơi mào đối công ngay', 'Vì nó ăn được quân ngay', 'Vì nó ra quân nhanh hơn'], ok: 0 },
          { q: 'Khi tốt 7 của Đen xông lên, Đỏ được khuyên đáp thế nào trong thế cờ của bài?', a: ['Xe 2 tiến 1', 'Pháo 5 tiến 4', 'Xe 2 thoái 1 bắt mã'], ok: 2 },
          { q: 'Sau khi mã bàn hà bị đổi đi, Đỏ nhất định phải làm gì nếu có cơ hội?', a: ['Đổi nốt hai xe', 'Kiềm chế cặp xe pháo của Đen', 'Đưa tướng lên'], ok: 1 },
          { q: 'Trong biến Mã 6 tiến 7, vì sao Đen thiệt nặng?', a: ['Vì con mã đi nhiều nước mà chỉ đổi được một trung pháo', 'Vì mất xe', 'Vì bị chiếu bí'], ok: 0 },
          { q: 'Vì sao Đen nên bay Tượng 3 tiến 5 trước khi Tốt 7 tiến 1?', a: ['Để tướng có đường chạy', 'Để mở đường cho xe lộ 1', 'Để sau Mã 6 thoái 7, Đỏ không còn Xe 2 bình 3 ăn tốt'], ok: 2 },
          { q: 'Ví dụ Phi tượng đối tả trung pháo cho thấy điều gì?', a: ['Phi tượng luôn thua trung pháo', 'Mã bàn hà là một chiến thuật dùng được ở nhiều khai cuộc', 'Xe không nên qua sông'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
