// Dữ liệu bài 19: dựng lại từ lời thoại và khung hình video (nhận dạng quân của bài này nhiễu, chỉ tin được vị trí ô).
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });
  const file4 = { t: 'band', x0: 5, x1: 5 }, file6 = { t: 'band', x0: 3, x1: 3 };

  // Năm nước đầu: Trung pháo hoành xe đối Phản cung mã (0:52).
  const OPEN = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [1, 0, 2, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ lên mã.'],
    [7, 2, 5, 2, 'Pháo 8 bình 6: một biến của Phản cung mã.'],
    [8, 9, 8, 8, 'Đỏ nâng hoành xe.'],
  ];
  // Biến thông thường (1:02–1:28).
  const NORMAL = OPEN.concat([
    [7, 0, 6, 2, 'Nước thông thường: Đen lên nốt mã.'],
    [8, 8, 5, 8, 'Xe chiếm lộ 4: vừa kiềm chế pháo Đen, vừa giữ hai cánh cân bằng. Nếu sang lộ 6 thì cánh phải trống trải.'],
  ]);
  const PRE6 = OPEN.concat([[8, 0, 8, 1, 'Biến bất thường: Đen cũng nâng hoành xe.']]);
  const PRE8 = PRE6.concat([
    [8, 8, 3, 8, 'Đỏ chiếm lộ 6 trước. Xe Đen không sang được lộ 6 vì vướng pháo, mà lộ 4 thì đã có chủ.'],
    [0, 0, 0, 1, 'Đen nâng tiếp xe kia thành bá vương xe, quyết giành lại lộ trong.'],
  ]);
  // Biến chính (5:02–6:26).
  const ARROW3 = [
    [1, 7, 2, 7, 'Pháo 8 bình 7: trông bình thường nhưng là một mũi tên trúng ba đích.'],
    [2, 0, 4, 2, 'Đen phải lên tượng trước. Nếu bình xe đổi ngay, Đỏ nối xe rồi pháo ăn tốt, tượng này khó xử.'],
    [2, 7, 2, 3, 'Pháo ăn tốt 3, được một chút lợi.'],
    [8, 1, 3, 1, 'Xe Đen sang lộ 4, đối mặt xe Đỏ.'],
    [0, 9, 0, 8, 'Xe 9 tiến 1 giữ lại: Đỏ cũng thành bá vương xe.'],
    [6, 3, 6, 4, 'Tốt 7 tiến 1, mở đường cho mã. Nước này rất quan trọng.'],
    [4, 6, 4, 5, 'Đỏ tiến binh giữa.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [1, 9, 2, 7, 'Giờ mã mới lên được. Hai bên trên lộ trong đều không dám manh động.'],
  ];
  const PRE17 = PRE8.concat(ARROW3);
  // Đến thế bốn xe (6:50–7:53).
  const FOUR = [
    [1, 2, 1, 6, 'Giải đấu từng có hai cách: Mã 7 tiến 6 và Pháo 2 tiến 4. Bài chọn Pháo 2 tiến 4.'],
    [4, 5, 4, 4, 'Đỏ vẫn kiên quyết đưa binh giữa qua sông.'],
    [4, 3, 4, 4, 'Đen ăn binh.'],
    [6, 7, 4, 6, 'Mã lên giữa, rất bình thường.'],
    [5, 2, 5, 3, 'Pháo 6 tiến 1, chuẩn bị vào trung lộ để kiềm chế thế công của Đỏ.'],
    [4, 7, 4, 4, 'Pháo đánh tốt giữa.'],
    [5, 3, 4, 3, 'Đen bình pháo theo kế hoạch.'],
    [6, 9, 4, 7, 'Đỏ lên tượng.'],
    [3, 0, 4, 1, 'Đen chưa lên sĩ nên bổ sĩ. Sau nước này có đòn doạ đánh mã.'],
    [2, 6, 2, 5, 'Đỏ tiến binh 7 trước. Lao mã lên ngay thì hơi vội.'],
    [1, 6, 6, 6, 'Pháo 2 bình 7 ăn binh.'],
    [0, 8, 1, 8, 'Đừng xem nhẹ nước này: nó là một tín hiệu gửi cho Đen.'],
  ];
  const PRE29 = PRE17.concat(FOUR);
  const PRE30 = PRE29.concat([[6, 6, 7, 6, 'Thực chiến: Pháo 7 bình 8.']]);
  const B71 = [
    [2, 5, 2, 4, 'Binh 7 tiến 1: tiếp tục kiên nhẫn, không ăn xe.'],
    [4, 2, 2, 4, 'Đen bay tượng ăn binh.'],
    [3, 8, 7, 8, 'Xe 6 bình 2 bắt pháo. Đỏ không còn chăm chăm vào lộ trong nữa: pháo Đen có vấn đề.'],
  ];
  const P86 = B71.concat([
    [7, 6, 5, 6, 'Pháo 8 bình 6, chạy sang hướng khác.'],
    [7, 8, 7, 2, 'Xe tiến lên doạ bắt mã.'],
    [3, 1, 3, 2, 'Đen lên xe giữ mã.'],
    [1, 8, 5, 8, 'Xe 8 bình 4 lại doạ bắt pháo.'],
  ]);

  // Ví dụ 2: Thuận pháo, Đỏ lưỡng đầu xà (14:15).
  const FEN2 = 'r.bakabr./........./.cn.c.n../p.p.p.p.p/........./..P...P../P...P...P/.CN.C.N../........./R.BAKAB.R';
  const KING = [
    [0, 0, 0, 1, 'Đen nâng hoành xe.'],
    [8, 9, 8, 8, 'Đỏ cũng nâng hoành xe. Hai bên chắc chắn sẽ tranh lộ trong.'],
    [0, 1, 3, 1, 'Xe Đen vào lộ 4.'],
    [0, 9, 0, 8, 'Đỏ nâng nốt xe trái.'],
    [7, 0, 7, 4, 'Xe 8 tiến 4: thêm một xe tuần hà, chuẩn bị tranh lộ trong.'],
    [8, 8, 3, 8, 'Xe Đỏ vào lộ 6.'],
    [7, 4, 3, 4, 'Xe 8 bình 4. Đen không nhường một bước. Đây không còn là giằng co mà là ép buộc.'],
    [4, 9, 4, 8, 'Đỏ thà lên tướng chứ không nhường lộ trong.'],
  ];

  const art = {
    cardplayers: { file: 'tranh/cardplayers.jpg', w: 1280, h: 1050, title: 'Những người chơi bài', by: 'Paul Cézanne, khoảng 1894–1895',
      comp: 'Hai người ngồi đối diện, cân nhau qua trục chai rượu giữa bàn. Cả hai cúi nhìn bài trong tay, chưa ai đặt lá nào xuống.',
      chess: 'Bốn xe đối mặt trên lộ trong cũng vậy: ai ra tay trước là nhường lộ cho đối phương. Giành lộ trong nhiều khi là so kè sự kiên nhẫn.',
      ov: [{ t: 'line', a: [53, 26], b: [53, 56] }, { t: 'ring', at: [47, 53], r: 6 }, { t: 'ring', at: [58, 56], r: 6 }, { t: 'arrow', a: [28, 36], b: [41, 50] }, { t: 'arrow', a: [76, 34], b: [63, 52] }] },
    icarus: { file: 'tranh/icarus.jpg', w: 1280, h: 818, title: 'Phong cảnh với Icarus rơi', by: 'theo Pieter Bruegel Cha, khoảng 1560',
      comp: 'Người cày ruộng chiếm giữa tranh. Icarus, nhân vật của tên tranh, chỉ còn đôi chân nhỏ ở góc phải dưới.',
      chess: 'Mọi con mắt dồn vào lộ trong, nhưng điểm quyết định lại ở ngoài rìa: quân pháo Đen bên cánh không còn đường lui.',
      ov: [{ t: 'ring', at: [41, 60], r: 13 }, { t: 'ring', at: [87, 91], r: 5, warn: true }] },
    leonidas: { file: 'tranh/leonidas.jpg', w: 1280, h: 944, title: 'Leonidas ở Thermopylae', by: 'Jacques-Louis David, 1814',
      comp: 'Nhà vua ngồi yên chính giữa, gươm trong tay, giữa khe núi hẹp. Quân sĩ chuyển động khắp xung quanh ông.',
      chess: 'Tướng 5 tiến 1: chính vị tướng bước lên giữ con đường hẹp. Một nước mạo hiểm, chỉ đáng khi yếu đạo quý hơn hai nước cờ.',
      ov: [{ t: 'ring', at: [51, 57], r: 11 }, { t: 'poly', pts: [[24, 8], [40, 8], [46, 38], [18, 38]] }] },
  };

  g.LESSON = {
    no: 19,
    title: 'Kỹ thuật cao cấp tranh chiếm lộ trong',
    lede: 'Lộ 4 và lộ 6 là đường ra tốt nhất của hoành xe: khi hai bên cùng tranh, ai ăn trước người đó thiệt.',
    source: 'Bài 19 – Kỹ thuật cao cấp giành chiếm lộ trong',
    art,
    sections: [
      { nav: 'Lộ trong', title: 'Lộ trong: yếu đạo thứ hai của xe',
        board: { type: 'line', moves: NORMAL, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để xem biến thông thường.',
          stages: [
            { from: 0, ov: [file4, file6] },
            { from: 5, ov: [file4, file6, ring(8, 8)] },
            { from: 7, ov: [file4, arrow([5, 8], [5, 2.6]), ring(5, 2, true)] },
          ] },
        body: [
          ['p', 'Mấy bài trước nói về pháo phong xe và ngoại mã phong xe. Chiến trường của chúng đều là lộ 2 và lộ 8, tức lộ xe. Ngoài hai lộ ấy, xe còn một yếu đạo nữa trên đường thẳng: <em>lộ trong</em>, tức lộ 4 và lộ 6.'],
          ['key', 'Xe đứng ở lộ trong phát huy tác dụng rất lớn. Vì quan trọng như thế nên không dễ chiếm, và tất yếu sinh ra các kỹ xảo tranh đoạt.'],
          ['moves'],
          ['p', 'Hoành xe ra lộ trong có hai lựa chọn: lộ 4 hoặc lộ 6. Ở thế này Đỏ thường chọn <em>lộ 4</em>, vì hai lý do: kiềm chế được pháo của Đen, và giữ hai cánh cân bằng.'],
          ['src', 'Biến thông thường của Trung pháo hoành xe đối Phản cung mã (0:52–1:28).'],
        ] },

      { nav: 'Hai hoành xe', title: 'Đen cũng nâng hoành xe',
        board: { type: 'chips', items: [
          { name: 'Xe 1 bình 6', pre: PRE6, moves: PRE8.slice(6), ov: [file6, ring(3, 8), ring(0, 1), ring(8, 1), ring(5, 2, true)],
            say: '<em>Đỏ chiếm lộ 6.</em> Xe Đen muốn sang lộ 6 thì bị chính pháo mình chặn, sang lộ 4 thì đã bị chiếm. Hoành xe của Đen tưởng như mất mục đích. Vậy mà Đen đi tiếp Xe 1 tiến 1, thành bá vương xe: mục tiêu rất rõ, là giành lại lộ trong.' },
          { name: 'Nếu Xe 1 bình 4', pre: PRE6, moves: [
              [8, 8, 5, 8, 'Thử đi như biến thông thường.'],
              [8, 1, 3, 1, 'Xe 9 bình 4: Đen thuận tay chiếm luôn lộ trong còn lại.'],
              [1, 9, 2, 7, 'Đỏ lên mã.'],
              [3, 0, 4, 1, 'Đen bổ sĩ.'],
              [4, 6, 4, 5, 'Đỏ tiến binh giữa theo bài bản.'],
              [3, 1, 3, 6, 'Xe 4 tiến 5 chiếm hàng binh, chặn lại. Áp lực lên Đỏ rất lớn.'],
              [2, 7, 4, 6, 'Nếu Đỏ cứ cố Mã 7 tiến 5.'],
              [1, 2, 1, 6, 'Pháo 2 tiến 4. Nước sau Xe 4 bình 3 ăn binh, đánh vào mã.'],
            ], ov: [file6, arrow([3, 1], [3, 5.4]), ring(2, 6, true), ring(4, 6, true), ring(6, 7, true)],
            say: '<em>Vì sao không Xe 1 bình 4?</em> Hoành xe đánh Phản cung mã thì Đỏ đại thể phải tấn công trung lộ, dựa vào hai con mã. Để xe Đen chiếm lộ 4 rồi xuống hàng binh, hai mã bị đánh thì rất đau đầu. Đỏ không muốn nhận thế này.' },
          { name: 'Nếu Mã 8 tiến 7', pre: PRE8, moves: [
              [1, 9, 2, 7, 'Sau Xe 1 bình 4 thì nhảy mã rất tự nhiên. Còn ở đây?'],
              [5, 2, 5, 7, 'Pháo 6 tiến 5. Nước này khá đau đầu: kế hoạch tấn công trung lộ của Đỏ phá sản.'],
            ], ov: [arrow([5, 2], [5, 6.4], true), ring(5, 7, true), ring(2, 7, true)],
            say: '<em>Cái giá của Xe 1 bình 6.</em> Lộ 4 bỏ trống nên pháo Đen thọc xuống được. Lúc này Mã 8 tiến 7 không ổn. Mà vội tiến binh giữa thì quân phía sau theo lên chậm. Đỏ cần một nước chuẩn bị.' },
        ] },
        body: [
          ['p', 'Hôm nay xem một biến khá bất thường: thay vì lên mã, Đen đi <em>Xe 9 tiến 1</em>. Thông thường một bên đã ra hoành xe thì bên kia không ra nữa, vì tranh lộ trong là chuyện ai đến trước người đó chiếm ưu.'],
          ['chips'],
          ['say'],
          ['p', 'Lộ trong có hai đường, nhưng trong một cục diện thường vẫn phân được đường nào nặng, đường nào nhẹ. Ở đây Xe 1 bình 6 là đường quan trọng hơn.'],
          ['key', 'Đen có thiếu tỉnh táo không? Vương Thiên Nhất, Hứa Ngân Xuyên, Uông Dương đều từng cầm Đen chơi thế này, thành tích không tồi. Lý lẽ nằm ở nước Xe 1 tiến 1.'],
          ['src', 'Các biến thử ở 1:30–2:35 và 4:20–5:00. Nước Pháo 6 tiến 5 chỉ được nêu bằng lời.'],
        ] },

      { nav: 'Pháo 8 bình 7', title: 'Một mũi tên trúng ba đích',
        board: { type: 'line', pre: PRE8, moves: ARROW3, startCap: 'Đen vừa thành bá vương xe. Đỏ chưa nhảy được Mã 8 tiến 7. Đi gì?',
          stages: [
            { from: 0, ov: [file6, ring(1, 9, true)] },
            { from: 1, ov: [arrow([2, 7], [2, 3.5]), ring(2, 7), arrow([0, 9], [0, 8.4])] },
            { from: 3, ov: [ring(2, 3), ring(2, 0, false)] },
            { from: 4, ov: [file6, ring(3, 1), ring(3, 8)] },
            { from: 5, ov: [file6, ring(3, 1), ring(3, 8), ring(0, 1), ring(0, 8)] },
            { from: 9, ov: [file6, ring(3, 1), ring(3, 8), arrow([4, 5], [4, 3.6])] },
          ] },
        body: [
          ['moves'],
          ['h', 'Ba đích của Pháo 8 bình 7'],
          ['list', [
            'Chuẩn bị <b>Pháo 7 tiến 4</b> ăn tốt, được một chút lợi.',
            'Pháo rời lộ 8 thì mã không còn bị pháo Đen nhắm. Khi Đen sang đổi xe, Đỏ <b>Xe 9 tiến 1</b> nối thành bá vương xe.',
            'Về sau mới có <b>Mã 8 tiến 7</b> mà không sợ Pháo 6 tiến 5 bắt đôi.',
          ]],
          ['p', 'Đen không đổi xe ngay được. Nếu Xe 9 bình 4 liền, Đỏ Xe 9 tiến 1 giữ lại, rồi pháo đánh tốt 3 thì tượng Đen khó xử. Vì vậy Đen phải lên tượng trước.'],
          ['key', 'Hai xe của hai bên đã giáp mặt trên lộ trong. Ai ra tay trước thì mất lộ, nên không bên nào dám hành động thiếu suy nghĩ.'],
          ['p', 'Đỏ vẫn giữ hướng tấn công trung lộ. Đen thì tính nhảy mã lộ 7 và tìm cách kiềm chế thế công ấy.'],
          ['src', 'Nước đi theo lời giảng và khung hình (5:02–6:48).'],
        ] },

      { nav: 'Bốn xe', title: 'Bốn xe trên một lộ',
        board: { type: 'line', pre: PRE17, moves: FOUR, startCap: 'Khai cuộc đã định hình. Đến lượt Đen.',
          stages: [
            { from: 0, ov: [file6] },
            { from: 2, ov: [arrow([4, 5], [4, 3.6])] },
            { from: 5, ov: [arrow([5, 3], [4.4, 3])] },
            { from: 7, ov: [ring(4, 3), ring(4, 4)] },
            { from: 9, ov: [ring(4, 3), ring(4, 4), ring(4, 6, true)] },
            { from: 12, ov: [file6, ring(3, 1), ring(0, 1), ring(3, 8), ring(1, 8)], art: 'cardplayers' },
          ] },
        body: [
          ['moves'],
          ['p', 'Vì sao Đỏ không lao mã lên ngay mà đi Binh 7 tiến 1? Nếu Mã 5 tiến 6, Đen chỉ cần Xe 4 tiến 1 ghìm con mã ấy lại, nước sau còn Xe 1 bình 4, Đỏ khá khó xử.'],
          ['h', 'Tín hiệu của Xe 9 bình 8'],
          ['p', 'Bốn xe cùng tranh một lộ trong, thực chiến gặp không ít. Hai bên đã giành lộ này thì chẳng có lý gì lại nhường ra: muốn nhường thì ngay từ đầu đã không tranh.'],
          ['p', 'Nhưng bốn xe cứ đứng mãi cũng không phải cách. Đỏ đi Xe 9 bình 8 là nói với Đen: anh ăn tôi bây giờ thì nước xe này của tôi thành đi không, coi như tôi biếu anh một nước tiên.'],
          ['key', 'Tinh tuý của thế này: ai ăn trước, người đó thiệt. Đối mặt với thành ý lớn của Đỏ, Đen vẫn phải nhịn, không ăn.'],
          ['src', 'Nước đi theo lời giảng và khung hình (6:50–9:13). Biến Mã 5 tiến 6 ở 7:37.'],
          ['artslot'],
        ] },

      { nav: 'Ai ăn trước', title: 'Ai ăn trước, người đó thiệt',
        board: { type: 'chips', art: 'cardplayers', items: [
          { name: 'Đen ăn trước', pre: PRE29, moves: [
              [3, 1, 3, 8, 'Giả sử Đen không nhịn được, ăn xe.'],
              [1, 8, 3, 8, 'Đỏ ăn lại. Mất một nước tiên, nhưng lộ trong đã về tay Đỏ.'],
              [0, 1, 1, 1, 'Xe còn lại của Đen chỉ còn lộ 2 để ra.'],
              [4, 6, 3, 4, 'Mã 5 tiến 6: Đỏ thuận thế xông lên.'],
              [4, 3, 3, 3, 'Pháo 5 bình 4: vừa cản mã, vừa bắt xe. Cách cản hiệu quả hơn dùng xe.'],
              [3, 8, 5, 8, 'Xe 6 bình 4 tránh.'],
              [1, 1, 1, 6, 'Xe 2 tiến 5 chiếm hàng binh.'],
              [5, 9, 4, 8, 'Đỏ bổ sĩ. Tiền tuyến của Đỏ rất vững.'],
            ], ov: [ring(3, 4), ring(4, 4), ring(2, 3), ring(3, 3, true)],
            say: '<em>Đen rất thiệt.</em> Sau này Binh 7 tiến 1 xông lên thì quân Đỏ nào cũng có căn, cứ thong thả tiến. Đen thì không gian phát triển có hạn: thế này đến lượt Đen đi cũng khó tìm ra nước hay, quân pháo lộ 4 không ra được.' },
          { name: 'Đen cản bằng xe', pre: PRE29, moves: [
              [3, 1, 3, 8, 'Đen ăn xe.'],
              [1, 8, 3, 8, 'Đỏ ăn lại.'],
              [0, 1, 1, 1, 'Xe 1 bình 2.'],
              [4, 6, 3, 4, 'Mã 5 tiến 6.'],
              [1, 1, 3, 1, 'Đen bình xe khống chế xe và mã Đỏ trên cùng một lộ.'],
              [3, 8, 3, 6, 'Xe 6 tiến 2. Bị khống chế cũng không sao: hai pháo Đen ở cả phía trên, không lùi về đánh con mã được.'],
            ], ov: [file6, ring(3, 1, true), ring(3, 4), ring(3, 6)],
            say: '<em>Kẻ phong toả bị phong toả.</em> Sau này Đỏ còn Mã 7 tiến 8 rồi Binh 7 tiến 1, vừa tạo căn cho xe vừa yểm trợ tiến công. Xe Đen trên danh nghĩa khoá xe mã của Đỏ, thực tế bị Đỏ khoá lại, không ra được nữa.' },
          { name: 'Thực chiến: Đỏ ăn trước', pre: PRE29, moves: [
              [6, 6, 7, 6, 'Đen không ăn mà đi Pháo 7 bình 8: rình chiếu rồi lùi bắt xe để ép Đỏ ăn trước, hoặc lùi pháo đổi quân cho nhẹ bớt.'],
              [3, 8, 3, 1, 'Đỏ không giữ được bình tĩnh, ăn xe trước. Đỏ nghĩ xe đã ở lộ 8, sau có thể tiến lên đánh mã.'],
              [0, 1, 3, 1, 'Đen ăn lại.'],
              [1, 8, 1, 2, 'Xe 8 tiến 6 đuổi mã.'],
              [3, 1, 3, 6, 'Xe 4 tiến 5. Nước này rất khéo, kiềm chế được thế công của Đỏ.'],
            ], ov: [file6, arrow([3, 1], [3, 5.4]), ring(1, 2)],
            say: '<em>Đến lượt Đỏ sốt ruột.</em> Chính sai lầm ăn trước này khiến Đỏ mất hết tiên thủ. Lộ trong về tay Đen.' },
        ] },
        body: [
          ['p', 'Bấm từng biến để xem điều gì xảy ra khi một bên không nhịn được.'],
          ['chips'],
          ['say'],
          ['key', 'Song xe giành lộ trong, nói chung ai ăn trước người đó thiệt. Ăn trước tức là chủ động nhường lộ ấy cho đối thủ, điều trái với chính mục đích tranh giành.'],
          ['src', 'Đen ăn trước: 9:13–10:54. Thực chiến: 11:02–11:57.'],
          ['artslot'],
        ] },

      { nav: 'Binh 7 tiến 1', title: 'Không ăn xe thì đi gì?',
        board: { type: 'chips', art: 'icarus', items: [
          { name: 'Binh 7 tiến 1', pre: PRE30, moves: B71, ov: [arrow([3, 8], [6.4, 8]), ring(7, 6, true)],
            say: '<em>Tính toán của Đỏ rất sâu.</em> Biết Đen sẽ bay tượng ăn binh mà vẫn tiến. Đỏ đã thôi chú trọng lộ trong: xe rời đi để bắt quân pháo đang đứng ở chỗ hiểm.' },
          { name: 'Pháo 8 bình 7', pre: PRE30, moves: B71.concat([
              [7, 6, 6, 6, 'Pháo chạy về lộ 7.'],
              [7, 8, 7, 6, 'Xe 2 tiến 2 bắt tiếp. Pháo này hết đường thoát.'],
              [6, 4, 6, 5, 'Đen còn nước tiến tốt 7 mở đường cho pháo?'],
              [4, 6, 6, 5, 'Mã ăn tốt. Đen có chiếu rồi né pháo đi thì mã Đỏ vẫn sẵn sàng lao vào ngoạ tào.'],
            ]), ov: [ring(6, 6, true), ring(6, 5), ring(7, 6)],
            say: '<em>Pháo không còn đường.</em> Giữ được pháo thì mã Đỏ nhảy vào ngoạ tào bất cứ lúc nào. Với Đen đó mới là đòn chí mạng.' },
          { name: 'Pháo 8 bình 6', pre: PRE30, moves: P86.concat([
              [5, 6, 6, 6, 'Nếu Pháo 6 bình 7.'],
              [5, 8, 6, 8, 'Đỏ lại bình xe bắt. Pháo chỉ còn cách quay về, rồi Đỏ ăn tốt 7: pháo không mất thì mã mất.'],
            ]), ov: [ring(6, 6, true), ring(6, 2, true), ring(7, 2), ring(6, 8)],
            say: '<em>Bị đuổi liên tục.</em> Xe Đỏ đuổi pháo từ lộ này sang lộ khác, lại kèm doạ bắt mã. Đen đỡ chỗ này thì hở chỗ kia.' },
          { name: 'Xe 4 bình 6', pre: PRE30, moves: P86.concat([
              [3, 2, 5, 2, 'Không chạy pháo thì chỉ còn Xe 4 bình 6 giữ.'],
              [2, 7, 3, 5, 'Mã 7 tiến 6: Đỏ thừa thắng xông lên.'],
            ]), ov: [ring(5, 6, true), ring(3, 5), ring(7, 2)],
            say: '<em>Đen cực kỳ bị động.</em> Xe Đen phải rời lộ trong để giữ pháo, còn quân Đỏ lần lượt tiến lên.' },
        ] },
        body: [
          ['p', 'Quay lại thế sau Pháo 7 bình 8. Đỏ vẫn phải kiên nhẫn, tiếp tục giằng co. Nước thoả đáng là <em>Binh 7 tiến 1</em>.'],
          ['chips'],
          ['say'],
          ['key', 'Binh 7 tiến 1 là thủ đoạn để Đỏ giữ tiên thủ: không ăn xe, không nhường lộ, mà chuyển mục tiêu sang quân pháo của Đen.'],
          ['src', 'Các biến ở 11:57–13:44. Khung hình đoạn này nhiễu nhiều, nước đi dựng theo lời giảng.'],
          ['artslot'],
        ] },

      { nav: 'Lên tướng', title: 'Thà lên tướng, không nhường lộ',
        board: { type: 'line', fen: FEN2, ply: 1, moves: KING, startCap: 'Thuận pháo. Đỏ đi Binh 3 tiến 1 hoãn ra xe, rồi thành thế lưỡng đầu xà. Đến lượt Đen.',
          stages: [
            { from: 0, ov: [ring(2, 5), ring(6, 5)] },
            { from: 2, ov: [file6, ring(2, 7, true), ring(6, 7, true), ring(2, 2, true), ring(6, 2, true)] },
            { from: 6, ov: [file6, ring(3, 1), ring(3, 8)] },
            { from: 7, ov: [file6, ring(3, 1), ring(3, 4), ring(3, 8, true)] },
            { from: 8, ov: [file6, ring(4, 8), ring(3, 8), arrow([4, 8], [3.5, 8])], art: 'leonidas' },
          ] },
        body: [
          ['p', 'Còn một tình huống nữa: hai bên giằng co thật sự, không ai chịu ăn. Ví dụ này nằm trong thế Thuận pháo.'],
          ['moves'],
          ['p', 'Lộ trong ở đây ảnh hưởng trực tiếp đến mã của hai bên. Các con mã tương đối yếu, không có quân bảo vệ. Ai giành được lộ trong trước thì có cơ hội đánh vào mã đối phương.'],
          ['p', 'Sau Xe 8 bình 4, Đỏ buộc phải có động thái. Không ăn thì bị ăn. Ăn thì Đen ăn lại, xe Đen tiến lên, và lộ trong coi như bỏ.'],
          ['key', 'Khai cuộc mà chủ động lên tướng thường bị coi là không biết chơi cờ. Nhưng với cao thủ không có đúng sai, chỉ có lợi và hại: lên tướng rồi về tướng tốn hai nước, nếu lộ trong đáng giá hơn hai nước thì vẫn chấp nhận được.'],
          ['src', 'Thế cờ bày sẵn ở 14:24, nước đi 14:26–16:18.'],
          ['artslot'],
        ] },

      { nav: 'Sau lên tướng', title: 'Hai nước tướng có thật là thiệt?',
        board: { type: 'chips', items: [
          { name: 'Đen đổi xe', fen: FEN2, ply: 1, pre: KING, moves: [
              [3, 4, 3, 8, 'Đen ăn xe.'],
              [0, 8, 3, 8, 'Đỏ ăn lại.'],
              [3, 1, 3, 8, 'Đen tiến xe ăn tiếp.'],
              [4, 8, 3, 8, 'Tướng ra ăn lại xe.'],
            ], ov: [ring(2, 5), ring(6, 5), ring(2, 2, true), ring(6, 2, true)],
            say: '<em>Đổi sạch xe, Đỏ ưu.</em> Thế lưỡng đầu xà kiềm chế hai mã Đen. Trong cờ mã pháo, hai mã Đỏ đã thông đường, hai mã Đen chưa mở: ưu thế khá rõ.' },
          { name: 'Tốt 7 tiến 1?', fen: FEN2, ply: 1, pre: KING, moves: [
              [6, 3, 6, 4, 'Đen thử đổi binh để chờ.'],
              [6, 5, 6, 4, 'Đỏ ăn luôn.'],
              [3, 4, 6, 4, 'Nếu xe Đen sang ăn lại.'],
              [3, 8, 3, 1, 'Xe phía sau bị ăn không.'],
            ], ov: [ring(3, 1), ring(6, 4, true)],
            say: '<em>Nhược điểm của hai xe nối dọc.</em> Xe trước rời lộ thì xe sau mất. Đen không đổi binh được, tiến binh biên cũng vô nghĩa: không đối phó thì chẳng biết đi nước gì.' },
          { name: 'Thực chiến: Xe 4 tiến 1', fen: FEN2, ply: 1, pre: KING, moves: [
              [3, 1, 3, 2, 'Xe sau tiến 1: một nước già dặn.'],
              [3, 8, 3, 4, 'Đỏ đơn giản ăn xe.'],
              [3, 2, 3, 4, 'Đen ăn lại.'],
              [0, 8, 3, 8, 'Xe 9 bình 6, lại mời đổi.'],
              [3, 4, 7, 4, 'Lúc nãy Đen không muốn đổi, giờ cũng không. Chỉ còn cách né.'],
              [4, 8, 4, 9, 'Tướng hồi cung. Ở trên quả thực không an toàn.'],
            ], ov: [file6, ring(3, 8), ring(4, 9), ring(7, 4)],
            say: '<em>Đếm nước đi.</em> Đỏ: hai mã, một pháo, hai binh là 5 nước, thêm hoành xe là 7. Đen: hai mã, một pháo là 3, thêm Xe 9 bình 8 và Xe 8 tiến 4 là 5. Lại đến lượt Đen. Đỏ lên tướng, về tướng mất hai nước mà tổng thể vẫn hơn.' },
          { name: 'Nếu Mã 3 tiến 4', fen: FEN2, ply: 1, pre: KING, moves: [
              [3, 1, 3, 2, 'Xe 4 tiến 1.'],
              [6, 7, 5, 5, 'Giả sử Đỏ nhảy mã.'],
              [3, 4, 5, 4, 'Xe 4 bình 6 chặn mã.'],
              [3, 8, 3, 2, 'Đỏ tiến lên ăn xe.'],
              [1, 2, 3, 2, 'Pháo 2 bình 4 ăn lại: một cuộc đổi quân do Đen chủ động.'],
            ], ov: [ring(5, 4), ring(3, 2), ring(5, 5, true)],
            say: '<em>Vì sao Xe 4 tiến 1 là nước cao.</em> Nếu Đỏ không ăn xe ngay mà nhảy mã, Đen chặn rồi đổi quân theo ý mình, vẫn nhỉnh hơn một chút.' },
        ] },
        body: [
          ['p', 'Sau Tướng 5 tiến 1, xe Đỏ ở lộ 6 có thêm tướng đỡ. Xem Đen có những cách nào.'],
          ['chips'],
          ['say'],
          ['h', 'Tiền đề của nước lên tướng'],
          ['list', [
            'Đây là chiến thuật mạo hiểm. Đa số người chơi phải rất thận trọng.',
            'Đỏ đã chắc rằng Đen <b>không muốn đổi xe</b>: Đỏ có lưỡng đầu xà, đổi xong còn cờ mã pháo thì Đen thiệt.',
            'Đen không đổi, nên Đỏ thuận thế chiếm trọn lộ trong.',
          ]],
          ['key', 'Trông như thiệt hai nước tướng, kết quả cuối cùng Đỏ lại lợi một chút. Thầy Triệu để câu hỏi “vì sao” cho người xem tự tìm.'],
          ['src', 'Các biến ở 16:51–19:16.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Đỏ lên tướng rồi về tướng, mất hai nước. Vì sao đếm lại Đỏ vẫn hơn Đen hai nước ra quân?',
          'Ở thế bốn xe, giải đấu còn có Mã 7 tiến 6 thay cho Pháo 2 tiến 4. Khi đó cuộc giằng co trên lộ trong đổi khác thế nào?',
          'Trong ván của bạn, lộ 4 và lộ 6 đường nào nặng hơn? Dựa vào đâu để phân biệt?',
          'Khi nào thì nên thôi giữ lộ trong để chuyển sang mục tiêu khác, như nước Xe 6 bình 2?',
        ],
        goals: [
          'Nhận ra thế hai bên cùng dồn xe lên một lộ trong và biết không vội ăn trước.',
          'Tìm được nước chờ có ích (nối xe, tiến binh, đổi mục tiêu) thay vì đổi xe.',
          'Hiểu điều kiện của nước lên tướng giữ lộ: chỉ khi đối phương không muốn đổi xe.',
        ],
        mcq: [
          { q: '“Lộ trong” trong bài là những lộ nào?', a: ['Lộ 4 và lộ 6', 'Lộ 2 và lộ 8', 'Lộ 3 và lộ 7'], ok: 0 },
          { q: 'Trong biến thông thường, vì sao hoành xe Đỏ chọn lộ 4?', a: ['Để đổi xe sớm', 'Để kiềm chế pháo Đen và giữ hai cánh cân bằng', 'Để bảo vệ binh giữa'], ok: 1 },
          { q: 'Pháo 8 bình 7 không nhằm mục đích nào dưới đây?', a: ['Chuẩn bị Pháo 7 tiến 4 ăn tốt', 'Cho xe trái nối thành bá vương xe', 'Đổi pháo với Đen'], ok: 2, why: 'Ba đích là: ăn tốt 3, nối xe, và dọn chỗ để sau này Mã 8 tiến 7 an toàn.' },
          { q: 'Khi bốn xe đối mặt trên lộ trong, nguyên tắc chung là gì?', a: ['Ăn trước để giành tiên', 'Rút một xe về thủ', 'Ai ăn trước, người đó thiệt'], ok: 2, why: 'Ăn trước là chủ động nhường lộ cho đối thủ.' },
          { q: 'Trong thực chiến, sau Pháo 7 bình 8, Đỏ ăn xe trước. Nước nào mới là thoả đáng?', a: ['Binh 7 tiến 1', 'Xe 8 tiến 6', 'Mã 5 tiến 6'], ok: 0 },
          { q: 'Tiền đề để Đỏ dám đi Tướng 5 tiến 1 là gì?', a: ['Đỏ hơn quân', 'Đen không muốn đổi xe vì đổi xong còn cờ mã pháo thì thiệt', 'Tướng lên cao thì an toàn hơn'], ok: 1 },
          { q: 'Vì sao Đen không đổi binh bằng Tốt 7 tiến 1 sau khi Đỏ lên tướng?', a: ['Vì mất tốt mà không ăn lại được: xe trước rời lộ thì xe sau bị ăn không', 'Vì tốt bị pháo đánh', 'Vì mã Đen bị cản'], ok: 0 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
