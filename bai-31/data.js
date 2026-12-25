// Dữ liệu bài 31: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Định thức Ngũ bát pháo trong Trung pháo đối Bình phong mã (0:54–1:07).
  const BASE = [
    [7, 7, 4, 7, 'Trung pháo.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã phải.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [1, 0, 2, 2, 'Bình phong mã.'],
    [6, 6, 6, 5, 'Đỏ tiến binh 3.'],
    [2, 3, 2, 4, 'Đen lên tốt 3.'],
    [1, 7, 1, 3, 'Pháo 8 tiến 4. Theo nghĩa tiêu chuẩn, đây mới là Ngũ bát pháo: mới nước thứ năm, pháo đã lên hàng tốt.'],
  ];
  const T7 = BASE.concat([[6, 0, 4, 2, 'Tượng 7 tiến 5: giới cờ đỉnh cao gần như đều chọn nước này.']]);
  const M8 = T7.concat([[1, 9, 2, 7, 'Khó chọn thì tạm chưa chọn: Đỏ chưa bình pháo vội, lên mã 8 tiến 7 trước.']]);
  // Biến chính Mã 3 tiến 4 (8:01–9:22).
  const M6 = M8.concat([
    [2, 2, 3, 4, 'Mã 3 tiến 4, uy hiếp thẳng vào pháo.'],
    [1, 3, 6, 3, 'Đỏ chắc chắn bình pháo ăn tốt, đè mã lộ 7.'],
    [1, 2, 2, 2, 'Pháo 2 bình 3: nước thăm dò. Đen doạ tốt 3 tiến 1.'],
  ]);
  const X98 = [0, 9, 1, 9, 'Xe 9 bình 8, phớt lờ đòn phản công ở lộ 3: nước đi mang dấu ấn cao thủ.'];
  const D = M6.concat([X98, [0, 0, 0, 1, 'Mọi quân Đen đã động, chỉ còn xe 1: Xe 1 tiến 1.']]);
  const FAKE = M6.concat([X98,
    [2, 4, 2, 5, 'Đen thử tốt 3 tiến 1.'],
    [7, 9, 7, 4, 'Không tiến xe 8, mà Xe 2 tiến 5 bắt mã. Khác biệt rất lớn.'],
    [2, 5, 2, 6, 'Đen ăn binh.'],
    [2, 7, 4, 8, 'Đỏ thoái mã về. Mã Đen không còn đường đi.'],
    [2, 2, 2, 3, 'Pháo 3 tiến 1: nước khéo, bình thường là hữu hiệu. Pháo vừa giữ mã vừa doạ đổi pháo.'],
    [7, 4, 3, 4, 'Nhưng lúc này Đỏ ăn mã, đổi quân.'],
    [2, 3, 6, 3, 'Đen ăn lại pháo.'],
    [6, 7, 5, 5, 'Mã 3 tiến 4 đuổi pháo. Mã ở hoa tâm vừa hay giữ luôn tượng đáy.'],
    [6, 3, 5, 3, 'Pháo chạy sang lộ 6. Sang lộ 8 cũng vậy.'],
    [6, 5, 6, 4, 'Binh 3 qua sông. Đen không thể chống đỡ.'],
  ]);
  // Mã 3 tiến 4 nóng vội, khi Đen chưa lên tượng (2:36–4:35).
  const RUSH = BASE.concat([
    [2, 2, 3, 4, 'Mã 3 tiến 4 nóng vội.'],
    [7, 9, 7, 4, 'Xe 2 tiến 5 truy bắt ngay.'],
    [3, 4, 2, 6, 'Mã ăn binh.'],
    [7, 4, 2, 4, 'Xe 2 bình 7 ăn tốt, thuận thế tấn công.'],
  ]);
  const DEEP = RUSH.concat([
    [2, 6, 3, 8, 'Mã 3 tiến 4: vào thế sĩ giác mã.'],
    [0, 9, 0, 8, 'Xe 9 tiến 1: hai xe đã ra thì không sợ một con mã cô.'],
  ]);
  // Mã 3 tiến 2 thành ngoại mã (17:43–21:32).
  const OUT = M8.concat([
    [2, 2, 1, 4, 'Mã 3 tiến 2, nhảy thành ngoại mã.'],
    [6, 7, 5, 5, 'Mã 3 tiến 4: ngoại mã làm trung lộ trống trải, Đỏ đánh vào trung lộ.'],
    [0, 0, 0, 1, 'Xe 1 tiến 1.'],
    [5, 5, 4, 3, 'Mã ăn tốt trung lộ.'],
    [6, 2, 4, 3, 'Mã 7 tiến 5 ăn lại: cách đi của thời kỳ đầu. Về sau có thêm Pháo 8 bình 9.'],
    [4, 7, 4, 3, 'Pháo ăn lại mã.'],
    [5, 0, 4, 1, 'Sĩ 6 tiến 5.'],
    [1, 3, 6, 3, 'Pháo 8 bình 3 ăn tốt.'],
    [0, 1, 3, 1, 'Xe 1 bình 4.'],
    [7, 9, 7, 3, 'Xe 2 tiến 6. Đỏ hơn hai tốt, nhưng xe và song pháo đều ở bên kia sông.'],
    [7, 0, 5, 0, 'Xe 8 bình 6: hai xe Đen chiếm các lộ quan trọng. Trận hình Đỏ khá mỏng.'],
  ]);
  // Ngũ bát pháo đối Phản cung mã (24:03–24:14).
  const PCM = [
    [7, 7, 4, 7, 'Trung pháo.'],
    [1, 0, 2, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [7, 2, 5, 2, 'Pháo 8 bình 6: Phản cung mã.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [7, 0, 6, 2, 'Đen lên mã còn lại.'],
    [2, 6, 2, 5, 'Binh 7 tiến 1.'],
    [6, 3, 6, 4, 'Đen lên tốt.'],
    [1, 7, 1, 3, 'Pháo 8 tiến 4: cũng là một thế Ngũ bát pháo khá kinh điển.'],
  ];

  const art = {
    gulfstream: { file: 'tranh/gulfstream.jpg', w: 1280, h: 770, title: "Dòng hải lưu Gulf Stream", by: "Winslow Homer, 1899",
      comp: "Một người trên chiếc thuyền gãy cột buồm, cá mập lượn quanh bốn phía. Con tàu lớn ở tít chân trời, quá xa để tới cứu.",
      chess: "Mã Đen một mình vào sâu trong trận địa Đỏ cũng vậy: các quân phía sau không theo kịp nên không thể yểm trợ. Đó là cái giá của đơn quân thâm nhập.",
      ov: [{t:'ring',at:[48,56],r:20},{t:'ring',at:[19,63],r:5,warn:true},{t:'ring',at:[45,79],r:6,warn:true},{t:'ring',at:[88,78],r:6,warn:true}] },
    breda: { file: 'tranh/breda.jpg', w: 1280, h: 1053, title: "Breda đầu hàng (Những ngọn giáo)", by: "Diego Velázquez, 1634–1635",
      comp: "Bên phải, rừng giáo dựng thẳng san sát thành một hàng rào kín. Bên trái chỉ lưa thưa vài ngọn.",
      chess: "Pháo 8 tiến 4 dựng một hàng rào trên hàng tốt: xe Đen không ra được trực xe, pháo Đen cũng khó bình sang mở đường.",
      ov: [{t:'poly',pts:[[61,4],[99,4],[99,36],[61,36]]},{t:'ring',at:[52,57],r:7}] },
    wave: { file: 'tranh/wave.jpg', w: 1280, h: 860, title: "Sóng lừng ngoài khơi Kanagawa", by: "Katsushika Hokusai, khoảng 1831",
      comp: "Con sóng lớn xoè vuốt trùm lên mấy chiếc thuyền, trông như sắp đổ ập. Núi Phú Sĩ nhỏ ở xa vẫn đứng yên.",
      chess: "Tốt 3 tiến 1 trông dữ nhưng chỉ là giả tiên. Đỏ nhìn thấu nên không lên tượng đỡ, cứ ra xe như thường.",
      ov: [{t:'path',d:'M 4 62 C 10 20, 34 4, 50 20 C 56 27, 55 36, 50 40'},{t:'ring',at:[64,68],r:5}] },
    concorde: { file: 'tranh/concorde.jpg', w: 1280, h: 908, title: "Quảng trường Concorde", by: "Edgar Degas, 1875",
      comp: "Các nhân vật dồn cả về nửa phải và mép dưới. Giữa và trái tranh là khoảng quảng trường trống.",
      chess: "Xe và song pháo của Đỏ đều đã sang sông, còn cánh trái chưa hề động. Được hai tốt, nhưng trước sau không kết nối.",
      ov: [{t:'poly',pts:[[9,26],[58,26],[58,62],[9,62]],warn:true},{t:'ring',at:[70,50],r:16}] },
  };

  g.LESSON = {
    no: 31,
    title: 'Ngũ bát pháo',
    lede: 'Pháo 8 tiến 4 ngay nước thứ năm: có phải khinh suất không, và quân pháo ấy sẽ đi đâu tiếp?',
    source: 'Bài 31 – Ngũ bát pháo: chiêu thức tấn công lỳ lợm nhất',
    art,
    sections: [
      { nav: 'Định nghĩa', title: 'Ngũ bát pháo và hai câu hỏi',
        board: { type: 'line', moves: BASE, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để đi tới định thức Ngũ bát pháo.',
          stages: [
            { from: 1, ov: [arrow([4, 7], [4, 3.6])] },
            { from: 7, ov: [] },
            { from: 9, ov: [arrow([1, 7], [1, 3.4]), ring(1, 3), { t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }] },
          ] },
        body: [
          ['p', 'Ngũ lục pháo để đối phương ra xe quá nhanh. Ngũ thất pháo thì khó kiểm soát thế trận, sơ sẩy là bị lật kèo bằng song khí binh. Không vũ khí nào hoàn hảo, nên kho vũ khí càng đa dạng càng tốt. Món thứ ba là <em>Ngũ bát pháo</em>.'],
          ['moves'],
          ['p', 'Ở Ngũ lục pháo hay Ngũ thất pháo, quân pháo còn lại đều nằm trên tuyến pháo. Về lý thuyết, pháo cứ đứng yên ở lộ 8 thì cũng gọi được là Ngũ bát pháo. Nhưng theo nghĩa tiêu chuẩn, tên này chỉ nước <em>Pháo 8 tiến 4</em>.'],
          ['key', 'Hai câu hỏi của bài: cờ có câu "pháo bất nghi khinh phát", vậy nước thứ năm đã đưa pháo lên có khinh suất không? Và pháo đã lên rồi thì hướng phát triển tiếp theo của nó ở đâu?'],
          ['dev'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (0:54–2:24).'],
        ] },

      { nav: 'Lên tượng', title: 'Vì sao Đen phải lên tượng, và lên tượng nào',
        board: { type: 'chips', items: [
          { name: 'Mã vội: đổi pháo', art: 'gulfstream', moves: RUSH.concat([[2, 6, 4, 7, 'Mã đổi lấy trung pháo.'], [2, 9, 4, 7, 'Tượng ăn lại.']]), ov: [ring(2, 4), ring(4, 7)],
            say: '<em>Mã 3 tiến 4 khi chưa lên tượng.</em> Đỏ Xe 2 tiến 5 bắt mã, mã ăn binh, xe bình sang ăn tốt. Nếu mã đổi lấy trung pháo: mã nhảy rất nhiều bước chỉ để đổi một pháo. Đen mới ra một mã, một xe, còn Đỏ đã ra bao nhiêu quân. Chắc chắn thua thiệt.' },
          { name: 'Mã vào sâu: chiếu', art: 'gulfstream', moves: DEEP.concat([[3, 8, 5, 7, 'Mã chiếu tướng.'], [0, 8, 5, 8, 'Xe bình sang chặn chân mã, đồng thời bắt mã.']]), ov: [ring(5, 7, true), arrow([0, 8], [4.6, 8])],
            say: '<em>Mã 3 tiến 4 vào sâu.</em> Trông lợi hại: vừa có thế sĩ giác mã, vừa có nước pháo bắt mã tranh tiên. Nhưng Đỏ có diệu thủ Xe 9 tiến 1. Đen chiếu tướng thì xe bình sang; Đen hoặc chạy mã, hoặc đổi mã, đằng nào cũng thiệt.' },
          { name: 'Mã vào sâu: ăn mã', art: 'gulfstream', moves: DEEP.concat([[3, 8, 1, 9, 'Mã ăn mã trước rồi tính.'], [1, 3, 6, 3, 'Pháo 8 bình 3 ăn tốt. Nước sau Xe 9 bình 8 là bắt lại được mã.']]), ov: [ring(1, 9, true), arrow([0, 8], [1, 8])],
            say: '<em>Ăn mã trước rồi tính.</em> Đỏ Pháo 8 bình 3 ăn tốt, nước sau Xe 9 bình 8 là bắt lại được quân mã đã hết đường chạy. Đỏ bỏ trước, đoạt lại sau, rất vững, vì các quân Đen hoàn toàn không theo kịp để yểm trợ.' },
          { name: 'Tượng 3 tiến 5', moves: BASE.concat([[2, 0, 4, 2, 'Tượng 3 tiến 5.'], [1, 3, 6, 3, 'Pháo bình sang ăn tốt.']]), ov: [ring(6, 3), ring(6, 2, true), ring(6, 0, true), arrow([6.4, 3], [6.4, 0.4], true)],
            say: '<em>Lên tượng 3.</em> Đỏ rất đơn giản: Pháo 8 bình 3. Vừa ăn được tốt, vừa đè mã, lại nhắm vào tượng đáy. Một mũi tên trúng ba đích. Đen không thiệt quá nhiều, nhưng về kỳ lý thì không có lý do gì để cho đối phương cơ hội ấy.' },
          { name: 'Tượng 7 tiến 5', moves: T7, ov: [ring(4, 2), arrow([1, 3], [2, 3]), arrow([1.2, 2.8], [5.6, 2.8])],
            say: '<em>Lên tượng 7.</em> Bài toán khó chuyển sang Đỏ. Pháo 8 bình 7 thì đè mã và nhắm tượng; Pháo 8 bình 3 thì ăn tốt và đè mã. Cả hai chỉ là một mũi tên trúng hai đích.' },
        ] },
        body: [
          ['p', 'Sau Pháo 8 tiến 4, Đen thông thường phải lên tượng. Học xong đơn pháo phong xe, ta dễ có phản xạ đưa mã lên đuổi ngay khi pháo đối phương vừa qua. Ở đây phản xạ ấy không hợp.'],
          ['hint', 'Bấm từng phương án của Đen để xem kết cục.'],
          ['chips'],
          ['say'],
          ['key', 'Sau khi pháo Đỏ tiến lên, thông thường nên lên tượng 7. Lên tượng 3 là cho Đỏ cơ hội nhất cử tam tiện.'],
          ['src', 'Các biến Mã 3 tiến 4 nóng vội: 2:36–4:35. So sánh hai nước tượng: 4:41–6:02.'],
          ['artslot'],
        ] },

      { nav: 'Chưa ra xe', title: 'Mã 8 tiến 7, và vì sao Đen chưa nên ra xe',
        board: { type: 'line', pre: BASE, moves: M8.slice(9).concat([
            [0, 0, 0, 1, 'Giả sử Đen ra hoành xe ngay.'],
            [1, 3, 2, 3, 'Pháo 8 bình 7: vừa đè mã, vừa nhắm tượng đáy.'],
            [0, 1, 5, 1, 'Xe 1 bình 4 không đi được nữa, xe đành sang lộ 6. Cánh phải của Đen càng trống.'],
            [0, 9, 1, 9, 'Đỏ ra xe. Cánh phải Đen về cơ bản sẽ bị đánh tan.'],
          ]), startCap: 'Sau Pháo 8 tiến 4 của Đỏ. Đến lượt Đen.',
          stages: [
            { from: 0, ov: [ring(1, 3), { t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }], art: 'breda' },
            { from: 2, ov: [ring(2, 7)] },
            { from: 3, ov: [arrow([0, 0], [0, 1])] },
            { from: 4, ov: [ring(2, 3), ring(2, 2, true), ring(2, 0, true), arrow([2.4, 3], [2.4, 0.4], true)] },
            { from: 5, ov: [ring(2, 0, true), { t: 'band', x0: 0, x1: 3, y0: 0, y1: 4, warn: true }] },
          ] },
        body: [
          ['p', 'Đen đã lên tượng 7. Pháo 8 bình 7 và Pháo 8 bình 3 đều chỉ trúng hai đích, nên Đỏ không vội. Bài này không đi sâu vào Pháo 8 bình 7 ngay, chỉ xem <em>Mã 8 tiến 7</em>.'],
          ['moves'],
          ['p', 'Ra xe là nhiệm vụ hàng đầu, nhưng phải đúng thời cơ. Lúc này Đen chỉ ra được hoành xe, không ra được trực xe. Pháo Đỏ đã phong toả, Đen cũng không tiện bình pháo mở đường cho xe.'],
          ['p', 'Pháo nhắm tượng đáy mà chưa ăn được thì có nghĩa gì? Một khi pháo đã ghim ở đó, Đen không đi được Xe 1 bình 4 vì Đỏ đang doạ ăn tượng đáy. Chỉ còn Xe 1 bình 6, và cánh phải của Đen càng trống trải.'],
          ['key', 'Ở thế này không khuyến khích Đen ra xe. Hai cách đi lý tưởng hơn đều là nhảy mã: Mã 3 tiến 4 hoặc Mã 3 tiến 2.'],
          ['src', 'Video 6:07–7:59.'],
          ['artslot'],
        ] },

      { nav: 'Giả tiên', title: 'Pháo 2 bình 3 thăm dò, Xe 9 bình 8 trả lời',
        board: { type: 'line', pre: M8, moves: FAKE.slice(11), startCap: 'Sau Mã 8 tiến 7 của Đỏ. Đến lượt Đen.',
          stages: [
            { from: 1, ov: [arrow([3, 4], [1.5, 3.2], true), ring(1, 3, true)] },
            { from: 2, ov: [ring(6, 3), ring(6, 2, true)] },
            { from: 3, ov: [arrow([2.4, 2], [2.4, 8.6], true), ring(2, 4)], art: 'wave' },
            { from: 4, ov: [arrow([0, 9], [1, 9]), ring(1, 9)] },
            { from: 5, ov: [ring(2, 5, true)] },
            { from: 6, ov: [arrow([7, 4], [3.5, 4]), ring(3, 4, true)] },
            { from: 8, ov: [ring(3, 4, true), ring(4, 8)] },
            { from: 9, ov: [arrow([2, 3], [5.6, 3], true), ring(6, 3, true)] },
            { from: 12, ov: [ring(5, 5), ring(4, 8), arrow([5, 5], [5.8, 3.4])] },
            { from: 14, ov: [ring(6, 4)] },
          ] },
        body: [
          ['p', 'Mã 3 tiến 4 rất trực diện, Đỏ chắc chắn bình pháo ăn tốt. Rồi Đen đi Pháo 2 bình 3. Nước này thử thách sự am hiểu của Đỏ về cuộc diện: nhìn trực diện, nó có nước tiên Tốt 3 tiến 1, theo quy tắc Đỏ phải ứng phó.'],
          ['moves'],
          ['key', 'Nếu Đỏ phản ứng "nghiêm túc" bằng cách lên tượng thì đã thua rồi. Nước đúng là Xe 9 bình 8: Đỏ đã tính trước vài nước để thấy Tốt 3 tiến 1 chỉ là giả tiên.'],
          ['p', 'Đen thật sự đi Tốt 3 tiến 1 thì sao? Ý tưởng bắt mã là đúng, nhưng phải bắt bằng <em>Xe 2 tiến 5</em>, không phải Xe 8 tiến 5. Đen ăn binh, Đỏ thoái mã, và mã Đen không còn đường đi.'],
          ['p', 'Pháo 3 tiến 1 là nước đáng học: xe Đỏ đang ở ngay miệng mã, pháo lại yểm trợ. Nhưng ở đây Đỏ đổi quân rồi Mã 3 tiến 4, và binh 3 qua sông. Thế thua của Đen đã định.'],
          ['src', 'Video 8:01–10:13 và 11:39–13:22.'],
          ['artslot'],
        ] },

      { nav: 'Nước hỏng', title: 'Bốn cách đi hỏng quanh nước giả tiên',
        board: { type: 'chips', items: [
          { name: 'Đỏ lên tượng biên', moves: M6.concat([[2, 9, 0, 7, 'Tượng lên biên để đỡ.'], [3, 4, 2, 6, 'Mã ăn binh, doạ pháo.'], [4, 7, 5, 7, 'Pháo phải chạy.'], [0, 0, 0, 1, 'Đen đưa xe lên.']]), ov: [ring(0, 7, true), ring(2, 6)],
            say: '<em>Lên tượng không phải là nước của cao thủ.</em> Đen được nước lấn tới: mã ăn binh, lại là nước tiên vì doạ ăn pháo. Pháo chạy, Đen đưa xe lên. Một con tượng biên ảnh hưởng cực kỳ lớn đến trận hình Đỏ.' },
          { name: 'Xe 8 tiến 5, ăn mã', moves: M6.concat([X98, [2, 4, 2, 5, ''], [1, 9, 1, 4, 'Xe 8 tiến 5 bắt mã.'], [2, 5, 2, 6, 'Tốt ăn binh.'], [1, 4, 3, 4, 'Xe ăn mã.'], [2, 6, 2, 7, 'Tốt ăn lại mã.'], [2, 9, 0, 7, 'Tượng đáy không thể mất.'], [0, 0, 1, 0, 'Đen ra xe.'], [6, 5, 6, 4, 'Binh 3 muốn qua sông.'], [4, 2, 6, 4, 'Tượng bay lên ăn binh, chịu thí.'], [3, 4, 6, 4, 'Xe ăn tượng.'], [2, 7, 3, 7, 'Tốt 3 bình 4 tranh tiên.']]), ov: [ring(3, 7, true), ring(1, 0), ring(2, 2)],
            say: '<em>Xe 8 tiến 5 rồi ăn mã.</em> Đen ăn lại mã, Đỏ phải lên tượng giữ tượng đáy. Đỏ có lẽ vẫn nhỉnh, nhưng Đen chấp nhận được. Binh 3 muốn qua sông thì Đen dám thí tượng, vì đã có tốt qua sông và có Tốt 3 bình 4 tranh tiên: xe, pháo, tốt đủ gây sóng gió ở cánh trái Đỏ.' },
          { name: 'Xe 8 tiến 5, thoái mã', moves: M6.concat([X98, [2, 4, 2, 5, ''], [1, 9, 1, 4, 'Xe 8 tiến 5 bắt mã.'], [2, 5, 2, 6, 'Tốt ăn binh.'], [2, 7, 4, 8, 'Thoái mã vào hoa tâm.'], [2, 2, 2, 4, 'Pháo 3 tiến 2 cản xe.']]), ov: [ring(2, 4), arrow([1, 4], [1.6, 4], true)],
            say: '<em>Xe 8 tiến 5 rồi thoái mã.</em> Thoái mã về lý không tồi, nhưng vì xe đứng ở lộ 8, Đen có Pháo 3 tiến 2 cản lại. Đỏ nhất thời không tìm được phương hướng tấn công.' },
          { name: 'Đen: Mã 4 thoái 6', moves: FAKE.slice(0, 19).concat([[3, 4, 5, 3, 'Mã 4 thoái 6.'], [7, 4, 5, 4, 'Xe thuận thế ghim lại.'], [5, 3, 4, 1, 'Mã lại phải về vị trí mã quy tâm.']]), ov: [ring(4, 1, true), ring(5, 4)],
            say: '<em>Sau Xe 2 tiến 5, Đen lùi mã.</em> Đỏ thuận thế đưa xe sang ghim, con mã phải lùi tiếp về trước mặt tướng. Hình mã này rõ ràng không thể chấp nhận.' },
        ] },
        body: [
          ['p', 'Cùng một ý bắt mã, khác một quân xe là khác hẳn kết quả. Bốn thế dưới đây là những chỗ giảng viên đi thử rồi lùi lại.'],
          ['chips'],
          ['say'],
          ['key', 'Xe 8 tiến 5: ý tưởng không sai, nhưng thủ pháp cụ thể có vấn đề. Thay vì tiến xe 8, chỉ cần Xe 2 tiến 5.'],
          ['src', 'Tượng biên: 8:43–9:14. Xe 8 tiến 5: 10:17–11:36. Mã 4 thoái 6: 11:56–12:08.'],
        ] },

      { nav: 'Định thức', title: 'Trực xe Ngũ bát pháo: Đỏ chọn xe nào',
        board: { type: 'chips', items: [
          { name: 'Xe 2 tiến 5 · Pháo 5 bình 4', moves: D.concat([[7, 9, 7, 4, 'Xe 2 tiến 5 bắt mã: biến chủ đạo.'], [3, 4, 2, 6, 'Mã 4 tiến 3 ăn binh, đánh vào pháo.'], [4, 7, 5, 7, 'Pháo 5 bình 4.'], [0, 1, 5, 1, 'Xe 1 bình 6.'], [3, 9, 4, 8, 'Sĩ 6 tiến 5 giữ pháo.'], [7, 2, 8, 2, 'Pháo 8 bình 9 mời đổi xe.'], [7, 4, 7, 0, 'Đỏ buộc phải đổi.'], [6, 2, 7, 0, 'Mã ăn lại.'], [1, 9, 1, 5, 'Xe 8 tiến 4, doạ Mã 3 tiến 4 tranh tiên.'], [2, 6, 3, 4, 'Mã 3 thoái 4 rút về, lại có pháo bắt mã.'], [2, 9, 4, 7, 'Tượng lên làm ngòi cho pháo giữ mã.']]), ov: [ring(4, 7), ring(5, 7), ring(1, 5)],
            say: '<em>Xe 2 tiến 5 là biến mang tính đại diện của cả hệ thống.</em> Mã Đen ăn binh là nước tiên, pháo Đỏ phải động. Với Pháo 5 bình 4: Đen bình xe, mời đổi xe, Đỏ buộc phải đổi. Một biến khá kinh điển, Đỏ hoàn toàn chấp nhận được và hơi ưu một chút.' },
          { name: 'Xe 2 tiến 5 · Pháo 5 bình 6', moves: D.concat([[7, 9, 7, 4, 'Xe 2 tiến 5.'], [3, 4, 2, 6, 'Mã ăn binh.'], [4, 7, 3, 7, 'Pháo 5 bình 6.'], [7, 2, 8, 2, 'Đen mời đổi xe.'], [7, 4, 5, 4, 'Xe 2 bình 4: tránh đổi.']]), ov: [ring(3, 7), arrow([7, 4], [5.4, 4])],
            say: '<em>Khác biệt về bản chất.</em> Với Pháo 5 bình 6, khi Đen mời đổi, Đỏ có thể đi Xe 2 bình 4. Biến này phức tạp hơn một chút. Cả hai cách bình pháo đều khả thi.' },
          { name: 'Xe 8 tiến 4', moves: D.concat([[1, 9, 1, 5, 'Xe tuần hà, đề phòng Tốt 3 tiến 1.']]), ov: [ring(1, 5), { t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }],
            say: '<em>Tuần hà xe.</em> Đỏ không sợ Tốt 3 tiến 1, nhưng cứ để đó cũng hơi kỳ. Nhất là khi xe Đen đã lên, sau này Đỏ bắt mã lộ 4 thì Đen có Xe 1 bình 4 bảo vệ. Nước này khả thi, song với bên Đỏ thì có cảm giác hơi yếu.' },
          { name: 'Xe 8 tiến 6', moves: D.concat([[1, 9, 1, 3, 'Xe 8 tiến 6: cứng rắn hơn.'], [2, 4, 2, 5, 'Sau bao lần nhẫn nhịn, Đen ra tay: Tốt 3 tiến 1.'], [1, 3, 3, 3, 'Xe 8 bình 6 đuổi mã.'], [3, 4, 1, 5, 'Mã 4 tiến 2: một nước tiên.'], [2, 7, 4, 8, 'Đỏ thoái mã.'], [2, 5, 2, 6, 'Đen ăn binh.']]), ov: [ring(3, 3), ring(1, 5), ring(2, 6, true)],
            say: '<em>Xe 8 tiến 6</em> hiện được coi là khá mạnh cho Đỏ, nhưng biến hoá của Đen đa dạng hơn. Biến Tốt 3 tiến 1 này cực kỳ phức tạp, giảng viên để người học tự nghiên cứu.' },
          { name: 'Thực chiến', moves: D.concat([[1, 9, 1, 3, 'Xe 8 tiến 6.'], [7, 2, 7, 6, 'Pháo 8 tiến 4.'], [1, 3, 3, 3, 'Xe 8 bình 6.'], [7, 0, 7, 4, 'Xe 8 tiến 4.']]), ov: [ring(3, 3), ring(7, 4), ring(7, 6)],
            say: '<em>Ván Tạ Tĩnh (tiên thắng) gặp Lý Bỉnh Hiền.</em> Đến đây Đỏ đi một nước hay, khéo léo mở rộng tiên thủ. Nước nào? Giảng viên để ngỏ cho người học.' },
          { name: 'Đen: Pháo 8 tiến 4', moves: M6.concat([X98, [7, 2, 7, 6, 'Pháo 8 tiến 4 phong toả xe Đỏ.']]), ov: [ring(7, 6), arrow([7, 9], [7, 6.5], true)],
            say: '<em>Thay vì ra xe.</em> Về kỳ lý, hoặc tự xuất động xe, hoặc phong toả xe đối phương, cả hai đều được. Pháo 8 tiến 4 là phát minh về sau, hoàn toàn hợp lý. Biến Xe 1 tiến 1 đa dạng hơn nên bài chủ yếu xét nó.' },
        ] },
        body: [
          ['p', 'Tốt 3 tiến 1 là giả tiên, cả hai bên đều hiểu. Vậy sau Xe 9 bình 8 là định thức kinh điển của <em>trực xe Ngũ bát pháo</em>. Theo kỳ lý, mọi quân Đen đã động trừ xe 1, nên Đen đi Xe 1 tiến 1.'],
          ['p', 'Đến lượt Đỏ: đã đến lúc để hai xe phát huy tác dụng. Đi xe nào cũng được, đó là những lựa chọn khác nhau.'],
          ['chips'],
          ['say'],
          ['src', 'Video 13:12–17:35.'],
        ] },

      { nav: 'Ngoại mã', title: 'Mã 3 tiến 2: hơn hai tốt, nhưng khó kiểm soát',
        board: { type: 'line', pre: M8, moves: OUT.slice(11), startCap: 'Sau Mã 8 tiến 7 của Đỏ. Đến lượt Đen.',
          stages: [
            { from: 1, ov: [ring(1, 4), { t: 'band', x0: 3, x1: 5, y0: 0, y1: 4, warn: true }] },
            { from: 2, ov: [arrow([5, 5], [4.2, 3.4]), { t: 'band', x0: 3, x1: 5, y0: 0, y1: 4, warn: true }] },
            { from: 4, ov: [ring(4, 3)] },
            { from: 6, ov: [arrow([4.4, 3], [4.4, 0.4], true)] },
            { from: 8, ov: [ring(4, 3), ring(6, 3)] },
            { from: 10, ov: [ring(4, 3), ring(6, 3), ring(7, 3), { t: 'band', x0: 0, x1: 2, y0: 6, y1: 9, warn: true }], art: 'concorde' },
            { from: 11, ov: [arrow([3.4, 1], [3.4, 7], true), arrow([5.4, 0], [5.4, 7], true), ring(2, 7, true)] },
          ] },
        body: [
          ['p', 'Biến còn lại của Đen là Mã 3 tiến 2, nhảy thành ngoại mã. Như đã nói ở bài ngoại mã phong xe, điểm yếu phổ biến của ngoại mã là <em>trung lộ trống trải</em>. Vậy Đỏ đánh vào trung lộ.'],
          ['zone', { q: 'Mã Đen vừa nhảy ra ngoài. Vùng nào của Đen yếu đi?', answer: 'giữa', ok: 'Đúng. Ngoại mã rời khỏi việc giữ tốt đầu, trung lộ trống trải. Đỏ đi Mã 3 tiến 4 nhắm vào đó.', no: 'Chưa đúng. Hãy xem quân nào còn giữ tốt đầu của Đen.' }],
          ['moves'],
          ['p', 'Phải đánh giá chính xác thế cờ này. Đỏ đã ăn trước hai tốt, ưu thế quân số rất rõ. Mối nguy cũng rõ: đưa một pháo qua còn chấp nhận được, đằng này đưa cả hai pháo, trong khi cánh trái chưa hề động. Mã 8 nhảy lên vẫn đáng lo, vì Đen lúc nào cũng có Xe 4 tiến 6 bắt mã.'],
          ['key', 'Lợi và hại đều rất rõ. Vượt qua được đợt này thì hơn hai binh là có lợi; nhưng muốn chơi tốt cần khả năng kiểm soát cực kỳ mạnh.'],
          ['p', 'Giảng viên luôn phản đối việc coi học khai cuộc là học thuộc lòng. Nhưng có kỳ phổ cần nhớ thì vẫn phải nhớ. Thế này mà không thuộc bài, mang vào thực chiến thì cũng như tung xúc xắc: ra gì được nấy, hoàn toàn dựa vào may rủi.'],
          ['p', 'Hai hướng của Đen từ đây: Xe 4 tiến 6 có thể bị coi là quá vội, Đỏ đi Xe 9 tiến 2 giữ mã. Trực diện hơn là Xe 8 bình 6, như trên bàn.'],
          ['src', 'Video 17:43–21:43.'],
          ['artslot'],
        ] },

      { nav: 'Tổng kết', title: 'Trả lời hai câu hỏi, và Ngũ bát pháo đối Phản cung mã',
        board: { type: 'line', moves: PCM, at: 'end', startCap: 'Thế xuất phát.',
          stages: [
            { from: 4, ov: [ring(5, 2)] },
            { from: 9, ov: [ring(1, 3), ring(4, 7), arrow([1, 3], [2, 3]), arrow([1.2, 2.8], [5.6, 2.8])] },
          ] },
        body: [
          ['h', 'Pháo bất nghi khinh phát'],
          ['p', 'Câu này không nói pháo không được phát động. Nó chỉ nói đừng <em>khinh phát</em>, tức phát động khinh suất, để nhắc ta chú ý rủi ro. Nghiên cứu sâu thì thấy đưa một pháo qua, rủi ro còn khá thấp. Chỉ một số ít trường hợp Đỏ xử lý không tốt, pháo ăn tốt xong mới có nguy cơ bị bắt chết; đó là rủi ro phải chủ động kiểm soát.'],
          ['h', 'Hướng phát triển của pháo 8'],
          ['p', 'Không ngoài hai mục đích: Pháo 8 bình 7 đè mã này, hoặc Pháo 8 bình 3 áp chế mã kia. Bình 7 thì hai mã Đen tạm thời đều không ra được. Bình 3 thì ăn được một tốt, và nếu sau này binh 3 qua sông, nó có thể đóng vai trò cực kỳ quan trọng.'],
          ['key', 'Tư tưởng chiến thuật của Ngũ bát pháo: pháo đã lên thì thế nào cũng phải tìm một con mã để áp chế.'],
          ['p', 'Đổi lại, pháo 8 còn phải tốn thêm một nước để bình. Đen nhờ đó có bù đắp: sau Mã 3 tiến 4, Đen vớt vát lại được ở lộ 7 của Đỏ, và con mã ấy linh hoạt hơn. Mỗi bên đều có được, có mất.'],
          ['h', 'Không chỉ một biến'],
          ['p', 'Ngũ bát pháo là một tổ hợp chiến thuật, không giới hạn ở Bình phong mã. Đối phó Phản cung mã cũng có cách đánh này, như trên bàn. Giảng viên cho rằng đây là biến Đỏ tương đối dễ kiểm soát, gần như xếp được vào ba cách hay nhất để đánh Phản cung mã.'],
          ['moves'],
          ['src', 'Video 21:43–24:38.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Trong ván thực chiến ở phần 6, sau khi Đen đi Xe 8 tiến 4, Đỏ đã đi nước hay nào để mở rộng tiên thủ?',
          'Ở thế cuối phần 7, khi hai xe Đen đã chiếm lộ 4 và lộ 6, hai bên nên xử lý tiếp thế nào?',
          'Biến Xe 8 tiến 6 gặp Tốt 3 tiến 1 "cực kỳ phức tạp". Thử tự đi tiếp vài nước cho cả hai bên.',
          'Sau Tượng 7 tiến 5, nếu Đỏ đi ngay Pháo 8 bình 7 thay vì Mã 8 tiến 7 thì thế cờ khác gì?',
        ],
        goals: [
          'Giải thích được vì sao Đen đáp Pháo 8 tiến 4 bằng Tượng 7 tiến 5, không phải Tượng 3 tiến 5 hay Mã 3 tiến 4.',
          'Nhận ra một nước giả tiên và dám không đỡ nó, như Xe 9 bình 8.',
          'Cân được lợi và hại khi đưa cả hai pháo qua sông để ăn tốt.',
        ],
        mcq: [
          { q: 'Theo nghĩa tiêu chuẩn, Ngũ bát pháo chỉ điều gì?', a: ['Trung pháo, pháo kia đứng yên ở lộ 8', 'Trung pháo cộng nước Pháo 8 tiến 4', 'Hai pháo cùng đứng ở lộ 8'], ok: 1 },
          { q: 'Vì sao Đen không nên lên tượng 3 sau Pháo 8 tiến 4?', a: ['Vì Pháo 8 bình 3 vừa ăn tốt, vừa đè mã, vừa nhắm tượng đáy', 'Vì tượng 3 cản đường xe', 'Vì Đỏ sẽ đổi pháo lấy tượng'], ok: 0, why: 'Một mũi tên trúng ba đích. Lên tượng 7 thì Đỏ chỉ còn trúng hai.' },
          { q: 'Sau Pháo 2 bình 3 của Đen, nước nào là của cao thủ?', a: ['Lên tượng biên để đỡ', 'Xe 8 tiến 5', 'Xe 9 bình 8, vì Tốt 3 tiến 1 chỉ là giả tiên'], ok: 2 },
          { q: 'Đen đi Tốt 3 tiến 1 thật. Đỏ bắt mã bằng xe nào?', a: ['Xe 8 tiến 5', 'Xe 2 tiến 5', 'Không bắt mã, lên tượng'], ok: 1, why: 'Xe ở lộ 8 thì Đen có Pháo 3 tiến 2 cản. Xe 2 tiến 5 rồi thoái mã, mã Đen hết đường.' },
          { q: 'Vì sao Đen chưa nên ra xe ngay sau Mã 8 tiến 7?', a: ['Vì xe sẽ bị pháo ăn', 'Vì Đen phải bổ sĩ trước', 'Vì chỉ ra được hoành xe, và Pháo 8 bình 7 sẽ đè mã, nhắm tượng đáy, cấm Xe 1 bình 4'], ok: 2 },
          { q: 'Điểm yếu phổ biến của ngoại mã mà Đỏ khai thác bằng Mã 3 tiến 4 là gì?', a: ['Trung lộ trống trải', 'Biên trái yếu', 'Tượng đáy không có căn'], ok: 0 },
          { q: 'Trong biến ngoại mã, cái giá Đỏ trả để hơn hai tốt là gì?', a: ['Mất một xe', 'Xe và song pháo đều sang sông, cánh trái chưa động, trước sau không kết nối', 'Tướng bị lộ mặt'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
