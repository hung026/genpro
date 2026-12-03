/* GenPro UI texts. Sửa câu → F5 → thấy câu mới (không build, không đụng index.html).
   - Mỗi dòng:  "mã": "câu",   → chỉ sửa phần câu (bên phải), KHÔNG đổi mã (bên trái).
   - Muốn gõ dấu " trong câu → viết \"  (vd. "Bấm \"Mở folder\"").
   - {tên} là chỗ trống tool điền giá trị vào (số, tên...) → giữ nguyên {tên}, chỉ dời vị trí trong câu nếu cần.
   - Chỉ chữ thuần. Phần định dạng (in đậm, <code>) nằm trong code.
   - Thiếu mã / gõ sai mã → UI hiện đúng tên mã thay cho câu.
   - Không phải chữ của prototype (nội dung prototype nằm trong file prototype). */
window.GENPRO_TEXTS = {

  /* ===== Cột icon bên trái (nhãn hiện khi rê chuột + tên cho trình đọc màn hình) ===== */
  "rail.upload": "Upload",
  "rail.export": "Download",
  "rail.export.tip": "Download (as HTML): tải 1 file HTML để gửi người khác",
  "rail.export.tip.share": "Download: tải file HTML kèm toàn bộ comment để gửi lại / gửi tiếp",
  "share.dl.ok": "Đã tải file HTML kèm {n} comment",
  "share.dl.err": "Không tạo được file. Hãy mở lại file rồi thử lại.",
  "share.in.noproto": "Đây là file Download (as HTML) có comment. Mở folder prototype trước (Upload → Mở folder), rồi thả file này vào để gộp comment.",
  "share.in.err": "Không đọc được comment trong file này.",
  "share.in.mismatch": "File thả vào là của prototype \"{file}\", khác prototype đang mở \"{cur}\". Vẫn gộp comment?",
  "share.in.done": "Đã gộp {n} comment mới. Bấm Save khi sẵn sàng.",
  "share.in.orphans": "Đã gộp {n} comment mới, {orphans} ghi chú không còn khớp component nào.",
  "share.in.none": "File không có comment mới.",
  "rail.inspect": "Inspect",
  "rail.inspect.tip": "Inspect: xem thông tin component (Ctrl+E = sửa)",
  "rail.search": "Search",
  "rail.setting": "Setting",
  "rail.about": "About",
  "rail.contact": "Contact",

  /* ===== Menu Upload ===== */
  "menu.folder": "Mở folder",
  "menu.file": "Mở file",

  /* ===== Logo, cột điều hướng, chân trang ===== */
  "app.title": "GenPro",
  "app.title.with": "{title} · GenPro",
  "brand.name": "GenPro",
  "brand.tip": "Refresh (F5)",
  "brand.aria": "GenPro – refresh",
  "nav.reset": "Reset",
  "nav.copyright": "Copyright © by HungND",
  "nav.resize.tip": "Hold & drag to extend",
  "nav.empty": "Look to the right first",

  /* ===== Màn hình chờ + chữ chờ ===== */
  "stage.empty": "Click or drag a folder here to start",
  "stage.frame.title": "Prototype",
  "stage.loading": "Đang mở…",
  "stage.loading.export": "Đang tạo file HTML…",
  "stage.prev": "Scenario trước",
  "stage.next": "Scenario sau",

  /* ===== Thông tin prototype (mũi tên cạnh tên) ===== */
  "meta.show": "Xem thông tin",
  "meta.hide": "Ẩn thông tin",
  "meta.intent": "Intent",
  "meta.device": "Thiết bị",
  "meta.device.value": "{label} · {w}×{h}",
  "meta.source": "Nguồn",
  "meta.note": "Ghi chú",
  "device.mobile": "Điện thoại",

  /* ===== Danh sách Scenarios / Giả lập ===== */
  "nav.scenarios": "Scenarios",
  "nav.scenarios.none": "Không có kịch bản.",
  "nav.toggles": "Giả lập",

  /* ===== Cảnh báo / lỗi trong cột điều hướng ===== */
  "nav.device.title": "Thiết bị \"{key}\" chưa hỗ trợ",
  "nav.device.body": "Đang tạm hiển thị bằng khung {label}.",
  "nav.missing.title": "Thiếu {n} tệp",
  "nav.missing.body": "Folder không có các tệp được nhắc tới (hoặc mới thả 1 file, chưa thả cả folder):",
  "nav.error.title": "Không mở được",

  /* ===== Mở folder / file: lỗi + cảnh báo ===== */
  "load.drop.fail": "Trình duyệt không cho đọc folder kéo thả vào. Bấm Upload → \"Mở folder\" để mở prototype.",
  "load.confirm": "Còn {n} thay đổi chưa tải. Mở prototype khác sẽ mất các thay đổi này. Tiếp tục?",
  "load.err.nohtml": "Không tìm thấy file .html ở gốc folder. Chỉ thả 1 folder prototype (hoặc 1 file .html).",
  "load.err.multihtml": "Folder có nhiều file .html ở gốc: {list}. Chuẩn: đúng 1 file (nên là index.html).",
  "load.warn.multihtml": "Folder có nhiều file .html ở gốc, đang mở index.html.",
  "load.warn.nomanifest": "Prototype chưa theo chuẩn: thiếu manifest (#proto-manifest). Vẫn hiển thị, nhưng không có kịch bản / giả lập.",
  "load.warn.badmanifest": "Manifest lỗi JSON: {err}",

  /* ===== Download (as HTML) ===== */
  "export.err": "Download (as HTML) lỗi: ",
  "export.warn.nobrand": "Download (as HTML): thiếu assets/brand.js → file xuất dùng nền + logo mặc định. Chạy: bash genpro-studio/build-brand.sh",

  /* ===== Panel Inspect: khung ===== */
  "insp.title": "Inspect",
  "insp.mode.tip": "Đang sửa (Esc / Ctrl+E = về chế độ xem)",
  "insp.close": "Đóng",
  "insp.hint.view": "Ctrl + E để xem hoặc sửa 1 component",
  "insp.details": "Details",

  /* ===== Panel Inspect: ghi chú ([rule] = Description, [comment] / [edit] = Comment) ===== */
  "insp.note": "Description",
  "insp.note.none": "Chưa có ghi chú",
  "insp.note.placeholder": " ",
  "insp.note.add": "Thêm 1 ô mô tả",
  "insp.note.nokey": "Phần tử chưa có data-gp (cả cha cũng không) → chưa ghi chú được",
  "kind.comment": "comment",
  "kind.edit": "edit",
  "kind.rule": "rule",

  /* ===== Menu chuột phải + ô nhập nổi ===== */
  "ctx.edit": "Sửa chữ",
  "ctx.comment": "Comment",
  "ctx.cm.nokey": "Phần tử chưa có data-gp (cả cha cũng không) → không gắn comment được",
  "ctx.edit.notext": "Component không có chữ → dùng Comment",
  "ctx.edit.screen": "Chỉ có thể comment.",
  "ctx.edit.nokey": "Chữ không sửa thẳng được trong code, và không có data-gp để ghi lại cho agent → dùng Comment ở component cha",
  "pop.edit": "Sửa chữ",
  "pop.cm": "Comment",
  "pop.edit.ph": "Chữ mới",
  "pop.cm.ph": "Shift+Enter để xuống dòng",
  "pop.ok": "Lưu (Enter)",

  /* ===== Nút danh sách comment (góc trên phải khung prototype) ===== */
  "cm.tip": "Danh sách comment",
  "cm.eye": "Ẩn / hiện các chấm comment + rule trên prototype",
  "cm.eye.on": "Comment: Đang hiển thị",
  "cm.eye.off": "Comment: Đang ẩn",
  "cm.title": "Comment({n})",
  "cm.empty": "Chưa có comment nào.",
  "cm.notshown": "Component này không hiện trên màn đang xem → chuyển tới màn chứa nó rồi bấm lại.",
  "cm.rm": "Xóa comment",
  "tip.hint": " ",
  "line.saved": "Đã cập nhật comment.",

  /* ===== Panel Inspect: Details ===== */
  "insp.id": "ID (data-gp)",
  "insp.id.none": "Chưa có",
  "insp.owner": "Thuộc",
  "insp.owner.none": "Không có cha nào có data-gp",
  "insp.tag": "Thẻ",
  "insp.size": "Kích thước",
  "insp.size.value": "{w} × {h}",

  /* ===== Sửa chữ + xóa component ===== */
  "edit.text.empty": "Chữ trống → muốn bỏ hẳn thì dùng \"Xóa component\".",
  "edit.text.agent": "Tool không tự sửa được \"{old}\" (chữ ghép chuỗi / chữ động / chữ lẫn định dạng) → đã ghi [edit] \"{text}\" vào danh sách comment cho agent.",
  "edit.text.nokey": "Tool không tự sửa được \"{old}\", và không có data-gp để ghi lại cho agent → dùng Comment ở component cha.",
  "edit.text.done": "Đã sửa \"{old}\" → \"{text}\" (dòng {line}). Ctrl+Z = hoàn tác.",
  "del.tip": "Bỏ đoạn code của component (Delete)",
  "del.nogp": "Xóa sao được",
  "del.screen": "Chỉ có thể comment.",
  "del.notfound": "Không tìm thấy data-gp=\"{id}\" nguyên văn trong code (id ghép chuỗi?) → không tự xóa được.",
  "del.dup": "data-gp=\"{id}\" xuất hiện {n} chỗ trong code (trùng id) → không biết xóa chỗ nào. Đổi id cho khác nhau trước.",
  "del.unbalanced": "Thẻ của \"{id}\" trong code không cân (vỡ cặp mở / đóng, hoặc cắt ngang 1 chuỗi JS) → không tự xóa được.",
  "del.confirm.loop": "\"{id}\" nằm trong vòng lặp: 1 đoạn code sinh {n} mục. Xóa sẽ mất cả {n} mục. Vẫn xóa?",
  "del.confirm.one": "Xóa component \"{id}\" (bỏ đoạn code của nó)?",
  "del.confirm.tail": "Code khác còn gọi tới component này thì prototype có thể lỗi → Ctrl+Z để hoàn tác.",
  "del.done": "Đã xóa \"{id}\". Ctrl+Z = hoàn tác.",
  "del.done.loop": "Đã xóa \"{id}\" ({n} mục). Ctrl+Z = hoàn tác.",
  "undo.done": "Đã hoàn tác.",
  "undo.done.left": "Đã hoàn tác. Còn {n} bước.",

  /* ===== Chân panel Inspect ===== */
  "foot.pick.title": "\"{old}\" có {n} chỗ trong code",
  "foot.pick.body": "Chọn chỗ cần đổi thành \"{text}\":",
  "foot.pick.line": "Dòng {n}",
  "foot.pick.cancel": "Hủy",
  "foot.orphans.title": "{n} ghi chú không xác định",
  "foot.orphans.body": "Không khớp component nào. Vẫn giữ, vẫn có trong file .md / khi Lưu:",
  "foot.dirty": "{n} thay đổi chưa lưu",
  "foot.md.in": "Import .md",
  "foot.md.in.tip": "Nhập ghi chú từ file .md (gộp thêm, không ghi đè)",

  /* ===== Nút Lưu (góc trên trái khung prototype) ===== */
  "save.btn": "Save",
  "import.btn": "Import",
  "save.tip": "Ctrl + S", /* ===== Lưu thay đổi (Ctrl+S): ghi đè index.html + file note trong folder prototype ===== */
  "save.done": "Đã lưu {files}.",
  "save.dl": "Không ghi thẳng vào folder được (mở bằng Upload → Mở folder, trên Chrome / Edge) → đã tải index.html về, chép đè file gốc.",
  "foot.import.empty": "File .md không có ghi chú nào đúng định dạng (### <data-gp> + nội dung).",
  "foot.import.done": "Đã upload {n} comment mới.",
  "foot.import.done.orphans": "Đã upload {n} comment mới, {orphans} ghi chú không xác định.",
  "foot.import.none": "Không có comment mới."
};
