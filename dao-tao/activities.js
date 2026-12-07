/* Video, hình minh họa và hoạt động tương tác cho từng bài học.
   Nội dung hoạt động chỉ lấy từ chính văn bản bài học – không thêm liều hay ngưỡng mới.
   figs: {chỉ số phần: [đường dẫn tính từ dao-tao/, chú thích]}
   acts: order (sắp xếp thứ tự) | match (ghép cặp) | sort (phân loại) | flash (thẻ ghi nhớ) */
window.LESSON_EXTRA={
'suy-ho-hap':{
 videos:[
  {id:'S8v7ztnAK1A',t:'Hướng dẫn quy trình thở oxy – phần 1: chuẩn bị',ch:'Y Học Và Đời Sống'},
  {id:'j5BVo37tnQs',t:'Thông khí không xâm nhập',ch:'Bạch Mai Y học trực tuyến'},
  {id:'LhFVr1BDXgw',t:'Khác biệt giữa thở máy xâm nhập và không xâm nhập',ch:'Bệnh viện Đa khoa Tâm Anh'},
  {id:'Amje4OxYS9I',t:'Khí máu: suy hô hấp type 1 và type 2',ch:'Geeky Medics',en:1},
  {id:'YLB0BYq0JjQ',t:'Giving Supplemental Oxygen',ch:'CU Basic Emergency Care',en:1}],
 figs:{0:['img/fig/shh-the.svg','Ba thể suy hô hấp theo khí máu động mạch'],1:['img/fig/shh-nguyen-nhan.svg','Các nhóm nguyên nhân suy hô hấp cấp'],3:['img/fig/shh-bac-thang.svg','Các mức hỗ trợ hô hấp – lựa chọn theo đánh giá lâm sàng và chỉ định']},
 acts:[
  {t:'sort',title:'Xếp nguyên nhân vào đúng nhóm',groups:[
    ['Hệ thần kinh – cơ',['Hội chứng Guillain-Barré','Nhược cơ']],
    ['Màng phổi',['Tràn dịch màng phổi']],
    ['Nhu mô phổi',['Viêm phổi']],
    ['Mạch phổi',['Tắc động mạch phổi']]]},
  {t:'match',title:'Ghép phương tiện hỗ trợ hô hấp với mô tả',pairs:[
    ['Liệu pháp oxy','Canuyn mũi, mặt nạ oxy, mặt nạ Venturi'],
    ['Thông khí không xâm nhập','Hỗ trợ qua mặt nạ mũi hoặc mũi-miệng'],
    ['Thông khí xâm nhập','Thông khí qua đường thở nâng cao'],
    ['Khí máu động mạch','Xác định rối loạn oxy hóa và thông khí']]},
  {t:'flash',title:'Thẻ ghi nhớ – Suy hô hấp cấp',cards:[
    ['Suy hô hấp cấp là gì?','Hệ hô hấp không đáp ứng được nhu cầu chuyển hóa của cơ thể.'],
    ['Ba thể suy hô hấp','Giảm oxy máu đơn thuần – tăng CO₂ máu – thể hỗn hợp.'],
    ['Dấu hiệu tăng công thở','Thở nhanh, cánh mũi phập phồng, co kéo cơ hô hấp phụ, vã mồ hôi.'],
    ['Rối loạn ý thức gặp gì?','Lo lắng, vật vã, ngủ gà hoặc hôn mê – dấu hiệu nặng.'],
    ['Nguyên tắc xử trí','Điều trị suy hô hấp song song với điều trị nguyên nhân.']]}]},
'ngung-tuan-hoan':{
 videos:[
  {id:'iM_CCYprFlw',t:'Hướng dẫn kỹ thuật ép tim ngoài lồng ngực',ch:'Báo Sức khỏe & Đời sống'},
  {id:'Ei1UsHqtUvo',t:'Hô hấp nhân tạo cho người lớn',ch:'Bệnh viện Hoàn Mỹ Đà Nẵng'},
  {id:'g2pODfEEJiU',t:'Hands-Only CPR với AED (tiếng Việt)',ch:'American Heart Association'}],
 figs:{0:['img/fig/ntn-nhan-biet.svg','Nhận biết ngừng tuần hoàn và kích hoạt cấp cứu'],1:['img/fig/ntn-cpr.svg','Ép tim chất lượng cao – các thông số chính']},
 acts:[
  {t:'order',title:'Sắp xếp trình tự hồi sinh tim phổi (C-A-B)',items:['C – Ép tim (Circulation)','A – Khai thông đường thở (Airway)','B – Thông khí (Breathing)']},
  {t:'order',title:'Sắp xếp hành động khi gặp người nghi ngừng tuần hoàn',items:['Nhận biết: mất ý thức, ngừng thở, mất mạch','Kích hoạt hệ thống cấp cứu, huy động hỗ trợ','Bắt đầu ép tim ngay','Phá rung sớm khi có chỉ định và thiết bị','Chăm sóc sau ngừng tuần hoàn, ghi nhận và bàn giao']},
  {t:'match',title:'Ghép thông số ép tim chất lượng cao',pairs:[
    ['Tần số ép tim','100–120 lần/phút'],
    ['Độ sâu ở người lớn','Khoảng 5 cm'],
    ['Tỷ lệ khi chưa có đường thở hỗ trợ','30 ép tim : 2 thông khí'],
    ['Giữa các lần ép','Để lồng ngực nảy lại hoàn toàn']]},
  {t:'flash',title:'Thẻ ghi nhớ – Ngừng tuần hoàn',cards:[
    ['Ngừng tuần hoàn là gì?','Trạng thái ngừng cung cấp máu cho cơ thể, đe dọa các cơ quan quan trọng.'],
    ['3 dấu hiệu nhận biết','Mất ý thức đột ngột – ngừng thở – mất mạch cảnh/bẹn.'],
    ['Trình tự hồi sinh','C-A-B: ép tim – đường thở – thông khí.'],
    ['Trọng tâm hồi sinh nâng cao','Phá rung sớm khi có chỉ định và thiết bị phù hợp.']]}]},
'cham-soc-vet-thuong':{
 videos:[
  {id:'9vMYvgDR_EQ',t:'Kỹ thuật thay băng rửa vết thương và cắt chỉ',ch:'Điều Dưỡng Xanh'},
  {id:'7SWe6pG0XY8',t:'Thay băng vết thương có chỉ khâu mũi đơn',ch:'Điều Dưỡng FYR'},
  {id:'bRZG6q-y1tM',t:'Thay băng vết thương có chỉ khâu dưới da',ch:'Điều Dưỡng FYR'},
  {id:'8h1M6z_oA58',t:'Aseptic Non-Touch Technique',ch:'EnglishMedEd – Virginia Allum',en:1}],
 figs:{0:['img/fig/vt-lien-thuong.svg','Bốn giai đoạn liền thương'],1:['img/fig/vt-nhan-dinh.svg','Nhận định tổng quát và tại chỗ'],2:['img/fig/vt-thay-bang.svg','Quy trình thay băng – sạch trước, bẩn sau']},
 acts:[
  {t:'order',title:'Sắp xếp các giai đoạn liền thương',items:['Cầm máu','Viêm','Tăng sinh','Trưởng thành / tái tạo']},
  {t:'sort',title:'Nhận định tổng quát hay tại chỗ?',groups:[
    ['Nhận định tổng quát',['Bệnh lý nền','Thuốc đang dùng','Dinh dưỡng','Khả năng tự chăm sóc']],
    ['Nhận định tại chỗ',['Kích thước','Nền vết thương','Dịch tiết','Bờ và da xung quanh']]]},
  {t:'order',title:'Sắp xếp quy trình thay băng',items:['Chuẩn bị người bệnh','Chuẩn bị dụng cụ','Thực hiện chăm sóc (sạch trước, bẩn sau)','Đánh giá sau can thiệp']},
  {t:'flash',title:'Thẻ ghi nhớ – Vết thương',cards:[
    ['4 loại vết thương theo tính chất','Sạch – sạch có nguy cơ nhiễm khuẩn – nhiễm khuẩn – bẩn.'],
    ['Mục đích thay băng','Đánh giá vết thương, làm sạch/thấm hút dịch, hỗ trợ phòng nhiễm khuẩn.'],
    ['Thang đánh giá nguy cơ loét tì đè','Braden.'],
    ['Hỗ trợ liền thương','Dinh dưỡng đầy đủ: protein, vitamin và nước phù hợp.']]}]},
'catheter-tm-ngoai-vi':{
 videos:[
  {id:'sj2wJWg5NsU',t:'Kỹ thuật đặt kim luồn tĩnh mạch ngoại vi',ch:'VT healthcare'},
  {id:'2KVS1aKxpIY',t:'Đặt kim luồn tĩnh mạch – lỗi thường gặp và cách khắc phục',ch:'Điều Dưỡng FYR'},
  {id:'cvSiqwigg6o',t:'Bơm thuốc qua cổng kim luồn tĩnh mạch',ch:'Điều Dưỡng FYR'},
  {id:'vE99rZ7JT3Q',t:'IV cannulation – OSCE guide',ch:'Geeky Medics',en:1}],
 figs:{1:['img/fig/cvc-dat.svg','Các bước đặt catheter tĩnh mạch ngoại vi'],2:['img/fig/cvc-push.svg','Thông tráng ngắt quãng push-pause-push'],3:['img/fig/cvc-theo-doi.svg','Theo dõi vị trí đặt: nhìn – sờ – so sánh']},
 acts:[
  {t:'order',title:'Sắp xếp các bước đặt catheter',items:['Chuẩn bị dụng cụ','Vệ sinh tay','Sát khuẩn da và để khô','Đặt catheter','Kết nối','Thông tráng','Cố định','Ghi ngày giờ đặt']},
  {t:'match',title:'Ghép tình huống với cách xử trí',pairs:[
    ['Trước mỗi lần tiếp cận cổng tiêm','Sát khuẩn cổng tiêm'],
    ['Băng cố định ướt, bẩn hoặc không kín','Thay băng theo quy trình vô khuẩn'],
    ['Không còn chỉ định hoặc có biến chứng','Đánh giá và rút catheter'],
    ['Thông tráng catheter','NaCl 0,9%, kỹ thuật push-pause-push']]},
  {t:'flash',title:'Thẻ ghi nhớ – Catheter TM ngoại vi',cards:[
    ['Chọn cỡ catheter thế nào?','Nhỏ nhất phù hợp với lòng mạch và liệu pháp dự kiến.'],
    ['Dấu hiệu cần đánh giá','Đau, đỏ, nóng, sưng, rò rỉ, chảy chậm hoặc tắc.'],
    ['Theo dõi vị trí đặt bằng','Nhìn – sờ – so sánh.'],
    ['Sau sát khuẩn da','Để da khô hoàn toàn trước khi đặt.']]}]},
'phan-ve':{
 videos:[
  {id:'MFbh3X2_PYQ',t:'Cập nhật chẩn đoán và xử trí phản vệ ban đầu',ch:'BV Đa khoa Quốc tế Hải Phòng'},
  {id:'BHxpXq5X4rU',t:'Kinh nghiệm xử trí cấp cứu các trường hợp phản vệ khó',ch:'Hội Hô hấp Việt Nam'},
  {id:'5anXOycHm24',t:'Anaphylaxis Explained',ch:'Make a Medic',en:1}],
 figs:{1:['img/fig/pv-co-quan.svg','Biểu hiện phản vệ theo hệ cơ quan'],2:['img/fig/pv-tiem-bap.svg','Vị trí tiêm bắp adrenaline: mặt trước-bên giữa đùi']},
 acts:[
  {t:'sort',title:'Xếp biểu hiện phản vệ theo hệ cơ quan',groups:[
    ['Da / niêm mạc',['Mề đay','Ngứa','Phù nề']],
    ['Hô hấp',['Khó thở','Co thắt phế quản']],
    ['Tim mạch',['Tụt huyết áp']],
    ['Tiêu hóa',['Đau bụng','Nôn','Tiêu chảy']]]},
  {t:'match',title:'Ghép ý chính về xử trí phản vệ',pairs:[
    ['Thuốc thiết yếu hàng đầu','Adrenaline'],
    ['Đường dùng ưu tiên ban đầu','Tiêm bắp mặt trước-bên giữa đùi'],
    ['Kháng histamin','Không thay thế adrenaline'],
    ['Văn bản hướng dẫn','Thông tư 51/2017/TT-BYT']]},
  {t:'flash',title:'Thẻ ghi nhớ – Phản vệ',cards:[
    ['Thời gian khởi phát','Vài phút đến vài giờ sau tiếp xúc dị nguyên.'],
    ['Có nên chờ sốc mới xử trí?','Không – phát hiện sớm, xử trí kịp thời để ngăn tiến triển nặng.'],
    ['Diễn biến cần theo dõi','Phản vệ hai pha, kéo dài hoặc xuất hiện muộn.'],
    ['Cơ sở cần chuẩn bị','Hộp thuốc và trang thiết bị cấp cứu phản vệ sẵn sàng.']]}]},

/* ---- Chuyên đề cập nhật ---- */
'cn-hoi-suc-cap-cuu':{
 figs:{0:['img/fig/cn-abcde.svg','Tiếp cận ABCDE – xử trí ngay vấn đề đe dọa tính mạng ở từng bước']},
 acts:[
  {t:'order',title:'Sắp xếp trình tự tiếp cận ABCDE',items:['A – Đường thở','B – Hô hấp','C – Tuần hoàn','D – Thần kinh / ý thức','E – Bộc lộ, toàn thân']},
  {t:'match',title:'Ghép chữ cái SBAR khi bàn giao',pairs:[
    ['S','Tình huống'],['B','Bối cảnh'],['A','Đánh giá'],['R','Đề nghị']]},
  {t:'match',title:'Ghép mức độ phản vệ (Thông tư 51) với tên gọi',pairs:[
    ['Độ I','Nhẹ – chỉ biểu hiện ở da, niêm mạc'],['Độ II','Nặng'],['Độ III','Nguy kịch'],['Độ IV','Ngừng tuần hoàn']]},
  {t:'flash',title:'Thẻ ghi nhớ – Hồi sức cấp cứu',cards:[
    ['Tần số ép tim','100–120 lần/phút.'],
    ['Tỷ lệ ép tim : thổi (người lớn, chưa có đường thở nâng cao)','30 : 2.'],
    ['Đổi người ép tim','Khoảng mỗi 2 phút để tránh mệt.'],
    ['Vị trí tiêm bắp adrenalin','Mặt trước bên đùi.'],
    ['Xu hướng hay một chỉ số?','Xu hướng xấu đi quan trọng hơn một chỉ số đơn lẻ – báo ngay.']]}]},
'cn-nhi-khoa':{
 figs:{0:['img/fig/cn-pat.svg','Tam giác đánh giá nhi khoa (PAT)']},
 acts:[
  {t:'sort',title:'Xếp dấu hiệu vào cạnh của tam giác PAT',groups:[
    ['Vẻ ngoài',['Trương lực','Tương tác','Ánh nhìn','Lời nói / tiếng khóc']],
    ['Công thở',['Rút lõm lồng ngực','Phập phồng cánh mũi','Thở rên']],
    ['Tuần hoàn da',['Da tái','Nổi vân tím','Tím tái']]]},
  {t:'match',title:'Ghép tuổi với ngưỡng thở nhanh (QĐ 101/QĐ-BYT)',pairs:[
    ['Dưới 2 tháng','≥ 60 lần/phút'],['2–12 tháng','≥ 50 lần/phút'],['1–5 tuổi','≥ 40 lần/phút'],['Trên 5 tuổi','≥ 30 lần/phút']]},
  {t:'match',title:'Ghép thang điểm đau với đối tượng',pairs:[
    ['FLACC','Trẻ nhỏ / chưa nói được'],['Thang khuôn mặt Wong–Baker','Trẻ khoảng từ 3 tuổi'],['Thang số 0–10','Trẻ lớn']]},
  {t:'flash',title:'Thẻ ghi nhớ – Nhi khoa',cards:[
    ['PAT mất bao lâu?','30–60 giây, đánh giá “từ xa”, chưa cần chạm vào trẻ.'],
    ['Đếm nhịp thở thế nào?','Đủ 1 phút khi trẻ nằm yên, không khóc.'],
    ['Đo liều thuốc uống bằng gì?','Xi lanh uống chia vạch – không dùng thìa ăn.'],
    ['Thuốc nguy cơ cao','Kiểm tra chéo độc lập bởi người thứ hai.']]}]},
'cn-cham-soc-vet-thuong':{
 figs:{1:['img/fig/cn-time.svg','Khung đánh giá vết thương TIME']},
 acts:[
  {t:'match',title:'Ghép chữ cái TIME với nội dung đánh giá',pairs:[
    ['T – Tissue','Nền vết thương: mô hạt, fibrin, hoại tử'],
    ['I – Infection','Sưng, nóng, đỏ, đau tăng, dịch mủ, mùi hôi'],
    ['M – Moisture','Lượng, màu, tính chất dịch tiết'],
    ['E – Edge','Bờ: tiến triển, cuộn mép, bong tách']]},
  {t:'order',title:'Sắp xếp 4 giai đoạn lành thương',items:['Cầm máu','Viêm','Tăng sinh (mô hạt)','Tái tạo / hoàn thiện sẹo']},
  {t:'match',title:'Ghép độ loét do tì đè với mô tả',pairs:[
    ['Độ 1','Da nguyên vẹn, vùng đỏ không mất khi ấn'],
    ['Độ 2','Mất một phần chiều dày da, có thể là bọng nước'],
    ['Độ 3','Mất toàn bộ chiều dày da, có thể thấy mỡ'],
    ['Độ 4','Lộ cân, cơ, gân hoặc xương']]},
  {t:'sort',title:'Nên làm hay không nên làm để phòng loét?',groups:[
    ['Nên làm',['Thay đổi tư thế định kỳ','Đệm phân tán áp lực','Nâng gót','Giữ da khô sạch','Bảo đảm dinh dưỡng']],
    ['Không nên',['Xoa bóp vùng da đỏ']]]}]},
'cn-ho-hap-nhi':{
 acts:[
  {t:'match',title:'Ghép tiếng thở với thì hô hấp',pairs:[
    ['Khò khè','Thì thở ra'],['Thở rít','Thì hít vào']]},
  {t:'order',title:'Sắp xếp kỹ thuật bình xịt + buồng đệm',items:['Lắc bình','Lắp vào buồng đệm','Áp mặt nạ kín hoặc ngậm kín','Xịt 1 nhát','Cho trẻ thở 5–6 nhịp']},
  {t:'match',title:'Ghép bệnh với văn bản hướng dẫn',pairs:[
    ['Viêm phổi cộng đồng','Quyết định 101/QĐ-BYT (2014)'],['Viêm tiểu phế quản','Quyết định 3312/QĐ-BYT (2015)']]},
  {t:'flash',title:'Thẻ ghi nhớ – Hô hấp nhi',cards:[
    ['Ba việc cốt lõi trong viêm tiểu phế quản','Mũi thông – bú được – SpO₂ đạt mục tiêu.'],
    ['Kháng sinh trong viêm tiểu phế quản?','Không dùng thường quy.'],
    ['Sau corticoid dạng hít','Súc miệng.'],
    ['Trẻ thở chậm lại khi vẫn rút lõm','Có thể là kiệt sức – không phải cải thiện.']]}]},
'cn-tieu-hoa-nhi':{
 figs:{1:['img/fig/cn-mat-nuoc.svg','Đánh giá mất nước → chọn phác đồ A, B, C']},
 acts:[
  {t:'sort',title:'Xếp dấu hiệu vào mức độ mất nước',groups:[
    ['Có mất nước',['Vật vã, kích thích','Uống háo hức, khát','Nếp véo da mất chậm']],
    ['Mất nước nặng',['Li bì, khó đánh thức','Không uống được / uống kém','Nếp véo da mất rất chậm (> 2 giây)']]]},
  {t:'match',title:'Ghép mức độ mất nước với phác đồ',pairs:[
    ['Không mất nước','Phác đồ A – điều trị tại nhà'],['Có mất nước','Phác đồ B – ORS tại cơ sở y tế'],['Mất nước nặng','Phác đồ C – truyền tĩnh mạch theo y lệnh']]},
  {t:'match',title:'Ghép khái niệm với định nghĩa',pairs:[
    ['Tiêu chảy','Phân lỏng ≥ 3 lần trong 24 giờ'],['Tiêu chảy cấp','Kéo dài dưới 14 ngày'],['Tiêu chảy kéo dài','Từ 14 ngày trở lên'],['Lỵ','Phân có máu']]},
  {t:'flash',title:'Thẻ ghi nhớ – Tiêu chảy',cards:[
    ['ORS đã pha dùng trong bao lâu?','Trong ngày (24 giờ).'],
    ['Trẻ nôn khi uống ORS','Chờ khoảng 10 phút rồi cho uống chậm hơn.'],
    ['Liều kẽm','Dưới 6 tháng 10 mg/ngày; từ 6 tháng 20 mg/ngày; 10–14 ngày.'],
    ['Ăn uống khi tiêu chảy','Không nhịn ăn, không pha loãng, tiếp tục bú mẹ.']]}]},
'cn-van-ban-dieu-duong':{
 acts:[
  {t:'match',title:'Ghép văn bản với nội dung chính',pairs:[
    ['Luật 15/2023/QH15','Khám bệnh, chữa bệnh – hiệu lực 01/01/2024'],
    ['Thông tư 32/2023/TT-BYT','Phạm vi hành nghề điều dưỡng (Phụ lục XII)'],
    ['Thông tư 31/2021/TT-BYT','Hoạt động điều dưỡng trong bệnh viện'],
    ['Thông tư 43/2018/TT-BYT','Phòng ngừa, báo cáo sự cố y khoa'],
    ['Thông tư 16/2018/TT-BYT','Kiểm soát nhiễm khuẩn'],
    ['Thông tư 51/2017/TT-BYT','Phòng, chẩn đoán và xử trí phản vệ']]},
  {t:'order',title:'Sắp xếp nhiệm vụ chuyên môn chăm sóc (TT 31/2021)',items:['Tiếp nhận và nhận định người bệnh','Xác định và thực hiện can thiệp chăm sóc','Đánh giá kết quả can thiệp']},
  {t:'flash',title:'Thẻ ghi nhớ – Văn bản pháp lý',cards:[
    ['Thời gian thực hành để cấp giấy phép điều dưỡng','06 tháng (Nghị định 96/2023/NĐ-CP).'],
    ['Kiểm tra năng lực điều dưỡng bắt đầu từ','01/01/2028 (Hội đồng Y khoa Quốc gia).'],
    ['Sự cố nghiêm trọng báo cáo trong','01 giờ kể từ khi phát hiện, trước bằng điện thoại.'],
    ['Mục đích báo cáo sự cố','Học hỏi, phòng ngừa – không quy lỗi cá nhân.'],
    ['Trước khi trích dẫn văn bản','Luôn kiểm tra tình trạng hiệu lực.']]}]}
};
