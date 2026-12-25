// Dữ liệu bài 43: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });
  const band = (x0, x1, y0, y1, warn) => ({ t: 'band', x0, x1, y0, y1, warn });

  const art = {
    rousseau_tiger: { file: 'tranh/rousseau_tiger.jpg', w: 1280, h: 1023, title: "Bất ngờ! (Hổ trong cơn giông nhiệt đới)", by: "Henri Rousseau, 1891",
      comp: "Con hổ nép mình trong bụi rậm, thân thu lại, nhe nanh chực vồ. Nó chưa nhảy, nhưng ai nhìn cũng thấy hiểm hoạ.",
      chess: "Tam bộ hổ: mã, xe, pháo đi ba nước là xe đã nằm sẵn trên lộ thông. Chưa đánh gì, nhưng Đỏ không dám đưa xe ra đổi.",
      ov: [{t:'ring',at:[37,66],r:19,warn:true}] },
    hydra_moreau: { file: 'tranh/hydra_moreau.jpg', w: 1280, h: 1498, title: "Hercules và con rắn Hydra ở Lerna", by: "Gustave Moreau, 1876",
      comp: "Hercules đứng bên trái, con rắn nhiều đầu dựng thẳng bên phải. Giữa hai bên là một khoảng trống; chưa ai ra đòn.",
      chess: "Lưỡng đầu xà đối Tam bộ hổ vừa định hình: hai bên đều đạt mục đích, đứng nhìn nhau. Trận đánh bắt đầu từ nước sau.",
      ov: [{t:'ring',at:[24,64],r:10},{t:'ring',at:[64,48],r:13,warn:true},{t:'line',a:[35,58],b:[53,52]}] },
    daniel_lions: { file: 'tranh/daniel_lions.jpg', w: 1280, h: 866, title: "Daniel trong hang sư tử", by: "Peter Paul Rubens, khoảng 1614–1616",
      comp: "Một người ngồi giữa bầy sư tử vây kín bốn phía, vậy mà không con nào chạm tới anh ta.",
      chess: "Xe Đen ăn tượng rồi nằm sâu trong trận Đỏ. Đỏ lấy pháo đóng cửa, nhưng thực chiến chứng minh con xe này không bắt được.",
      ov: [{t:'ring',at:[67,42],r:11},{t:'ring',at:[12,42],r:7,warn:true},{t:'ring',at:[36,33],r:7,warn:true},{t:'ring',at:[30,72],r:8,warn:true},{t:'ring',at:[69,84],r:7,warn:true},{t:'ring',at:[91,62],r:7,warn:true}] },
    anghiari: { file: 'tranh/anghiari.jpg', w: 1179, h: 857, title: "Trận Anghiari (bản chép theo Leonardo)", by: "Peter Paul Rubens, khoảng 1603",
      comp: "Bốn kỵ sĩ và ngựa quấn chặt vào nhau giành một cán cờ. Không ai rút ra được khỏi đám đánh.",
      chess: "Trận hình kỳ lạ sau Tượng 3 tiến 5: xe Đen kẹt trong lòng Đỏ, binh Đỏ kẹt trong lòng Đen. Hai bên chỉ còn cách đánh tiếp.",
      ov: [{t:'ring',at:[50,36],r:17},{t:'line',a:[5,38],b:[62,22]}] },
    fogwarning: { file: 'tranh/fogwarning.jpg', w: 1280, h: 801, title: "Báo hiệu sương mù", by: "Winslow Homer, 1885",
      comp: "Người đánh cá ngừng tay chèo, ngoái nhìn dải sương và con tàu mẹ ở chân trời. Anh ta đang cân nhắc trước khi chèo tiếp.",
      chess: "Sau Xe 8 bình 3, Đỏ cũng phải dừng lại mà chọn: giữ binh để quyết chiến, hay bỏ binh, bay tượng, ra mã cho yên.",
      ov: [{t:'ring',at:[39,22],r:5},{t:'arrow',a:[44,22],b:[76,32]},{t:'ring',at:[80,33],r:3.5}] },
  };

  // Bảy nước đầu: Trung pháo tiến Binh 3 đối Tam bộ hổ, rồi Lưỡng đầu xà (0:09–4:11).
  const BASE = [
    [7, 7, 4, 7, 'Pháo vào trung lộ.'],
    [7, 0, 6, 2, 'Đen lên mã giữ tốt đầu.'],
    [6, 6, 6, 5, 'Ngay nước thứ hai Đỏ đã tiến Binh 3: từ giờ Đen không lên được Tốt 7 nữa.'],
    [8, 0, 7, 0, 'Dù Đỏ đi gì, Đen ra xe chắc chắn không sai.'],
    [7, 9, 6, 7, 'Đỏ lên mã phải.'],
    [7, 2, 8, 2, 'Pháo 8 bình 9: thế Tam bộ hổ. Xe Đen chiếm lộ, Đỏ không thể đi ngay Xe 1 bình 2 để đổi xe.'],
    [2, 6, 2, 5, 'Xe chưa ra được thì tiến binh: Lưỡng đầu xà, lên trước một nước để chờ mã Đen.'],
  ];
  // Đen đi Xe 8 tiến 4 ngay thì không hay (6:10–8:49).
  const EARLY = [
    [7, 0, 7, 4, 'Xe tuần hà là cách chống Lưỡng đầu xà hiệu quả nhất. Nhưng lúc này lại không hay.'],
    [8, 9, 7, 9, 'Đỏ mời đổi xe. Đổi xong thì Đen không còn xe tuần hà để hoá giải Lưỡng đầu xà.'],
    [7, 4, 3, 4, 'Đen phải tránh. Nước sau rõ ràng vẫn phải là Tốt 3 tiến 1.'],
    [1, 7, 1, 5, 'Đỏ nâng pháo lên trước, chờ sẵn.'],
    [2, 3, 2, 4, 'Đen tiến tốt đòi đổi.'],
    [6, 7, 5, 5, 'Mã nhảy lên đạp xe. Cú đạp này khá đau.'],
    [3, 4, 5, 4, 'Xe tránh sang lộ 6.'],
    [4, 7, 5, 7, 'Pháo bình sang đuổi tiếp.'],
    [5, 4, 4, 4, 'Xe lại phải tránh.'],
    [2, 5, 2, 4, 'Lúc này Đỏ mới ăn tốt 3.'],
    [4, 4, 2, 4, 'Đen bình xe ăn lại binh.'],
    [2, 9, 4, 7, 'Đổi xong, đếm nước: Đỏ đã ra xe, mã, song pháo. Xe Đen đi tới ba nước.'],
    [1, 0, 2, 2, 'Đen lên mã.'],
    [1, 9, 2, 7, 'Đỏ cũng lên mã. Cấu trúc này rất lý tưởng, Đỏ ưu thế là không cần bàn.'],
  ];
  // Biến chính: Tốt 3 tiến 1 thí tốt ra xe nhanh, Đỏ quyết chiến bằng Binh 7 bình 6 (8:52–11:22).
  const MAIN = [
    [2, 3, 2, 4, 'Đen quyết đoán tiến tốt 3.'],
    [2, 5, 2, 4, 'Đỏ phải ăn, không còn cách nào khác.'],
    [7, 0, 7, 4, 'Giờ xe mới lên tuần hà, đuổi binh. Đỏ không thể đi Xe 1 bình 2 nữa: Đen bình xe ăn binh rất thoải mái.'],
    [2, 4, 2, 3, 'Binh đành xông tiếp.'],
    [7, 4, 2, 4, 'Xe 8 bình 3 truy theo: lấy nhanh đánh chậm, ép Đỏ tỏ thái độ. Ổn định hay tấn công?'],
    [2, 3, 3, 3, 'Muốn quyết chiến thì chỉ có một đường: phải giữ được con binh này.'],
    [2, 4, 2, 9, 'Bù lại, Đen ăn được một tượng và đang bắt mã.'],
    [1, 7, 2, 7, 'Pháo chặn lại, không cho xe quay về: đóng cửa đánh chó. Nhưng thực chiến chứng minh xe này không bắt được.'],
    [0, 3, 0, 4, 'Nước của Hồng Trí. Ý sâu: Xe 1 tiến 3 bắt binh, rồi Xe 1 bình 2 bắt mã.'],
    [6, 7, 4, 8, 'Không bắt được xe thì đuổi nó đi.'],
    [2, 9, 2, 8, 'Xe lùi một bước.'],
    [1, 9, 0, 7, 'Mã ra biên, đuổi xe lần nữa.'],
    [2, 8, 3, 8, 'Xe bình sang lộ 4.'],
    [0, 7, 2, 6, 'Mã lên làm ngòi cho pháo đánh tượng.'],
    [2, 0, 4, 2, 'Đen bay tượng. Hai bên thành một trận hình rất kỳ lạ.'],
  ];
  // Tưởng Xuyên tiên thắng Hồng Trí (11:51–12:13).
  const JIANG = [
    [0, 9, 1, 9, 'Trong ván đó Đỏ ra xe.'],
    [1, 0, 3, 1, 'Mã 2 tiến 4, quải giác mã.'],
    [3, 3, 2, 3, 'Đỏ không muốn mất binh, cho nó chạy đi.'],
    [0, 0, 1, 0, 'Đen ra xe.'],
    [2, 3, 2, 2, 'Binh xông xuống để tạo uy hiếp.'],
    [1, 2, 0, 2, 'Đen bình pháo để đổi xe.'],
    [1, 9, 1, 0, 'Đỏ đổi xe.'],
    [3, 1, 1, 0, 'Mã ăn lại. Đen khá hài lòng: được một tượng, đổi được một xe, cánh trái Đỏ trống trải.'],
  ];
  // Binh 6 bình 5, Xe 4 thoái 2, Mã 7 tiến 8, Xe 1 tiến 3 (13:16–15:09).
  const SAFE = [
    [3, 3, 4, 3, 'Đa số trường hợp Đỏ chọn ăn tốt đầu.'],
    [3, 8, 3, 6, 'Lùi xe đuổi mã trước.'],
    [2, 6, 1, 4, 'Mã chắc chắn nhảy lên đây.'],
    [0, 0, 0, 3, 'Rồi mới nâng xe: ra xe kiểu tiểu xuất xa, nhanh chóng phát huy tác dụng.'],
  ];
  // Nhiếp Thiết Văn tiên thua Từ Siêu (15:36–17:17).
  const NIE = [
    [4, 3, 4, 2, 'Binh 5 tiến 1, lợi dụng xe Đen đang ở nơi hiểm địa: pháo Đen mà ăn binh thì Đỏ đánh lại, mã mở ra bắt xe.'],
    [3, 0, 4, 1, 'Bổ sĩ trước, nếu không binh bình sang là chiếu tướng bắt mã. Có lẽ là nước Đen đã chuẩn bị sẵn.'],
    [0, 9, 2, 9, 'Đỏ không thể xông binh tiếp. Lý trí nhất là mau đưa xe ra.'],
    [0, 3, 1, 3, 'Đen thuận thế bắt mã. Con mã này không chạy được nữa.'],
    [2, 7, 1, 7, 'Đỏ đã nghĩ sẵn đối sách: pháo đánh xe.'],
    [1, 3, 1, 4, 'Xe ăn mã.'],
    [1, 7, 1, 2, 'Pháo đánh pháo.'],
    [1, 4, 1, 2, 'Xe lùi ăn pháo. Đỏ thí trả lại quân.'],
    [8, 9, 7, 9, 'Đỏ đưa nốt xe còn lại ra.'],
    [6, 0, 4, 2, 'Đen lấy tượng ăn binh. Đỏ thiếu một quân nhưng đang ở thế công; hai bên đều còn chơi tiếp được.'],
  ];
  const TO_FORK = BASE.concat(MAIN.slice(0, 5));
  const TO_WEIRD = BASE.concat(MAIN);

  g.LESSON = {
    no: 43,
    title: 'Lưỡng đầu xà đại chiến Tam bộ hổ',
    lede: 'Đen thí tốt để ra xe nhanh, Đỏ phải chọn giữa ổn định và quyết chiến.',
    source: 'Bài 43 – Lưỡng đầu xà đại chiến Tam bộ hổ',
    art,
    sections: [
      { nav: 'Binh 3 và Tam bộ hổ', title: 'Tiến Binh 3 ở nước thứ hai, Đen đáp Tam bộ hổ',
        board: { type: 'line', moves: BASE.slice(0, 6), startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để xem sáu nước đầu.',
          stages: [
            { from: 3, ov: [ring(6, 5), ring(6, 3, true)] },
            { from: 4, ov: [arrow([7.4, 0], [7.4, 6.4])] },
            { from: 6, ov: [arrow([7.4, 0], [7.4, 6.4]), ring(8, 9, true), ring(6, 2), ring(8, 2)], art: 'rousseau_tiger' },
          ] },
        body: [
          ['p', 'Trung pháo đối Bình phong mã, Đỏ đi <em>Binh 3 tiến 1</em> ngay ở nước thứ hai. Đây là một lựa chọn mang tính chiến lược: trong khai cuộc, bên có chuẩn bị chiếm ưu trước bên không chuẩn bị.'],
          ['p', 'Binh 3 đã lên thì Đen không lên được Tốt 7. Gặp đối thủ quen thế tiến Binh 7, ta đi trước nước Binh 3 để đưa họ vào vùng họ không quen; họ sẽ tốn thời gian suy nghĩ hơn, và chưa chắc đối phó tốt.'],
          ['moves'],
          ['key', 'Mới học khai cuộc thì chỉ lo được cho mình. Khi hệ thống của mình đã gần xong, phải nhìn sang đối thủ: phát huy sở trường, tránh sở đoản, đánh vào chỗ yếu của địch.'],
          ['p', 'Sau Mã 2 tiến 3, Đen có hai lựa chọn: Tốt 3 tiến 1 hoặc Pháo 8 bình 9. Bài này bàn về <em>Pháo 8 bình 9</em>, tức Tam bộ hổ. Ưu thế lớn nhất của nó là chiếm được lộ xe.'],
          ['src', 'Video 0:09–3:13.'],
          ['artslot'],
        ] },

      { nav: 'Hai lối của Đỏ', title: 'Ngũ bát pháo hay Lưỡng đầu xà',
        board: { type: 'chips', items: [
          { name: 'Mã 8 tiến 7', pre: BASE.slice(0, 6), moves: [
              [1, 9, 2, 7, 'Mã 8 tiến 7.'], [2, 3, 2, 4, 'Tốt 3 tiến 1.'], [1, 7, 1, 3, 'Pháo 8 tiến 4.'] ],
            ov: [ring(4, 7), ring(1, 3), band(0, 8, 3, 3)],
            say: '<em>Mã 8 tiến 7.</em> Một biến rất kinh điển. Đen khả năng cao phải đi Tốt 3 tiến 1, Đỏ Pháo 8 tiến 4 thành Ngũ bát pháo. Cấu trúc giống biến phong pháo đã học với Sĩ giác pháo, chỉ khác bây giờ là trung pháo: một số chiến pháp cố định là nhất quán. Đây không phải chủ đề của bài.' },
          { name: 'Binh 7 tiến 1', moves: BASE, art: 'hydra_moreau',
            ov: [ring(2, 5), ring(6, 5), ring(6, 2, true), arrow([7.4, 0], [7.4, 6.4])],
            say: '<em>Binh 7 tiến 1.</em> Đen không đi kiểu anh tiến một binh, tôi tiến một tốt, mà chọn ra xe. Xe Đỏ tạm chưa xuất động được, vậy Đỏ tiến binh thành Lưỡng đầu xà. Đỏ đang đánh trung lộ nên Đen khó nhảy mã biên, về sau vẫn phải lên mã chính; Đỏ lên Lưỡng đầu xà trước một nước để chờ.' },
        ] },
        body: [
          ['p', 'Đến đây Đỏ có khoảng hai biến hoá chính.'],
          ['chips'],
          ['say'],
          ['key', 'Trong khai cuộc, nếu Lưỡng đầu xà áp chế được mã đối phương và làm thoáng hai mã của mình, thì khi các cục bộ khác ngang nhau, ta được lợi rất lớn. Làm cho mã linh hoạt là rất quan trọng.'],
          ['p', 'Thế trận này gọi là <em>Lưỡng đầu xà đối Tam bộ hổ</em>. Nó thường gặp vì cả hai bên đều đạt được mục đích của mình và đều hợp kỳ lý. Tiếp theo mới là trọng điểm.'],
          ['src', 'Video 3:13–5:42.'],
          ['artslot'],
        ] },

      { nav: 'Xe tuần hà vội', title: 'Xe 8 tiến 4 ngay: Đỏ mời đổi xe',
        board: { type: 'line', pre: BASE, moves: EARLY, startCap: 'Lưỡng đầu xà đối Tam bộ hổ, Đen đi. Xe đã ra nhanh thì phải cho nó phát huy tác dụng.',
          stages: [
            { from: 1, ov: [band(0, 8, 4, 4), ring(7, 4)] },
            { from: 2, ov: [arrow([7, 9], [7, 4.4]), ring(7, 4, true)] },
            { from: 3, ov: [ring(3, 4)] },
            { from: 6, ov: [arrow([5, 5], [3.3, 4.2], true), ring(3, 4, true)] },
            { from: 7, ov: [] },
            { from: 8, ov: [arrow([5, 7], [5, 4.4], true), ring(5, 4, true)] },
            { from: 9, ov: [] },
            { from: 12, ov: [ring(7, 9), ring(5, 5), ring(5, 7), ring(1, 5), ring(2, 4, true)] },
          ] },
        body: [
          ['p', 'Bài 42 đã nói: chống Lưỡng đầu xà hiệu quả nhất là xe tuần hà. Nên lựa chọn đầu tiên của Đen dường như là <em>Xe 8 tiến 4</em>. Nhưng ở đây nước ấy lại không hay.'],
          ['moves'],
          ['tempo'],
          ['p', 'Đếm nước sau khi Đỏ bay tượng: Đen đi mã một nước, pháo một nước, xe tới ba nước. Đỏ đã xuất động xe, mã và cả hai pháo. Bằng một chiến thuật đơn giản, Đỏ đoạt được một chút tiên thủ, lại có cấu trúc rất tốt.'],
          ['key', 'Đôi khi đã lên Lưỡng đầu xà rồi, ta đi một nước ra xe để mời đổi với xe tuần hà của đối phương là hoàn toàn chấp nhận được. Ví dụ như vậy trong khai cuộc không hiếm.'],
          ['src', 'Video 5:42–8:49. Video có đi thử nước đổi xe rồi lùi lại; ở đây giữ biến Đen tránh đổi.'],
        ] },

      { nav: 'Thí tốt, quyết chiến', title: 'Tốt 3 tiến 1: thí tốt để ra xe nhanh',
        board: { type: 'line', pre: BASE, moves: MAIN, startCap: 'Lưỡng đầu xà đối Tam bộ hổ, Đen đi. Đã là thế trận phổ biến thì Đen phải có cách đối phó.',
          stages: [
            { from: 1, ov: [ring(2, 4), ring(2, 5, true)] },
            { from: 3, ov: [arrow([7, 4], [2.5, 4]), ring(2, 4, true)] },
            { from: 5, ov: [ring(2, 4), ring(2, 3, true)] },
            { from: 6, ov: [ring(3, 3)] },
            { from: 7, ov: [ring(2, 9), ring(1, 9, true)], art: 'daniel_lions' },
            { from: 8, ov: [ring(2, 9), band(2, 2, 7, 8, true)] },
            { from: 9, ov: [arrow([0, 0], [0, 3]), arrow([0, 3], [1, 3]), ring(1, 9, true)] },
            { from: 10, ov: [ring(2, 9, true)] },
            { from: 11, ov: [] },
            { from: 14, ov: [arrow([2, 7], [2, 0.5], true)] },
            { from: 15, ov: [ring(3, 8), ring(3, 3), ring(4, 8, true)] },
          ] },
        body: [
          ['p', 'Đen đổi thứ tự: tiến tốt 3 trước, xe lên tuần hà sau. Mất một tốt, nhưng xe ra nhanh và luôn có đối tượng để đuổi.'],
          ['moves'],
          ['key', 'Thủ đoạn cốt lõi của biến này: Đen thí tốt để đạt hiệu quả ra xe nhanh.'],
          ['p', 'Sau Xe 8 bình 3, Đỏ đứng trước một lựa chọn rất khó: ổn định hay tấn công. Phần này đi theo hướng quyết chiến, <em>Binh 7 bình 6</em>. Đỏ có thể thí tượng, nhưng không để xe Đen thuận lợi quay về.'],
          ['p', 'Sau Tốt 1 tiến 1, Đỏ không thể đi những nước chậm. Video thử Xe 1 tiến 1: Đen Xe 1 tiến 3, Đỏ Pháo 5 bình 6 định bay tượng bắt chết xe thì không kịp, Đen Xe 1 bình 2 và con mã lộ 8 sẽ mất.'],
          ['src', 'Video 8:52–11:22.'],
          ['artslot'],
        ] },

      { nav: 'Tưởng Xuyên – Hồng Trí', title: 'Xe 9 bình 8: ván Tưởng Xuyên thắng Hồng Trí',
        board: { type: 'line', pre: TO_WEIRD, moves: JIANG, startCap: 'Trận hình sau Tượng 3 tiến 5, Đỏ đi. Nước Tốt 1 tiến 1 trước đó là sáng tạo của Hồng Trí.',
          stages: [
            { from: 0, ov: [ring(3, 8), ring(3, 3), ring(4, 8, true)], art: 'anghiari' },
            { from: 2, ov: [ring(3, 1), arrow([3, 1], [3.8, 2.7])] },
            { from: 3, ov: [ring(2, 3)] },
            { from: 6, ov: [arrow([1, 9], [1, 0.5])] },
            { from: 8, ov: [band(0, 2, 6, 9, true), ring(4, 8, true), ring(2, 2, true)] },
          ] },
        body: [
          ['p', 'Về biến hoá này có một ván kinh điển: Tưởng Xuyên đi tiên thắng Hồng Trí trong trận chung kết một giải lớn, diễn biến rất kịch tính.'],
          ['moves'],
          ['list', [
            'Đen đã ăn được một tượng.',
            'Đen đổi được một xe, cánh trái Đỏ khá trống trải.',
            'Đỏ còn một con mã nằm ở cung tâm cần giải quyết.',
            'Con binh của Đỏ là một ưu thế, nhưng vào hơi sâu; xử lý không khéo sẽ bị ăn mất.',
          ]],
          ['key', 'Nhìn chung Đỏ hơi bất lợi. Ván đó Tưởng Xuyên thắng, nhưng cả quá trình là Đen chiếm ưu thế.'],
          ['p', 'Xét theo kỳ lý: Đen đã ăn tượng, lại có một xe cắm sâu, thế công rất mạnh. Xe trái của Đỏ còn nhiệm vụ phòng thủ quan trọng hơn, không cần ra quá nhanh. Vì vậy về sau Đỏ thường không chọn Xe 9 bình 8.'],
          ['src', 'Video 11:23–13:10.'],
          ['artslot'],
        ] },

      { nav: 'Binh 6 bình 5', title: 'Binh 6 bình 5: ba cách đáp của Đen',
        board: { type: 'chips', items: [
          { name: 'Pháo 2 tiến 4', pre: TO_WEIRD, moves: [[3, 3, 4, 3, 'Binh 6 bình 5.'], [1, 2, 1, 6, 'Pháo 2 tiến 4.']],
            ov: [ring(1, 6), ring(4, 3)],
            say: '<em>Pháo 2 tiến 4.</em> Nước của ván Hồng Trí đi tiên hoà Vương Thiên Nhất ở một giải Hải hiệp lưỡng ngạn. Nó đưa thế trận vào chỗ không ai nắm bắt được. Thầy Triệu nói đến giờ vẫn không dám kết luận hay dở: hình thế quá phức tạp, giao tranh quá kịch liệt. Về sau dường như mọi người không dám đi nước này nữa.' },
          { name: 'Xe 1 tiến 3 ngay', pre: TO_WEIRD, moves: [[3, 3, 4, 3, 'Binh 6 bình 5.'], [0, 0, 0, 3, 'Xe 1 tiến 3.'], [2, 7, 1, 7, 'Pháo 7 bình 8.']],
            ov: [arrow([2, 6], [2.9, 7.7], true), ring(3, 8, true), arrow([1, 7], [1, 0.5], true), ring(1, 0, true)],
            say: '<em>Nâng xe lên ngay</em> thì không ổn. Đỏ có Pháo 7 bình 8: bên này mã đạp xe, bên kia pháo đánh mã. Đen mất quân.' },
          { name: 'Xe 4 thoái 2', pre: TO_WEIRD, moves: SAFE,
            ov: [ring(3, 6), ring(1, 4), ring(0, 3), ring(4, 3, true)],
            say: '<em>Xe 4 thoái 2</em> là hướng thầy Triệu giới thiệu vì dễ nắm bắt hơn. Lùi xe ép mã nhảy lên trước, rồi mới Xe 1 tiến 3. Trông như cho Đỏ đi thêm một nước, xe lại đứng ở chỗ nguy hiểm, nhưng Đen không còn cách nào khác.' },
        ] },
        body: [
          ['p', 'Thay cho Xe 9 bình 8, đa số trường hợp Đỏ chọn <em>Binh 6 bình 5</em> ăn tốt đầu. Trong thực chiến Đen có hai lựa chọn khác nhau; mục giữa cho thấy vì sao không thể nâng xe lên ngay.'],
          ['chips'],
          ['say'],
          ['key', 'Binh Đỏ rất lợi hại, nhưng hai xe Đỏ xuất động đều chậm. Ưu thế của Đen là ra xe nhanh: một xe sớm tham chiến, xe kia cũng phải nắm lấy thời cơ ra quân.'],
          ['src', 'Video 13:10–15:36.'],
        ] },

      { nav: 'Nhiếp Thiết Văn – Từ Siêu', title: 'Binh 5 tiến 1 và pha thí trả quân',
        board: { type: 'line', pre: TO_WEIRD.concat(SAFE), moves: NIE, startCap: 'Sau Xe 1 tiến 3, Đỏ đi. Xe Đen nâng lên, lúc nào cũng có thể tấn công mã Đỏ.',
          stages: [
            { from: 0, ov: [ring(0, 3), ring(1, 4, true)] },
            { from: 1, ov: [ring(4, 2), arrow([4, 8], [3.2, 6.3], true), ring(3, 6, true)] },
            { from: 2, ov: [ring(4, 1)] },
            { from: 4, ov: [arrow([1, 3], [1, 3.7], true), ring(1, 4, true)] },
            { from: 5, ov: [arrow([1, 7], [1, 3.4])] },
            { from: 6, ov: [] },
            { from: 10, ov: [ring(7, 9), ring(2, 9), ring(4, 7), band(3, 5, 0, 2, true)] },
          ] },
        body: [
          ['p', 'Ván thực chiến Nhiếp Thiết Văn đi tiên thua Từ Siêu. Đỏ đi <em>Binh 5 tiến 1</em>, lợi dụng điểm yếu xe Đen đang ở nơi hiểm địa.'],
          ['moves'],
          ['p', 'Sau khi Đen bổ sĩ, Đỏ không thể ăn tiếp. Binh ăn sĩ thì Đen ăn lại; pháo đánh sĩ nữa thì xe Đen ăn binh đầu, tấn công thẳng vào, Đỏ thua nặng. Hai xe Đỏ còn ở nhà, đối công không lại.'],
          ['p', 'Một hiện tượng thú vị: từ đầu đến cuối Đen không đi được Pháo 9 bình 5 đánh binh, vì Đỏ đánh lại là có nước bắt xe. Mãi không giải quyết được con binh này, Đen cũng khó xử.'],
          ['key', 'Đỏ thiếu một quân nên chơi khó hơn. Thầy Triệu không đặc biệt khuyến khích Đỏ chọn lối này.'],
          ['src', 'Video 15:36–17:43.'],
        ] },

      { nav: 'Phương án ổn định', title: 'Không quyết chiến: bốn cách đi ổn định',
        board: { type: 'chips', art: 'fogwarning', items: [
          { name: 'Pháo 5 bình 4', pre: TO_FORK, moves: [[4, 7, 5, 7, 'Pháo 5 bình 4.'], [2, 4, 2, 3, 'Xe ăn binh.'], [2, 9, 4, 7, 'Tượng 7 tiến 5.']],
            ov: [ring(5, 7), ring(4, 7)],
            say: '<em>Pháo 5 bình 4</em> rồi bay tượng, sau đó nhảy mã. Thời kỳ đầu nhiều người đi vậy; đây là cách an toàn nhất. Đỏ vẫn giữ chút tiên thủ, nhưng mọi người thường cho là hơi quá cầu toàn.' },
          { name: 'Tượng 7 tiến 9', pre: TO_FORK, moves: [[2, 9, 0, 7, 'Tượng 7 tiến 9.'], [2, 4, 2, 3, 'Xe ăn binh.'], [1, 9, 3, 8, 'Mã 8 tiến 6.']],
            ov: [ring(0, 7), ring(3, 8), arrow([4, 7], [4, 3.6])],
            say: '<em>Tượng 7 tiến 9.</em> Đen ăn binh thì Đỏ Mã 8 tiến 6. Cách đánh này khá phổ biến; về sau Đỏ có thể tấn công ở trung lộ.' },
          { name: 'Mã 8 tiến 9', pre: TO_FORK, moves: [[1, 9, 0, 7, 'Mã 8 tiến 9.'], [2, 4, 2, 3, 'Xe ăn binh.']],
            ov: [ring(0, 7), arrow([1, 2], [2, 2]), arrow([2, 2.4], [2, 8.6], true), ring(2, 9, true)],
            say: '<em>Mã 8 tiến 9.</em> Trận hình không hài hoà lắm. Sau khi Đen ăn binh, lúc nào cũng có Pháo 2 bình 3 nhắm vào tượng đáy, Đỏ hơi khó chịu. Nước này ít người đi.' },
          { name: 'Pháo 8 bình 6', pre: TO_FORK, moves: [[1, 7, 3, 7, 'Pháo 8 bình 6.'], [2, 4, 2, 3, 'Xe ăn binh.'], [1, 9, 2, 7, 'Mã 8 tiến 7.']],
            ov: [ring(4, 7), ring(3, 7), ring(2, 7)],
            say: '<em>Pháo 8 bình 6.</em> Cách đi xuất hiện mấy năm gần đây, cũng không tồi. Đen ăn binh, Đỏ Mã 8 tiến 7: một thế Ngũ lục pháo chính hiệu.' },
        ] },
        body: [
          ['p', 'Mấy năm gần đây giới cờ chủ lưu không tán thành lắm việc Đỏ đi Binh 7 bình 6 để quyết chiến: rủi ro vẫn lớn. Vì thế có nhiều phương án ổn định hơn, đều bắt đầu từ thế sau Xe 8 bình 3.'],
          ['chips'],
          ['say'],
          ['key', 'Tam bộ hổ cần phát huy ưu thế lấy nhanh đánh chậm, ra xe nhanh. Lưỡng đầu xà thì thường phải chọn: ổn định hay quyết chiến. Đây là loại khai cuộc có độ khó thao tác khá cao.'],
          ['src', 'Video 17:43–20:16.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm',
        openq: [
          'Sau Binh 6 bình 5, nước Pháo 2 tiến 4 hay hay dở? Chính giảng viên cũng chưa dám kết luận.',
          'Ở thế sau Xe 8 bình 3, bạn sẽ cầm Đỏ theo hướng ổn định hay quyết chiến? Vì sao?',
          'Xe Đen ăn tượng rồi nằm sâu trong trận Đỏ. Vì sao Đỏ đóng cửa mà vẫn không bắt được nó?',
          'Bạn có đối thủ quen nào mà một nước đổi thứ tự như Binh 3 tiến 1 sẽ đưa họ ra khỏi vùng quen thuộc không?',
        ],
        goals: [
          'Đi được bảy nước đầu của Lưỡng đầu xà đối Tam bộ hổ và nói được mục đích của mỗi bên.',
          'Giải thích được vì sao Đen phải Tốt 3 tiến 1 trước rồi mới Xe 8 tiến 4.',
          'Kể được hướng quyết chiến Binh 7 bình 6 và ít nhất hai phương án ổn định của Đỏ.',
        ],
        mcq: [
          { q: 'Đỏ tiến Binh 3 ngay ở nước thứ hai nhằm điều gì?', a: ['Không cho Đen lên Tốt 7, đưa đối thủ vào vùng họ không quen', 'Mở đường cho xe phải ra ngay', 'Chuẩn bị đổi pháo ở trung lộ'], ok: 0 },
          { q: 'Ưu thế lớn nhất của Tam bộ hổ là gì?', a: ['Ăn được binh đầu', 'Hai mã liên hoàn', 'Chiếm được lộ xe, Đỏ không thể Xe 1 bình 2 đổi xe ngay'], ok: 2 },
          { q: 'Sau khi Đỏ lên Lưỡng đầu xà, vì sao Xe 8 tiến 4 ngay lại không hay?', a: ['Vì xe bị pháo Đỏ bắt chết', 'Vì Đỏ Xe 1 bình 2 mời đổi; Đen tránh thì bị đuổi và mất nước', 'Vì Đen mất tốt đầu'], ok: 1 },
          { q: 'Thủ đoạn cốt lõi của Đen trong biến chính là gì?', a: ['Thí mã lấy hai binh', 'Bình pháo đổi xe', 'Thí tốt 3 để xe ra nhanh'], ok: 2, why: 'Tốt 3 tiến 1, binh ăn, rồi Xe 8 tiến 4 và Xe 8 bình 3 liên tục đuổi binh.' },
          { q: 'Đỏ muốn quyết chiến sau Xe 8 bình 3 thì đi nước nào?', a: ['Binh 7 bình 6, giữ con binh và chịu mất tượng', 'Pháo 5 bình 4', 'Mã 8 tiến 9'], ok: 0 },
          { q: 'Sau Binh 6 bình 5, vì sao Đen đi Xe 4 thoái 2 trước rồi mới Xe 1 tiến 3?', a: ['Để xe về giữ tượng', 'Vì nâng xe ngay thì Pháo 7 bình 8 vừa mở mã đạp xe vừa đánh mã, Đen mất quân', 'Để đổi xe'], ok: 1 },
          { q: 'Phương án ổn định nào bị coi là hơi quá cầu toàn?', a: ['Pháo 8 bình 6', 'Tượng 7 tiến 9', 'Pháo 5 bình 4 rồi bay tượng'], ok: 2 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
