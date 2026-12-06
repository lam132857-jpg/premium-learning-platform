# SmartStudy — Nền tảng học tập thông minh

Website học tập tiếng Việt, xây dựng bằng HTML5, CSS3 và JavaScript thuần. Phiên bản hiện tại là ứng dụng web tĩnh, ưu tiên trải nghiệm cá nhân trên một trình duyệt.

## Công nghệ
- HTML5, CSS3, JavaScript thuần; không cần bước build.
- Google Fonts: Be Vietnam Pro và DM Sans.
- localStorage dùng để lưu tùy chọn giao diện, hồ sơ hiển thị cục bộ, môn học yêu thích, lịch học, danh sách tài liệu và lịch sử kết quả kiểm tra.

## Chạy thử
Mở `index.html` bằng trình duyệt hoặc dùng VS Code + Live Server.

## Đưa website lên GitHub Pages
1. Mở Settings của repository.
2. Chọn Pages.
3. Trong Build and deployment, chọn Deploy from a branch.
4. Chọn branch `main`, folder `/(root)`, rồi nhấn Save.
5. Mở URL được GitHub Pages cung cấp sau khi triển khai.

## Chức năng đang hoạt động
- Thanh điều hướng ngang phía trên; liên kết đến tổng quan, môn học, thư viện, luyện tập, lịch học, kiểm tra, AI Tutor, xếp hạng và hồ sơ.
- Bố cục responsive cho desktop, tablet và điện thoại.
- Tìm kiếm nội dung đang hiển thị trên trang.
- Chế độ sáng/tối, lưu lựa chọn trên trình duyệt.
- 8 thẻ môn học và chức năng lưu/bỏ lưu môn học.
- Bài trắc nghiệm 5 câu có chấm điểm và giải thích đáp án.
- Lưu lịch sử kết quả kiểm tra cục bộ.
- Thêm và xóa buổi học trong kế hoạch.
- Lưu danh sách tên tài liệu trên thiết bị.
- Cập nhật bộ đếm bài học hoàn thành.
- Chỉnh sửa tên hiển thị và lớp trong hồ sơ cục bộ.

## Những phần chưa được tích hợp — không phải chức năng đang hoạt động
- **Đăng ký/đăng nhập và quản lý tài khoản:** cần Backend, xác thực an toàn, phân quyền và cơ sở dữ liệu. Hồ sơ hiện tại chỉ là tên/lớp hiển thị cục bộ, không phải tài khoản.
- **AI Tutor:** chưa kết nối mô hình AI hoặc API. Giao diện chỉ thông báo trạng thái tích hợp.
- **Bảng xếp hạng toàn hệ thống:** cần tài khoản và dữ liệu dùng chung trên máy chủ.
- **Đồng bộ tiến độ giữa thiết bị:** chưa có Backend/database.
- **Kho học liệu, chương/bài học, video và PDF thực:** cần nguồn nội dung được cấp phép và hệ thống lưu trữ/streaming.
- **Tệp người dùng:** hiện chỉ lưu tên, dung lượng và loại tệp; bản thân tệp không được tải lên hoặc lưu để mở lại.
- **Thời gian học và chuỗi ngày học:** chưa được đo bằng bộ theo dõi phiên học thực tế.
- **Bộ đề kiểm tra:** hiện chỉ có một bài trắc nghiệm mẫu 5 câu; chưa có trình tạo đề, bộ đếm giờ thi, phân tích năng lực hoặc ngân hàng câu hỏi.

## Bảo mật và dữ liệu
- Không lưu mật khẩu, token hoặc thông tin nhạy cảm trong localStorage.
- Dữ liệu localStorage chỉ tồn tại trong trình duyệt và có thể mất khi người dùng xóa dữ liệu website.
- Khi triển khai Backend, cần dùng HTTPS, xác thực phía máy chủ, kiểm tra quyền truy cập và giới hạn tần suất API.

## Cấu trúc
- `index.html` — cấu trúc và nội dung trang.
- `styles.css` — giao diện, hiệu ứng và responsive.
- `app.js` — tương tác, kiểm tra mẫu và lưu dữ liệu cục bộ.
- `README.md` — hướng dẫn, trạng thái tính năng và giới hạn tích hợp.
