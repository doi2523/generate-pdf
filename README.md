# 📄 PDF Server

> Dịch vụ Node.js tạo PDF danh sách bạn bè từ dữ liệu JSON với avatar tùy chỉnh và emoji màu sắc

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## ✨ Tính năng

- 🎨 **Avatar tùy chỉnh** - Avatar tròn với viền vàng và overlay badge
- 📐 **Bố cục tối ưu** - Họ tên trên, username dưới với khoảng cách hợp lý
- 📑 **Phân nhóm thông minh** - Mỗi nhóm (đã/chưa kết bạn) bắt đầu trang mới
- 🌐 **CORS hỗ trợ** - Cho phép truy cập từ localhost và domain được chỉ định

## 🚀 Bắt đầu nhanh

### Yêu cầu hệ thống

- Node.js >= 14.x
- npm >= 6.x

### Cài đặt

```bash
# Clone repository
git clone https://github.com/doi2523/generate-pdf.git
cd generate-pdf

# Cài đặt dependencies
npm install

# Chạy server
node app.js
```

Server sẽ chạy tại `http://localhost:5007`

## 📁 Cấu trúc dự án

```
generate-pdf/
│
├── app.js                      # Entry point của server
├── package.json                # Dependencies và scripts
│
├── fonts/                      # Font chữ cho PDF
│   ├── Roboto/
│   │   ├── Regular.ttf
│   │   └── Roboto-Medium.ttf
│   │ 
│   └── NotoColorEmoji/
│       └──  NotoColorEmoji-Regular.ttf
│
└── src/
    ├── utils/
    │   └── urlToBase64.js      # Xử lý avatar (viền + overlay)
    │
    └── images/
        └── badge.png            # Overlay badge cho avatar
```

## 📡 API Reference

### Tạo PDF

```http
POST /generate-pdf
```

#### Request Body

```json
{
  "data": [
    {
      "first_name": "Dio",
      "last_name": "Nguyen",
      "username": "dio123",
      "profile_picture_url": "https://example.com/avatar.png",
      "friendship_status": "friends",
      "status": "friends"
    },
    {
      "first_name": "Jane",
      "last_name": "Doe",
      "username": "janedoe",
      "profile_picture_url": "https://example.com/avatar2.png",
      "friendship_status": "not_friends",
      "status": "not_friends"
    }
  ]
}
```

#### Response

- **Content-Type:** `application/pdf`
- **File:** PDF chứa danh sách bạn bè được phân nhóm và định dạng

#### Ví dụ sử dụng

```javascript
const response = await fetch('http://localhost:5007/generate-pdf', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ data: friendsList })
});

const blob = await response.blob();
const url = window.URL.createObjectURL(blob);
window.open(url);
```

## 🛠️ Công nghệ sử dụng

| Công nghệ | Mục đích |
|-----------|----------|
| **Express** | Web framework |
| **pdfmake** | Tạo PDF documents |
| **sharp** | Xử lý hình ảnh (crop, overlay, border) |
| **axios** | HTTP client để fetch avatar |
| **cors** | Xử lý Cross-Origin Resource Sharing |

## ⚙️ Cấu hình

### CORS Settings

Mặc định, server cho phép truy cập từ:
- `http://localhost:*`

Để thay đổi, chỉnh sửa trong `app.js`:

### Port Configuration

Thay đổi port mặc định (5007) trong `app.js`:

```javascript
const PORT = process.env.PORT || 5007;
```

## 📝 Lưu ý quan trọng

> ⚠️ **Font Emoji:** pdfmake không hỗ trợ trực tiếp font emoji màu. Giải pháp: chuyển emoji thành hình ảnh base64.

> ⚠️ **Overlay Badge:** File `badge.png` phải tồn tại tại `src/images/badge.png` với đường dẫn chính xác.

> ⚠️ **Bảo mật:** Không commit dữ liệu người dùng, avatar, hoặc thông tin nhạy cảm vào Git. Thêm vào `.gitignore` nếu cần.

## 🐛 Xử lý lỗi

### Lỗi thường gặp

**Font không tải được:**
```
Error: Font 'Roboto' not found
```
→ Kiểm tra xem file font có trong thư mục `fonts/`

**Avatar không hiển thị:**
```
Error: Failed to fetch image
```
→ Đảm bảo URL avatar hợp lệ và có thể truy cập

**Overlay không xuất hiện:**
→ Kiểm tra đường dẫn `src/images/badge.png`

## 🤝 Đóng góp

Mọi đóng góp đều được hoan nghênh! Vui lòng:

1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit thay đổi (`git commit -m 'Add some AmazingFeature'`)
4. Push lên branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📄 License

Dự án này được phân phối dưới giấy phép MIT. Xem file `LICENSE` để biết thêm chi tiết.

## 👨‍💻 Tác giả

**Your Name**
- GitHub: [@doi2523](https://github.com/doi2523)

---

<p align="center">Made with ❤️ by Dio</p>