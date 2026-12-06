# ÉLAN Academy — Premium Learning Platform

Website học tập phong cách Premium Modern Education, giao diện tiếng Việt, responsive cho desktop và mobile.

## Công nghệ
- HTML5, CSS3, JavaScript thuần — không cần cài thư viện.
- Google Fonts: Be Vietnam Pro và DM Sans.
- Lưu cài đặt giao diện, kế hoạch học và danh sách tài liệu bằng localStorage trên trình duyệt.

## Chạy thử
Mở file `index.html` bằng trình duyệt. Có thể dùng VS Code và tiện ích Live Server để xem khi phát triển.

## Đưa website lên GitHub Pages
1. Mở **Settings** của repository.
2. Chọn **Pages** ở thanh bên.
3. Trong **Build and deployment**, chọn **Deploy from a branch**.
4. Chọn branch **main**, folder **/(root)** rồi nhấn **Save**.
5. Chờ GitHub Pages triển khai và mở đường dẫn được hiển thị trong trang Pages.

## Chức năng hiện có
- Điều hướng đến các khu vực học tập và 8 môn học.
- Tìm kiếm môn học.
- Chế độ sáng/tối, lưu lựa chọn trên trình duyệt.
- Bài trắc nghiệm mẫu 5 câu có chấm điểm và giải thích.
- Thêm/xóa buổi học trong kế hoạch tuần.
- Thêm/xóa tên tài liệu trong danh sách cục bộ.
- Theo dõi số bài học đã hoàn thành (sẵn sàng mở rộng).

## Giới hạn dữ liệu
Đây là website tĩnh, chưa có máy chủ, tài khoản đăng nhập hoặc đồng bộ giữa các thiết bị. Danh sách tài liệu chỉ lưu tên và thông tin tệp trong trình duyệt; tệp không được tải lên máy chủ. Biểu đồ tuần hiện là phần minh họa giao diện, không phải dữ liệu theo dõi thời gian thực.

## Cấu trúc
- `index.html` — cấu trúc trang.
- `styles.css` — giao diện và responsive.
- `app.js` — tương tác và lưu dữ liệu cục bộ.
