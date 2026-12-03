# GenPro

Tool dựng và review prototype HTML bấm được:

- **Claude dựng prototype** (skill `genpro`) → 1 folder `index.html` + `assets/`.
- **Người review mở bằng GenPro** (`viewer/Genpro.html`) → chạy theo kịch bản, bật giả lập, comment, ghi rule, sửa chữ → Save vào lại `index.html`.
- **Claude áp dụng comment** → chạy lại skill `genpro` trên folder đó.

Không cần server, không cần cài Node / Python. Chỉ cần Claude Code (để dựng) và Chrome / Edge (để xem).

---

## Cài đặt (1 lần / máy)

Trong Claude Code:

```
/plugin marketplace add hung026/genpro
/plugin install genpro@genpro
```

Repo private → máy đó phải có quyền đọc repo trên GitHub (git đã đăng nhập).

Cập nhật bản mới: `/plugin marketplace update genpro`.

---

## Dùng

1. Nói với Claude: "làm prototype cho <tính năng>, kịch bản trong <file / mô tả>". Claude hỏi folder đích nếu repo chưa quy định (mặc định gợi ý `prototypes/<tên>/`).
2. Mở `viewer/Genpro.html` bằng Chrome / Edge → Upload → **Mở folder** → chọn folder prototype. Claude báo đường dẫn đầy đủ của file viewer ở cuối mỗi lần dựng.
3. Review → **Save**:
   - Chrome / Edge mở bằng folder → ghi đè thẳng `index.html`.
   - Trình duyệt khác → tải `index.html` mới về, chép đè vào folder.
4. Nói với Claude: "sửa theo comment" → Claude làm các comment còn trong file.
5. Gửi người ngoài: **Download** → 1 file HTML duy nhất; người nhận mở thẳng, comment rồi gửi lại; thả file đó vào GenPro để gộp comment.

Dùng không cần Claude Code: chỉ tải folder `viewer/` về và mở `Genpro.html`. Agent khác (Cursor, Copilot...) dựng prototype bằng cách đọc `skills/genpro/CONTRACT.md` + copy `skills/genpro/starter/`.

Tính năng chi tiết của viewer: [viewer/FEATURES.md](viewer/FEATURES.md).

---

## Gắn vào quy trình của từng repo

Skill chỉ cần 2 thứ: **folder đích** + **danh sách kịch bản**. Repo nào có quy trình riêng thì ghi vào CLAUDE.md / rules của repo đó, ví dụ:

```
Prototype → skill genpro; folder = docs/changes/<id>/design; kịch bản = Key scenarios (SC-xx) trong intent.md;
chỉ dựng khi intent có status: accepted.
```

---

## Cấu trúc

```
.claude-plugin/
  plugin.json          # khai báo plugin
  marketplace.json     # cho phép /plugin marketplace add trỏ thẳng vào repo này
skills/genpro/
  SKILL.md             # hướng dẫn cho Claude
  CONTRACT.md          # luật prototype phải theo (manifest, data-gp, notes)
  check.sh             # kiểm tra prototype theo CONTRACT
  starter/             # khung prototype mới
viewer/
  Genpro.html          # mở file này trên trình duyệt
  FEATURES.md          # danh sách tính năng
  assets/              # nền, logo, câu chữ giao diện (texts.js), brand.js cho file Download
  build-brand.sh       # tạo lại brand.js sau khi đổi nền / logo
```

Đổi nền / logo: thay file trong `viewer/assets/` → chạy `bash viewer/build-brand.sh` (PowerShell: `& "C:\Program Files\Git\bin\bash.exe" viewer/build-brand.sh`) → commit cả `brand.js`.
