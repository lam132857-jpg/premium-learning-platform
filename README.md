# SmartStudy — Premium Learning Platform

Website học tập giao diện tiếng Việt, xây dựng bằng HTML5, CSS3 và JavaScript thuần. Phiên bản hiện tại là ứng dụng web tĩnh, ưu tiên trải nghiệm cá nhân trên một trình duyệt.

## Công nghệ
- HTML5, CSS3, JavaScript thuần — không cần cài thư viện.
- Google Fonts: Be Vietnam Pro và DM Sans.
- Lưu tiến độ mẫu, giao diện, lịch học, danh sách tài liệu và môn học đã lưu bằng localStorage.

## Chạy thử
Mở file index.html bằng trình duyệt. Khi phát triển, có thể dùng VS Code và tiện ích Live Server.

## Đưa website lên GitHub Pages
1. Mở Settings của repository.
2. Chọn Pages ở thanh bên.
3. Trong Build and deployment, chọn Deploy from a branch.
4. Chọn branch main, folder /(root) rồi nhấn Save.
5. Chờ GitHub Pages triển khai và mở đường dẫn được hiển thị trong trang Pages.

## Chức năng hiện có
- Điều hướng đến các khu vực học tập và 8 môn học.
- Tìm kiếm môn học, mục kiến thức, lịch học và tài liệu đang hiển thị trên trang.
- Chế độ sáng/tối, lưu lựa chọn trên trình duyệt.
- Bài trắc nghiệm mẫu 5 câu có chấm điểm và giải thích.
- Thêm, sắp xếp và xóa buổi học trong kế hoạch.
- Thêm, xóa tên tài liệu trong danh sách cục bộ.
- Lưu và bỏ lưu các môn học yêu thích.
- Cập nhật tiến độ bằng thao tác đánh dấu hoàn thành bài học (mục tiêu mẫu 5 bài).

## Giới hạn cần biết
- Đây là website tĩnh: chưa có máy chủ, đăng nhập, phân quyền, cơ sở dữ liệu hoặc đồng bộ giữa các thiết bị/người dùng.
- Tính năng thêm tài liệu hiện chỉ lưu tên, dung lượng và loại tệp trong trình duyệt; bản thân tệp không được tải lên hay lưu trữ để mở lại.
- Nội dung môn học và bài trắc nghiệm hiện là dữ liệu mẫu; chưa có hệ thống bài học, ngân hàng câu hỏi hoặc quản lý lớp học.
- Tiến độ hiện là bộ đếm do người dùng cập nhật, chưa được liên kết tự động với từng bài học.
- Biểu đồ tuần vẫn là minh họa giao diện, chưa phải dữ liệu hoạt động thực tế.

## Cấu trúc
- index.html — cấu trúc trang.
- styles.css — giao diện và responsive.
- app.js — tương tác, tìm kiếm và lưu dữ liệu cục bộ.
