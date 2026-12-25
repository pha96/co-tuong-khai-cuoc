// Dữ liệu bài 44: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });
  const band = (x0, x1, y0, y1, warn) => ({ t: 'band', x0, x1, y0, y1, warn });

  const art = {
    riderless: { file: 'tranh/riderless.jpg', w: 1280, h: 948, title: "Cuộc đua ngựa không người cưỡi ở Roma", by: "Théodore Géricault, 1817",
      comp: "Trước vạch xuất phát, các mã phu gồng người ghì những con ngựa đang chồm lên sau sợi dây chắn. Ngựa khoẻ, nhưng chưa con nào được chạy.",
      chess: "Hai tốt của Đen chính là sợi dây ấy: tốt 3 và tốt 7 lên một bước, hai mã chính của Đỏ đứng đó mà không nhảy lên được.",
      ov: [{t:'ring',at:[35,60],r:9,warn:true},{t:'ring',at:[69,58],r:10,warn:true},{t:'line',a:[22,70],b:[96,93]}] },
    epsom: { file: 'tranh/epsom.jpg', w: 1280, h: 899, title: "Cuộc đua ngựa ở Epsom", by: "Théodore Géricault, 1821",
      comp: "Bốn con ngựa phi sát nhau thành một hàng ngang. Con dẫn đầu chỉ hơn một cái đầu.",
      chess: "Đếm nước cũng sát như vậy: bỏ con tượng cao ra, hai bên cùng nhảy hai mã, Đen hơn đúng một nước tốt. Chừng ấy là đủ để mất tiên.",
      ov: [{t:'arrow',a:[92,54],b:[20,54]},{t:'ring',at:[17,54],r:6}] },
    narcissus: { file: 'tranh/narcissus.jpg', w: 1280, h: 1550, title: "Narcissus", by: "Caravaggio, khoảng 1597–1599", tall: true,
      comp: "Chàng trai cúi xuống mặt nước. Nửa dưới tranh là cái bóng lặp lại nửa trên qua một đường ngang.",
      chess: "Sau tám nước, hai bên soi nhau qua con sông: hai pháo biên, hai mã chính, hai xe. Chỉ khác ở hai tốt đã lên của Đen, và khác biệt nằm ở đó.",
      ov: [{t:'line',a:[0,57],b:[100,57]},{t:'ring',at:[29,27],r:14},{t:'ring',at:[30,92],r:12}] },
    hunters: { file: 'tranh/hunters.jpg', w: 1280, h: 911, title: "Thợ săn trong tuyết", by: "Pieter Bruegel Cha, 1565",
      comp: "Nhóm thợ săn và đàn chó lầm lũi về làng, chiến lợi phẩm chỉ có một con cáo. Đi một vòng lớn rồi về gần như tay trắng.",
      chess: "Tượng 3 tiến 5 rồi Tượng 5 thoái 3; Pháo 2 bình 3 rồi Pháo 3 bình 5. Hai quân đi một vòng rồi về chỗ cũ, Đỏ mất tiên.",
      ov: [{t:'ring',at:[31,71],r:11},{t:'arrow',a:[36,72],b:[66,62]}] },
  };

  // Bốn nước đầu: song chính mã gặp Lưỡng đầu xà (0:44–1:22).
  const O4 = [
    [1, 9, 2, 7, 'Đỏ lên mã: thuộc chuỗi khai cuộc tán thủ.'],
    [2, 3, 2, 4, 'Đen tiến tốt 3, ghìm con mã vừa lên.'],
    [7, 9, 6, 7, 'Nước ít gặp trong thực chiến: nhảy tiếp một mã chính, thành song chính mã.'],
    [6, 3, 6, 4, 'Đen tiến tiếp tốt 7: hai tốt kiềm chế cả hai mã của Đỏ.'],
  ];
  // Phương án tốt nhất: tách hai pháo, ra hai xe, rồi xe tuần hà (5:58–7:25).
  const BEST = [
    [7, 7, 8, 7, 'Tách pháo, nhanh chóng ra xe mới là thượng sách.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [8, 0, 7, 0, 'Đen ra xe. Nếu Đỏ nâng xe tuần hà ngay, Đen bình pháo mời đổi, Đỏ không tiện đổi.'],
    [1, 7, 0, 7, 'Tách luôn pháo cánh bên này. Đen không kịp tiến pháo phong xe.'],
    [1, 0, 2, 2, 'Đen nhảy mã thì tốt hơn.'],
    [0, 9, 1, 9, 'Đỏ ra xe.'],
    [0, 0, 1, 0, 'Đen cũng ra xe. Hai bên thành một thế cờ hoàn toàn đối xứng.'],
    [7, 9, 7, 5, 'Đương nhiên vẫn phải là xe tuần hà.'],
    [7, 2, 8, 2, 'Đen bình pháo đấu xe.'],
    [7, 5, 5, 5, 'Đỏ không đổi, bình xe sang lộ 4, và lần này lại hài lòng.'],
  ];
  // Đen nóng vội phong xe, Đỏ đổi sạch hai binh (9:58–10:20).
  const SWEEP = [
    [1, 2, 1, 6, 'Đen nóng vội tiến pháo, muốn phong toả.'],
    [6, 6, 6, 5, 'Đỏ đổi binh 3 trước.'],
    [6, 4, 6, 5, 'Tốt ăn binh.'],
    [5, 5, 6, 5, 'Xe ăn lại và đang bắt mã: một nước tiên.'],
    [6, 2, 5, 4, 'Mã nhảy đi.'],
    [2, 6, 2, 5, 'Đỏ đổi nốt binh bên này.'],
    [2, 4, 2, 5, 'Tốt ăn binh.'],
    [6, 5, 2, 5, 'Xe ăn lại. Trong chớp mắt hai tốt của Lưỡng đầu xà đã bị đổi hết.'],
    [2, 0, 4, 2, 'Đen bay tượng.'],
    [2, 7, 1, 5, 'Mã lập tức nhảy lên, lại thêm đòn phản công.'],
  ];
  // Vu Ấu Hoa tiên thắng Trịnh Duy Đồng (11:39–16:07).
  const GAME = [
    [6, 9, 4, 7, 'Đỏ bay tượng.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7.'],
    [1, 9, 2, 7, 'Đỏ lên mã.'],
    [2, 3, 2, 4, 'Đen tiến nốt tốt 3. Vừa vào cuộc đã đi hai tốt; điểm yếu chắc chắn là ra quân chậm.'],
    [7, 7, 6, 7, 'Lối ít gặp: pháo đứng sau binh 3, nước sau doạ tiến binh. Ý là không cho Đen đi Mã 8 tiến 7.'],
    [7, 0, 8, 2, 'Đen phải nhảy mã biên. Giá trị của nước Tốt 7 tiến 1 vì thế giảm đi một chút.'],
    [7, 9, 8, 7, 'Đỏ cũng ra mã biên.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [1, 0, 2, 2, 'Đen cứ nhảy mã đường đường chính chính. Tiến pháo phong toả lúc này hơi quá đáng.'],
    [7, 9, 7, 5, 'Cuối cùng cũng đi được xe tuần hà. Nhưng cánh phải Đỏ đứng hơi lạ: mã biên không an toàn.'],
    [2, 0, 4, 2, 'Đen bay tượng.'],
    [8, 6, 8, 5, 'Đỏ tiến binh biên.'],
    [7, 2, 5, 2, 'Đen bình pháo mời đổi xe.'],
    [7, 5, 5, 5, 'Đỏ không cam tâm đổi: đổi rồi thì nhất thời không giải quyết được Lưỡng đầu xà.'],
    [3, 0, 4, 1, 'Đen bổ sĩ.'],
    [2, 6, 2, 5, 'Đỏ tiến binh 7 đòi đổi.'],
    [7, 0, 7, 7, 'Rất sắc sảo: xe xuống hỏi thăm pháo và mã biên trước đã.'],
    [4, 7, 6, 9, 'Chưa mất quân: tượng lui về giữ mã, pháo giữ pháo. Nhưng tượng bay lên rồi lại lui, Đen được một tiên.'],
    [2, 4, 2, 5, 'Đen ăn binh.'],
    [5, 5, 2, 5, 'Xe ăn lại.'],
    [8, 2, 6, 3, 'Mã biên xông lên, doạ Mã 7 tiến 5 đạp xe.'],
    [6, 7, 4, 7, 'Đỏ buộc phải bình pháo vào giữa để tránh nước đạp xe.'],
  ];
  const SYM = O4.concat(BEST);

  g.LESSON = {
    no: 44,
    title: 'Lưỡng đầu xà trong khai cuộc tán thủ',
    lede: 'Hai tốt ghìm được hai mã, nhưng làm chậm quân chủ lực; chìa khoá phá giải vẫn là xe tuần hà.',
    source: 'Bài 44 – Lưỡng đầu xà trong khai cuộc tán thủ',
    art,
    sections: [
      { nav: 'Hai tốt ghìm hai mã', title: 'Song chính mã gặp Lưỡng đầu xà',
        board: { type: 'line', moves: O4, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để xem bốn nước đầu.',
          stages: [
            { from: 2, ov: [ring(2, 4), ring(2, 7, true)] },
            { from: 4, ov: [ring(2, 4), ring(6, 4), ring(2, 7, true), ring(6, 7, true), band(0, 8, 5, 5)], art: 'riderless' },
          ] },
        body: [
          ['p', 'Sau Mã 8 tiến 7, Tốt 3 tiến 1, Đỏ thường đi Binh 3 tiến 1, Pháo 8 bình 9, Pháo 2 bình 4 hoặc Pháo 2 bình 5. Còn một nước ít khi xuất hiện: <em>Mã 2 tiến 3</em>. Khi đó nhiều người sẽ cho rằng Đen nên Tốt 7 tiến 1.'],
          ['moves'],
          ['h', 'Ba điểm cần cân nhắc'],
          ['list', [
            '<b>Hiệu suất tối đa:</b> thường thì đối phương một mã chính, một mã biên. Ở đây Đen vừa lên đã lấy hai tốt áp chế cả hai mã.',
            '<b>Cách hoá giải:</b> tốt nhất là xe tuần hà, hầu như không có phương án nào hơn. Đỏ phải nghĩ trước: xe mình sau này có lên tuần hà được không?',
            '<b>Nhược điểm:</b> nguyên tắc khai cuộc là xuất động quân chủ lực. Đen vừa vào cuộc đã tiến hai tốt, tất yếu ra quân chậm.',
          ]],
          ['key', 'Lưỡng đầu xà của Đen lợi hại hơn, hay hai mã ra nhanh của Đỏ chiếm lợi? Đó là câu hỏi của cả bài.'],
          ['src', 'Video 0:40–3:10.'],
          ['artslot'],
        ] },

      { nav: 'Bay tượng', title: 'Bay tượng để đổi binh: không thông kỳ lý',
        board: { type: 'chips', items: [
          { name: 'Dùng tượng đổi binh', pre: O4, art: 'epsom', moves: [
              [6, 9, 4, 7, 'Tượng 3 tiến 5.'], [7, 0, 6, 2, 'Mã 8 tiến 7.'], [2, 6, 2, 5, 'Binh 7 tiến 1.'], [2, 4, 2, 5, 'Tốt ăn binh.'], [4, 7, 2, 5, 'Tượng ăn tốt.'], [1, 0, 2, 2, 'Mã 2 tiến 3.']],
            ov: [ring(2, 5, true), ring(2, 2), ring(6, 2), ring(6, 4)],
            say: '<em>Bay tượng rồi lấy tượng đổi binh.</em> Chỉ qua năm nước, Đen đã giành lại tiên thủ. Con tượng cao không được tính là một nước hiệu quả: sau này nó phần nhiều phải lui về, không lui thì cũng tốn một nước bổ sĩ, lại dễ bị tấn công. Bỏ nó ra thì hai bên cùng nhảy hai mã, mà Đen hơn một nước tốt.' },
          { name: 'Không đổi, ra xe', pre: O4, moves: [
              [6, 9, 4, 7, 'Tượng 3 tiến 5.'], [7, 0, 6, 2, 'Mã 8 tiến 7.'], [1, 7, 0, 7, 'Pháo 8 bình 9.'], [1, 0, 2, 2, 'Mã 2 tiến 3.'], [0, 9, 1, 9, 'Xe 9 bình 8.'], [0, 0, 1, 0, 'Xe 1 bình 2.'], [1, 9, 1, 5, 'Xe 8 tiến 4.'], [1, 2, 0, 2, 'Pháo 2 bình 1.']],
            ov: [arrow([1, 0], [1, 4.5], true), ring(1, 5, true)],
            say: '<em>Không đổi binh, bình pháo ra xe.</em> Đỏ nâng xe lên thì Đen bình pháo mời đổi. Nước đổi này làm Đỏ khá đau đầu, giống thế Lưỡng đầu xà đối Tam bộ hổ ở bài 43.' },
          { name: 'Thí binh trước', pre: O4, moves: [
              [6, 9, 4, 7, 'Tượng 3 tiến 5.'], [7, 0, 6, 2, 'Mã 8 tiến 7.'], [1, 7, 0, 7, 'Pháo 8 bình 9.'], [1, 0, 2, 2, 'Mã 2 tiến 3.'], [0, 9, 1, 9, 'Xe 9 bình 8.'], [0, 0, 1, 0, 'Xe 1 bình 2.'], [6, 6, 6, 5, 'Binh 3 tiến 1.'], [6, 4, 6, 5, 'Tốt ăn binh.'], [1, 9, 1, 5, 'Xe 8 tiến 4.'], [6, 5, 6, 6, 'Tốt 7 tiến 1.']],
            ov: [arrow([6, 6], [6, 6.7], true), ring(6, 7, true), ring(1, 5)],
            say: '<em>Thí binh trước như Tam bộ hổ ở bài 43?</em> Lúc này không hợp. Đen ăn binh, Đỏ nâng xe tuần hà, Đen tiến tốt thêm một bước là được một nước tiên vì mã Đỏ đã nhảy lên rồi. Nếu mã chưa nhảy, nước thí binh này còn khả thi.' },
        ] },
        body: [
          ['p', 'Giả sử Đỏ nghĩ: bay một tượng, sau này Binh 7 tiến 1 rồi dùng tượng để đổi. Cách hoá giải Lưỡng đầu xà tốt nhất là xe tuần hà; dùng tượng giải quyết là một hành động kém hiệu quả.'],
          ['chips'],
          ['say'],
          ['key', 'Khi đếm nước đi hiệu quả, tượng cao không được tính. Phương án bay tượng ở đây có thể làm lỡ thời cơ ra quân.'],
          ['src', 'Video 3:11–5:50.'],
          ['artslot'],
        ] },

      { nav: 'Tách hai pháo', title: 'Pháo 2 bình 1: tách pháo, ra xe, lên tuần hà',
        board: { type: 'line', pre: O4, moves: BEST, startCap: 'Sau Tốt 7 tiến 1, Đỏ đi. Phương án đối phó tốt nhất là gì?',
          stages: [
            { from: 1, ov: [ring(8, 7), arrow([8, 9], [7.3, 9])] },
            { from: 3, ov: [] },
            { from: 5, ov: [ring(0, 7), ring(8, 7)] },
            { from: 8, ov: [{ t: 'line', a: [-0.3, 4.5], b: [8.3, 4.5] }], art: 'narcissus' },
            { from: 9, ov: [band(0, 8, 5, 5), ring(7, 5)] },
            { from: 10, ov: [arrow([7, 0], [7, 4.5], true)] },
            { from: 11, ov: [ring(5, 5), ring(6, 4, true), band(0, 8, 4, 4, true), ring(1, 9), arrow([1, 9], [1, 2.6])] },
          ] },
        body: [
          ['p', 'Đỏ tách pháo phải ra biên để ra xe. Khi Đen cũng ra xe, Đỏ tách nốt pháo trái. Hai bên đi tới một thế hoàn toàn đối xứng, rất thú vị.'],
          ['moves'],
          ['p', 'Lúc trước không đổi xe thì Đỏ không hài lòng, sao bây giờ lại hài lòng? Vì Đen đã lên Lưỡng đầu xà: <em>tốt 7 chắn mất đường ngang của xe lộ 8</em>. Xe 8 tiến 4 không sang được cánh kia. Xe 8 tiến 8 thì Đỏ bổ sĩ chặn lại. Xe 8 tiến 6 nhất thời cũng không qua được.'],
          ['key', 'Sau Xe 2 bình 4, Đỏ sẽ có Binh 7 tiến 1. Đổi xong, xe Đỏ đánh sang cánh phải của Đen, nơi xe Đen không kịp sang chi viện.'],
          ['src', 'Video 5:50–8:24.'],
          ['artslot'],
        ] },

      { nav: 'Vì sao Pháo 8 bình 9', title: 'Vì sao phải tách pháo trái trước',
        board: { type: 'chips', items: [
          { name: 'Đen phong xe?', pre: O4.concat(BEST.slice(0, 5)), moves: [
              [7, 2, 7, 6, 'Pháo 8 tiến 4.'], [0, 9, 1, 9, 'Xe 9 bình 8.'], [1, 2, 4, 2, 'Pháo 2 bình 5.'], [1, 9, 1, 1, 'Xe 8 tiến 8.']],
            ov: [ring(1, 1), ring(1, 0, true), ring(0, 0, true), ring(7, 6)],
            say: '<em>Đen tiến pháo phong xe ngay?</em> Đỏ ra xe trái lập tức, xe, mã, pháo cánh này của Đen đều khó xử. Pháo tránh đi một nước thì Xe 8 tiến 8 thành thế xe phong mã, một hình thế phong mã đứng đầu bảng. Đen không thể chấp nhận.' },
          { name: 'Xe 2 tiến 4 sớm', pre: O4.concat(BEST.slice(0, 4)), moves: [
              [7, 9, 7, 5, 'Xe 2 tiến 4.'], [7, 2, 8, 2, 'Pháo 8 bình 9.'], [7, 5, 5, 5, 'Xe 2 bình 4.'], [1, 0, 2, 2, 'Mã 2 tiến 3.'], [2, 6, 2, 5, 'Binh 7 tiến 1.'], [2, 4, 2, 5, 'Tốt ăn binh.'], [5, 5, 2, 5, 'Xe ăn tốt.'], [1, 2, 1, 1, 'Pháo 2 thoái 1.']],
            ov: [ring(1, 1), ring(2, 5, true)],
            say: '<em>Không tách pháo trái, đi Xe 2 bình 4 rồi đổi binh ngay.</em> Đổi xong, Đen Pháo 2 thoái 1, ung dung tiến hành một pha đổi quân. Áp lực lên cánh này nhỏ hơn, Đen còn có đòn phản công.' },
          { name: 'Pháo 8 bình 9 muộn', pre: O4.concat(BEST.slice(0, 4)), moves: [
              [7, 9, 7, 5, 'Xe 2 tiến 4.'], [7, 2, 8, 2, 'Pháo 8 bình 9.'], [7, 5, 5, 5, 'Xe 2 bình 4.'], [1, 0, 2, 2, 'Mã 2 tiến 3.'], [1, 7, 0, 7, 'Pháo 8 bình 9.'], [2, 2, 1, 4, 'Mã 3 tiến 2.'], [2, 6, 2, 5, 'Binh 7 tiến 1.'], [2, 4, 2, 5, 'Tốt ăn binh.'], [5, 5, 2, 5, 'Xe ăn tốt.'], [2, 0, 4, 2, 'Tượng 3 tiến 5.']],
            ov: [ring(1, 4), band(1, 1, 2, 8, true), ring(4, 2)],
            say: '<em>Đợi Đen nhảy mã rồi mới Pháo 8 bình 9.</em> Đen sẽ không ra xe nữa mà đi Mã 3 tiến 2, ngoại mã phong xe. Đỏ đổi tốt, Đen bay tượng: Đỏ không còn uy hiếp thực chất nào với cánh phải của Đen.' },
        ] },
        body: [
          ['p', 'Nước Binh 7 tiến 1 sau này uy hiếp cánh phải của Đen. Nó có liên quan lớn tới Pháo 8 bình 9 không? Có. Nếu Đỏ không đưa xe lộ 8 ra kiềm chế Đen trước, kết quả khác hẳn.'],
          ['chips'],
          ['say'],
          ['key', 'Ra xe trái trước để ghìm xe, pháo cánh phải của Đen. Sau đó xe tuần hà mới đổi binh và đánh sang cánh ấy.'],
          ['src', 'Video 6:11–6:56 và 8:24–9:33.'],
        ] },

      { nav: 'Đổi sạch hai tốt', title: 'Xe tuần hà hoá giải Lưỡng đầu xà',
        board: { type: 'line', pre: SYM, moves: SWEEP, startCap: 'Sau Xe 2 bình 4, Đen đi. Đỏ sắp có Binh 7 đổi, Mã 7 tiến 6 rồi Pháo 9 bình 7 đánh vào lộ 3 của Đen.',
          stages: [
            { from: 0, ov: [ring(5, 5), arrow([1, 9], [1, 2.6]), ring(1, 2, true)] },
            { from: 1, ov: [ring(1, 6), band(1, 1, 7, 8, true)] },
            { from: 2, ov: [ring(6, 5)] },
            { from: 4, ov: [arrow([6, 5], [6, 2.5], true), ring(6, 2, true)] },
            { from: 5, ov: [] },
            { from: 8, ov: [band(0, 8, 5, 5), ring(2, 5)] },
            { from: 10, ov: [ring(1, 5), ring(2, 5)] },
          ] },
        body: [
          ['p', 'Xe và pháo cánh phải của Đen đang bị xe lộ 8 của Đỏ kiềm chế, không tiện di chuyển. Nếu Đen nóng vội đi <em>Pháo 2 tiến 4</em> để phong toả, Đỏ đổi binh 3 trước, được một nước tiên bắt mã, rồi đổi tiếp binh 7.'],
          ['moves'],
          ['key', 'Kiềm chế đối phương trên lộ 8, rồi dùng xe tuần hà ở cánh kia để đả thông trận hình. Lối tấn công này gặp rất nhiều trong thực chiến.'],
          ['p', 'Ví dụ này hiếm: trong thực chiến Lưỡng đầu xà rất khó áp chế được cả hai mã của đối phương. Đa số trường hợp ra sao thì xem ván cờ ở phần sau.'],
          ['src', 'Video 9:33–11:26.'],
        ] },

      { nav: 'Vu Ấu Hoa – Trịnh Duy Đồng', title: 'Ván thực chiến: Phi tượng gặp hai tốt',
        board: { type: 'line', moves: GAME, startCap: 'Thế xuất phát. Đặc cấp đại sư Vu Ấu Hoa đi tiên thắng đặc cấp đại sư Trịnh Duy Đồng.',
          stages: [
            { from: 4, ov: [ring(2, 4), ring(6, 4), ring(2, 7, true)] },
            { from: 5, ov: [ring(6, 7), arrow([6, 6], [6, 4.6])] },
            { from: 6, ov: [ring(8, 2)] },
            { from: 11, ov: [band(0, 8, 5, 5), ring(7, 5), ring(8, 7, true), ring(6, 7, true)] },
            { from: 12, ov: [] },
            { from: 18, ov: [ring(7, 7), ring(8, 7, true), ring(6, 7, true)] },
            { from: 19, ov: [arrow([4, 7], [6, 9], true)], art: 'hunters' },
            { from: 22, ov: [ring(6, 3), ring(2, 5, true)] },
            { from: 23, ov: [ring(4, 7), ring(2, 5)] },
          ] },
        body: [
          ['p', 'Sau bốn nước, Đỏ không thể nhảy mã phải lên như ví dụ trước. Nhưng mã ấy vẫn phải xuất động. Đỏ có hai lối: động xe trái (Pháo 8 bình 9, hoặc Xe 9 tiến 1) hay động xe phải (nhảy mã biên, hoặc Mã 2 tiến 4, rồi ra xe).'],
          ['moves'],
          ['h', 'Bình luận sau Pháo 3 bình 5'],
          ['list', [
            'Đỏ thiệt tiên khá nhiều: Tượng 3 tiến 5 rồi lại Tượng 5 thoái 3; Pháo 2 bình 3 rồi lại Pháo 3 bình 5.',
            'Đen giành lại tiên thủ là không cần bàn.',
            'Đỏ cũng có bù đắp: đã đổi được binh 7, xe trên lộ 7 đứng khá tốt, lại bày được trung pháo. Từ một khai cuộc tán thủ, ván cờ chuyển thành khai cuộc mang tính tấn công.',
          ]],
          ['key', 'Một mã chính, một mã biên là để mã biên được yên ổn. Mã biên không an toàn thì thà nhảy mã chính còn hơn.'],
          ['p', 'Về sau Vu Ấu Hoa thắng nhờ công lực trung cuộc thâm hậu, nhưng ở thế này Đỏ vẫn đang thiệt.'],
          ['src', 'Video 11:26–17:07.'],
          ['artslot'],
        ] },

      { nav: 'Hai nước rẽ', title: 'Hai nước rẽ trong ván: phong xe và tách pháo',
        board: { type: 'chips', items: [
          { name: 'Đen Pháo 8 tiến 4?', pre: GAME.slice(0, 9), moves: [
              [7, 2, 7, 6, 'Pháo 8 tiến 4.'], [1, 7, 0, 7, 'Pháo 8 bình 9.'], [1, 0, 2, 2, 'Mã 2 tiến 3.'], [0, 9, 1, 9, 'Xe 9 bình 8.'], [0, 0, 1, 0, 'Xe 1 bình 2.'], [1, 9, 1, 3, 'Xe 8 tiến 6.']],
            ov: [ring(1, 3), ring(2, 2, true), ring(7, 6), ring(6, 4, true)],
            say: '<em>Đen tiến pháo phong toả ở nước thứ 5.</em> Đỏ tách pháo trái, ra xe rồi Xe 8 tiến 6 đánh thẳng sang. Trận hình Đen mỏng vì ngay từ đầu đã tiến hai tốt; pháo đi rồi thì mã lộ 3 gặp khó; lại thêm mã biên, Đỏ chỉ cần Mã 3 tiến 4 xông lên là tốt của Đen mất ngay. Thế cờ Đen không hài hoà.' },
          { name: 'Đỏ tách pháo?', pre: GAME.slice(0, 10), moves: [
              [1, 7, 0, 7, 'Pháo 8 bình 9.'], [0, 0, 1, 0, 'Xe 1 bình 2.'], [0, 9, 1, 9, 'Xe 9 bình 8.'], [1, 2, 1, 6, 'Pháo 2 tiến 4.']],
            ov: [ring(1, 6), band(1, 1, 7, 8, true), ring(1, 9, true)],
            say: '<em>Đỏ tách pháo trái ở nước thứ 6.</em> Không kịp: Đen ra xe, Đỏ ra xe là bị phong toả ngay. Xe không ra được.' },
        ] },
        body: [
          ['p', 'Hai chỗ rẽ thầy Triệu dừng lại phân tích. Một của Đen ở nước thứ 5, một của Đỏ ở nước thứ 6, đều quanh chuyện phong xe.'],
          ['chips'],
          ['say'],
          ['src', 'Video 13:43–14:28 và 17:35–17:45.'],
        ] },

      { nav: 'Xe 9 tiến 1', title: 'Đề xuất: Xe 9 tiến 1 thay cho Xe 2 tiến 4',
        board: { type: 'line', pre: GAME.slice(0, 10), moves: [
            [0, 9, 0, 8, 'Xe phải tạm thời không động. Nâng xe trái lên một bước.'],
            [1, 2, 0, 2, 'Nếu Đen tách pháo.'],
            [0, 8, 3, 8, 'Xe bình sang lộ 6.'],
            [0, 0, 1, 0, 'Đen ra xe.'],
            [1, 7, 0, 7, 'Pháo tránh đi.'],
            [2, 0, 4, 2, 'Đen bay tượng cũng rất bình thường.'],
            [6, 6, 6, 5, 'Đỏ tiến binh 3 đòi đổi.'],
            [6, 4, 6, 5, 'Tốt ăn binh.'],
            [3, 8, 3, 5, 'Xe 6 tiến 3 lên tuần hà, sẽ ăn lại tốt. Đỏ điều xe bổ sung quân lực cho cánh này.'],
          ], startCap: 'Ván Vu Ấu Hoa – Trịnh Duy Đồng sau nước thứ 5 của Đen, Đỏ đi. Trong ván Đỏ đi Xe 2 tiến 4.',
          stages: [
            { from: 0, ov: [ring(8, 7, true), ring(6, 7, true)] },
            { from: 1, ov: [ring(0, 8)] },
            { from: 3, ov: [ring(3, 8)] },
            { from: 7, ov: [ring(6, 5)] },
            { from: 9, ov: [arrow([3, 5], [5.6, 5]), ring(6, 5, true), ring(2, 4), band(0, 8, 4, 4, true)] },
          ] },
        body: [
          ['p', 'Nguyên nhân Đỏ bị thiệt trong ván rất đơn giản: khi nâng Xe 2 tiến 4 tuần hà, Đỏ để lộ một điểm yếu khá lớn ở con mã và con pháo cánh phải. Nước ấy không đặc biệt sáng suốt.'],
          ['moves'],
          ['p', 'Tốt 3 của Đen còn đứng đó nên xe Đen không đi được Xe 2 tiến 4. Trong một thời gian dài xe này không chi viện được cho cánh trái, Đỏ vẫn có thể tạo sóng gió ở cánh ấy.'],
          ['h', 'Tổng kết về Lưỡng đầu xà'],
          ['list', [
            'Là chiến thuật rất quan trọng: làm linh hoạt quân mình, áp chế quân đối phương.',
            'Nhược điểm thứ nhất: đi quân nhỏ nên chậm hiệu suất ra quân chủ lực.',
            'Nhược điểm thứ hai: xe tuần hà của chính mình không nâng lên được, xe cánh này không sang cánh kia chi viện được.',
            'Quan trọng nhất: muốn phá Lưỡng đầu xà, cách tốt nhất là xe tuần hà.',
          ]],
          ['src', 'Video 17:07–19:56.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm',
        openq: [
          'Bạn đã bao giờ dùng Lưỡng đầu xà để ghìm cả hai mã của đối phương chưa? Ván đó quân chủ lực của bạn ra có chậm không?',
          'Trước khi lên Lưỡng đầu xà, xe của bạn sau này còn sang được cánh kia không?',
          'Trong ván Vu Ấu Hoa – Trịnh Duy Đồng, Đỏ nâng xe tuần hà để lộ điểm yếu ở mã biên là cố ý hay vô ý?',
          'Ở thế đối xứng sau tám nước, nếu Đen được đi trước thì có làm được điều Đỏ làm không?',
        ],
        goals: [
          'Nêu được ưu điểm và hai nhược điểm của Lưỡng đầu xà.',
          'Gặp hai tốt ghìm hai mã, biết tìm đường cho xe lên tuần hà thay vì dùng tượng đổi binh.',
          'Hiểu vì sao phải ra xe ghìm một cánh trước rồi mới dùng xe tuần hà đổi binh.',
        ],
        mcq: [
          { q: 'Cách hoá giải Lưỡng đầu xà tốt nhất là gì?', a: ['Bay tượng rồi dùng tượng đổi binh', 'Xe tuần hà', 'Nhảy mã biên'], ok: 1 },
          { q: 'Vì sao tượng cao không được tính là một nước đi hiệu quả?', a: ['Vì sau này phần nhiều nó phải lui về, hoặc tốn thêm nước bổ sĩ, lại dễ bị tấn công', 'Vì tượng không qua được sông', 'Vì tượng cản đường pháo'], ok: 0 },
          { q: 'Ở thế đối xứng, sau Xe 2 tiến 4, Pháo 8 bình 9 của Đen, vì sao Đỏ tránh đổi xe mà vẫn hài lòng?', a: ['Vì Đỏ hơn một binh', 'Vì pháo Đen bị bắt', 'Vì tốt 7 của Đen chắn đường ngang, xe lộ 8 của Đen không sang được cánh kia'], ok: 2 },
          { q: 'Đỏ tách pháo trái (Pháo 8 bình 9) rồi ra xe trước khi đổi binh 7 để làm gì?', a: ['Để đổi xe', 'Để ghìm xe, pháo cánh phải của Đen, khiến cánh đó thiếu quân chi viện', 'Để giữ binh biên'], ok: 1 },
          { q: 'Nhược điểm nào của Lưỡng đầu xà được nhắc trong bài?', a: ['Làm chậm quân chủ lực và tự chặn đường xe tuần hà của mình', 'Mất tốt đầu', 'Lộ mặt tướng'], ok: 0 },
          { q: 'Trong ván thực chiến, Đỏ thiệt tiên vì những nước nào?', a: ['Ra hai xe quá sớm', 'Tiến binh biên hai lần', 'Tượng bay lên rồi lui về, pháo bình lộ 3 rồi lại bình vào giữa'], ok: 2 },
          { q: 'Thầy Triệu đề xuất nước nào thay cho Xe 2 tiến 4 trong ván?', a: ['Pháo 8 bình 9', 'Xe 9 tiến 1', 'Mã 3 tiến 4'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
