# ✦ Tiên Hiệp Đối Đầu ✦

[![Chơi ngay](https://img.shields.io/badge/Ch%C6%A1i%20ngay-GitHub%20Pages-2ea44f?style=for-the-badge&logo=github)](https://lys7587868-debug.github.io/Lys/)
[![PWA](https://img.shields.io/badge/PWA-H%E1%BB%97%20tr%E1%BB%A3%20c%C3%A0i%20App-0f172a?style=for-the-badge&logo=pwa)](https://lys7587868-debug.github.io/Lys/)
[![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas%202D-e34f26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![Multiplayer](https://img.shields.io/badge/Online-WebSocket-6366f1?style=for-the-badge)](#ch%C6%A1i-tr%E1%BB%B1c-tuy%E1%BA%BFn-multiplayer)

> **Khám phá • Tu luyện • Chiến đấu thời gian thực** — Game hành động nhập vai (ARPG / MOBA-style) chủ đề Tiên Hiệp chạy trực tiếp trên trình duyệt cho cả **PC** và **Mobile**, hỗ trợ cài đặt **PWA toàn màn hình** và **chơi chung trực tuyến** với bạn bè.

👉 **Chơi trực tuyến ngay tại:** **https://lys7587868-debug.github.io/Lys/**

---

## 🌟 Tính năng nổi bật

- **Chiến đấu thời gian thực kiểu MOBA**: Đánh thường, 3 kỹ năng chủ động, **Tuyệt Kỹ** cùng bộ kỹ năng phụ theo vũ khí / thần khí.
- **7 vị tướng đặc trưng**: Mỗi tướng có danh hiệu, tạo hình (thường & aura), bộ 3 kỹ năng riêng và 1 Tuyệt Kỹ độc quyền.
- **Thế giới mở đa khu vực**:
  - *Thị Trấn Niềm Vui*, *Hồ Niềm Vui*, *Nông Trại Cừu*, *Rừng Hươu*, *Chợ Phía Đông*
  - *Vùng Xà Ngự / Xà Trẻ / Xà Vương*, *Lò Rèn Hỏa Thần*, *Võ Đài*, *Thiên Giới*, *Hải Vực (Bắc Minh)*, v.v.
- **Hệ thống Boss phong phú**: Akaza, Đại Thánh, Bạch Xà, Mãng Xà, Ngưu Lang, Hươu, cùng các Boss Long tộc & sự kiện đặc biệt.
- **Tu luyện & Trang bị chuyên sâu**:
  - Đột phá cảnh giới, hệ thống tiền tệ **Vàng / Linh Thạch / Tiên Thạch / Đá Quý**.
  - **Lò Rèn Thần Khí**, **Đan Dược** (hồi máu/buff nhanh), **Linh Thú**, **Vòng Quay**, **Sự kiện**, **Thành tựu**, **Bảng xếp hạng**, **Câu cá** và **Giao dịch**.
- **Chơi chung Online (WebSocket)**: Kết nối mặc định tới máy chủ `wss://lys-server.onrender.com`, hỗ trợ chat trực tiếp trong game và tùy chỉnh máy chủ bằng lệnh `/online`.
- **4 chế độ đồ họa tối ưu mọi thiết bị**:
  - **Thấp**: Tối ưu tối đa cho máy yếu, giữ rõ đòn đánh và vòng cảnh báo.
  - **Trung bình**: Cân bằng mượt & nét (tối đa `1.35×`, Rồng `1.5×`), giữ FPS ổn định khi đánh Boss.
  - **Cao**: Siêu nét HD (tối đa `2.25×`, Rồng `2×`), bật đủ 100% hiệu ứng kỹ năng & ánh sáng.
  - **Tự động**: Tự điều chỉnh 3 cấp hiệu ứng theo FPS & frame time mà không giật khung khi đang giao tranh.
- **Hỗ trợ PWA & Offline Cache**: Tự động đăng ký Service Worker (`sw.js`) theo cơ chế *network-first*, luôn ưu tiên bản mới nhất từ GitHub và hỗ trợ cài lên màn hình chính như ứng dụng gốc.

---

## ⚔️ Kho Tướng Tiên Giới (7 Nhân Vật)

| # | Nhân vật | Danh hiệu | Kỹ năng chủ động | ★ Tuyệt Kỹ |
|:-:|:---|:---|:---|:---|
| 1 | **Tiên Tử** | *Bách Hoa Kiếm Tiên* | 🌸 Hoa Xoay • 🌺 Vạn Hoa • 🪷 Bách Hoa Đao Vũ | **Bách Hoa Lạc Vũ** |
| 2 | **Tiên Nhân** | *Thái Dương Chân Quân* | ☀️ Nhật Quang • 💚 Hồi Quang • 🌀 Kim Luân | **Cửu Thiên Thái Dương** |
| 3 | **Tín Đồ Lucifer** | *Huyết Ma Kiếm Sứ* | ⚔️ Thần Trảm • 🩸 Huyết Lướt • ✨ Vạn Kiếm | **Huyết Ngục Thần Phạt** |
| 4 | **Obito** | *Hư Không Hỏa Ảnh* | 🔥 Hỏa Cầu • 🌫️ Ẩn Thân • 👁️ Kamui | **Thần Uy Diệt Thế** |
| 5 | **Đạo Sĩ** | *Thanh Phong Quyền Tông* | 👊 Tam Quyền • 🌟 Bạch Quang • 🌪️ Thanh Phong Phá | **Thái Cực Quyền Tông** |
| 6 | **Arza** | *Xích Viêm Kiếm Đế* | ⚔️ Tứ Kiếm • 🔥 Hỏa Luân Trảm • ✨ Ma Pháp Trận | **Thiên Luân Vạn Kiếm** |
| 7 | **Tiểu Nhãn** | *U Minh Giám Thủ* | 🌑 Hắc Độn • 🕳️ Hấp Lực • 🌵 Hố Đen Gai | **U Minh Vĩnh Hằng** |

---

## 🎮 Hướng dẫn chơi & Điều khiển

### Trên Điện thoại / Máy tính bảng (Mobile)
- **Joystick ảo** (góc dưới bên trái): Di chuyển nhân vật 360°.
- **Cụm nút kỹ năng** (góc dưới bên phải): Đánh thường, 3 kỹ năng chính, Tuyệt Kỹ và kỹ năng phụ vũ khí.
- **Cài thành App (PWA)**: Mở link game trên Chrome / Safari → chọn **Thêm vào màn hình chính (Add to Home Screen)** để chơi toàn màn hình ngang (`landscape`).

### Trên Máy tính (PC)
- **Di chuyển & Chiến đấu**: Sử dụng bàn phím / chuột kết hợp cụm nút kỹ năng trên màn hình.
- **Phím tắt `H`**: Dùng nhanh Đan Dược hồi máu khi đang ở thế giới mở.
- **Menu trên cùng**: Truy cập nhanh *Tu luyện*, *Túi đồ*, *Kho Tướng*, *Sự kiện*, *Linh thú*, *Chat*, *Xếp hạng* và *Thành tựu*.

### Chơi trực tuyến (Multiplayer)
- Game tự động kết nối tới máy chủ mặc định `wss://lys-server.onrender.com` (qua `manifest.json` / tham số `?ws=`).
- Trong khung chat, có thể nhập lệnh sau để kết nối máy chủ WebSocket riêng:
  ```text
  /online ws://địa-chỉ-server:8080
  ```

---

## 💻 Chạy cục bộ (Local Development)

Vì game sử dụng **Service Worker (`sw.js`)**, **PWA Manifest (`manifest.json`)** và tải tài nguyên ảnh tương đối, hãy chạy qua một web server cục bộ thay vì mở trực tiếp bằng `file://`:

```bash
# Cách 1: Dùng Python 3
python -m http.server 8000

# Cách 2: Dùng Node.js (npx)
npx serve .
```

Sau đó mở trình duyệt và truy cập: `http://localhost:8000`

---

## 📁 Cấu trúc kho lưu trữ

```text
Lys/
├── index.html               # Toàn bộ mã nguồn game (HTML5 Canvas, CSS, JS & tài nguyên nhúng)
├── manifest.json            # Cấu hình PWA (tên app, biểu tượng, chế độ toàn màn hình)
├── sw.js                    # Service Worker (network-first cache)
├── icon-192.png             # Biểu tượng ứng dụng PWA 192×192
├── icon-512.png             # Biểu tượng ứng dụng PWA 512×512
├── icon-512-maskable.png    # Biểu tượng ứng dụng PWA maskable 512×512
├── *.png                    # Tài nguyên ảnh nhân vật, Boss, NPC, quái vật
├── .gitignore               # Bỏ qua file hệ thống / tạm
└── README.md                # Tài liệu giới thiệu & hướng dẫn
```

---

## 🛠️ Công nghệ sử dụng

- **HTML5 Canvas 2D** & **Vanilla JavaScript** (không phụ thuộc framework ngoài)
- **Progressive Web App (PWA)** — `manifest.json` + Service Worker
- **WebSocket** cho chế độ nhiều người chơi thời gian thực
- **GitHub Pages** để phát hành tự động
