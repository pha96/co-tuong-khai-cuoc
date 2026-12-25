// Dữ liệu bài 15: thế cờ dựng lại từ khung hình video và lời giảng.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Tiên nhân chỉ lộ đối Tốt để pháo, Đỏ phi tượng rồi mã nhảy ba bước ăn tốt giữa (1:11–4:40).
  const MAIN = [
    [2, 6, 2, 5, 'Tiên nhân chỉ lộ.'],
    [1, 2, 2, 2, 'Tốt để pháo.'],
    [6, 9, 4, 7, 'Phi tượng: trông khá vững, vì sau đó Đen không thể Tốt 3 tiến 1 xông lên được nữa.'],
    [1, 0, 0, 2, 'Đen đi một nước bình thường: mã biên.'],
    [1, 9, 2, 7, 'Đỏ nhảy mã.'],
    [0, 0, 1, 0, 'Ba nước, Đen đã ra xe, mã, pháo: rất hợp nguyên tắc khai cuộc.'],
    [2, 7, 3, 5, 'Thay cho Xe 9 bình 8 chính thống, mã nhảy lên doạ bắt tốt giữa. Một kỹ xảo tương đối cao cấp.'],
    [7, 2, 4, 2, 'Cách đáp cứng rắn: Đen dựng trung pháo, khoá đường hoành xe của Đỏ.'],
    [3, 5, 4, 3, 'Trung binh không tiện giữ. Đỏ phóng lao theo lao: mã đạp tốt giữa, bước thứ ba của con mã này.'],
    [2, 2, 2, 1, 'Đen kín đáo: chưa đánh binh giữa vội, lùi pháo một bước xem động thái của Đỏ.'],
    [1, 7, 0, 7, 'Xe ra đã rất chậm, vậy mà Đỏ chưa ra xe, chưa nhảy mã, lại bình pháo ra biên.'],
  ];
  // Biến 1a: Đỏ rút mã về (9:28–10:38).
  const BACK = [
    [1, 0, 1, 4, 'Xe lên tuần hà, định nước sau Xe 2 bình 5 bắt con mã đơn độc.'],
    [4, 3, 5, 5, 'Giả sử Đỏ xuống nước, rút mã về.'],
    [1, 4, 5, 4, 'Đen đuổi tiếp.'],
    [5, 5, 3, 6, 'Đỏ chỉ có thể lùi mã lần nữa.'],
    [7, 0, 6, 2, 'Đen thuận thế lên mã.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ cũng ra xe.'],
    [5, 4, 3, 4, 'Đen lại tấn công mã.'],
    [3, 6, 1, 5, 'Mã chỉ còn một đường. Lòng vòng một hồi lại quay về cánh trái, còn song xe, song mã, song pháo của Đen đều đứng tốt.'],
  ];
  // Biến 1b: câu trả lời của trí tuệ nhân tạo (10:43–12:54).
  const AI = [
    [1, 0, 1, 4, 'Xe lên tuần hà, định bắt mã.'],
    [7, 9, 6, 7, 'Đỏ không rút mã. Mã tuy đơn độc tiến sâu, nhưng Đen không bắt được.'],
    [1, 4, 4, 4, 'Đen bình xe đuổi mã.'],
    [4, 3, 2, 2, 'Mã nhảy sang lộ 7. Về sau lúc nào cũng có Mã 7 thoái 9 bắt tốt; ăn xong mã có pháo biên bảo vệ, rất khó bị uy hiếp.'],
    [0, 3, 0, 4, 'Đen tiến tốt biên để tránh.'],
    [8, 9, 7, 9, 'Đỏ đưa xe này ra trước.'],
    [0, 2, 1, 4, 'Mã Đen lên, doạ bắt mã.'],
    [2, 2, 0, 1, 'Một nước rất cao ngạo: xe nhà còn chưa ra hết mà mã dám nhảy vào tận đây. Nghệ cao gan lớn.'],
    [2, 0, 0, 2, 'Đen phi tượng.'],
    [0, 9, 1, 9, 'Đỏ ra nốt xe trái. Mười một nước, quân chủ lực của Đỏ đã xuất động toàn bộ.'],
  ];
  // Biến 2: Pháo 5 tiến 4 đánh trung binh (12:58–14:40).
  const TAKE = [
    [4, 2, 4, 6, 'Bắt mã không được thì thôi không bắt nữa: Đen đánh binh giữa, chiếu tướng.'],
    [5, 9, 4, 8, 'Đỏ bổ sĩ, chỉnh đội hình trước đã.'],
    [6, 0, 4, 2, 'Mã 8 chưa tiến 7 được. Đen phi tượng, định nước sau Mã 8 tiến 6 là một nước tiên.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã đuổi pháo.'],
    [4, 6, 4, 4, 'Pháo tất nhiên phải lùi.'],
    [8, 9, 5, 9, 'Thiếp thân xe ra một cách tự nhiên, lại ngăn luôn nước Mã 8 tiến 6.'],
    [1, 0, 1, 6, 'Xe chiếm trước hàng binh. Nếu không, mã Đỏ nhảy lên sẽ có hàng loạt nước tiên.'],
    [0, 9, 0, 8, 'Xuất động quân chủ lực. Chỉ bốn nước, Đỏ đã ra cả hai xe; xe và mã cánh phải của Đen vẫn chưa động.'],
  ];
  // Biến 3: Pháo 3 bình 5 đuổi mã (14:40–16:43).
  const CHASE = [
    [2, 1, 4, 1, 'Hai biến trước đi tới cuối đều thành Đen ra quân chậm. Lần này Đen đuổi mã ngay.'],
    [4, 3, 5, 5, 'Đỏ điềm đạm rút mã về. Đen chưa có xe tuần hà nên không cản được.'],
    [7, 0, 6, 2, 'Đen thôi nhắm vào con mã, quay lại ra quân đúng kỳ lý.'],
    [7, 9, 6, 7, 'Đỏ nhảy mã.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ cũng ra xe.'],
    [6, 2, 4, 3, 'Trong thực chiến Đen mời đổi mã: mã Đỏ đã nhảy nhiều bước như vậy, đổi rõ ràng không thiệt.'],
    [5, 5, 4, 3, 'Đỏ đổi mã.'],
    [4, 1, 4, 3, 'Pháo sau ăn lại.'],
    [0, 9, 0, 8, 'Đỏ nâng xe trái. Không còn gì thần kỳ: một cấu trúc khai cuộc không thể bình thường hơn.'],
  ];

  const art = {
    wanderer: { file: 'tranh/wanderer.jpg', w: 1280, h: 1639, tall: true, title: 'Kẻ lữ hành trên biển sương mù', by: 'Caspar David Friedrich, khoảng 1818',
      comp: 'Một người đứng một mình trên mỏm đá nhô ra xa nhất, quay lưng lại. Mọi thứ khác đều chìm trong sương phía sau và phía dưới.',
      chess: 'Con mã Đỏ sau ba bước nhảy: một mình ở tuyến đầu, trong khi hai xe và mã còn lại vẫn nằm nguyên ở hàng cuối.',
      ov: [{ t: 'ring', at: [50, 49], r: 15 }, { t: 'poly', pts: [[22, 72], [50, 62], [74, 74], [98, 88], [2, 92]] }] },
    wave: { file: 'tranh/wave.jpg', w: 1280, h: 860, title: 'Sóng lừng ngoài khơi Kanagawa', by: 'Katsushika Hokusai, khoảng 1831',
      comp: 'Ngọn sóng dựng lên đúng khoảnh khắc sắp đổ. Ở xa, núi Phú Sĩ nhỏ và đứng yên.',
      chess: 'Tốt giữa chỉ ăn được trong khoảnh khắc này, chậm là hết. Còn hai xe thì như ngọn núi: ra muộn vài nước vẫn còn đó.',
      ov: [{ t: 'path', d: 'M 4 62 C 10 20, 34 4, 50 20 C 56 27, 55 36, 50 40' }, { t: 'ring', at: [64, 68], r: 5 }] },
    hunters: { file: 'tranh/hunters.jpg', w: 1280, h: 911, title: 'Thợ săn trong tuyết', by: 'Pieter Bruegel Cha, 1565',
      comp: 'Nhóm thợ săn và đàn chó lầm lũi trở về làng. Sau cả chuyến đi, trên vai họ chỉ có một con cáo.',
      chess: 'Mã Đỏ đi một vòng rồi quay về cánh trái, trong tay chỉ một con tốt. Trong lúc đó Đen đã ra đủ quân và giành lại tiên thủ.',
      ov: [{ t: 'ring', at: [31, 71], r: 11 }, { t: 'arrow', a: [36, 72], b: [66, 62] }] },
    nightwatch: { file: 'tranh/nightwatch.jpg', w: 1280, h: 1072, title: 'Tuần đêm', by: 'Rembrandt, 1642',
      comp: 'Hai sĩ quan đã bước ra phía trước, và cả đại đội phía sau đang chuyển động theo.',
      chess: 'Con mã đi trước rất xa, nhưng chỉ vài nước sau hai xe, mã phải và song pháo của Đỏ đều đã theo kịp.',
      ov: [{ t: 'ring', at: [54, 66], r: 15 }, { t: 'arrow', a: [54, 62], b: [54, 96] }] },
    seurat: { file: 'tranh/seurat.jpg', w: 1280, h: 852, title: 'Chiều chủ nhật trên đảo Grande Jatte', by: 'Georges Seurat, 1884–1886',
      comp: 'Mỗi người đứng yên một chỗ, các dáng thẳng đứng và dải bóng nằm ngang lặp lại, cả tranh rất trật tự.',
      chess: 'Sau một vòng xáo trộn, thế cờ trở lại quy củ: hai bên đều ra xe, ra mã, như thể chưa có gì bất thường xảy ra.',
      ov: [[81, 45], [11, 48], [50, 33], [45, 48], [58, 55], [66, 53], [22, 62], [32, 65], [18, 83], [43, 75], [36, 27], [70, 23]].map(p => ({ t: 'dot', at: p })) },
  };

  const HOP = [arrow([1, 9], [2, 7.3]), arrow([2, 7], [3, 5.3]), arrow([3, 5], [4, 3.3])];

  g.LESSON = {
    no: 15,
    title: 'Cực chậm xuất xe: thách thức nguyên lý khai cuộc',
    lede: 'Một con mã nhảy liền ba bước trong khi hai xe nằm im: ngoại lệ này được giải thích thế nào bằng ba nguyên tắc lớn?',
    source: 'Bài 15 – Cực chậm xuất xe thách thức nguyên lý khai cuộc',
    art,
    sections: [
      { nav: 'Thế cờ ngoại lệ', title: 'Mã nhảy ba bước, hai xe nằm im',
        board: { type: 'line', moves: MAIN, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> và theo dõi thanh đếm quân chủ lực của hai bên.',
          stages: [
            { from: 1, ov: [arrow([2, 5], [2, 3.6])] },
            { from: 6, ov: [arrow([1, 0], [1, 6.5], true), ring(1, 7, true)] },
            { from: 7, ov: [arrow([3, 5], [4, 3.3]), ring(4, 3, true)] },
            { from: 8, ov: [arrow([4, 2], [4, 5.5], true), arrow([3, 5], [4, 3.3])] },
            { from: 9, ov: HOP.concat([ring(4, 3)]), art: 'wanderer' },
            { from: 11, ov: [ring(4, 3), ring(0, 9, true), ring(8, 9, true), ring(7, 9, true)] },
          ] },
        body: [
          ['p', 'Bài trước có hai khai cuộc mang tên hoãn khai xe, và tinh tuý của chúng không phải là không ra xe mà là ra chậm hơn một nhịp. Bài này mới thật sự va chạm với các nguyên tắc khai cuộc.'],
          ['p', 'Biến được chọn nằm trong thế Tiên nhân chỉ lộ đối Tốt để pháo, Đỏ <em>Tượng 3 tiến 5</em>. Giải nghiệp dư gặp rất nhiều: phi tượng trông vững chắc.'],
          ['dev'],
          ['moves'],
          ['key', 'Mã đã động ba bước, phi một tượng, tiến một binh, bình một pháo ra biên. Hai xe và mã lộ 2 của Đỏ chưa hề động. Hai cánh có cân bằng, nhưng là cân bằng trong bất động.'],
          ['p', 'Đen thì xe, mã, song pháo đều đã ra, vị trí đều không tồi. Gặp hình cờ thế này, bình thường bên ra quân nhanh sẽ chiếm lợi thế. Ván này là ngoại lệ: biến của Đỏ xuất hiện thường xuyên ở các giải đỉnh cao.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (1:11–4:40) và đối chiếu với lời giảng.'],
          ['artslot'],
        ] },

      { nav: 'Các ngã rẽ', title: 'Những lựa chọn trên đường đi',
        board: { type: 'chips', items: [
          { name: 'Xe 9 bình 8', moves: MAIN.slice(0, 6).concat([[0, 9, 1, 9]]), ov: [ring(1, 9), arrow([1, 9], [1, 7.4])],
            say: '<em>Nước thứ 4 chính thống của Đỏ.</em> Ra xe, giữ pháo. Đây là nước đi chuẩn kỳ lý, những năm gần đây tần suất sử dụng còn tăng lên. Người mới học nên đi những nước như thế này.' },
          { name: 'Mã 7 tiến 6', moves: MAIN.slice(0, 7), ov: [arrow([3, 5], [4, 3.3]), ring(4, 3, true)],
            say: '<em>Nước của bài hôm nay.</em> Mã lên doạ bắt tốt giữa. Cách đi này đòi hỏi nội lực nắm bắt cục diện cao hơn hẳn.' },
          { name: 'Đen: Mã 8 tiến 7', moves: MAIN.slice(0, 7).concat([[7, 0, 6, 2], [0, 9, 0, 8]]), ov: [ring(6, 2), arrow([0, 8], [5.5, 8])],
            say: '<em>Lựa chọn thứ nhất của Đen:</em> lên mã giữ tốt 5. Đỏ thường nâng hoành xe, đưa xe trái sang tập kết ở cánh phải. Dù sao Đỏ cũng đã xuất động xe.' },
          { name: 'Đen: Pháo 8 bình 5', moves: MAIN.slice(0, 8), ov: [arrow([4, 2], [4, 5.5], true), ring(4, 6, true)],
            say: '<em>Lựa chọn thứ hai, rất cứng rắn.</em> Đỏ không nâng hoành xe được nữa: Đen Pháo 5 tiến 4 ăn binh chiếu tướng thì xe hết đường sang. Mã 2 tiến 3 thì pháo lộ 8 bị uy hiếp; Mã 2 tiến 4 thành quải giác mã, cũng không thoải mái. Trung binh không giữ được, Đỏ đành đạp tốt giữa.' },
          { name: 'Đen đánh binh ngay', moves: MAIN.slice(0, 9).concat([[4, 2, 4, 6], [5, 9, 4, 8], [2, 2, 4, 2]]), ov: [ring(4, 6), ring(4, 2)],
            say: '<em>Sau khi mã ăn tốt giữa, cách thứ nhất của Đen:</em> đánh luôn binh giữa, rồi Pháo 3 bình 5.' },
          { name: 'Đen: Pháo 3 thoái 1', moves: MAIN.slice(0, 10), ov: [ring(2, 1), arrow([2, 1], [3.6, 1])],
            say: '<em>Cách thứ hai, kín đáo hơn:</em> chưa đánh vội, lùi pháo xem động thái của Đỏ. Pháo tuyến dưới lúc nào cũng có thể bình vào trung lộ. Bài này đi theo cách đó.' },
        ] },
        body: [
          ['p', 'Trước khi đến thế cờ ngoại lệ, mỗi bên đều có ngã rẽ. Thầy Triệu điểm nhanh từng ngã rẽ để thấy vì sao Đỏ bị cuốn vào việc nhảy mã liền ba bước.'],
          ['hint', 'Bấm từng lựa chọn để xem thế cờ.'],
          ['chips'],
          ['say'],
          ['key', 'Mã 7 tiến 6 thuộc loại kỹ xảo cao cấp. Xe 9 bình 8 mới là nước chuẩn kỳ lý.'],
          ['src', 'Các lựa chọn được điểm trong video ở 1:51–3:59.'],
        ] },

      { nav: 'Hai tiền đề', title: 'Giải thích một ngoại lệ',
        board: { type: 'views', moves: MAIN, views: [
          { label: '1 · Đỏ', ov: HOP.concat([ring(4, 3), ring(0, 9, true), ring(8, 9, true), ring(7, 9, true)]),
            cap: '<b>Đỏ:</b> nói nghiêm túc, quân chủ lực đã xuất động chỉ có con mã. Nước bình pháo ra biên không phải nước có hiệu suất cao. Hai xe và mã lộ 2 chưa động.' },
          { label: '2 · Đen', ov: [ring(1, 0), ring(0, 2), ring(4, 2), ring(2, 1), arrow([2, 1], [3.6, 1])],
            cap: '<b>Đen:</b> xe, mã, song pháo đều đã ra. Một pháo trấn trung lộ, pháo tuyến dưới rình sẵn, lúc nào cũng có thể bình vào giữa.' },
          { label: '3 · Việc gấp hơn', art: 'wave', ov: [ring(4, 3), arrow([7, 9], [6.2, 7.3]), ring(0, 7)],
            cap: '<b>Vì sao Đỏ làm vậy:</b> tốt giữa không ăn sớm thì không ăn được nữa. Pháo 8 bình 9 là kế tạm thời, để Mã 2 tiến 3 nhảy ra được và thế cờ vững hơn.' },
        ] },
        body: [
          ['p', 'Ba nguyên tắc lớn gần như không hiện diện trong biến này của Đỏ. Xung đột giữa các lý luận là chuyện bình thường; muốn gỡ thì phải đi xuống tầng sâu hơn. Thầy Triệu nêu hai tiền đề.'],
          ['list', [
            '<b>Phổ biến và ngoại lệ:</b> ba nguyên tắc giải thích trọn vẹn hơn 90% hệ thống khai cuộc. Việc gì cũng có ngoại lệ, ít nhất là về vẻ bề ngoài.',
            '<b>Việc quan trọng hơn:</b> nếu một bên vi phạm ba nguyên tắc, thì nhất định là đang có việc quan trọng hơn cần làm ngay.',
          ]],
          ['p', 'Biến này trước đây gần như không ai đi, đến thời trí tuệ nhân tạo mới phổ biến. Kỳ lý của con người phần lớn là dự đoán về tương lai: xe ra muộn thì vào trung cuộc dễ thiệt. Máy cũng không bao giờ bỏ xe ở nhà. Nhưng nó đánh giá rằng chênh lệch giữa ra xe ở nước thứ ba và ở nước thứ bảy có thể bị một thủ đoạn quan trọng khác vượt qua.'],
          ['key', 'Mã nhảy liền ba bước ăn tốt giữa có giá trị rất lớn, vì không ăn sớm sẽ không ăn được nữa. Hệ quả là hai xe ra quá chậm.'],
          ['src', 'Phần phân tích ở 4:44–9:15.'],
          ['artslot'],
        ] },

      { nav: 'Đen bắt mã', title: 'Biến 1: Xe 2 tiến 4, nếu Đỏ rút mã về',
        board: { type: 'line', pre: MAIN, moves: BACK, startCap: 'Thế cờ sau Pháo 8 bình 9. Mã Đỏ đang đơn độc tiến sâu, đến lượt Đen.',
          stages: [
            { from: 0, ov: [ring(4, 3, true)] },
            { from: 1, ov: [arrow([1, 4], [3.6, 4], true), ring(4, 3, true)] },
            { from: 2, ov: [arrow([4, 3], [5, 4.7])] },
            { from: 3, ov: [arrow([5, 4], [5, 4.7], true)] },
            { from: 4, ov: [arrow([5, 5], [3.2, 5.9])] },
            { from: 5, ov: [] },
            { from: 9, ov: [arrow([3, 4], [3, 5.6], true)] },
            { from: 10, ov: [ring(1, 5, true), ring(1, 0), ring(7, 0), ring(0, 2), ring(6, 2), ring(4, 2), ring(2, 1)], art: 'hunters' },
          ] },
        body: [
          ['p', 'Biến thứ nhất của Đen rất trực quan. Con mã Đỏ đứng đó khiến Đen chưa đi được Mã 8 tiến 7, xe cánh ấy khó ra. Đơn độc tiến sâu lại là điều tối kỵ trong binh pháp, nên Đen lên xe tuần hà tìm cách bắt mã.'],
          ['moves'],
          ['key', 'Con mã lòng vòng một hồi lại quay về, còn quân Đen đều đã đứng tốt. Đen giành lại tiên thủ. Biến rút mã này không thành lập.'],
          ['p', 'Đến đây thì tưởng như vi phạm nguyên tắc khai cuộc đúng là khúc dạo đầu của việc bị đánh tơi bời.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (9:28–10:38).'],
          ['artslot'],
        ] },

      { nav: 'Máy trả lời', title: 'Biến 1: Đỏ không rút mã',
        board: { type: 'line', pre: MAIN, moves: AI, startCap: 'Vẫn thế cờ sau Pháo 8 bình 9, đến lượt Đen.',
          stages: [
            { from: 1, ov: [arrow([1, 4], [3.6, 4], true), ring(4, 3, true)] },
            { from: 2, ov: [ring(6, 7), ring(4, 3)] },
            { from: 3, ov: [arrow([4, 4], [4, 3.4], true)] },
            { from: 4, ov: [arrow([2, 2], [0.3, 2.9]), arrow([0, 7], [0, 3.5]), ring(0, 3, true)] },
            { from: 5, ov: [ring(2, 2)] },
            { from: 7, ov: [arrow([1, 4], [1.8, 2.4], true)] },
            { from: 8, ov: [ring(0, 1)] },
            { from: 10, ov: [ring(1, 9), ring(7, 9), ring(6, 7), ring(0, 7), ring(7, 7), ring(0, 1), ring(8, 0, true), ring(7, 0, true)], art: 'nightwatch' },
          ] },
        body: [
          ['p', 'Trí tuệ nhân tạo cho câu trả lời khác: thế cờ này Đỏ không sợ. Mã tuy đơn độc tiến sâu, nhưng Đen không có cách bắt.'],
          ['moves'],
          ['p', 'Đây là một ván thực chiến. Cầm quân Đỏ là kỳ vương Triệu Quốc Vinh, và Đỏ đã thắng khá dễ dàng.'],
          ['key', 'Đỏ ra hai trực xe, mã phải thành chính mã giữ luôn trung binh, hai pháo đứng chuẩn. Ngược lại xe và mã cánh phải của Đen chưa động. Bây giờ chính Đen mới là bên vi phạm nguyên tắc xuất động quân chủ lực.'],
          ['p', 'Hình cờ này Đỏ có lợi. Đi được tới đây là nhờ máy tính ra chính xác rằng con mã không gặp nguy hiểm.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (10:43–12:54).'],
          ['artslot'],
        ] },

      { nav: 'Đánh trung binh', title: 'Biến 2: Pháo 5 tiến 4',
        board: { type: 'line', pre: MAIN, moves: TAKE, startCap: 'Vẫn thế cờ sau Pháo 8 bình 9, đến lượt Đen.',
          stages: [
            { from: 1, ov: [arrow([4, 6], [4, 8.6], true)] },
            { from: 2, ov: [] },
            { from: 3, ov: [arrow([7, 0], [5.2, 0.9])] },
            { from: 4, ov: [arrow([6, 7], [4.4, 6.2])] },
            { from: 5, ov: [] },
            { from: 6, ov: [arrow([5, 9], [5, 1.5]), ring(5, 1, true)] },
            { from: 7, ov: [{ t: 'band', x0: 0, x1: 8, y0: 6, y1: 6, warn: true }] },
            { from: 8, ov: [ring(0, 8), ring(5, 9), ring(8, 0, true), ring(7, 0, true)] },
          ] },
        body: [
          ['p', 'Đen thấy bắt mã không ăn thua nên đổi hướng: lấy lại con binh giữa.'],
          ['moves'],
          ['key', 'Lại một cảnh tượng thần kỳ: trong bốn nước Đỏ ra cả hai xe, còn xe và mã cánh phải của Đen vẫn chưa động. Hiệu suất ra quân của Đen lập tức chậm lại.'],
          ['p', 'Hoãn khai xe tuyệt đối không phải là không ra xe. Việc ra xe chỉ bị lùi lại một chút. Đến thời điểm thích hợp, xe sẽ ra với tốc độ nhanh nhất.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (12:58–14:40).'],
        ] },

      { nav: 'Đuổi mã ngay', title: 'Biến 3: Pháo 3 bình 5',
        board: { type: 'line', pre: MAIN, moves: CHASE, startCap: 'Vẫn thế cờ sau Pháo 8 bình 9, đến lượt Đen.',
          stages: [
            { from: 1, ov: [arrow([4, 1], [4, 2.6], true), ring(4, 3, true)] },
            { from: 2, ov: [arrow([4, 3], [5, 4.7])] },
            { from: 3, ov: [] },
            { from: 7, ov: [arrow([4, 3], [4.8, 4.7], true)] },
            { from: 8, ov: [] },
            { from: 10, ov: [ring(0, 8), ring(7, 9), ring(6, 7), ring(1, 0), ring(7, 0)], art: 'seurat' },
          ] },
        body: [
          ['p', 'Hai biến trước, nói qua nói lại cuối cùng Đen lại thành bên ra quân chậm. Biến thứ ba Đen rút kinh nghiệm: đuổi mã đi rồi ra quân theo bài bản.'],
          ['moves'],
          ['p', 'Nếu sau khi mã lùi mà Đen vẫn muốn bắt, nâng xe tuần hà, thì Đỏ lập tức Mã 2 tiến 3. Đen bình xe cản, Đỏ Binh 3 tiến 1. Đen lên mã thì Đỏ Pháo 2 thoái 1, nước sau bình 4 đuổi xe. Đỏ dựng được hình trận vững, rồi từ từ đưa xe ra.'],
          ['key', 'Đỏ đi cả nửa ngày toàn động mã, vi phạm nguyên tắc khai cuộc. Cuối cùng lại thành một khai cuộc vô cùng bình thường, như thể những điều bất hợp lý trước đó chưa từng xảy ra.'],
          ['src', 'Chuỗi nước đi dựng lại từ bàn cờ trong video (14:40–16:43). Nhánh nâng xe tuần hà ở 15:03–15:19.'],
          ['artslot'],
        ] },

      { nav: 'Ba kết luận', title: 'Hoãn khai xe và nguyên tắc khai cuộc',
        board: { type: 'views', pre: MAIN, moves: CHASE, views: [
          { label: '1 · Vẫn hiệu lực', ov: [ring(0, 8), ring(7, 9)],
            cap: '<b>Nguyên tắc vẫn có hiệu lực:</b> lựa chọn lúc đầu trông bất hợp lý đến đâu, tới giai đoạn giữa hai xe vẫn xuất động. Hoãn khai xe là ra chậm, không phải không ra.' },
          { label: '2 · Việc gấp hơn', ov: [ring(4, 3), ring(6, 7), ring(0, 7)],
            cap: '<b>Tạm đi chệch vì có việc gấp hơn:</b> tốt giữa không bắt ngay thì hết bắt. Bắt xong chưa thể ra xe liền vì hại hình trận, nên bình pháo, nhảy mã, rồi mới ra xe.' },
          { label: '3 · Chỉ tạm thời', ov: [ring(0, 8, true), ring(7, 9, true)],
            cap: '<b>Chỉ được tạm thời:</b> nếu mười mấy nước sau hai xe này vẫn chưa động mà đối phương ra quân cực nhanh, khả năng cao là có vấn đề.' },
        ] },
        body: [
          ['p', 'Giải mã xong trường hợp ngoại lệ, thầy Triệu quay lại xung đột giữa hoãn khai xe và nguyên tắc khai cuộc, rút ra ba điểm.'],
          ['key', 'Đi chệch khỏi nguyên tắc khai cuộc là thao tác có độ khó cao. Không có khả năng khống chế cục diện thật mạnh thì đừng dễ dàng thử.'],
          ['p', 'Ngay trong biến này, dù đã được kiểm chứng nhiều lần, vẫn không hiếm ván Đỏ khống chế không tốt và bị đánh bại nhanh. Một nước sơ sẩy là hỏng cả bàn cờ: bị tấn công tới cuối ván, xe có khi không còn cơ hội xuất động.'],
          ['p', 'Lời dặn cuối: trong các biến khai cuộc thông thường hãy vận dụng thật thành thạo ba nguyên tắc lớn, và ít động đến những trường hợp đặc biệt như thế này.'],
          ['src', 'Phần tổng kết ở 16:48–19:36.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm',
        openq: [
          'Bạn đã bao giờ thua một ván cờ mà xe vẫn chưa kịp động chưa? Khi đó bạn đã mải làm việc gì?',
          'Trong ván của mình, làm sao phân biệt “có việc quan trọng hơn cần làm” với một cái cớ để chậm ra quân?',
          'Vì sao con mã đơn độc ở biến 1 không bị bắt? Thử tự tìm nước bắt mã cho Đen rồi kiểm lại.',
          'Ở biến 3, Đen đổi được con mã đã nhảy nhiều bước. Đen được gì, Đỏ được gì?',
        ],
        goals: [
          'Gặp một nước đi lệch nguyên tắc, biết hỏi: bên đó đang có việc gì gấp hơn?',
          'Hiểu hoãn khai xe là lùi nhịp ra xe, và nhận ra thời điểm xe phải ra thật nhanh.',
          'Biết giới hạn của mình: ưu tiên các nước chuẩn kỳ lý như Xe 9 bình 8 trước khi thử ngoại lệ.',
        ],
        mcq: [
          { q: 'Ở nước thứ 4, nước đi chính thống của Đỏ thay cho Mã 7 tiến 6 là gì?', a: ['Xe 9 bình 8', 'Pháo 8 bình 9', 'Mã 2 tiến 4'], ok: 0 },
          { q: 'Vì sao Đỏ chấp nhận cho mã nhảy liền ba bước?', a: ['Vì mã là quân mạnh nhất trong khai cuộc', 'Vì hai xe không còn đường ra', 'Vì tốt giữa không ăn sớm thì sẽ không ăn được nữa'], ok: 2 },
          { q: 'Nước Pháo 8 bình 9 của Đỏ nhằm mục đích gì?', a: ['Đổi pháo với Đen', 'Để Mã 2 tiến 3 nhảy ra được, thế cờ vững hơn', 'Chiếm một yếu đạo ở biên'], ok: 1, why: 'Thầy Triệu gọi đây là kế tạm thời; bản thân nước bình pháo ra biên không có hiệu suất cao.' },
          { q: 'Ở biến 1, nếu Đỏ rút mã về thì kết quả ra sao?', a: ['Đỏ giữ được tiên thủ', 'Mã lòng vòng rồi quay về, Đen ra đủ quân và giành lại tiên thủ', 'Hai bên cân bằng'], ok: 1 },
          { q: 'Hai tiền đề để giải thích một ngoại lệ là gì?', a: ['Công nhận quan hệ giữa phổ biến và ngoại lệ; vi phạm nguyên tắc thì phải có việc quan trọng hơn cần làm', 'Máy luôn đúng; con người luôn sai', 'Xe không quan trọng; mã mới quan trọng'], ok: 0 },
          { q: 'Điểm thứ ba trong phần tổng kết nói gì?', a: ['Có thể bỏ hẳn nguyên tắc khai cuộc', 'Hoãn khai xe không có rủi ro', 'Nguyên tắc khai cuộc chỉ có thể tạm thời đi chệch'], ok: 2 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
