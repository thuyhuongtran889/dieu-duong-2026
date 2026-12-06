# Hướng dẫn bật đồng bộ kết quả trực tuyến

## 1. Website
- Trang đào tạo: https://thuyhuongtran889.github.io/dieu-duong-2026/dao-tao/
- Mỗi chủ đề có đường dẫn bài học dạng `?page=lesson&id=...` và kiểm tra dạng `?page=quiz&id=...`.
- QR tạo từ đường dẫn kiểm tra của từng chủ đề; học viên quét, nhập họ tên và khoa/phòng rồi làm 10 câu.

## 2. Tạo Google Sheet nhận kết quả
1. Tạo một Google Sheet mới trong tài khoản do Phòng Điều dưỡng quản lý.
2. Chọn Extensions (Tiện ích mở rộng) > Apps Script.
3. Sao chép toàn bộ mã trong `apps-script.gs` vào trình soạn thảo, lưu dự án.
4. Mở Project Settings > Script properties, thêm thuộc tính `ADMIN_KEY` với một chuỗi bí mật dài, khó đoán (không gửi khóa này cho học viên).
5. Deploy > New deployment > chọn loại Web app. Chọn Execute as: Me. Chọn Who has access: Anyone để học viên không cần đăng nhập. Đây là lựa chọn cần được đơn vị phê duyệt về bảo mật; nếu chính sách bệnh viện không cho phép, cần thay cơ chế đăng nhập/đồng bộ.
6. Deploy, cấp quyền theo hướng dẫn Google và sao chép URL kết thúc bằng `/exec`.
7. Mở trang Quản lý kết quả trên website, dán URL vào ô URL, nhập đúng ADMIN_KEY vào ô khóa quản trị và lưu cấu hình. Chỉ người được giao quyền mới được giữ khóa này.

## 3. Dữ liệu
- Khi học viên nộp bài, website gửi họ tên, khoa/phòng, mã nhân viên (nếu nhập), chuyên đề, điểm và thời gian đến Google Sheet.
- Google Sheet là nơi lưu kết quả tập trung; có thể lọc, tổng hợp và tải Excel. Trang quản lý trên website dùng ADMIN_KEY để đọc danh sách từ Sheet.
- Bản xem kết quả trong website hiện tại cũng lưu trên trình duyệt đang sử dụng; dữ liệu ở trình duyệt không tự đồng bộ sang máy khác.
- Chỉ thu thập thông tin học viên cần thiết. Không nhập tên, mã hồ sơ hoặc dữ liệu sức khỏe người bệnh.
- Không chia sẻ ADMIN_KEY hoặc URL quản trị. doGet từ chối trả kết quả nếu thiếu/sai khóa. Phân quyền và quản lý Google Sheet theo quy định bảo mật của bệnh viện.

## 4. Kiểm tra trước khi dùng thật
- Thử bằng một học viên giả lập, kiểm tra dòng dữ liệu mới trong Sheet.
- Kiểm tra QR trên điện thoại, kết nối mạng di động và Wi-Fi.
- Giảng viên rà soát nội dung, đáp án và quy trình chuyên môn trước khi dùng chính thức.
- Nội dung các slide có thể phản ánh hướng dẫn tại thời điểm biên soạn; các liều thuốc, ngưỡng, chỉ định và quy trình cấp cứu cần đối chiếu văn bản/phác đồ bệnh viện hiện hành.
