---
name: cap-nhat-bao-cao-dieu-duong
description: Đọc báo cáo Word/Excel/PDF mới, đối soát số liệu và cập nhật dashboard báo cáo điều dưỡng trên GitHub Pages mà không làm sai lệch nguồn.
---

# Skill: Cập nhật báo cáo điều dưỡng

## Mục tiêu
Hỗ trợ người phụ trách cập nhật website báo cáo điều dưỡng theo kỳ/năm mới từ các tài liệu nguồn (Word, Excel, PDF). Giữ cấu trúc, giao diện và cách trình bày nhất quán; mọi số liệu phải truy nguyên được về nguồn.

## Khi nào sử dụng
Kích hoạt khi người dùng yêu cầu cập nhật, làm mới, bổ sung số liệu hoặc thay báo cáo điều dưỡng trên website GitHub Pages của dự án.

## Đầu vào cần có
- Báo cáo tổng kết/kế hoạch năm (Word hoặc PDF).
- Bảng tổng hợp giám sát, KPI, nhân lực, đào tạo, nghiên cứu/sáng kiến (Excel hoặc tài liệu liên quan).
- Đường dẫn repository GitHub và quyền chỉnh sửa, nếu cần cập nhật trực tiếp.
- Kỳ báo cáo chính xác (ví dụ: 10 tháng, cả năm, quý).
- Xác nhận phần dữ liệu nào được phép công khai.

Nếu thiếu kỳ báo cáo hoặc thiếu tài liệu nguồn chính, hỏi người dùng một câu ngắn để làm rõ. Không tự suy đoán số liệu bị thiếu.

## Quy trình bắt buộc

### 1. Kiểm kê và đọc nguồn
1. Liệt kê tất cả tệp được cung cấp, ghi nhận tên, loại tệp, kỳ dữ liệu.
2. Đọc toàn bộ phần có liên quan trong từng nguồn; không chỉ dựa vào tên tệp hoặc bản tóm tắt cũ.
3. Lập bảng đối chiếu nội bộ gồm: chỉ số, giá trị, đơn vị, kỳ báo cáo, nguồn/tên bảng/trang, ghi chú.
4. Phân biệt rõ:
   - Số liệu cả năm với số liệu lũy kế/kỳ 10 tháng.
   - Số lượng tuyệt đối với tỷ lệ phần trăm.
   - Kết quả thực hiện với chỉ tiêu/kế hoạch.
   - Số liệu đã xác nhận với số liệu còn chờ đối chiếu.

### 2. Kiểm tra và xử lý chênh lệch
1. So sánh các số liệu trùng chỉ tiêu giữa báo cáo Word/PDF và bảng Excel.
2. Nếu có chênh lệch, giữ nguyên từng giá trị kèm nguồn; không tự chọn một số hoặc tự tính lại để thay thế.
3. Nêu rõ chênh lệch và đề nghị người dùng/đơn vị lập báo cáo xác nhận trước khi công bố.
4. Không ngoại suy số liệu kỳ 10 tháng thành 12 tháng, trừ khi người dùng yêu cầu phân tích ước tính và phần ước tính được gắn nhãn rõ.
5. Không tự tạo số liệu cho mục bị thiếu; có thể ghi “chưa có dữ liệu” hoặc ẩn chỉ số đó.

### 3. Bảo vệ dữ liệu
- Dashboard công khai chỉ sử dụng số liệu tổng hợp, đã được phép công bố.
- Không đưa lên website: họ tên, mã người bệnh, số hồ sơ, số điện thoại, địa chỉ, thông tin sức khỏe cá nhân, dữ liệu nhân sự định danh, bảng giám sát chi tiết có thể nhận diện cá nhân.
- Không tải bảng Excel gốc hoặc hồ sơ nội bộ lên repository công khai.
- Nếu phát hiện dữ liệu nhạy cảm, dừng cập nhật phần đó và báo người dùng.

### 4. Cập nhật dashboard
1. Đọc phiên bản hiện tại của `index.html` và `README.md` trước khi sửa.
2. Giữ phong cách giao diện hiện có: tiếng Việt, dễ đọc trên điện thoại, điều hướng theo nhóm nội dung, biểu đồ/thẻ chỉ số, chức năng in hoặc lưu PDF.
3. Cập nhật đồng bộ: tiêu đề năm/kỳ, số liệu, chú giải, nhận xét, tồn tại, phương hướng, nguồn dữ liệu và ngày cập nhật.
4. Mỗi chỉ số cần có đơn vị và kỳ tham chiếu; tỷ lệ phải có mẫu số/cách tính nếu nguồn cung cấp.
5. Giữ nguyên nội dung cũ nếu chưa có nguồn mới thay thế; đánh dấu rõ dữ liệu thuộc kỳ trước.
6. Không đổi cấu trúc/thiết kế lớn nếu người dùng chỉ yêu cầu cập nhật số liệu.
7. Ghi chú nguồn ở cuối dashboard, nêu rõ tên báo cáo và thời gian trích xuất.

### 5. Kiểm tra trước khi xuất bản
Dùng checklist:
- [ ] Tất cả số liệu hiển thị đều có nguồn.
- [ ] Không nhầm kỳ 10 tháng với 12 tháng.
- [ ] Đã ghi nhận các chênh lệch/chưa xác nhận.
- [ ] Tổng số thành phần khớp tổng số chung, nếu nguồn cho phép kiểm tra.
- [ ] Đơn vị, dấu thập phân, phần trăm và cách làm tròn nhất quán.
- [ ] Không có dữ liệu định danh hoặc dữ liệu nhạy cảm.
- [ ] Liên kết, nút điều hướng, biểu đồ và chức năng in/PDF hoạt động.
- [ ] Hiển thị tốt trên màn hình điện thoại và máy tính.
- [ ] README và ghi chú kỳ báo cáo được cập nhật nếu cần.

Nếu không thể chạy trình duyệt để xem trước, phải nói rõ giới hạn kiểm thử; không khẳng định đã kiểm tra giao diện thực tế.

### 6. Commit và triển khai
1. Chỉ ghi thay đổi vào repository sau khi người dùng yêu cầu hoặc xác nhận.
2. Ưu tiên cập nhật `index.html` và tài liệu hướng dẫn liên quan; không xóa workflow GitHub Actions.
3. Commit với thông điệp rõ, ví dụ: `Cap nhat bao cao dieu duong 2027`.
4. Theo dõi GitHub Actions workflow đến khi hoàn tất.
5. Chỉ thông báo website đã cập nhật khi workflow thành công và URL Pages mở được.
6. Nếu workflow lỗi, nêu bước lỗi và cách xử lý; không tuyên bố xuất bản thành công.

## Cách phản hồi
Sau khi xử lý, trả về:
1. Các tệp nguồn đã đọc.
2. Các nhóm nội dung/chỉ số đã cập nhật.
3. Các điểm chênh lệch hoặc cần xác nhận.
4. Kết quả checklist kiểm tra.
5. Commit/đường dẫn website nếu đã xác minh xuất bản.

## Nguyên tắc quan trọng
Ưu tiên tính chính xác và khả năng truy xuất nguồn hơn việc làm dashboard đầy đủ. Không tự ý hợp nhất, hiệu chỉnh hoặc diễn giải khác nội dung nguồn.
