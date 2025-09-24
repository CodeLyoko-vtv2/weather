# Ứng dụng Thời tiết Progressive Web App

## Giới thiệu

Đây là dự án ứng dụng web hiển thị thời tiết hiện tại và dự báo ngắn hạn, xây dựng bằng React và sử dụng service worker để hỗ trợ PWA (Progressive Web App).

Ứng dụng cho phép người dùng tìm kiếm thời tiết theo tên thành phố, hiển thị thông tin thời tiết hiện tại và dự báo 5 mốc ngắn hạn (mỗi mốc cách nhau 3 giờ) từ API công khai OpenWeatherMap.

### Tính năng

- Tìm kiếm thời tiết theo thành phố
- Hiển thị nhiệt độ, trạng thái thời tiết, biểu tượng thời tiết
- Dự báo ngắn hạn (5 mốc, mỗi mốc cách nhau 3 giờ)
- Giao diện hiện đại, hỗ trợ PWA: có thể cài đặt lên thiết bị di động, hoạt động offline cơ bản

### Cài đặt & chạy dự án

1. Cài đặt các package cần thiết:
   ```bash
   npm install
   ```
2. Khởi động ứng dụng:
   ```bash
   npm start
   ```
3. Truy cập http://localhost:3000 trên trình duyệt để sử dụng ứng dụng.

### Công nghệ sử dụng

- HTML, CSS, JavaScript
- OpenWeatherMap API
- Service Worker (PWA)
