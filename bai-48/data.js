// Dữ liệu bài 48 (tổng kết khoá): thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Ngũ cửu pháo đối bình pháo đổi xe (4:49).
  const FEN_XE = '.rb.kabr./....a.c../.cn....../pRp.pR..p/......pn./..P....../P...P.P.P/C.N.C.N../........./..BAKAB..';
  // Mã tiên phong (5:56).
  const FEN_MA_TP = 'rn.akabnr/........./..c.b..c./p...N.p.p/........./..p....../P...P.P.P/.C.....C./........./R.BAKABNR';
  // Mã giữ nhà và mã hà khẩu (7:12).
  const FEN_MA_NHA = '...akar../r..n...../b...c..cb/p.p.p.n.p/......p../..PN...../P...P.P.P/...CB.NC./....A..../.RBAKR...';
  // Mã vai tượng, đảm tử pháo (8:08).
  const FEN_VAI = '..baka..r/........./n.c.b.nc./p...p...p/..r...p../..N.P..../P...N.P.P/.C..B..C./.....R.../..BAKA..R';
  // Tuần hà pháo (11:11), Lôi công pháo (11:14).
  const FEN_TUANHA = 'r..akabr./........./.cn.b..c./p.p.p...p/......p../.CPN...../P...P.n.P/...C..N../........R/R.BAKAB..';
  const FEN_LOICONG = 'r.b.kab../....a.c../.c..n.n../p.p..R..p/...Np..r./..P....../P.....p.P/..N.C..../R...C..../..BAKAB..';
  // Lưỡng đầu xà (12:30), tiến trung binh (12:45).
  const FEN_LDX = 'r.bakabr./........./..n...nc./pc..p...p/..p...p../.......R./P.P.P.P.P/.CN.C.N../R......../..BAKAB..';
  const FEN_TRUNGBINH = 'r.bakabr./........./.cn...n.c/p.p.p.p.p/........./....P..../P.P...P.P/.CN.C.N../........R/R.BAKAB..';

  // Thế tiêu chuẩn Trung pháo đối Bình phong mã (13:28).
  const TP3 = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [8, 0, 7, 0, 'Đen ra xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [1, 0, 2, 2, 'Bình phong mã.'],
  ];
  // Thắng nhanh kiểu người mới học (10:14–10:41).
  const KTP = [
    [7, 7, 4, 7, 'Nước đầu đặt trung pháo: đã là một mối đe doạ. Các quân khác không làm được điều này.'],
    [0, 3, 0, 4, 'Người mới học chưa có khái niệm, đi lung tung: tiến một tốt biên.'],
    [4, 7, 4, 3, 'Pháo ăn tốt giữa. Trước mặt tướng Đen không còn quân che.'],
    [8, 3, 8, 4, 'Lại tiến một tốt biên nữa.'],
    [1, 7, 1, 5, 'Pháo 8 tiến 2: pháo thứ hai lên, chờ sang trung lộ.'],
    [2, 3, 2, 4, 'Vẫn không để ý.'],
    [1, 5, 4, 5, 'Hai pháo chồng trên trung lộ: chiếu hết ngay ở nước thứ tư.'],
  ];

  const art = {
    berry_october: { file: 'tranh/berry_october.jpg', w: 1140, h: 1900, tall: true, title: 'Tháng Mười (Sách kinh Très Riches Heures)', by: 'Anh em Limbourg và Barthélemy d’Eyck, khoảng 1416–1450',
      comp: 'Một toà thành tường cao, tháp tròn chắn ngang giữa tranh. Phía trước, người gieo hạt và người bừa đất làm việc thong thả.',
      chess: 'Phi tượng là dựng thành trước: củng cố trận hình cho không thể bị đánh bại, rồi mới chờ đối phương lộ điểm yếu.',
      ov: [{ t: 'poly', pts: [[2, 33], [98, 33], [98, 61], [2, 61]] }, { t: 'ring', at: [82, 84], r: 11 }] },
    alexander_mosaic: { file: 'tranh/alexander_mosaic.jpg', w: 1280, h: 766, title: 'Tranh khảm Alexander (trận Issus)', by: 'Tranh khảm La Mã ở Pompeii, khoảng năm 100 TCN',
      comp: 'Alexander cưỡi ngựa từ mép trái lao vào, ngọn giáo dài chĩa thẳng về cỗ xe của vua Darius đang quay đầu giữa rừng giáo.',
      chess: 'Kỵ binh đứng ở bên sườn, thấy trận hình đối phương hở mới xông vào. Mã cũng vậy: giữ trận trước, có thời cơ mới nhảy lên.',
      ov: [{ t: 'ring', at: [27, 45], r: 6 }, { t: 'arrow', a: [31, 46], b: [53, 47] }, { t: 'ring', at: [63, 35], r: 7, warn: true }] },
    third_may: { file: 'tranh/third_may.jpg', w: 1280, h: 989, title: 'Ngày 3 tháng 5 năm 1808', by: 'Francisco de Goya, 1814',
      comp: 'Một hàng súng xếp sát nhau, chĩa thẳng cùng một hướng vào người áo trắng. Không ai trong hàng phải bước lên.',
      chess: 'Hai pháo chồng trên trung lộ cũng dồn hoả lực vào một điểm như thế. Pháo đứng xa mà đã uy hiếp được tướng.',
      ov: [{ t: 'arrow', a: [68, 51], b: [44, 48] }, { t: 'ring', at: [32, 45], r: 9, warn: true }] },
    meninas: { file: 'tranh/meninas.jpg', w: 1280, h: 1473, tall: true, title: 'Las Meninas', by: 'Diego Velázquez, 1656',
      comp: 'Hoạ sĩ tự vẽ mình đứng lùi sau khung vải ở góc trái, nhìn ra bao quát cả căn phòng. Công chúa và đoàn tuỳ tùng ở giữa.',
      chess: 'Bài tổng kết cũng lùi lại một bước như thế: thôi nhìn từng biến, nhìn cả bàn cờ để hỏi khai cuộc rốt cuộc là gì.',
      ov: [{ t: 'ring', at: [24, 60], r: 8 }, { t: 'arrow', a: [27, 60], b: [44, 72] }, { t: 'ring', at: [47, 74], r: 9 }] },
  };

  g.LESSON = {
    no: 48,
    title: 'Bản chất của khai cuộc',
    lede: 'Tổng kết cả khoá: khai cuộc là chọn nơi quyết chiến, rồi đặt những quân mạnh nhất vào đúng chỗ.',
    source: 'Bài 48 – Bản chất của khai cuộc trong cờ tướng',
    art,
    sections: [
      { nav: 'Chọn chiến trường', title: 'Nước đầu tiên là chọn chiến trường',
        board: { type: 'chips', items: [
          { name: 'Trung pháo', moves: [[7, 7, 4, 7, 'Pháo vào trung lộ.']], ov: [arrow([4, 7], [4, 3.6]), { t: 'band', x0: 4, x1: 4 }],
            say: '<em>Trung pháo.</em> Trong cuộc chiến sắp tới, trung lộ chắc chắn là một trong những hướng tấn công chủ đạo.' },
          { name: 'Phi tượng', moves: [[6, 9, 4, 7, 'Lên tượng.']], art: 'berry_october', ov: [ring(4, 7)],
            say: '<em>Phi tượng.</em> Tạm thời chưa có hướng tấn công nào. Đây là trường phái phòng thủ phản công: tự làm cho mình không thể bị đánh bại trước, chờ đối phương lộ điểm yếu rồi mới tung đòn quyết định.' },
          { name: 'Tiên nhân chỉ lộ', moves: [[2, 6, 2, 5, 'Tiến binh 7.']], ov: [ring(2, 5), arrow([2, 5], [2, 3.6])],
            say: '<em>Tiên nhân chỉ lộ.</em> Chưa biết nên đánh hướng nào, nên cử một quân trinh sát đi trước, xem đối phương ứng phó ra sao.' },
        ] },
        body: [
          ['p', 'Cờ tướng là một trò chơi mô phỏng chiến tranh. Chiến tranh có nhiều giai đoạn; lúc hai bên bày binh bố trận chính là khai cuộc. Sớm hơn nữa, lúc chủ soái hai bên triển khai chiến lược, có lẽ còn giống khai cuộc hơn.'],
          ['list', [
            '<b>Tầm vĩ mô:</b> hai bên chọn đánh ở đâu.',
            '<b>Tầm vi mô:</b> đã giao chiến thì các binh chủng bố trí thế nào.',
          ]],
          ['hint', 'Bấm từng nước đầu để xem nó chọn chiến trường nào.'],
          ['chips'],
          ['say'],
          ['p', 'Thầy Triệu kể gần đây có đọc về tư tưởng quân sự của Tăng Quốc Phiên: mỗi khi tới nơi sắp giao chiến, người khác lo bày trận, còn ông cho đào hào, đắp công sự thật vững để đối phương không sao phá vào được. Nếu Tăng Quốc Phiên chơi cờ, có lẽ ông rất thích đi Phi tượng.'],
          ['key', 'Lựa chọn trong vài nước đầu về cơ bản đã quyết định cục diện của cuộc chiến và phương hướng tác chiến.'],
          ['src', 'Lời giảng 1:03–3:25; ba nước đầu được bày trên bàn ở 2:04, 2:19 và 3:12.'],
          ['artslot'],
        ] },

      { nav: 'Xe', title: 'Xe: muốn áp chế đối thủ thì phải có xe',
        board: { type: 'views', fen: FEN_XE, views: [
          { label: '1 · Áp chế', ov: [ring(1, 3), ring(5, 3), { t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }],
            cap: '<b>Ngũ cửu pháo đối bình pháo đổi xe.</b> Hai xe Đỏ đều đã lên tới hàng tốt của Đen, trực tiếp áp chế.' },
          { label: '2 · Phản áp chế', ov: [arrow([6, 1], [6, 6.4], true), ring(7, 4), { t: 'band', x0: 6, x1: 6, warn: true }],
            cap: '<b>Đen phản công ở lộ 7:</b> pháo đứng sau, mã đã nhảy đi mở đường. Hai bên thành thế áp chế và phản áp chế.' },
        ] },
        body: [
          ['p', 'Ở tầm chiến thuật, cục diện nào cũng vậy, điều phải nghĩ đầu tiên là phát huy các quân chủ lực. Thử tưởng tượng trong Tam Quốc diễn nghĩa mà để Ngũ hổ tướng hay Lữ Bố ngồi nhà tới lúc đánh xong mới cho ra trận. Không ai dàn trận như thế.'],
          ['p', 'Nhưng trên bàn cờ, người ta lại hay làm vậy: ván cờ đã thua mà hai xe chưa hề nhúc nhích. Làng cờ có câu: <em>ba nước không ra xe, ắt là cờ tồi</em>. Hơi tuyệt đối, nhưng lời thô mà lý không sai.'],
          ['key', 'Trong 48 bài, riêng xe chiếm 18 bài, và 30 bài còn lại cũng không lúc nào rời chuyện của xe. Việc triển khai quan trọng nhất trong khai cuộc là làm sao phát huy được xe.'],
          ['p', 'Uy lực của xe quá lớn. Ngay từ đầu, muốn áp chế đối thủ thì xe là lựa chọn tốt nhất, không quân nào thay được.'],
          ['src', 'Lời giảng 3:25–5:05; thế cờ ở 4:49 (đã gặp ở bài 2).'],
        ] },

      { nav: 'Mã', title: 'Mã: giữ trận trước, chờ thời cơ mới xung phong',
        board: { type: 'chips', art: 'alexander_mosaic', items: [
          { name: 'Mã tiên phong', fen: FEN_MA_TP, ov: [ring(4, 3, true)],
            say: '<em>Mã xông lên rất nhanh.</em> Cũng là một biến khai cuộc, nhưng cực kỳ hiếm thấy ở giải đấu hiện đại, phần nào trái kỳ lý. Ở ví dụ đã nêu trong khoá, con mã này nhảy qua nhảy lại rồi bị bắt chết. Thành ngữ gọi là <em>cô quân thâm nhập</em>.' },
          { name: 'Mã giữ nhà', fen: FEN_MA_NHA, ov: [ring(6, 7), { t: 'band', x0: 5, x1: 8, y0: 5, y1: 9 }],
            say: '<em>Mã lộ 3 của Đỏ.</em> Tuy đứng yên ở nhà nhưng tác dụng rất lớn: nó giữ binh và về cơ bản trấn cả khu vực này. Đen gần như không thể gây sóng gió ở đây.' },
          { name: 'Mã hà khẩu', fen: FEN_MA_NHA, ov: [ring(3, 5), arrow([3, 5], [2.2, 3.5]), arrow([3, 5], [3.8, 3.5])],
            say: '<em>Mã hà khẩu.</em> Mã phải quan sát tình hình, luôn sẵn sàng xung phong. Lên hà khẩu là rất tốt: tiến thì công được, lùi thì thủ được. Rất nhiều khai cuộc đưa mã tới vị trí này.' },
          { name: 'Mã vai tượng', fen: FEN_VAI, ov: [ring(2, 5), { t: 'line', a: [4, 7], b: [2, 5] }, arrow([2, 5], [1.1, 3.4]), arrow([2, 5], [2.9, 3.4])],
            say: '<em>Vai tượng.</em> Có thể xem là vị trí tốt nhất của mã. Có tượng giữ, không phiền tới quân lớn. Hướng công rất sắc: Mã 7 tiến 8 hay Mã 7 tiến 6 là vào thế ngoạ tào. Về thủ, nó giữ cả binh biên lẫn trung binh, lại lui được về quải giác.' },
        ] },
        body: [
          ['p', 'Về mã chỉ có 8 bài. Vì trong khai cuộc, nhiệm vụ chính của mã là khống chế cục diện; phần lớn thời gian nó ở yên trong nhà, có thời cơ thích hợp mới xuất động.'],
          ['p', 'Chiến tranh thời cổ mở đầu bằng pháo, chưa có pháo thì cung thủ bắn tên, để làm rối trận hình đối phương. Sau đó mới tới chiến xa, rồi kỵ binh xung phong. Cho kỵ binh xông lên ngay từ đầu thì gặp đúng hàng phòng ngự kiên cố nhất.'],
          ['chips'],
          ['say'],
          ['p', 'Thầy Triệu nhắc chiến thuật của Alexander Đại đế: bộ binh đối đầu trực diện trước, còn ông dẫn kỵ binh đứng quan sát ở bên sườn, đợi trận hình đối phương hở ra thì xông thẳng vào chỗ hở đó.'],
          ['key', 'Mã trước hết bảo đảm sự ổn định cho trận hình của mình. Khi trận hình đối phương chưa lộ điểm yếu lớn mà mã đã xông qua thì rất dễ gặp nguy hiểm.'],
          ['p', 'Nhược điểm của vai tượng: không nhảy tới ngay từ đầu được. Vì vậy trong Phi tượng mới có nước tiến trung binh, nhường đường cho mã sau này nhảy tới đó.'],
          ['src', 'Lời giảng 5:05–9:21; các thế cờ ở 5:56, 7:12 và 8:08.'],
          ['artslot'],
        ] },

      { nav: 'Pháo giữ nhà', title: 'Pháo: đứng ở sân nhà mà đã uy hiếp',
        board: { type: 'views', fen: FEN_VAI, views: [
          { label: '1 · Giữ trận', ov: [ring(1, 7), ring(7, 7), { t: 'line', a: [1.6, 7], b: [6.4, 7] }],
            cap: '<b>Đảm tử pháo:</b> hai pháo Đỏ cùng một hàng, giữ lẫn nhau, công thủ toàn diện. Đối phương muốn đánh vào thật không dễ.' },
          { label: '2 · Uy hiếp', ov: [arrow([1, 7], [2, 7]), arrow([2, 7], [2, 4.5], true), ring(2, 4, true)],
            cap: '<b>Chưa cần rời nhà:</b> hai pháo này chưa di chuyển, nhưng chỉ cần nước tiếp theo Pháo 8 bình 7 là áp lực của Đen đã rất lớn.' },
        ] },
        body: [
          ['p', 'Về pháo có 13 bài: nhiều hơn mã không ít, ít hơn xe không ít. Con số ấy cũng tương xứng với giá trị. Trong khai cuộc, tác dụng của pháo rõ ràng mạnh hơn mã nhiều. Thời cổ, từ khi có hoả pháo, cục diện chiến tranh về cơ bản đã thay đổi.'],
          ['list', [
            '<b>Ổn định trận hình:</b> một tổ hợp mã pháo tốt về cơ bản không có điểm yếu, rất vững.',
            '<b>Uy hiếp chiến lược:</b> pháo đứng ngay tại sân nhà đã uy hiếp được. Đây là điều quan trọng hơn.',
          ]],
          ['key', 'Ngay nước đầu tiên, đặt trung pháo đã tạo ra mối đe doạ cho Đen. Điều này các quân khác không làm được.'],
          ['src', 'Lời giảng 9:22–10:14; cùng thế cờ 8:08 của phần trước.'],
        ] },

      { nav: 'Thắng nhanh nhất', title: 'Bốn nước chiếu hết: pháo nguy hiểm từ nước đầu',
        board: { type: 'line', moves: KTP, startCap: 'Thế xuất phát. Đen trong ví dụ này là người mới học, đi toàn tốt.',
          stages: [
            { from: 1, ov: [arrow([4, 7], [4, 3.6])] },
            { from: 3, ov: [ring(4, 3, true), arrow([4, 3], [4, 0.6], true)], art: 'third_may' },
            { from: 5, ov: [ring(4, 3, true), arrow([1, 5], [3.5, 5])] },
            { from: 7, ov: [ring(4, 3, true), ring(4, 5, true), arrow([4, 5], [4, 0.6], true)] },
          ] },
        body: [
          ['p', 'Khi mới học chơi, cách thắng nhanh nhất là đánh một thế không tâm pháo: pháo đứng trên trung lộ, trước mặt tướng đối phương không còn quân nào che.'],
          ['moves'],
          ['key', 'Thao tác này chỉ có tác dụng với người mới chơi, xem cho biết là được. Nhưng nó cho thấy pháo uy hiếp được ngay từ nước đầu.'],
          ['src', 'Chuỗi nước đi nhận dạng từ bàn cờ trong video (10:14–10:41).'],
          ['artslot'],
        ] },

      { nav: 'Tên của khai cuộc', title: 'Hai quân pháo quyết định cấu trúc trận hình',
        board: { type: 'chips', items: [
          { name: 'Ngũ lục pháo', moves: [[7, 7, 4, 7, 'Trung pháo.'], [7, 0, 6, 2, 'Đen lên mã.'], [1, 7, 3, 7, 'Pháo còn lại sang lộ 6.']], ov: [ring(4, 7), ring(3, 7)],
            say: '<em>Ngũ lục pháo:</em> một pháo ở lộ 5, một pháo ở lộ 6.' },
          { name: 'Ngũ cửu pháo', moves: [[7, 7, 4, 7, 'Trung pháo.'], [7, 0, 6, 2, 'Đen lên mã.'], [1, 7, 0, 7, 'Pháo còn lại ra biên.']], ov: [ring(4, 7), ring(0, 7)],
            say: '<em>Ngũ cửu pháo:</em> một pháo giữa, một pháo biên. Giữa hai thế này còn Ngũ thất pháo, Ngũ bát pháo đã giảng trong khoá.' },
          { name: 'Tuần hà pháo', fen: FEN_TUANHA, ov: [ring(1, 5)],
            say: '<em>Tuần hà pháo:</em> pháo lên đứng ở hàng hà bên mình.' },
          { name: 'Lôi công pháo', fen: FEN_LOICONG, ov: [ring(4, 7), ring(4, 8)],
            say: '<em>Lôi công pháo:</em> hai pháo chồng nhau trên trung lộ. Video còn nhắc Hoa tâm pháo nhưng không bày lên bàn.' },
          { name: 'Thuận pháo', moves: [[7, 7, 4, 7, 'Trung pháo.'], [7, 2, 4, 2, 'Đen vào pháo đầu cùng bên.']], ov: [ring(4, 7), ring(4, 2)],
            say: '<em>Thuận pháo:</em> hai bên vào pháo đầu cùng một phía.' },
          { name: 'Liệt pháo', moves: [[7, 7, 4, 7, 'Trung pháo.'], [1, 2, 4, 2, 'Đen vào pháo đầu ngược bên.']], ov: [ring(4, 7), ring(4, 2)],
            say: '<em>Liệt pháo:</em> Đen vào pháo đầu bằng quân pháo phía bên kia.' },
        ] },
        body: [
          ['p', 'Trong thực chiến, hướng đi của hai quân pháo Đỏ về cơ bản quyết định cấu trúc trận hình. Chỉ một khác biệt nhỏ về chỗ đứng của hai pháo đã sinh ra vô vàn biến hoá.'],
          ['chips'],
          ['say'],
          ['key', 'Đại đa số tên khai cuộc đều gắn với pháo. Trong việc chọn hướng tấn công ở khai cuộc, pháo là chủ lực, vì ngay từ đầu nó đã uy hiếp được.'],
          ['p', 'Điều này khớp với nhịp của một cuộc chiến: hoả lực tầm xa lên tiếng trước để thăm dò phản ứng; đối phương hở ra thì mới điều xe, điều mã vào trận. Mỗi trận hình pháo có ưu và nhược điểm riêng, hãy tự trải nghiệm thêm trong thực chiến.'],
          ['src', 'Các thế cờ lướt qua ở 10:46–11:20. Tuần hà pháo và Lôi công pháo chỉ hiện vài giây, thế cờ lấy từ một khung hình.'],
        ] },

      { nav: 'Binh tốt', title: 'Binh tốt: phải nói, nhưng không nói nhiều',
        board: { type: 'chips', items: [
          { name: 'Tiến trung binh', fen: FEN_TRUNGBINH, ov: [ring(4, 5), arrow([4, 5], [4, 3.6])],
            say: '<em>Trung binh.</em> Tiến trung binh là tiền đề của bàn đầu mã, đánh thẳng vào trung lộ. Các khai cuộc tấn công nhanh về cơ bản đều phải tiến nó. Tác dụng thứ hai là thông mã: đưa mã ra qua trung lộ để tìm tới vai tượng.' },
          { name: 'Binh 3 – Tốt 3', moves: TP3.concat([[6, 6, 6, 5, 'Đỏ tiến binh 3.'], [2, 3, 2, 4, 'Đen về cơ bản phải tiến tốt 3.']]), ov: [ring(6, 5), ring(2, 4)],
            say: '<em>Mỗi bên một nước.</em> Ở hình cờ tiêu chuẩn, Đỏ tiến binh 3 thì Đen về cơ bản sẽ tiến tốt 3.' },
          { name: 'Binh 7 – Tốt 7', moves: TP3.concat([[2, 6, 2, 5, 'Đỏ tiến binh 7.'], [6, 3, 6, 4, 'Đen về cơ bản phải tiến tốt 7.']]), ov: [ring(2, 5), ring(6, 4)],
            say: '<em>Quy tắc bất thành văn.</em> Đỏ tiến binh 7 thì Đen tiến tốt 7. Chỉ đôi khi mới phớt lờ, vì cho rằng ra quân lớn quan trọng hơn.' },
          { name: 'Lưỡng đầu xà', fen: FEN_LDX, ov: [ring(2, 4, true), ring(6, 4, true), ring(7, 5), { t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }],
            say: '<em>Lưỡng đầu xà.</em> Nếu để đối phương tiến được cả hai tốt, phải cân nhắc: xe mình có chiếm được vị trí tuần hà để phá hay không. Đó là mâu thuẫn chính của loại thế trận này.' },
        ] },
        body: [
          ['p', 'Nhiều người chơi bình thường rất thích tiến tốt. Đã học kỳ lý thì với việc nhỏ như tiến tốt cũng phải hết sức cẩn thận, vì nguyên tắc của khai cuộc là xuất động quân lớn.'],
          ['chips'],
          ['say'],
          ['p', 'Lưỡng đầu xà là một chiến thuật được công nhận, nhưng không dùng tuỳ tiện được. Dùng bừa, làm chậm quân lớn, thì người chơi nghiệp dư thường khó xoay xở.'],
          ['h', 'Tốt biên'],
          ['p', 'Chơi cờ là dựa vào xe, mã, pháo để thay đổi cục diện, vậy mà nhiều người cứ dựa vào tốt biên. Thầy Triệu đoán rằng người mới chưa tìm được phương hướng, thấy tiến tốt biên vô thưởng vô phạt, khó sai lớn.'],
          ['key', 'Chỉ cần sửa được thói quen tiến tốt biên, trình độ khai cuộc đã có thể lên rất nhiều.'],
          ['src', 'Lời giảng 12:03–14:45; các thế cờ ở 12:30, 12:45 và 13:28–13:34.'],
        ] },

      { nav: 'Một câu', title: 'Bản chất của khai cuộc, gói trong một câu',
        board: { type: 'views', moves: [], views: [
          { label: '1 · Chiến lược', art: 'meninas', ov: [{ t: 'band', x0: 0, x1: 2 }, { t: 'band', x0: 3, x1: 5, warn: true }, { t: 'band', x0: 6, x1: 8 }],
            cap: '<b>Tầm chiến lược:</b> khai cuộc là lựa chọn sẽ quyết chiến ở đâu.' },
          { label: '2 · Chiến thuật', art: 'meninas', ov: [ring(0, 9), ring(8, 9), ring(1, 9), ring(7, 9), ring(1, 7), ring(7, 7)],
            cap: '<b>Tầm chiến thuật:</b> bố trí những quân mạnh nhất vào những vị trí thích hợp, để chuẩn bị cho cuộc chiến sắp tới.' },
        ] },
        body: [
          ['p', 'Về sĩ tượng chỉ có hai bài, cộng thêm vài chỗ nhắc tới ở các bài về thế cờ ổn định. Sĩ tượng là quân nhỏ nên thầy Triệu cố ý nói ít, để người học dồn chú ý vào quân lớn. Những điều quan trọng nhất đã có: thuận sĩ tượng, hoa sĩ tượng, khi nào nên bổ sĩ.'],
          ['h', 'Khoá học chia bài thế nào'],
          ['list', [
            '<b>Xe:</b> 18 bài.',
            '<b>Pháo:</b> 13 bài.',
            '<b>Mã:</b> 8 bài.',
            '<b>Sĩ, tượng:</b> 2 bài.',
          ]],
          ['key', 'Khai cuộc, ở tầm chiến lược, là lựa chọn sẽ quyết chiến ở đâu. Ở tầm chiến thuật, là bố trí những quân cờ mạnh nhất vào những vị trí thích hợp. Mục đích là chuẩn bị cho cuộc chiến sắp tới.'],
          ['src', 'Lời giảng 14:50–15:47. Bàn cờ ở đây là thế xuất phát, dùng để minh hoạ câu tổng kết.'],
          ['artslot'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu đáng ngẫm sau cả khoá',
        openq: [
          'Nước đầu tiên bạn hay đi nhất đang chọn chiến trường nào? Nó có hợp với cách bạn muốn đánh không?',
          'Trong ván gần nhất, tới nước thứ mười bạn đã ra được mấy xe?',
          'Con mã của bạn thường xông lên vì đối phương đã lộ điểm yếu, hay chỉ vì nó nhảy được?',
          'Bạn tiến tốt biên bao nhiêu lần trong mười nước đầu, và mỗi lần đổi lại được gì?',
          'Bài nào trong 48 bài bạn tâm đắc nhất, và vì sao?',
        ],
        goals: [
          'Nói được bằng một câu khai cuộc là gì ở tầm chiến lược và ở tầm chiến thuật.',
          'Nhớ vai trò từng quân trong khai cuộc: xe áp chế, pháo uy hiếp từ xa và định hình trận, mã giữ trận chờ thời, binh tốt và sĩ tượng đi thận trọng.',
          'Soát lại ván cờ của mình theo thứ tự ấy: xe đã ra chưa, pháo đứng đâu, mã có xông sớm không, có nước tốt nào thừa không.',
        ],
        mcq: [
          { q: 'Ở tầm chiến lược, khai cuộc là gì?', a: ['Lựa chọn sẽ quyết chiến ở đâu', 'Ăn được quân trước đối phương', 'Đổi quân cho đơn giản thế cờ'], ok: 0 },
          { q: 'Phi tượng thể hiện tư tưởng nào?', a: ['Đánh thẳng vào trung lộ', 'Cử trinh sát đi trước', 'Củng cố trận hình cho vững, chờ đối phương lộ điểm yếu rồi phản công'], ok: 2 },
          { q: 'Trong 48 bài, quân nào được dành nhiều bài nhất?', a: ['Pháo, 13 bài', 'Xe, 18 bài', 'Mã, 8 bài'], ok: 1, why: 'Việc triển khai quan trọng nhất trong khai cuộc là phát huy được xe.' },
          { q: 'Nhiệm vụ chính của mã trong khai cuộc là gì?', a: ['Xông qua sông càng sớm càng tốt', 'Giữ ổn định trận hình, quan sát, có thời cơ mới xuất động', 'Đổi lấy pháo đối phương'], ok: 1 },
          { q: 'Vì sao vai tượng được coi là vị trí tốt nhất của mã?', a: ['Vì nhảy tới được ngay từ nước đầu', 'Vì ở đó mã không bao giờ bị đuổi', 'Vì có tượng giữ, hướng công sắc, lại giữ được binh biên và trung binh'], ok: 2 },
          { q: 'Vì sao đa số tên khai cuộc gắn với pháo?', a: ['Vì pháo uy hiếp được ngay từ đầu, và chỗ đứng của hai pháo quyết định cấu trúc trận hình', 'Vì pháo là quân mạnh nhất', 'Vì pháo luôn đi nước đầu tiên'], ok: 0 },
          { q: 'Gặp thế lưỡng đầu xà của đối phương, mâu thuẫn chính là gì?', a: ['Có đổi được mã hay không', 'Xe mình có chiếm được tuần hà để phá hay không', 'Có kịp bổ sĩ hay không'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
