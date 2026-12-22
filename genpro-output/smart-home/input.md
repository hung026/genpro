# Input — Smart Home

Source: chat — "dựa vào design mẫu c4a77b14e5ede1566ca7d1d6de1cb4b0.jpg, tạo prototype 3 màn hình tương tự với phong cách thiết kế như vậy; asset có thể tận dụng: 2d1b506943df128f947632315d3e0dcc.jpg"
Intent:
Device: mobile
Design source: c4a77b14e5ede1566ca7d1d6de1cb4b0.jpg (3 màn: Smart Light, Home, Home Temperature — glassmorphism nền ấm cam/nâu)

## Screens

| id    | Name (on-screen title) | Purpose                                                                                                                                                |
| ----- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| home  | Hi Robbie              | Tổng quan: chọn phòng, player nhạc, thẻ Smart Light / Alarm / Wi-Fi / Home Temperature, bottom nav                                                |
| light | Smart Light            | Đèn: chọn Device 1 / Device 2, vòng chỉnh độ sáng (%), chọn màu đèn, bottom nav                                                            |
| temp  | Home Temperature       | Nhiệt độ: chọn Living room / Bedroom, vòng chỉnh nhiệt độ goal (10–30°C), nút − / +, giờ lịch "Schedule from:" 15:00 to 22:00, bottom nav |

## Scenarios

(Rút từ design, đã được user xác nhận.)

### SC-01 — Xem tổng quan nhà

Start: home, phòng "Living Room"

1. Chạm chip phòng ("Living Room" / "Kitchen" / "Bedroom") → chip được chọn
2. Chạm play/pause trên player → đổi trạng thái phát
3. Bật/tắt switch trên thẻ Smart Light / Alarm → switch đổi trạng thái
   End: home

### SC-02 — Điều chỉnh đèn

Start: home

1. Chạm thẻ "Smart Light" (hoặc icon bóng đèn ở bottom nav) → light, "Device 1", 64% Brightness
2. Kéo vòng độ sáng → % thay đổi, ánh sáng đèn đổi theo
3. Chạm 1 chấm màu → màu ánh sáng đổi
4. Chạm nút back → home
   End: home

### SC-03 — Điều chỉnh nhiệt độ

Start: home

1. Chạm thẻ "Home Temperature" (hoặc icon nhiệt kế ở bottom nav) → temp, "Living room", Goal 24°C
2. Chạm "−" / "+" (hoặc kéo vòng) → Goal giảm / tăng 1°C, trong khoảng 10–30°C
3. Chạm nút back → home
   End: home

## Toggles

None.

## Rules shown on screen

- temp: Goal nằm trong 10°C – 30°C (theo vạch trên vòng).
- light: Brightness 0% – 100%.
- all: chữ trên màn = tiếng Anh như design ("Scedule" sửa thành "Schedule").
- all: các nút ngoài kịch bản (menu, chuông, avatar, search, "+", Settings, prev/next/repeat/heart, Wi-Fi, giờ lịch) = nút giả, không làm gì.
- all: nền = ảnh `Makar Sankranti_ The Sun’s Shift and Why It Matters.jpg` làm mờ + phủ tông cam ấm (`assets/bg.jpg`); cũng dùng làm ảnh bìa nhạc. Avatar = SVG placeholder. Ảnh đèn = `2d1b506943df128f947632315d3e0dcc.jpg` (`assets/lamp.jpg`).

## Open questions

None.
