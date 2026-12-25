// Dữ liệu bài 36: thế cờ nhận dạng từ khung hình video, lời giảng lọc từ lời thoại.
// Toạ độ nước đi [x1, y1, x2, y2, chú giải]: x 0..8 từ trái sang phải, y 0..9 từ trên (Đen) xuống dưới (Đỏ).
(function (g) {
  const ring = (x, y, warn) => ({ t: 'ring', at: [x, y], rpx: 29, warn });
  const arrow = (a, b, warn) => ({ t: 'arrow', a, b, warn });

  // Uyên ương pháo: dấu hiệu là Xe 9 tiến 2 (1:42–2:55).
  const UY = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [1, 0, 2, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [6, 3, 6, 4, 'Đen tiến tốt 7.'],
    [8, 9, 7, 9, 'Đỏ ra xe. Ở đây Pháo 8 bình 6 là Phản cung mã, đã học ở bài trước.'],
    [8, 0, 8, 2, 'Xe lên giữ pháo: dấu hiệu của Uyên ương pháo. Tiếp theo Đen sẽ Pháo 2 thoái 1 rồi bình 7 hoặc bình 8.'],
  ];
  // Mã 8 tiến 7, Pháo 2 thoái 1, Xe 2 tiến 4, Pháo 2 bình 7 (3:56–4:28).
  const TRAP = UY.concat([
    [1, 9, 2, 7, 'Đỏ ra mã theo bài.'],
    [1, 2, 1, 1, 'Pháo lùi một bước, chuẩn bị sang cánh trái.'],
    [7, 9, 7, 5, 'Xe tuần hà, vốn để ngăn Đen tiến tốt 7. Đen không bình pháo đánh xe ngay, vì xe thuận thế chạy mất.'],
    [1, 1, 6, 1, 'Song pháo dồn về một cánh, cùng nhắm vào lộ 3 của Đỏ.'],
  ]);
  // Quy bối pháo, ván Vương Nguyệt Phi tiên đối Lý Lai Quần (15:45–18:21).
  const QB = [
    [7, 7, 4, 7, 'Đỏ vào pháo đầu.'],
    [7, 0, 6, 2, 'Đen lên mã.'],
    [7, 9, 6, 7, 'Đỏ ra mã.'],
    [8, 0, 8, 1, 'Đen ra hoành xe.'],
    [8, 9, 7, 9, 'Đỏ ra xe.'],
    [7, 2, 7, 1, 'Pháo lùi một bước: Quy bối pháo chính thức thành hình.'],
    [1, 9, 2, 7, 'Không cần nghĩ nhiều, cứ đi như bình thường: song chính mã.'],
    [2, 0, 4, 2, 'Đen lên tượng.'],
    [4, 6, 4, 5, 'Đỏ tiến binh giữa.'],
    [7, 1, 2, 1, 'Pháo chuyển cánh. Bình 1 thì mục tiêu không rõ; bình 3 có điểm tấn công rõ hơn.'],
    [2, 7, 4, 6, 'Mã vào giữa: thế tấn công dồn dập ở trung lộ.'],
    [8, 1, 3, 1, 'Xe Đen sang lộ 4.'],
    [4, 5, 4, 4, 'Binh giữa xông lên.'],
    [4, 3, 4, 4, 'Đen ăn binh.'],
    [4, 7, 4, 4, 'Pháo ăn lại.'],
    [3, 0, 4, 1, 'Đen bổ sĩ. Thử dừng lại đoán xem Đỏ đi nước nào.'],
    [4, 4, 3, 4, 'Nước hay: phong toả lộ xe, lại đang doạ bắt chết xe.'],
    [3, 1, 3, 3, 'Xe phải tìm đường thoát.'],
    [1, 7, 3, 7, 'Pháo còn lại sang đuổi tiếp.'],
    [3, 3, 5, 3, 'Xe né sang lộ 6. Đen định dồn quân ở cánh kia, nay xe bị ép sang cánh này.'],
  ];

  const art = {
    cardsharps: { file: 'tranh/cardsharps.jpg', w: 1280, h: 921, title: 'Những kẻ bạc bịp', by: 'Caravaggio, khoảng 1594',
      comp: 'Chàng trai bên trái chỉ chăm chú vào bài của mình. Kẻ đứng sau ra hiệu bằng ngón tay, kẻ ngồi trước giấu sẵn quân bài sau lưng.',
      chess: 'Đỏ ra xe đúng kỳ lý và chỉ nhìn bài của mình. Hai pháo Đen nấp sau hàng tốt mới là quân bài giấu: Tốt 7 tiến 1 lật ra thì đã muộn.',
      ov: [{ t: 'ring', at: [35, 53], r: 6 }, { t: 'ring', at: [46.5, 28], r: 5, warn: true }, { t: 'ring', at: [85, 76], r: 6, warn: true }] },
    athens: { file: 'tranh/athens.jpg', w: 1280, h: 993, title: 'Trường học Athens', by: 'Raphael, 1509–1511',
      comp: 'Mỗi nhân vật một dáng, có người nằm dài trên bậc thềm. Nhưng khung vòm đối xứng và trục giữa giữ cho cả bức tranh ngay ngắn.',
      chess: 'Đối thủ bày hình lạ thì mình giữ cái khung: pháo tuần hà, binh 7, xe quá hà. Ra quân theo sách vở, về lâu dài luôn chiếm được chút lợi.',
      ov: [{ t: 'line', a: [51, 6], b: [51, 92] }, { t: 'poly', pts: [[10, 42], [46, 42], [46, 80], [10, 80]] }, { t: 'poly', pts: [[56, 42], [93, 42], [93, 80], [56, 80]] }] },
    napoleon: { file: 'tranh/napoleon.jpg', w: 1280, h: 1559, title: 'Napoléon vượt dãy Alps', by: 'Jacques-Louis David, 1801', tall: true,
      comp: 'Cả tranh là một đường chéo dẫn lên bàn tay chỉ về phía đèo: muốn qua núi phải giữ được lối ấy.',
      chess: 'Pháo 5 bình 6 giành lấy lộ 6, con đường xe Đen cần để phản công. Giữ được lối này, song pháo của Quy bối pháo mất hẳn sức.',
      ov: [{ t: 'arrow', a: [10, 75], b: [48, 14] }, { t: 'ring', at: [49.5, 11.5], r: 5 }] },
  };

  g.LESSON = {
    no: 36,
    title: 'Uyên ương pháo và Quy bối pháo: cạm bẫy của khai cuộc dị',
    lede: 'Hai khai cuộc ít gặp, có bẫy riêng nhưng hiệu suất ra quân thấp: biết bẫy, rồi dùng nước đi đường đường chính chính mà phá.',
    source: 'Bài 36 – Uyên ương pháo & Quy bối pháo: cạm bẫy khai cuộc dị',
    art,
    sections: [
      { nav: 'Uyên ương pháo', title: 'Dấu hiệu: Xe 9 tiến 2',
        board: { type: 'line', moves: UY, startCap: 'Thế xuất phát. Bấm <b>▶ Nước tiếp</b> để xem Uyên ương pháo thành hình.',
          stages: [
            { from: 1, ov: [arrow([4, 7], [4, 3.6])] },
            { from: 2, ov: [] },
            { from: 6, ov: [ring(8, 2), ring(7, 2), arrow([1, 2], [1, 1.2]), arrow([1, 1], [6, 1])] },
          ] },
        body: [
          ['p', 'Đừng nghĩ đối phương chơi khai cuộc dị là coi thường mình. Khai cuộc ít người biết cũng là một loại khai cuộc. Nó có phần vi phạm kỳ lý thật, nhưng ở vài hình cờ cụ thể lại có sự bù đắp. Việc của ta là nắm vài kỹ xảo nhỏ của thế trận đó và tránh các cạm bẫy.'],
          ['moves'],
          ['p', 'Xe 9 tiến 2 ít gặp, chỉ dùng trong tình huống đặc biệt. Ví dụ khi đánh trung lộ, pháo sắp vào giữa mà bị xe bắt: lên xe giữ pháo để khỏi mất nước, sau này thuận thế Xe 9 bình 6. Trường hợp thường gặp còn lại chính là Uyên ương pháo.'],
          ['key', 'Uyên ương pháo: Xe 9 tiến 2, rồi Pháo 2 thoái 1 và bình 7 hoặc bình 8. Song pháo tập trung về một cánh.'],
          ['p', 'Tốt 7 tiến 1 không bắt buộc. Đen cũng có thể Tốt 3 tiến 1 hoặc lên tượng rồi mới Xe 9 tiến 2. Bài này chọn biến Tốt 7 tiến 1, vì ở đó đòn phản công của Đen kỳ lạ hơn cả.'],
          ['src', 'Video 0:00–3:47.'],
        ] },

      { nav: 'Cạm bẫy lộ 7', title: 'Ra xe đúng kỳ lý, và rơi vào bẫy',
        board: { type: 'chips', art: 'cardsharps', items: [
          { name: 'Binh ăn tốt', pre: TRAP, moves: [
              [0, 9, 1, 9, 'Đỏ theo đúng kỳ lý: ra xe chiếm lộ, còn phong toả được xe Đen. Nhưng đã rơi vào bẫy.'],
              [6, 4, 6, 5, 'Tốt 7 tiến 1. Đỏ sụp đổ.'],
              [6, 6, 6, 5, 'Binh ăn tốt.'],
              [6, 1, 6, 7, 'Pháo ăn mã.'],
            ], ov: [{ t: 'band', x0: 6, x1: 6, warn: true }, ring(6, 7, true)],
            say: 'Sau Mã 8 tiến 7, Pháo 2 thoái 1, Xe 2 tiến 4, Pháo 2 bình 7, Đỏ đi <em>Xe 9 bình 8</em>. Đen <em>Tốt 7 tiến 1</em>. Binh không ăn được: ăn thì mã bị tiêu diệt.' },
          { name: 'Xe ăn tốt', pre: TRAP, moves: [
              [0, 9, 1, 9, 'Xe 9 bình 8.'],
              [6, 4, 6, 5, 'Tốt 7 tiến 1.'],
              [7, 5, 6, 5, 'Đỏ dùng xe ăn.'],
              [7, 2, 6, 2, 'Một pháo chưa đủ thì thêm một pháo nữa: hai pháo đánh vào một điểm.'],
              [6, 5, 7, 5, 'Xe chỉ còn cách bình về.'],
              [6, 2, 6, 7, 'Pháo ăn mã.'],
              [7, 5, 7, 0, 'Đỏ ăn mã.'],
              [6, 7, 2, 7, 'Pháo ăn nốt mã bên kia. Tính ra Đỏ bị thiệt quân, rõ ràng không ổn.'],
            ], ov: [{ t: 'band', x0: 6, x1: 6, warn: true }, ring(2, 7, true), ring(6, 1)],
            say: 'Xe ăn tốt thì Đen <em>Pháo 8 bình 7</em>. Ý đồ có chút tương đồng với Lôi công pháo: tăng hoả lực trên một lộ. Sau loạt ăn quân, Đỏ chịu thiệt.' },
          { name: 'Tượng 3 tiến 1', pre: TRAP, moves: [
              [6, 9, 8, 7, 'Ý nghĩ đơn giản: tốt sang thì lấy tượng ăn, thế là hoá giải lộ 7.'],
              [6, 4, 6, 5, 'Tốt sang.'],
              [8, 7, 6, 5, 'Tượng ăn tốt.'],
              [6, 1, 7, 1, 'Pháo bình sang bắt xe.'],
              [7, 5, 8, 5, 'Xe chạy vào biên.'],
              [8, 3, 8, 4, 'Tốt 9 tiến 1: xe bị bắt chết.'],
            ], ov: [ring(8, 5, true), arrow([8, 4], [8, 4.7], true), arrow([7, 1], [7, 4.6])],
            say: 'Ví dụ phản diện: đặc cấp đại sư Trần Hạnh Lâm kể hồi nhỏ gặp Uyên ương pháo đã đi <em>Tượng 3 tiến 1</em>. Đen chỉ cần bình pháo là Đỏ thua: xe chạy vào biên thì Tốt 9 tiến 1 bắt chết.' },
        ] },
        body: [
          ['p', 'Soi bằng kỳ lý, Đen có vẻ sai: xe lộ 1 chưa ra, còn Xe 9 tiến 2 thì không chiếm yếu đạo nào, nó chỉ giữ tuyến pháo của chính mình. Nhưng nhận thức nông như vậy là chưa nắm được tinh tuý của Uyên ương pháo. Cấu trúc đặc thù của nó ẩn những thủ đoạn rất khéo.'],
          ['chips'],
          ['say'],
          ['key', 'Vị trí Xe 9 tiến 2 rất kỳ lạ nhưng có chiến thuật đặc thù. Vì thế cao thủ hay dùng khai cuộc ít gặp để bắt nạt người trình độ thấp hơn.'],
          ['src', 'Video 3:49–7:23.'],
          ['artslot'],
        ] },

      { nav: 'Xe 2 tiến 6', title: 'Ổn định hơn: xe quá hà rồi đua tốc độ ở trung lộ',
        board: { type: 'line', pre: UY, moves: [
            [1, 9, 2, 7, 'Mã 8 tiến 7.'],
            [1, 2, 1, 1, 'Pháo 2 thoái 1.'],
            [7, 9, 7, 3, 'Thay cho tuần hà: xe quá hà. Ít nhất không còn chuyện bị bắt chết xe về sau.'],
            [1, 1, 6, 1, 'Nếu Đen vẫn muốn phản công ở lộ 7.'],
            [4, 6, 4, 5, 'Binh giữa xông thẳng lên, đua tốc độ với Đen.'],
          ], startCap: 'Thế Uyên ương pháo sau Xe 9 tiến 2. Đến lượt Đỏ.',
          stages: [
            { from: 3, ov: [{ t: 'band', x0: 0, x1: 8, y0: 3, y1: 3 }, ring(7, 3)] },
            { from: 4, ov: [{ t: 'band', x0: 6, x1: 6, warn: true }] },
            { from: 5, ov: [arrow([4, 5], [4, 3.6]), { t: 'band', x0: 6, x1: 6, warn: true }, ring(7, 0, true)] },
          ] },
        body: [
          ['p', 'Xe 2 tiến 4 đã bị Pháo 2 bình 7 đánh trúng điểm yếu, thành ra vô vị. Khoá học của đại sư Trần đề xuất Xe 2 tiến 6.'],
          ['moves'],
          ['p', 'Cơ sở lý luận: Đỏ đi khai cuộc có bài bản, xe quá hà hợp với thế tấn công dồn dập. Đen chưa thành Bình phong mã, lại tốn một nước Xe 9 tiến 2, mã lộ 8 còn chưa nhảy. Đánh trung lộ thì binh lực cục bộ của Đỏ chiếm lợi.'],
          ['key', 'Xe 9 tiến 2 có hiệu suất ra quân thấp. Tốt Đen dù qua sông ăn tới tượng đáy, quân phía sau cũng không theo kịp; còn đòn trung lộ của Đỏ thì chuẩn kỳ lý.'],
          ['p', 'Vì vậy ở đây Đen thường không đi Pháo 2 bình 7 nữa mà đi Mã 8 tiến 7. Còn muốn đối công lúc này thì có phần mất lý trí.'],
          ['src', 'Video 7:25–9:21. Biến Binh 5 tiến 1 giảng viên không phân tích sâu.'],
        ] },

      { nav: 'Pháo 8 tiến 2', title: 'Tuần hà pháo: một quân mạnh đổi một quân yếu',
        board: { type: 'line', pre: UY, moves: [
            [1, 7, 1, 5, 'Điểm yếu nhỏ của Xe 9 tiến 2: Đỏ doạ Pháo 8 bình 1 bắt chết xe.'],
            [8, 3, 8, 4, 'Nước bắt buộc. Nó chỉ để ngăn Pháo 8 bình 1, không có tác dụng thứ hai.'],
            [2, 6, 2, 5, 'Chiêu trong khoá của đại sư Trần: cứ đi thành tư thế tuần hà pháo tiêu chuẩn. Biến chủ đạo là Binh 5 tiến 1.'],
            [1, 2, 1, 1, 'Nếu Đen thoái pháo.'],
            [7, 9, 7, 3, 'Xe quá hà, không cho pháo bình sang ép xe lùi. Pháo giữ tuyến tuần hà, Đen hết phản công ở lộ 7.'],
          ], startCap: 'Thế Uyên ương pháo sau Xe 9 tiến 2. Đỏ chưa ra mã trái.',
          stages: [
            { from: 1, ov: [arrow([1, 5], [8, 5]), arrow([8, 5], [8, 2.6], true), ring(8, 2, true)], art: 'athens' },
            { from: 2, ov: [ring(8, 4), ring(1, 5)] },
            { from: 3, ov: [{ t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }] },
            { from: 5, ov: [{ t: 'band', x0: 0, x1: 8, y0: 5, y1: 5 }, ring(7, 3)] },
          ] },
        body: [
          ['p', 'Mã 8 tiến 7 là cách ứng phó đường đường chính chính, hoàn toàn đi được. Nhưng Đen có thủ đoạn đặc thù thì Đỏ cũng có. Giới thiệu hai cách; cách thứ nhất là Pháo 8 tiến 2.'],
          ['moves'],
          ['key', 'Tôi dùng một nước để đi một quân mạnh, đổi lấy việc anh dùng một nước để đi một quân yếu. Về lý thuyết chắc chắn có lợi.'],
          ['p', 'Đây là cách ứng phó chủ đạo với Uyên ương pháo hiện nay. Pháo đã lên thì phải cho nó phát huy tác dụng: sau này Đỏ đổi được binh 3, thuận thế ra mã. Đen thì phí một nước tốt biên, và Xe 9 tiến 2 triển khai tiếp thế nào vẫn là vấn đề; ít nhất nó không dễ triển khai như trực xe.'],
          ['src', 'Video 9:23–12:14.'],
          ['artslot'],
        ] },

      { nav: 'Pháo 8 bình 6', title: 'Ngũ lục pháo: chặn đường chuyển pháo',
        board: { type: 'chips', items: [
          { name: 'Pháo 2 thoái 1?', pre: UY, moves: [
              [1, 7, 3, 7, 'Thành Ngũ lục pháo.'],
              [1, 2, 1, 1, 'Nước chuyển pháo quen thuộc lúc này bị vô hiệu.'],
              [3, 7, 3, 2, 'Pháo 6 tiến 5: theo giảng viên, Đen mất quân.'],
            ], ov: [ring(3, 2), arrow([3, 2], [7.5, 2], true)],
            say: 'Cách thứ hai là <em>Pháo 8 bình 6</em>, một vận dụng của Ngũ lục pháo. Đen không đi Pháo 2 thoái 1 được nữa: Đỏ chỉ cần Pháo 6 tiến 5 là xong.' },
          { name: 'Lên tượng rồi thoái pháo', pre: UY, moves: [
              [1, 7, 3, 7, 'Pháo 8 bình 6.'],
              [6, 0, 4, 2, 'Đen lên tượng trước.'],
              [1, 9, 2, 7, 'Đỏ nhảy mã.'],
              [1, 2, 1, 1, 'Giờ thoái pháo vẫn không được.'],
              [3, 7, 3, 1, 'Pháo tiến sáu bước chặn ngang: pháo Đen không chuyển cánh được.'],
            ], ov: [ring(3, 1), arrow([1, 1], [2.6, 1], true)],
            say: 'Đen lên tượng rồi mới thoái pháo cũng không xong: <em>Pháo 6 tiến 6</em> cản lại, quân pháo đó không sang được. Đây là thủ đoạn đặc thù để hoá giải đòn phản công của Đen.' },
          { name: 'Pháo 6 tiến 2', pre: UY, moves: [
              [1, 7, 3, 7, 'Pháo 8 bình 6.'],
              [0, 0, 1, 0, 'Đen phần lớn phải ra xe. Điểm yếu của Ngũ lục pháo là để xe Đen xuất động khá nhanh.'],
              [1, 9, 2, 7, 'Mã 8 tiến 7.'],
              [1, 2, 0, 2, 'Pháo 2 bình 1.'],
              [3, 7, 3, 5, 'Ý của đại sư Trần: xe Đen có điểm yếu, cái lợi này không chiếm thì phí.'],
              [8, 3, 8, 4, 'Đen lại phải tốn một nước tốt biên.'],
              [4, 6, 4, 5, 'Nhanh chóng đánh trung lộ. Đen vẫn chưa thoái pháo được vì Đỏ còn Pháo 6 tiến 3.'],
              [7, 0, 6, 2, 'Đen đành theo lý thuyết: cần ra mã thì ra mã.'],
              [6, 6, 6, 5, 'Binh 3 xông lên.'],
              [6, 4, 6, 5, 'Giả sử Đen ăn.'],
              [3, 5, 6, 5, 'Pháo bình sang ăn lại.'],
              [6, 0, 4, 2, 'Đen lên tượng chống đỡ.'],
              [6, 7, 5, 5, 'Mã ra. Nước sau Mã 4 tiến 3 là phá vỡ phòng thủ của Đen.'],
            ], ov: [ring(5, 5), arrow([5, 5], [6, 3.5], true), ring(6, 5)],
            say: 'Biến chính: Đen ra xe, Pháo 2 bình 1. Đỏ đã hoá giải được Pháo 2 thoái 1, quân cánh trái Đen có phần khó xử, hiệu suất xuất động thấp. Rồi <em>Pháo 6 tiến 2</em>, Binh 5 tiến 1, Binh 3 tiến 1: một hình cờ kỳ quái như Xe 9 tiến 2 chắc chắn có điểm yếu.' },
        ] },
        body: [
          ['p', 'Ngoài Pháo 8 tiến 2 còn một cách đi có ý đồ khác: đặt pháo ở lộ 6, đúng trên đường pháo Đen định chuyển cánh.'],
          ['chips'],
          ['say'],
          ['key', 'Lối đánh Pháo 6 tiến 2 rồi Binh 5 tiến 1 cũng rất không tồi.'],
          ['src', 'Video 12:15–15:10. Các biến cụ thể hơn có trong khoá Uyên ương pháo của đại sư Trần Hạnh Lâm.'],
        ] },

      { nav: 'Quy bối pháo', title: 'Quy bối pháo và nước Pháo 5 bình 6',
        board: { type: 'line', moves: QB, startCap: 'Thế xuất phát. Ván Vương Nguyệt Phi đi tiên gặp đặc cấp đại sư Lý Lai Quần.',
          stages: [
            { from: 6, ov: [ring(7, 1), arrow([7, 1], [2.5, 1])], art: 'napoleon' },
            { from: 7, ov: [] },
            { from: 10, ov: [ring(2, 1), { t: 'band', x0: 2, x1: 2 }] },
            { from: 11, ov: [{ t: 'band', x0: 4, x1: 4 }] },
            { from: 16, ov: [ring(4, 4)] },
            { from: 17, ov: [{ t: 'band', x0: 3, x1: 3, y0: 2, y1: 8 }, ring(3, 4), ring(3, 1, true)] },
            { from: 19, ov: [{ t: 'band', x0: 3, x1: 3, y0: 2, y1: 8 }, ring(3, 3, true)] },
            { from: 20, ov: [{ t: 'band', x0: 3, x1: 3, y0: 2, y1: 8 }, ring(5, 3)] },
          ] },
        body: [
          ['p', 'Hai thế trận này có điểm chung. Uyên ương pháo điều pháo cánh phải sang cánh trái; Quy bối pháo thì ngược lại, điều pháo cánh trái sang cánh phải. Bản chất tương tự nhau. Quy bối pháo không phổ biến bằng, nhưng cũng là khai cuộc dị có số má.'],
          ['moves'],
          ['p', 'Khi đánh các khai cuộc dị, thế tấn công dồn dập ở trung lộ xuất hiện khá nhiều. Hình dạng kỳ quái thường kéo theo hiệu suất ra quân thấp; mình ra quân bài bản, <em>lấy nhanh đánh chậm</em>, dễ chiếm chút lợi.'],
          ['key', 'Pháo 5 bình 6 giành lấy con đường trọng yếu. Không có nó, Đen đi Xe 4 tiến 5 rồi Pháo 3 tiến 5, phản công sẽ khá phiền.'],
          ['src', 'Video 15:36–19:22.'],
          ['artslot'],
        ] },

      { nav: 'Thực chiến', title: 'Đại sư không phải không thấy, mà nghĩ quá nhiều',
        board: { type: 'chips', items: [
          { name: 'Thực chiến: Binh 3 tiến 1', pre: QB, moves: [
              [6, 6, 6, 5, 'Nước đi trong ván đấu. Về cảm giác không hợp kỳ lý lắm: chưa phải việc cấp bách.'],
            ], ov: [ring(6, 5, true), ring(0, 9)],
            say: 'Song mã, song pháo của Đỏ đứng không tồi, trực xe đã ra, chỉ còn xe lộ 9 chưa động. Thực chiến Đỏ đi <em>Binh 3 tiến 1</em>. Việc cấp bách lúc này rõ ràng là xuất động quân xe đó; hoặc ít ra Xe 2 tiến 4 cho xe phát huy tác dụng.' },
          { name: 'Xe 9 bình 8, tuần hà xe', pre: QB, moves: [
              [0, 9, 1, 9, 'Trông như một nước tiên rất lớn: pháo chạy thì xe tiến lên đè.'],
              [0, 0, 0, 2, 'Nhưng Đen có Xe 1 tiến 2: lại là cấu trúc Uyên ương pháo. Nước sau doạ Pháo 3 bình 2 bắt xe.'],
              [1, 9, 1, 5, 'Nếu Đỏ lên tuần hà xe.'],
              [2, 3, 2, 4, 'Tốt 3 tiến 1, và còn doạ tiến tiếp. Quân xe Đỏ trở nên khó xử.'],
            ], ov: [ring(0, 2), ring(1, 5, true), arrow([2, 4], [2, 4.7], true)],
            say: 'Đại sư đi nước trông như sai lầm cấp thấp thường vì đã thấy các biến sau đó và cho là không ổn. Đỏ thấy Đen sẽ <em>Xe 1 tiến 2</em>: vừa Quy bối pháo, vừa Uyên ương pháo trong cùng một thế trận. Gặp cấu trúc Uyên ương pháo mà đi tuần hà xe thì rất dễ mắc sai lầm.' },
          { name: 'Đề xuất: Xe 8 tiến 1', pre: QB, moves: [
              [0, 9, 1, 9, 'Xe 9 bình 8.'],
              [0, 0, 0, 2, 'Xe 1 tiến 2.'],
              [1, 9, 1, 8, 'Hơi phí hiệu suất, nhưng có tác dụng: kiềm chế được xe pháo của Đen.'],
              [2, 1, 1, 1, 'Đen nhất định bình pháo bắt xe thì cũng phí một nước; pháo đứng đây còn không bằng ở lộ 3.'],
              [1, 8, 5, 8, 'Thuận thế sang đổi xe.'],
              [5, 3, 5, 8, 'Đen đổi.'],
              [4, 6, 5, 8, 'Mã ăn lại. Xe, mã, song pháo của Đen co cụm một đống; quân Đỏ đều đứng tốt.'],
            ], ov: [{ t: 'band', x0: 0, x1: 2, y0: 0, y1: 2, warn: true }, ring(7, 9), ring(3, 4), ring(3, 7)],
            say: 'Giảng viên đề xuất <em>Xe 8 tiến 1</em>. Sau khi đổi xe, Đỏ không còn lo bị bắt chết xe. Về sau Đỏ dựng lại trung pháo lúc nào cũng được, Xe 2 tiến 4 hoặc tiến 6 uy hiếp mã lộ 7. Ưu thế của Đỏ không nhỏ.' },
        ] },
        body: [
          ['p', 'Đen vốn muốn dồn quân sang cánh trái bàn cờ, nhưng bị Pháo 5 bình 6 phong toả, xe phải dạt sang cánh kia. Sức phản công của song pháo đã yếu đi nhiều. Đỏ nên đi tiếp thế nào?'],
          ['chips'],
          ['say'],
          ['p', 'Ván này Đỏ thua, nhưng không có nghĩa thế trận không thành lập. Đỏ vẫn đi trên chính đạo: xuất động quân mạnh, hai cánh cân đối, chiếm yếu đạo.'],
          ['key', 'Cạm bẫy có tinh vi đến đâu, bản chất vẫn là khai cuộc ra quân chậm và lộ điểm yếu trận hình. Giữ vững tâm lý, tuân thủ kỳ lý, ra quân bài bản và kiên nhẫn khai thác sơ hở.'],
          ['src', 'Video 18:56–23:27.'],
        ] },

      { type: 'quiz', nav: 'Tự kiểm', title: 'Tự kiểm',
        openTitle: 'Những câu bài giảng còn để ngỏ',
        openq: [
          'Tuần hà pháo (bài trước), Uyên ương pháo và Quy bối pháo có những điểm chung nào?',
          'Sau Xe 2 tiến 6 và Binh 5 tiến 1 ở phần 3, cuộc đua tốc độ diễn ra thế nào? Giảng viên không phân tích sâu.',
          'Ở phần 4, biến chủ đạo Binh 5 tiến 1 khác gì chiêu Binh 7 tiến 1 của đại sư Trần?',
          'Vì sao khi phá khai cuộc dị, bên tấn công hay chọn đánh trung lộ?',
        ],
        goals: [
          'Nhận ra Uyên ương pháo qua nước Xe 9 tiến 2, Quy bối pháo qua nước Pháo 8 thoái 1, và biết pháo sắp chuyển sang cánh nào.',
          'Tránh được bẫy Tốt 7 tiến 1 trên lộ 7 và bẫy bắt chết xe ở biên.',
          'Biết ít nhất hai cách ứng phó có ý đồ: Pháo 8 tiến 2 và Pháo 8 bình 6; với Quy bối pháo là Pháo 5 bình 6.',
        ],
        mcq: [
          { q: 'Dấu hiệu của Uyên ương pháo là nước nào?', a: ['Pháo 8 bình 6', 'Xe 9 tiến 2', 'Tượng 7 tiến 5'], ok: 1 },
          { q: 'Ở phần 2, vì sao Xe 9 bình 8 của Đỏ lại là rơi vào bẫy?', a: ['Vì Đen Tốt 7 tiến 1, binh ăn hay xe ăn Đỏ đều thiệt', 'Vì Đen đổi được xe', 'Vì Đỏ mất pháo đầu'], ok: 0 },
          { q: 'Pháo 8 tiến 2 buộc Đen phải đi nước gì?', a: ['Mã 8 tiến 7', 'Pháo 2 thoái 1', 'Tốt 9 tiến 1'], ok: 2, why: 'Nếu không, Đỏ Pháo 8 bình 1 bắt chết xe. Nước tốt biên này không có tác dụng thứ hai.' },
          { q: 'Sau Pháo 8 bình 6, vì sao Đen khó chuyển pháo sang cánh?', a: ['Vì pháo Đen bị ghim', 'Vì pháo lộ 6 của Đỏ tiến lên chặn hoặc bắt quân', 'Vì Đen hết nước đi'], ok: 1 },
          { q: 'Quy bối pháo khác Uyên ương pháo ở đâu?', a: ['Điều pháo cánh trái sang cánh phải, ngược với Uyên ương pháo', 'Không dùng xe', 'Chỉ dùng khi đi tiên'], ok: 0 },
          { q: 'Trong ván Vương Nguyệt Phi – Lý Lai Quần, nước Pháo 5 bình 6 có ý nghĩa gì?', a: ['Đổi pháo', 'Giữ binh giữa', 'Phong toả lộ xe, chiếm con đường Đen cần để phản công'], ok: 2 },
          { q: 'Cách đối phó tốt nhất với khai cuộc dị theo bài giảng?', a: ['Cũng chơi một khai cuộc dị', 'Giữ tâm lý, ra quân bài bản, kiên nhẫn khai thác sơ hở', 'Đổi quân thật nhanh'], ok: 1 },
        ] },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
