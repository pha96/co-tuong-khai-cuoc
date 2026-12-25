// Dữ liệu bài 34: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Thế Lôi công pháo tiêu chuẩn trong cấp tiến trung binh (0:06–1:00). Thế đầu lấy từ khung hình video, Đen đi trước.
  const CTTB = 'r.b.kab../....a.c../.cn...n../p.p.pR..p/...NP..../..P....../P.....P.P/.C......./....C..r./RNBAKAB..';
  // Ngũ lục pháo quá hà xe đối bình pháo đổi xe, tới Pháo 6 thoái 1 (1:38–2:16).
  const MAIN = [
    [7, 7, 4, 7, 'Trung pháo.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [1, 0, 2, 2, 'Bình phong mã.'],
    [2, 6, 2, 5, 'Binh 7 tiến 1.'],
    [6, 3, 6, 4, 'Tốt 7 tiến 1.'],
    [7, 9, 7, 3, 'Quá hà xe.'],
    [7, 2, 8, 2, 'Bình pháo đổi xe.'],
    [7, 3, 6, 3, 'Xe 2 bình 3.'],
    [8, 2, 8, 1, 'Pháo 9 thoái 1.'],
    [1, 7, 3, 7, 'Pháo 8 bình 6: thành Ngũ lục pháo.'],
    [0, 0, 1, 0, 'Đen ra xe rất nhanh.'],
    [1, 9, 2, 7, 'Mã 8 tiến 7.'],
    [1, 2, 0, 2, 'Pháo 2 bình 1.'],
    [4, 6, 4, 5, 'Binh 5 tiến 1: Đỏ tìm cách đột phá ở trung lộ.'],
    [8, 1, 6, 1, 'Pháo 9 bình 7 đuổi xe.'],
    [6, 3, 5, 3, 'Xe 3 bình 4.'],
    [6, 1, 4, 1, 'Đuổi xe xong, Đen đặt pháo vào giữa: lấy pháo trị pháo.'],
    [3, 7, 3, 8, 'Pháo 6 thoái 1: tư thế chuẩn bị cho Lôi công pháo.'],
  ];
  const M78 = [6, 2, 7, 4, 'Mã 7 tiến 8: phản kích ở lộ 7.'];
  const X43 = [5, 3, 5, 6, 'Xe 4 thoái 3.'];
  const P65 = [3, 8, 4, 8, 'Pháo 6 bình 5: Lôi công pháo.'];
  const X91 = [0, 9, 0, 8, 'Xe 9 tiến 1: chiếm tuyến áp đáy trước, chưa vội dựng Lôi công pháo.'];
  const X88 = [7, 0, 7, 8, 'Xe 8 tiến 8, nhắm vào pháo.'];
  // Sau Mã 7 tiến 8, Xe 4 thoái 3, Xe 8 tiến 2, Pháo 6 bình 5 (4:12–5:07).
  const B1 = [M78, X43, [7, 0, 7, 2, 'Xe 8 tiến 2: định bình sang đổi xe.'], P65, [7, 2, 5, 2, 'Đen vẫn cứ bình xe.'], [4, 7, 4, 3, 'Pháo đánh thẳng vào tốt trung lộ. Tượng không bay lên được: Đen mất trắng xe.']];
  // Xe 8 tiến 8, Pháo 6 bình 5, Mã 7 tiến 8, Binh 5 tiến 1 (7:17–8:27).
  const C1 = [X88, P65, M78,
    [4, 5, 4, 4, 'Binh 5 tiến 1 xông thẳng lên.'],
    [6, 4, 6, 5, 'Tốt 7 tiến 1.'],
    [5, 3, 5, 4, 'Xe 4 thoái 1.'],
    [7, 4, 5, 5, 'Mã 8 tiến 6: nhờ xe phối hợp, mã đã xông lên được.'],
    [6, 7, 4, 6, 'Mã 3 tiến 5.'],
  ];
  // Xe 8 tiến 6, Xe 9 tiến 1 (12:44–13:17).
  const D1 = [
    [7, 0, 7, 6, 'Xe 8 tiến 6.'], X91,
    [7, 6, 6, 6, 'Xe 8 bình 7 ăn binh.'],
    [2, 7, 4, 6, 'Mã 7 tiến 5: rất lợi hại.'],
    [1, 0, 1, 6, 'Xe 2 tiến 6, tránh Pháo 6 tiến 2 bắt đôi xe.'],
    [3, 8, 6, 8, 'Pháo 6 bình 3: vẫn nước chết người đó.'],
    [6, 6, 7, 6, 'Xe tránh.'],
    [0, 8, 3, 8, 'Xe 9 bình 6: mã lộ 7 Đen đang giữ bên kia, vậy chiếm luôn tuyến sĩ còn lại.'],
  ];

  const art = {
    raijin: { file: 'tranh/raijin.jpg', w: 1280, h: 568, title: "Phong thần Lôi thần", by: "Tawaraya Sōtatsu, thế kỷ 17",
      comp: "Thần sấm ở mép trái vung dùi giữa vòng trống, lao về khoảng vàng trống ở giữa bình phong. Thần gió đối lại ở mép phải.",
      chess: "Lôi công là thần sấm. Hai pháo chồng lên nhau trên trung lộ, toàn bộ sức công phá dồn vào một đường ở giữa bàn cờ.",
      ov: [{t:'ring',at:[16,36],r:13},{t:'ring',at:[86,36],r:13},{t:'poly',pts:[[36,8],[66,8],[66,92],[36,92]]}] },
    wanderer: { file: 'tranh/wanderer.jpg', w: 1280, h: 1639, tall: true, title: "Kẻ lữ hành trên biển sương mù", by: "Caspar David Friedrich, khoảng 1818",
      comp: "Một người đứng một mình trên mỏm đá nhô ra, quay lưng lại. Trước mặt chỉ có biển mây.",
      chess: "Pháo lộ 7 đã vào giữa, nên Mã 7 tiến 8 là một con mã đơn độc đi phản kích. Không có Tốt 7 tiến 1 theo sau, sức phản kích thiếu hụt.",
      ov: [{t:'ring',at:[50,49],r:15},{t:'poly',pts:[[22,72],[50,62],[74,74],[98,88],[2,92]]}] },
    third_may: { file: 'tranh/third_may.jpg', w: 1280, h: 989, title: "Ngày 3 tháng 5 năm 1808", by: "Francisco de Goya, 1814",
      comp: "Đội lính đứng sát thành một khối, súng chĩa cùng một hướng. Người áo trắng giơ hai tay, trước mặt không còn gì che.",
      chess: "Pháo nằm ở hoa tâm thì sĩ không bổ lên được. Xe đối phương chiếm tuyến sĩ là bắn thẳng vào, tướng không còn gì che.",
      ov: [{t:'arrow',a:[68,51],b:[44,48]},{t:'ring',at:[32,45],r:9,warn:true}] },
    rainyday: { file: 'tranh/rainyday.jpg', w: 1280, h: 970, title: "Phố Paris, ngày mưa", by: "Gustave Caillebotte, 1877",
      comp: "Cột đèn chia đôi tranh. Từ ngã tư, các con phố toả ra nhiều hướng quanh toà nhà hình mũi tàu.",
      chess: "Pháo lùi về hàng dưới là đứng ở ngã tư: vào giữa thành Lôi công pháo, hay sang lộ 3 đều được. Đối phương không đoán trước được.",
      ov: [{t:'line',a:[50,3],b:[50,74]},{t:'arrow',a:[40,72],b:[13,40]},{t:'arrow',a:[40,72],b:[47,45]},{t:'ring',at:[30,28],r:9}] },
  };

  g.LESSON = {
    no: 34,
    title: 'Lôi công pháo: uy lực và tử huyệt',
    lede: 'Hai pháo chồng trên trung lộ rất mạnh, nhưng tuyến sĩ và tuyến áp đáy là chỗ hiểm; và pháo đã lùi thì không nhất thiết phải vào giữa.',
    source: 'Bài 34 – Lôi công pháo: uy lực và tử huyệt',
    art,
    sections: [
      { nav: 'Định nghĩa', title: 'Lôi công pháo là gì',
        board: { type: 'line', fen: CTTB, ply: 1, moves: [
            [2, 2, 3, 0, 'Đỏ đã thoái trung pháo. Đen thoái mã về.'],
            [0, 9, 0, 8, 'Đỏ lên xe.'],
            [4, 3, 4, 4, 'Đen ăn binh giữa.'],
            [1, 7, 4, 7, 'Pháo 8 bình 5: một pháo ở tuyến pháo, một pháo ở tuyến áp đáy. Lôi công pháo tiêu chuẩn.'],
          ], startCap: 'Một thế trong biến cấp tiến trung binh: Đỏ vừa thoái trung pháo. Đến lượt Đen.',
          stages: [
            { from: 0, ov: [ring(4, 8)] },
            { from: 4, ov: [ring(4, 7), ring(4, 8), arrow([4.45, 8], [4.45, 0.6])], art: 'raijin' },
          ] },
        body: [
          ['p', 'Tên gọi đã nói rõ uy lực: sánh ngang lôi công, tức thần sấm. Đây là lối đánh đề cao tuyệt đối sức tấn công trung lộ. Khi bên công thấy sức mạnh ở giữa vẫn chưa đủ, họ đưa cả hai pháo vào giữa.'],
          ['key', 'Thông thường một pháo vẫn ở tuyến pháo, pháo còn lại lùi xuống tuyến áp đáy. Thế trận đó gọi là Lôi công pháo.'],
          ['moves'],
          ['p', 'Ưu điểm chắc chắn là tăng sức công ở trung lộ: Đen phòng thủ không tốt rất có thể bị đánh bại chớp nhoáng. Biến này đã nói trong bài về cấp tiến trung binh. Bài này chọn một biến khác để làm rõ: quá hà xe trong Ngũ lục pháo.'],
          ['src', 'Video 0:00–1:38. Thế đầu lấy từ khung hình video.'],
          ['artslot'],
        ] },

      { nav: 'Thoái pháo', title: 'Đường tới Pháo 6 thoái 1',
        board: { type: 'chips', items: [
          { name: 'Định thức', moves: MAIN, ov: [ring(3, 8), ring(4, 7), ring(4, 1, true), arrow([3, 8], [3.6, 8])],
            say: '<em>Ngũ lục pháo quá hà xe đối bình pháo đổi xe.</em> Đen ra xe rất nhanh, Đỏ tìm đột phá ở trung lộ. Đen đuổi xe xong lại đặt một pháo vào giữa: thủ pháp thường dùng để chống đòn tấn công trung lộ, gọi là lấy pháo trị pháo. Đỏ đi Pháo 6 thoái 1, vào tư thế chuẩn bị cho Lôi công pháo.' },
          { name: 'Đen Pháo 5 tiến 4?', pre: MAIN, moves: [[4, 1, 4, 5, 'Pháo 5 tiến 4 ăn binh.'], [3, 8, 4, 8, 'Pháo 6 bình 5: đấu pháo.'], [7, 0, 7, 5, 'Xe 8 tiến 5 bảo vệ.'], [6, 6, 6, 5, 'Binh 3 tiến 1.'], [7, 5, 6, 5, 'Xe ăn binh.'], [6, 7, 5, 5, 'Mã 3 tiến 4 chắn xe: pháo Đen mất.']], ov: [ring(4, 5, true), ring(5, 5), arrow([4.45, 8], [4.45, 5.5])],
            say: '<em>Mục đích đầu tiên của Pháo 6 thoái 1</em> là tránh việc Đen tiến pháo qua. Nếu Đen cứ tiến, Đỏ Pháo 6 bình 5 đấu lại. Đen đưa xe lên giữ thì Binh 3 tiến 1; xe ăn qua, Mã 3 tiến 4, và quân pháo Đen bị mất.' },
        ] },
        body: [
          ['p', 'Trung pháo đối Bình phong mã, quá hà xe, bình pháo đổi xe, và Đỏ đi Pháo 8 bình 6. Nội dung này đã được báo trước trong bài Ngũ lục pháo.'],
          ['chips'],
          ['say'],
          ['p', 'Về danh nghĩa, Pháo 6 thoái 1 là để ngăn Pháo 5 tiến 4. Nhưng phải thừa nhận: đại đa số trường hợp, dù Đỏ không thoái pháo thì pháo Đen cũng không tiến qua.'],
          ['key', 'Pháo bất nghi khinh phát. Pháo tiến lên, dù không bị bắt đổi, chung quy vẫn đơn độc. Các quân phía sau phối hợp không đủ tốt thì ngược lại còn bị đối phương lợi dụng.'],
          ['src', 'Video 1:38–3:19.'],
        ] },

      { nav: 'Mã 7 tiến 8', title: 'Mã 7 tiến 8: một con mã đơn độc đi phản kích',
        board: { type: 'chips', art: 'wanderer', items: [
          { name: 'Xe 4 thoái 3', pre: MAIN, moves: [M78, X43], ov: [ring(7, 4, true), ring(5, 6), ring(4, 1), arrow([6, 4], [6, 5.4], true)],
            say: '<em>Xe ở lộ 2 thì Mã 7 tiến 6, xe ở lộ 4 thì Mã 7 tiến 8:</em> cùng một tư duy, phải phản kích ở lộ 7. Nhưng đòn này trước đây luôn cần pháo lộ 7 yểm trợ. Nay pháo ấy đã vào trung lộ. Đỏ Xe 4 thoái 3: nếu pháo Đen còn ở lộ 7 thì giờ đã có Tốt 7 tiến 1. Không có nước ấy, đòn phản kích lộ 7 không thực hiện được.' },
          { name: 'Xe 8 bình 6: mất xe', pre: MAIN, moves: B1, ov: [ring(4, 3), ring(5, 2, true), arrow([4.45, 8], [4.45, 0.6]), arrow([5, 6], [5, 2.5])],
            say: '<em>Nước không thể không nhắc: Xe 8 tiến 2.</em> Nếu thành công, Đen đổi được xe, rồi Mã 8 tiến 7 tham chiến ở trung lộ, Đen có lợi. Nhưng Lôi công pháo có một tác dụng rất quan trọng: sau Pháo 6 bình 5, thủ đoạn Xe 8 bình 6 thành vô dụng. Đen cứ bình xe thì Đỏ đánh thẳng tốt giữa, tượng không bay lên được, mất trắng xe.' },
          { name: 'Đen tiến pháo đỡ', pre: MAIN, moves: B1.concat([[4, 1, 4, 5, 'Đen tiến pháo ăn binh.'], [6, 7, 4, 6, 'Mã 3 tiến 5: gần như Đỏ thắng chắc.'], [4, 5, 4, 8, 'Pháo ăn pháo đáy.'], [4, 3, 4, 8, 'Đỏ lộn pháo về ăn lại.'], [3, 0, 4, 1, 'Đen bổ sĩ.'], [4, 6, 3, 4, 'Mã nhảy, pháo chiếu.'], [4, 0, 3, 0, 'Xuất tướng.'], [5, 6, 5, 2, 'Xe ăn xe.'], [0, 2, 5, 2, 'Pháo ăn lại.'], [3, 4, 2, 2, 'Mã ăn mã, chiếu.'], [3, 0, 3, 1, 'Lên tướng.'], [2, 2, 1, 0, 'Mã ăn nốt xe.']]), ov: [ring(1, 0), ring(4, 8)],
            say: '<em>Đen thử tiến pháo.</em> Mã 3 tiến 5 rất lợi hại: mã Đen không ăn pháo được, vì ăn thì mất xe. Pháo Đen đổi pháo đáy, Đỏ lộn pháo về. Bổ sĩ thì mã nhảy ra chiếu; trung lộ không bổ sĩ được nữa, mã cũng không lên chắn được. Xuất tướng thì xe ăn xe, mã ăn mã rồi ăn nốt xe. Đen chỉ còn mã pháo.' },
          { name: 'Thực chiến: lên tượng', pre: MAIN, moves: [M78, X43, [6, 0, 4, 2, 'Không đi được Xe 8 tiến 2, Đen lên tượng.'], [0, 9, 0, 8, 'Xe 9 tiến 1.']], ov: [ring(7, 0, true), ring(5, 6), ring(0, 8), ring(7, 4, true)],
            say: '<em>Ván của chính giảng viên gặp đại sư Từ Thiên Hồng ở cúp Bích Quế Viên, bảy năm trước.</em> Đòn Mã 7 tiến 8 thất bại để lại mối nguy: xe lộ 8 của Đen không còn đường ra. Xe 4 thoái 3 cộng Xe 9 tiến 1 chiếm các điểm quan trọng trên đường của nó. Cấu trúc Đen không còn lý tưởng, và Đen thua khá nhanh.' },
        ] },
        body: [
          ['p', 'Sau khi Đỏ thoái pháo, lựa chọn thứ nhất của Đen là <em>Mã 7 tiến 8</em>. Nhảy ngoại mã là thủ pháp kinh điển để chống quá hà xe, gặp nhiều nhất trong bình pháo đổi xe của Ngũ cửu pháo. Về sau biến này bị coi là không lý tưởng.'],
          ['chips'],
          ['say'],
          ['key', 'Mã 7 tiến 8 không thành vì chính nước mã ấy chặn mất đường xe. Biến này đã bị bác bỏ từ khá sớm.'],
          ['src', 'Video 3:19–7:03.'],
          ['artslot'],
        ] },

      { nav: 'Xe 8 tiến 8', title: 'Xe lên trước: Đỏ dựng Lôi công pháo ngay thì sao',
        board: { type: 'chips', items: [
          { name: 'Xe 4 thoái 3', pre: MAIN, moves: [X88, P65, M78, X43, [7, 8, 6, 8, 'Xe bình sang đuổi mã.'], [6, 7, 4, 6, 'Mã nhảy lên.'], [6, 8, 6, 6, 'Xe 7 thoái 2 ăn binh, đánh ngược trở lại.']], ov: [ring(6, 6, true), ring(5, 6), ring(7, 4)],
            say: '<em>Vì xe Đen đã ở phía trước,</em> Mã 7 tiến 8 lúc này ổn. Đỏ lặp lại Xe 4 thoái 3 thì Đen bình xe đuổi mã rồi lùi xe ăn binh. Đỏ khó xử: đổi xe thì mã Đen nhảy lên, bắt pháo là sức công trung lộ giảm hẳn; tránh đổi thì thấy thiệt. Đỏ không thể hài lòng.' },
          { name: 'Binh 5 tiến 1 · đổi pháo', pre: MAIN, moves: C1.concat([[5, 5, 4, 7, 'Mã ăn pháo.'], [2, 9, 4, 7, 'Tượng ăn lại. Nước sau có Mã 5 tiến 6.']]), ov: [ring(4, 6), arrow([4, 6], [3, 4.5])],
            say: '<em>Nếu Đen chỉ đơn giản nhảy mã bắt pháo</em> thì vẫn khá thiệt. Nước tiếp theo của Đỏ là Mã 5 tiến 6, cực kỳ lợi hại. Con mã Đen giữ hay bỏ? Chạy về thì Đỏ lại công vào trung lộ; không giữ thì thiếu quân, rất khó bù.' },
          { name: 'Binh 5 tiến 1 · Xe 2 tiến 8', pre: MAIN, moves: C1.concat([[1, 0, 1, 8, 'Xe 2 tiến 8: nước mấu chốt. Sau có Mã 6 tiến 4.']]), ov: [ring(1, 8, true), ring(7, 8, true), ring(4, 8), { t: 'band', x0: 0, x1: 8, y0: 8, y1: 8, warn: true }, arrow([5, 5], [3.3, 6], true)],
            say: '<em>Đen không đổi quân đơn giản.</em> Xe 2 tiến 8 là nước mấu chốt: hai xe Đen chiếm tuyến áp đáy, nước sau Mã 6 tiến 4 rất hung, thế mã ngoạ tào này Đỏ khó phòng. Uy lực Lôi công pháo quả thực lớn, nhưng chiến thuật nào cũng có ưu và nhược.' },
        ] },
        body: [
          ['p', 'Theo tư duy đó, Đen nâng xe lên trước rồi mới nhảy mã. Có hai nước: Xe 8 tiến 8 và Xe 8 tiến 6. Xét <em>Xe 8 tiến 8</em>, chủ yếu nhắm vào pháo. Thời kỳ đầu có người đáp bằng Pháo 6 bình 5, dựng Lôi công pháo luôn. Cũng không thể nói là không được.'],
          ['chips'],
          ['say'],
          ['key', 'Đừng quá lý tưởng hoá một chiến thuật nào.'],
          ['src', 'Video 7:03–9:23.'],
        ] },

      { nav: 'Tử huyệt', title: 'Hai tử huyệt: tuyến sĩ và tuyến áp đáy',
        board: { type: 'views', pre: MAIN, moves: C1.concat([[1, 0, 1, 8, '']]), views: [
          { label: '1 · Tuyến sĩ', art: 'third_may', ov: [{ t: 'band', x0: 3, x1: 3, y0: 5, y1: 9, warn: true }, { t: 'band', x0: 5, x1: 5, y0: 5, y1: 9, warn: true }, ring(4, 8, true), ring(3, 9), ring(5, 9)],
            cap: '<b>Tuyến sĩ:</b> Lôi công pháo suy cho cùng là một quân pháo ở hoa tâm. Nếu tuyến sĩ bị tấn công, sĩ không bổ lên được. Đây là vấn đề chí mạng.' },
          { label: '2 · Tuyến áp đáy', ov: [{ t: 'band', x0: 0, x1: 8, y0: 8, y1: 8, warn: true }, ring(1, 8, true), ring(7, 8, true), ring(4, 8, true), arrow([5, 5], [3.3, 6], true)],
            cap: '<b>Tuyến áp đáy:</b> bị hai xe Đen chiếm thì quân pháo không chạy được, và Đen còn có mã ngoạ tào tấn công.' },
        ] },
        body: [
          ['p', 'Nhược điểm của Lôi công pháo rất rõ. Những gì thuộc về hoa tâm thì đại đa số trường hợp vấn đề khá lớn.'],
          ['key', 'Muốn chơi Lôi công pháo, đại đa số trường hợp phải kiểm soát được tuyến sĩ trước. Tuyến sĩ và tuyến áp đáy gần như là tử huyệt của nó.'],
          ['p', 'Điểm này sẽ lặp đi lặp lại ở các phần sau, kể cả với bên Đen: pháo Đen cũng đang nằm ở hoa tâm.'],
          ['src', 'Video 9:04–10:20.'],
          ['artslot'],
        ] },

      { nav: 'Linh hoạt', title: 'Xe 9 tiến 1: thoái pháo chưa chắc để vào giữa',
        board: { type: 'chips', art: 'rainyday', items: [
          { name: 'Gặp Xe 8 tiến 8', pre: MAIN, moves: [X88, X91, M78, [3, 8, 6, 8, 'Pháo 6 bình 3: cực kỳ lợi hại.'], [6, 4, 6, 5, 'Tốt 7 tiến 1 phản kích.'], [5, 3, 5, 4, 'Đỏ thoái xe.'], [6, 5, 6, 6, 'Tốt ăn binh.'], [6, 7, 4, 6, 'Mã 3 tiến 5: pháo đánh tượng, nước sau còn Xe 9 bình 4.']], ov: [ring(6, 8), arrow([6.45, 8], [6.45, 0.6]), ring(4, 1, true), arrow([0, 8], [5, 8])],
            say: '<em>Pháo Đen cũng ở hoa tâm: một thế Lôi công pháo giả.</em> Uy lực thì không có, nhược điểm thì mắc đủ. Đỏ có Xe 9 bình 4 đánh mạnh vào tuyến sĩ, Đen không bổ sĩ được. Đen phản kích bằng Tốt 7 tiến 1, Đỏ thoái xe; tốt ăn xuống thì Mã 3 tiến 5, Đỏ gần như tổng tấn công. Cánh trái Đen chỉ có xe mã giữ, còn xe mã pháo bên kia chưa phát huy được.' },
          { name: 'Gặp Xe 8 tiến 6', pre: MAIN, moves: D1, ov: [ring(3, 8), ring(6, 8), { t: 'band', x0: 3, x1: 3, y0: 0, y1: 8 }, ring(4, 1, true)],
            say: '<em>Với Xe 8 tiến 6, Đỏ cũng Xe 9 tiến 1.</em> Xe ăn binh thì Mã 7 tiến 5. Đen đưa xe kia lên tránh bị pháo bắt đôi, Đỏ lại Pháo 6 bình 3. Lần này không nhất thiết Xe 9 bình 4: mã lộ 7 Đen đang giữ bên ấy, nên Đỏ đi Xe 9 bình 6, chiếm luôn tuyến sĩ còn lại.' },
          { name: '… Đen Pháo 1 tiến 4', pre: MAIN, moves: D1.concat([[0, 2, 0, 6, 'Pháo 1 tiến 4 ăn binh, đánh vào mã bàn đầu.'], [3, 8, 3, 2, 'Xe 6 tiến 6, thuận thế mời đổi.'], [0, 6, 4, 6, 'Pháo ăn mã.'], [6, 7, 4, 6, 'Mã ăn lại.'], [7, 6, 4, 6, 'Xe ăn mã.'], [3, 2, 6, 2, 'Xe ăn mã: doạ tượng, lại còn Xe 3 bình 4.'], [4, 1, 4, 5, 'Đen tiến pháo công.'], [6, 8, 4, 8, 'Pháo 3 bình 5: tạo sát.']]), ov: [ring(4, 8), ring(6, 2), arrow([4.45, 8], [4.45, 5.5])],
            say: '<em>Chiếm tuyến sĩ được gì?</em> Đen tiến pháo đánh mã bàn đầu, Đỏ thuận thế Xe 6 tiến 6. Đen không chịu nổi việc đổi quân vì có quá nhiều điểm yếu: bên này mất mã, bên kia hở tượng, lại còn Xe 3 bình 4. Đen tiến pháo công thì Pháo 3 bình 5 là tạo sát. Đỏ rất hài lòng.' },
        ] },
        body: [
          ['p', 'Đỏ thoái pháo là muốn chơi Lôi công pháo, điều đó không sai. Nhưng đó chỉ là công đoạn chuẩn bị. Thoái pháo không có nghĩa nhất định phải đặt nó vào trung lộ.'],
          ['key', 'Binh vô thường thế, thuỷ vô thường hình. Đi theo lối mòn thì đối phương dễ đối phó; phải làm cho đối phương không đoán được.'],
          ['chips'],
          ['say'],
          ['p', 'Dù Đen đi Xe 8 tiến 8 hay Xe 8 tiến 6, Đỏ đều có Xe 9 tiến 1: chiếm tuyến áp đáy trước, rồi quân pháo tuỳ cơ ứng biến, vào giữa hay sang lộ 3 đều khả thi.'],
          ['src', 'Video 10:20–14:22.'],
          ['artslot'],
        ] },

      { nav: 'Xe 2 tiến 8', title: 'Đen động xe 2: Đỏ đổi xe',
        board: { type: 'chips', items: [
          { name: 'Đỏ bình pháo ngay', pre: MAIN, moves: [[1, 0, 1, 8, 'Xe 2 tiến 8.'], P65, [7, 0, 7, 8, 'Xe 8 tiến 8 (hoặc tiến 6). Nước sau là Mã 7 tiến 8.']], ov: [ring(1, 8, true), ring(7, 8, true), { t: 'band', x0: 0, x1: 8, y0: 8, y1: 8, warn: true }],
            say: '<em>Pháo hoa tâm khiến tuyến đáy của Đen hay bị đánh,</em> nên Đen để yên xe 8, động xe 2. Nếu Đỏ Pháo 6 bình 5, Đen đưa nốt xe kia lên rồi Mã 7 tiến 8, giống ý đã phân tích ở phần 4. Thế này Đen chơi được.' },
          { name: 'Xe 9 tiến 1 đổi xe', pre: MAIN, moves: [[1, 0, 1, 8, 'Xe 2 tiến 8.'], [0, 9, 0, 8, 'Xe 9 tiến 1: cứ đổi đi đã.'], [1, 8, 0, 8, 'Đen đổi.'], [2, 7, 0, 8, 'Mã ăn lại.'], [7, 0, 7, 6, 'Xe 8 tiến 6.'], [0, 8, 2, 7, 'Mã 9 tiến 7.'], [7, 6, 6, 6, 'Xe ăn binh.'], [2, 7, 4, 6, 'Mã 7 tiến 5.']], ov: [ring(4, 6), ring(3, 8), arrow([4, 5], [4, 4.4]), arrow([3, 8], [3.6, 8])],
            say: '<em>Đỏ không nhất thiết phải bình pháo.</em> Đại đa số trường hợp Đỏ đổi xe; Đen đi Xe 2 tiến 6 thì cũng Xe 9 bình 8 đổi. Vì sao đổi xong Đỏ vẫn hài lòng hơn? Thế công trung lộ còn nguyên, còn sức phản kích của Đen có hạn. Sau này Đỏ tiến trung binh, dựng trung pháo thành Lôi công pháo chính thức, rồi Mã 5 tiến 6. Đen chỉ dựa vào một xe thì khó.' },
          { name: 'Thực chiến', pre: MAIN, moves: [[1, 0, 1, 8, ''], [0, 9, 0, 8, ''], [1, 8, 0, 8, ''], [2, 7, 0, 8, 'Sau khi đổi xe.'], [7, 0, 7, 8, 'Đen Xe 8 tiến 8 trước.'], [3, 9, 4, 8, 'Ép Đỏ bổ sĩ.']], ov: [ring(7, 8), ring(4, 8)],
            say: '<em>Giảng viên khá ưa biến này.</em> Ván minh hoạ là ván ông thắng Lương Quân (Cam Túc) ở Trí vận hội: Đen chọn Xe 8 tiến 8 trước, ép Đỏ bổ sĩ, rồi mới tới các nước khác.' },
        ] },
        body: [
          ['p', 'Xe 8 không động cũng có lý do của nó. Vậy Đen động xe 2: <em>Xe 2 tiến 8</em>.'],
          ['chips'],
          ['say'],
          ['key', 'Đen động quân xe này thì đại đa số trường hợp Đỏ đổi nó đi. Sau khi đổi, Đỏ vẫn giữ thế chủ động.'],
          ['src', 'Video 14:22–16:32.'],
        ] },

      { nav: 'Tổng kết', title: 'Ba điều cần nắm về Lôi công pháo',
        board: { type: 'views', moves: MAIN, views: [
          { label: '1 · Uy lực', ov: [arrow([3, 8], [3.6, 8]), arrow([4.45, 7], [4.45, 0.6]), ring(4, 7)],
            cap: '<b>Sức tấn công trung lộ:</b> pháo vào giữa là hai pháo cùng nã vào một đường. Cứ thử nghiệm sẽ biết.' },
          { label: '2 · Tử huyệt', ov: [{ t: 'band', x0: 3, x1: 3, y0: 0, y1: 4, warn: true }, { t: 'band', x0: 5, x1: 5, y0: 0, y1: 4, warn: true }, ring(4, 1, true)],
            cap: '<b>Tuyến sĩ và tuyến áp đáy:</b> trong bài, Đỏ đánh được Đen chính vì Đỏ chiếm được tuyến sĩ còn Đen thì không, mà pháo Đen lại nằm ở hoa tâm.' },
          { label: '3 · Linh hoạt', ov: [arrow([3, 8], [3.6, 8]), arrow([3.2, 8.2], [5.7, 8.2]), ring(3, 8), arrow([0, 9], [0, 8.4])],
            cap: '<b>Linh hoạt:</b> pháo đã thoái có thể vào giữa hoặc sang lộ 3. Trong nhiều lựa chọn, Đỏ lại thích bình lộ 3 trước rồi đưa hoành xe sang chiếm tuyến sĩ; thế công ấy có khi còn mạnh hơn.' },
        ] },
        body: [
          ['list', [
            '<b>Uy lực.</b> Sức tấn công trung lộ của Lôi công pháo rất mạnh.',
            '<b>Tử huyệt.</b> Muốn dùng tốt, phải xem mình có kiểm soát được tuyến sĩ không. Không kiểm soát được mà vẫn dựng Lôi công pháo, đối phương dùng hai xe đánh vào tuyến sĩ thì rất đau đầu. Chuyện hại địch một nghìn, tự tổn tám trăm không hiếm.',
            '<b>Linh hoạt.</b> Đừng nghĩ đã thoái pháo thì nhất định phải đặt vào giữa. Không ai quy định như thế.',
          ]],
          ['p', 'Còn một điểm nữa: để hình thành Lôi công pháo khá vòng vo. Nhanh nhất là Pháo 8 thoái 1 rồi Pháo 8 bình 5, mất hai nước. Như ván này, Pháo 8 bình 6, Pháo 6 thoái 1, Pháo 6 bình 5, mất ba nước. Hiệu suất không cao. Vì vậy với người mới học, nếu khó kiểm soát thì không đặc biệt khuyến khích dùng.'],
          ['key', 'Mọi thế trận đều có ưu và nhược. Trong ván này, do Đen cũng có một quân pháo hoa tâm với nhược điểm khá rõ, giảng viên nghiêng về đánh giá Đỏ có nhiều cơ hội hơn.'],
          ['src', 'Video 16:32–19:04.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm sau bài giảng',
        openq: [
          'Ở thế cuối phần 4 (hai xe Đen chiếm tuyến áp đáy, doạ Mã 6 tiến 4), Đỏ nên phòng thủ thế nào?',
          'Trước khi dựng Lôi công pháo, làm sao kiểm tra mình có kiểm soát được tuyến sĩ hay không?',
          'Pháo 6 bình 3 và Pháo 6 bình 5: khi nào chọn nước nào?',
          'Pháo Đen ở hoa tâm "lấy pháo trị pháo" được gì và mất gì?',
        ],
        goals: [
          'Nhận ra cấu trúc Lôi công pháo và hiểu vì sao nó khiến Xe 8 bình 6 của Đen vô dụng.',
          'Chỉ ra được hai tử huyệt: tuyến sĩ và tuyến áp đáy, cho cả bên có pháo hoa tâm.',
          'Giữ được sự linh hoạt: thoái pháo xong vẫn cân nhắc giữa bình 5 và bình 3, và ưu tiên Xe 9 tiến 1.',
        ],
        mcq: [
          { q: 'Lôi công pháo là cấu trúc nào?', a: ['Hai pháo đứng cạnh nhau ở tuyến pháo', 'Hai pháo cùng ở trung lộ: một ở tuyến pháo, một ở tuyến áp đáy', 'Một pháo giữa, một pháo biên'], ok: 1 },
          { q: 'Vì sao Mã 7 tiến 8 ở phần 3 thiếu sức phản kích?', a: ['Vì pháo lộ 7 của Đen đã vào trung lộ, mã đi phản kích một mình', 'Vì mã bị xe bắt ngay', 'Vì Đen thiếu một tốt'], ok: 0 },
          { q: 'Sau Pháo 6 bình 5, Đen vẫn đi Xe 8 bình 6 mời đổi xe thì sao?', a: ['Hai bên đổi xe, cân bằng', 'Đen được tiên', 'Đỏ pháo đánh tốt giữa, tượng không bay lên được, Đen mất trắng xe'], ok: 2 },
          { q: 'Hai tử huyệt của Lôi công pháo là gì?', a: ['Hai lộ biên', 'Tuyến sĩ và tuyến áp đáy', 'Hàng tốt và hàng tuần hà'], ok: 1, why: 'Pháo ở hoa tâm làm sĩ không bổ lên được, và pháo không chạy được khi tuyến đáy bị xe chiếm.' },
          { q: 'Dù Đen đi Xe 8 tiến 8 hay Xe 8 tiến 6, Đỏ đều có nước nào?', a: ['Pháo 6 bình 5 ngay', 'Xe 4 thoái 3', 'Xe 9 tiến 1, chiếm tuyến áp đáy trước'], ok: 2 },
          { q: 'Vì sao pháo Đen ở trung lộ bị gọi là "Lôi công pháo giả"?', a: ['Không có uy lực của Lôi công pháo nhưng mắc đủ nhược điểm của pháo hoa tâm', 'Vì nó là pháo của Đỏ', 'Vì nó đứng ở tuyến pháo'], ok: 0 },
          { q: 'Để hình thành Lôi công pháo như trong ván này, Đỏ mất mấy nước pháo?', a: ['Một', 'Hai', 'Ba: bình 6, thoái 1, bình 5'], ok: 2 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
