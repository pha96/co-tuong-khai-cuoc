// Dữ liệu bài học: thế cờ dựng lại từ khung hình video, lời giảng lọc từ lời thoại.
(function (g) {
  const BACK = ['R', 'N', 'B', 'A', 'K', 'A', 'B', 'N', 'R'];
  // Toạ độ: x 0..8 từ trái sang phải màn hình, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
  function initial() {
    const ps = []; let id = 0;
    const add = (type, side, x, y) => ps.push({ id: id++, type, side, x, y });
    BACK.forEach((t, x) => add(t, 'b', x, 0));
    add('C', 'b', 1, 2); add('C', 'b', 7, 2);
    [0, 2, 4, 6, 8].forEach(x => add('P', 'b', x, 3));
    [0, 2, 4, 6, 8].forEach(x => add('P', 'r', x, 6));
    add('C', 'r', 1, 7); add('C', 'r', 7, 7);
    BACK.forEach((t, x) => add(t, 'r', x, 9));
    return ps;
  }
  function play(moves, n) {
    let ps = initial();
    const k = n == null ? moves.length : n;
    for (let i = 0; i < k; i++) {
      const [fx, fy, tx, ty] = moves[i].m;
      const p = ps.find(q => q.x === fx && q.y === fy);
      if (!p) throw new Error('Không có quân ở ' + fx + ',' + fy + ' (nước ' + i + ')');
      ps = ps.filter(q => !(q.x === tx && q.y === ty));
      p.x = tx; p.y = ty;
    }
    return ps;
  }
  const M = (m, n, note) => ({ m, n, note });

  // Thế chính của video (từ 2:22 đến hết): Trung pháo quá hà xa đối Bình phong mã,
  // bình pháo đổi xe – Đỏ cấp tiến trung binh.
  const MAIN = [
    M([7, 7, 4, 7], 'Pháo 2 bình 5', 'Pháo vào trung lộ, nhắm thẳng tốt đầu: Đỏ tuyên bố chiến trường là trục giữa.'),
    M([7, 0, 6, 2], 'Mã 8 tiến 7', 'Mã lên giữ tốt đầu.'),
    M([7, 9, 6, 7], 'Mã 2 tiến 3', 'Ra mã, mở đường cho xe phải.'),
    M([8, 0, 7, 0], 'Xe 9 bình 8', 'Đen xuất xe sớm.'),
    M([8, 9, 7, 9], 'Xe 1 bình 2', 'Xe ra lộ thông, ghìm pháo 8 của Đen.'),
    M([1, 0, 2, 2], 'Mã 2 tiến 3', 'Hoàn thành Bình phong mã: hai mã cùng giữ tốt đầu.'),
    M([2, 6, 2, 5], 'Binh 7 tiến 1', 'Mở đường để mã trái sau này lên.'),
    M([6, 3, 6, 4], 'Tốt 7 tiến 1', 'Mở đường cho mã 7.'),
    M([7, 9, 7, 3], 'Xe 2 tiến 6', 'Xe qua hà, áp sát hàng tốt Đen.'),
    M([7, 2, 8, 2], 'Pháo 8 bình 9', 'Bình pháo, mời đổi xe.'),
    M([7, 3, 6, 3], 'Xe 2 bình 3', 'Tránh đổi, xe uy hiếp mã 7.'),
    M([8, 2, 8, 1], 'Pháo 9 thoái 1', 'Lùi pháo, chuẩn bị bình 7 đuổi xe.'),
    M([4, 6, 4, 5], 'Binh 5 tiến 1', 'Bắt đầu cấp tiến trung binh.'),
    M([3, 0, 4, 1], 'Sĩ 4 tiến 5', 'Lên sĩ củng cố trung lộ.'),
    M([4, 5, 4, 4], 'Binh 5 tiến 1', 'Binh qua hà, áp sát tốt đầu.'),
    M([8, 1, 6, 1], 'Pháo 9 bình 7', 'Pháo đuổi xe.'),
    M([6, 3, 5, 3], 'Xe 3 bình 4', 'Xe tránh sang lộ 4, vẫn bám trung lộ. Đây là thế cờ đứng yên trong video.'),
  ];

  // Nước đi đầu tiên của Đỏ được nhắc trong bài (0:38–1:03).
  const FIRST = [
    { key: 'trungphao', name: 'Trung pháo', moves: [M([7, 7, 4, 7], 'Pháo 2 bình 5')], say: 'Chỉ riêng Trung pháo đối Bình phong mã đã có hàng chục biến; chia theo từng loại thì lên tới hàng trăm. Trung pháo đối Phản cung mã cũng hàng chục biến.' },
    { key: 'tiennhan', name: 'Tiên nhân chỉ lộ', moves: [M([2, 6, 2, 5], 'Binh 7 tiến 1')], say: 'Đỏ đi Tiên nhân chỉ lộ, Đen có hàng chục cách đáp chính thống; mỗi cách lại phát triển thành hàng chục, hàng trăm biến khác.', art: 'adam' },
    { key: 'phituong', name: 'Phi tượng', moves: [M([6, 9, 4, 7], 'Tượng 3 tiến 5')], say: 'Một lựa chọn nước đầu khác của Đỏ.' },
    { key: 'khoima', name: 'Khởi mã', moves: [M([7, 9, 6, 7], 'Mã 2 tiến 3')], say: 'Một lựa chọn nước đầu khác của Đỏ.' },
    { key: 'quacung', name: 'Quá cung pháo', moves: [M([7, 7, 5, 7], 'Pháo 2 bình 4')], say: 'Pháo đi ngang qua cung sang lộ 4.' },
    { key: 'sigiac', name: 'Sĩ giác pháo', moves: [M([7, 7, 3, 7], 'Pháo 2 bình 6')], say: 'Pháo sang lộ 6, đứng ở góc sĩ.' },
    { key: 'kimcau', name: 'Kim câu pháo', moves: [M([7, 7, 2, 7], 'Pháo 2 bình 7')], say: 'Pháo sang lộ 7.' },
  ];

  // Các hệ thống khai cuộc khoá học sẽ liệt kê (4:47–5:02).
  const SYSTEMS = [
    { name: 'Trung pháo đối Bình phong mã', moves: [M([7, 7, 4, 7], 'Pháo 2 bình 5'), M([7, 0, 6, 2], 'Mã 8 tiến 7'), M([7, 9, 6, 7], 'Mã 2 tiến 3'), M([1, 0, 2, 2], 'Mã 2 tiến 3')] },
    { name: 'Trung pháo đối Phản cung mã', moves: [M([7, 7, 4, 7], 'Pháo 2 bình 5'), M([1, 0, 2, 2], 'Mã 2 tiến 3'), M([7, 9, 6, 7], 'Mã 2 tiến 3'), M([7, 2, 5, 2], 'Pháo 8 bình 6'), M([8, 9, 7, 9], 'Xe 1 bình 2'), M([7, 0, 6, 2], 'Mã 8 tiến 7')] },
    { name: 'Thuận pháo', moves: [M([7, 7, 4, 7], 'Pháo 2 bình 5'), M([7, 2, 4, 2], 'Pháo 8 bình 5')] },
    { name: 'Tiên nhân chỉ lộ đối Tốt để pháo', moves: [M([2, 6, 2, 5], 'Binh 7 tiến 1'), M([1, 2, 2, 2], 'Pháo 2 bình 3')] },
    { name: 'Đối binh cục', moves: [M([2, 6, 2, 5], 'Binh 7 tiến 1'), M([6, 3, 6, 4], 'Tốt 7 tiến 1')] },
    { name: 'Phi tượng cục', moves: [M([6, 9, 4, 7], 'Tượng 3 tiến 5')] },
    { name: 'Quá cung pháo', moves: [M([7, 7, 5, 7], 'Pháo 2 bình 4')] },
    { name: 'Sĩ giác pháo', moves: [M([7, 7, 3, 7], 'Pháo 2 bình 6')] },
    { name: 'Khởi mã cục', moves: [M([7, 9, 6, 7], 'Mã 2 tiến 3')] },
  ];

  // Tranh (phạm vi công cộng, Wikimedia Commons). Toạ độ đường bố cục tính theo % ảnh.
  const ART = {
    bruegel_games: { file: 'tranh/bruegel_games.jpg', w: 1280, h: 930, title: 'Trò chơi trẻ em', by: 'Pieter Bruegel Cha, 1560',
      comp: 'Hàng trăm nhân vật rải đều khắp mặt tranh, không có tiêu điểm: mắt không biết dừng ở đâu.',
      chess: 'Giống người học cố nhớ từng biến: chi tiết nào cũng “quan trọng”, nên không thấy được chủ đề của thế cờ.',
      ov: [[12, 30], [22, 62], [30, 45], [38, 78], [45, 55], [52, 30], [58, 70], [63, 48], [70, 82], [76, 35], [83, 60], [88, 22], [92, 80], [18, 85], [48, 88]].map(p => ({ t: 'dot', at: p })) },
    adam: { file: 'tranh/adam.jpg', w: 1280, h: 581, title: 'Sự tạo dựng Adam', by: 'Michelangelo, khoảng 1511',
      comp: 'Cả bức tranh dồn vào khoảng hở nhỏ giữa hai ngón tay: một cử chỉ chỉ hướng, chưa chạm.',
      chess: 'Tiên nhân chỉ lộ: một nước binh nhỏ “chỉ đường”, chưa lộ ý đồ, chờ xem Đen đáp thế nào.',
      ov: [{ t: 'ring', at: [38.5, 45], r: 5 }, { t: 'arrow', a: [58, 38], b: [42, 44.5] }, { t: 'arrow', a: [22, 46], b: [35, 45.5] }] },
    last_supper: { file: 'tranh/last_supper.jpg', w: 1280, h: 696, title: 'Bữa ăn tối cuối cùng', by: 'Leonardo da Vinci, 1495–1498',
      comp: 'Phối cảnh một điểm tụ: mọi đường trần, tường, bàn đều hội về trung tâm.',
      chess: 'Trung pháo: pháo, mã, xe đều hướng về trục giữa. Điểm tụ của thế cờ là tốt đầu của Đen.',
      ov: [{ t: 'line', a: [3, 8], b: [50, 51] }, { t: 'line', a: [97, 8], b: [50, 51] }, { t: 'line', a: [3, 95], b: [50, 51] }, { t: 'line', a: [97, 95], b: [50, 51] }, { t: 'line', a: [30, 8], b: [50, 51] }, { t: 'line', a: [70, 8], b: [50, 51] }, { t: 'ring', at: [50, 51], r: 4 }] },
    delaware: { file: 'tranh/delaware.jpg', w: 1280, h: 820, title: 'Washington vượt sông Delaware', by: 'Emanuel Leutze, 1851',
      comp: 'Đường chéo mái chèo – cột cờ đẩy cả con thuyền về một phía; mọi người cùng một hướng.',
      chess: 'Xe 2 tiến 6: xe vượt hà sang đất địch. Một khi đã qua sông, mọi nước sau phải cùng một hướng.',
      ov: [{ t: 'line', a: [12, 96], b: [60, 11] }, { t: 'arrow', a: [90, 62], b: [10, 52] }, { t: 'ring', at: [35, 31], r: 6 }] },
    liberty: { file: 'tranh/liberty.jpg', w: 1280, h: 1013, title: 'Nữ thần Tự do dẫn dắt nhân dân', by: 'Eugène Delacroix, 1830',
      comp: 'Bố cục tam giác: đáy rộng là đám đông, đỉnh là lá cờ đang xông lên.',
      chess: 'Cấp tiến trung binh: đáy tam giác là pháo – pháo – mã, đỉnh là binh 5 đã qua hà. Quyết chiến ở trung lộ.',
      ov: [{ t: 'poly', pts: [[4, 97], [50, 3], [97, 97]] }, { t: 'arrow', a: [52, 70], b: [51, 14] }] },
    icarus: { file: 'tranh/icarus.jpg', w: 1280, h: 818, title: 'Phong cảnh với Icarus rơi', by: 'theo Pieter Bruegel Cha, khoảng 1560',
      comp: 'Người thợ cày chiếm trung tâm; Icarus rơi chỉ là đôi chân nhỏ ở góc phải dưới, không ai để ý.',
      chess: 'Đánh ở biên lộ cũng vậy: ồn ào ở góc bàn cờ mà không chạm tới mâu thuẫn chính.',
      ov: [{ t: 'ring', at: [41, 60], r: 13 }, { t: 'ring', at: [87, 91], r: 5, warn: true }] },
    wave: { file: 'tranh/wave.jpg', w: 1280, h: 860, title: 'Sóng lừng ngoài khơi Kanagawa', by: 'Katsushika Hokusai, khoảng 1831',
      comp: 'Khoảnh khắc ngay trước khi sóng đổ; ngọn sóng cong về đúng một điểm – núi Phú Sĩ nhỏ ở xa.',
      chess: 'Thời cơ chỉ có một nhịp: nhanh hơn một nước là thắng. Nhưng sóng phải đổ đúng chỗ.',
      ov: [{ t: 'path', d: 'M 4 62 C 10 20, 34 4, 50 20 C 56 27, 55 36, 50 40' }, { t: 'ring', at: [64, 68], r: 5 }] },
    fankuan: { file: 'tranh/fankuan.jpg', w: 1280, h: 2567, title: 'Khê sơn hành lữ đồ', by: 'Phạm Khoan, đầu thế kỷ 11', tall: true,
      comp: 'Một khối núi chủ chiếm gần hết tranh; đoàn lữ hành tí hon, thác nước, rừng cây đều quy về nó.',
      chess: '“Vạn biến bất ly kỳ tông”: hàng trăm biến chỉ là chi tiết; nắm được ngọn núi chủ – ba nguyên tắc, bốn loại hình – thì hiểu được biến.',
      ov: [{ t: 'poly', pts: [[20, 60], [22, 12], [50, 3], [80, 12], [82, 60]] }, { t: 'line', a: [50, 3], b: [50, 97] }, { t: 'ring', at: [72, 88], r: 9 }] },
  };

  g.XQ = { initial, play, MAIN, FIRST, SYSTEMS, ART };
})(typeof window !== 'undefined' ? window : globalThis);
