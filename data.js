/* NỘI DUNG TRANG. Muốn sửa chữ trên trang thì sửa ở file này.
   Mỗi môn: ten = tên môn, tc = tín chỉ, nam = cần nắm, vb = văn bản luật, gt = giáo trình và tài liệu.
   chinh: 1 = môn nên dồn sức; nenChon: 1 = môn tự chọn được gợi ý.
   Liên kết viết theo dạng [chữ hiện ra](địa chỉ). Dấu * = sách gợi ý, chưa đối chiếu danh mục thư viện. */
const TVPL = 'https://thuvienphapluat.vn/van-ban/';
const BLLD = `[Bộ luật Lao động 2019](${TVPL}Lao-dong-Tien-luong/Bo-Luat-lao-dong-2019-333670.aspx)`;
const L52 = `[Luật 52/2026/QH16](${TVPL}Lao-dong-Tien-luong/Luat-sua-doi-Bo-luat-Lao-dong-Luat-Luu-tru-Luat-Binh-dang-gioi-Luat-Hoat-dong-chu-thap-do-2026-so-52-2026-QH16-736662.aspx)`;
const BHXH = `[Luật Bảo hiểm xã hội 2024](${TVPL}Bao-hiem/Luat-Bao-hiem-xa-hoi-2024-557190.aspx)`;
const VIECLAM = `[Luật Việc làm 2025](${TVPL}Lao-dong-Tien-luong/Luat-Viec-lam-2025-so-74-2025-QH15-530912.aspx)`;
const TNCN = `[Luật 109/2025/QH15 về thuế thu nhập cá nhân](${TVPL}Thue-Phi-Le-Phi/Luat-Thue-thu-nhap-ca-nhan-2025-so-109-2025-QH15-665870.aspx)`;
const L53 = '[Luật 53/2026/QH16](https://thuvienphapluat.vn/phap-luat-doanh-nghiep/bai-viet/luat-sua-doi-luat-bao-hiem-xa-hoi-2026-va-diem-moi-tu-0132027-51491.html)';
const HCNS = '[Trang Luật hành chính nhân sự](https://vunhattruong5825.github.io/luat-hcns/)';
const BOGD = 'Giáo trình của Bộ Giáo dục và Đào tạo, bậc đại học không chuyên lý luận chính trị';
const TRUONG = 'Giáo trình của trường';

const HOC_KY = [
{ so: 1, tc: 18, trongTam: 'Nền tảng lý luận và cách tư duy',
  loiKhuyen: 'Dồn sức cho Lý luận về nhà nước và pháp luật cùng Tư duy pháp lý. Ba môn lý luận chính trị nên học theo thứ tự Triết học, Kinh tế chính trị, Chủ nghĩa xã hội khoa học, vì môn sau dùng khái niệm của môn trước.',
  viec: ['Phân tích được cấu trúc một điều luật bất kỳ.', 'Tóm tắt được một án lệ trong một trang.', 'Viết được một tiểu luận 5 trang có trích dẫn đúng.'], viecTen: 'Cuối kỳ nên làm được',
  mon: [
  { ten: 'Giáo dục quốc phòng', tc: null, nam: 'Đi học đủ, theo dõi lịch riêng của trường.', gt: 'Tài liệu của trường' },
  { ten: 'Giáo dục thể chất 1', tc: 0, nam: 'Đi học đủ, theo dõi lịch riêng của trường.', gt: 'Tài liệu của trường' },
  { ten: 'Kinh tế học', tc: 2, nam: 'Cung cầu, chi phí, cấu trúc thị trường, GDP, lạm phát.', gt: 'Nguyên lý kinh tế học, N. Gregory Mankiw *' },
  { ten: 'Triết học Mác - Lênin', tc: 3, nam: 'Vật chất và ý thức, phép biện chứng, hình thái kinh tế - xã hội.', gt: BOGD },
  { ten: 'Kinh tế chính trị Mác - Lênin', tc: 2, nam: 'Hàng hóa, giá trị thặng dư, kinh tế thị trường định hướng xã hội chủ nghĩa.', gt: BOGD },
  { ten: 'Chủ nghĩa xã hội khoa học', tc: 2, nam: 'Sứ mệnh giai cấp công nhân, dân chủ, dân tộc, tôn giáo, gia đình.', gt: BOGD },
  { ten: 'Lý luận về nhà nước và pháp luật', tc: 3, chinh: 1, nam: 'Bản chất và hình thức nhà nước, quy phạm pháp luật, quan hệ pháp luật, thực hiện pháp luật, trách nhiệm pháp lý.', vb: 'Luật Văn bản quy phạm pháp luật 2026', gt: 'HLU: Lí luận chung về nhà nước và pháp luật (2025)' },
  { ten: 'Tư duy pháp lý', tc: 2, chinh: 1, nam: 'Tách sự kiện và vấn đề pháp lý, lập luận tam đoạn luận, đọc bản án.', vb: 'Các [án lệ đã công bố](https://thuvienphapluat.vn/banan/tin-tuc/tong-hop-72-an-le-da-duoc-cong-bo-o-viet-nam-6712)', gt: 'Giáo trình Tư duy pháp lý (Nguyễn Minh Tuấn)' },
  { ten: 'Phương pháp nghiên cứu luật học', tc: 2, nam: 'Đặt câu hỏi nghiên cứu, tìm và trích dẫn nguồn, tránh đạo văn.', gt: 'ULAW: Kỹ năng nghiên cứu và lập luận (Lê Thị Hồng Vân); [Tạp chí Khoa học pháp lý Việt Nam](https://vjol.info.vn/tckhphaplyVN)' },
  { ten: 'Ngoại ngữ 1', tc: 2, nam: 'Phát âm, ngữ pháp nền, 10 từ mới mỗi ngày.', gt: TRUONG + '; [BBC Learning English](https://www.bbc.co.uk/learningenglish) *' },
  ] },
{ so: 2, tc: 17, trongTam: 'Các ngành luật gốc',
  loiKhuyen: 'Đây là học kỳ quyết định nền chuyên môn. Dân sự 1, Hiến pháp và Hình sự nên chiếm hơn nửa thời gian tự học.',
  viec: ['Dân sự 1: mỗi tuần giải hai tình huống. Đọc án lệ số 05/2016, 06/2016 và 26/2018 về thừa kế.', 'Hình sự: xác định bốn yếu tố cấu thành cho từng vụ. Đọc án lệ số 17/2018 và 28/2019 để hiểu cách lập luận, nhưng đối chiếu số điều với bộ luật mới.', 'Hiến pháp: lập bảng so sánh Quốc hội, Chính phủ, Tòa án, Viện kiểm sát. Bảng này dùng lại ở học kỳ 3.'],
  mon: [
  { ten: 'Giáo dục thể chất 2', tc: 0, nam: 'Đi học đủ, theo dõi lịch riêng của trường.', gt: 'Tài liệu của trường' },
  { ten: 'Luật dân sự 1', tc: 3, chinh: 1, nam: 'Chủ thể, giao dịch dân sự, đại diện, thời hiệu, tài sản, thừa kế.', vb: 'Bộ luật Dân sự 2015', gt: 'HLU: Luật Dân sự tập I (2025); ULAW: Những quy định chung về luật dân sự (Chế Mỹ Phương Đài)' },
  { ten: 'Luật hiến pháp', tc: 3, chinh: 1, nam: 'Chế độ chính trị, quyền con người, bộ máy nhà nước.', vb: 'Hiến pháp 2013; Nghị quyết 203/2025/QH15 sửa đổi Hiến pháp', gt: 'HLU: Luật Hiến pháp (2025); ULAW: Vũ Văn Nhiêm' },
  { ten: 'Lịch sử nhà nước và pháp luật Việt Nam', tc: 2, nam: 'Quốc triều hình luật, Hoàng Việt luật lệ, pháp luật từ 1945.', vb: 'Đọc trích các bộ luật cổ', gt: 'ULAW: Nguyễn Thị Thương Huyền; HLU: Lịch sử Nhà nước và pháp luật (2025)' },
  { ten: 'Luật hình sự', tc: 2, chinh: 1, nam: 'Cấu thành tội phạm, lỗi, đồng phạm, giai đoạn phạm tội, hình phạt.', vb: 'Bộ luật Hình sự 2026', gt: 'ULAW: Trần Thị Quang Vinh; HLU: phần chung. Chọn bản in theo bộ luật 2026' },
  { ten: 'Công pháp quốc tế', tc: 2, nam: 'Nguồn luật, điều ước, chủ quyền, luật biển, giải quyết tranh chấp.', vb: 'Hiến chương Liên Hợp Quốc; Công ước Viên 1969; UNCLOS 1982', gt: 'HLU: Luật Quốc tế (2025); ULAW: Trần Thị Thùy Dương' },
  { ten: 'Tin học đại cương', tc: 3, nam: 'Word cho văn bản dài, Excel, PowerPoint, tìm kiếm trên Internet.', gt: TRUONG },
  { ten: 'Ngoại ngữ 2', tc: 2, nam: 'Nghe và đọc hiểu cơ bản.', gt: TRUONG },
  ] },
{ so: 3, tc: 19, trongTam: 'Luật công, nghĩa vụ và hợp đồng',
  loiKhuyen: 'Ưu tiên Dân sự 2 và Hành chính. Học Hành chính cùng Tổ chức các cơ quan nhà nước, vì hai môn dùng chung nhiều văn bản.',
  tuChon: 'Chọn 1 trong 3 môn', goiY: 'Luật học so sánh hỗ trợ trực tiếp cho Tư pháp quốc tế và khóa luận. Nếu thiên về hình sự thì chọn Tâm lý học, thiên về chính sách thì chọn Xã hội học.',
  mon: [
  { ten: 'Giáo dục thể chất 3', tc: 0, nam: 'Đi học đủ, theo dõi lịch riêng của trường.', gt: 'Tài liệu của trường' },
  { ten: 'Luật hành chính', tc: 2, chinh: 1, nam: 'Quyết định hành chính, cán bộ công chức, xử phạt.', vb: 'Luật Xử lý vi phạm hành chính 2026 (hiệu lực từ 01/01/2028, trước đó dùng luật 2012 sửa đổi); Luật Cán bộ, công chức 2025', gt: 'HLU: Luật Hành chính (2025)' },
  { ten: 'Luật dân sự 2', tc: 2, chinh: 1, nam: 'Nghĩa vụ, hợp đồng, biện pháp bảo đảm, bồi thường thiệt hại.', vb: 'Bộ luật Dân sự 2015', gt: 'ULAW: Hợp đồng và bồi thường thiệt hại ngoài hợp đồng (Đỗ Văn Đại); HLU: tập II (2025)' },
  { ten: 'Luật Tổ chức các cơ quan nhà nước', tc: 3, chinh: 1, nam: 'Thẩm quyền từng cơ quan, chính quyền hai cấp, Tòa án khu vực.', vb: 'Các luật tổ chức: Quốc hội, Chính phủ 2025, Chính quyền địa phương 2025, Tòa án 2024, Viện kiểm sát 2014 (bản hợp nhất)', gt: 'HLU: Luật Hiến pháp (2025)' },
  { ten: 'Tìm hiểu và định hướng nghề luật', tc: 2, nam: 'Luật sư, thẩm phán, kiểm sát viên, công chứng viên, pháp chế. Đường thành luật sư thường gồm 12 tháng đào tạo nghề, 12 tháng tập sự, rồi [kỳ thi quốc gia về luật sư](https://tapchitoaan.vn/doi-moi-tuyen-chon-bao-dam-quyen-hanh-nghe-cua-luat-su16971.html).', vb: 'Luật Luật sư 2026; Luật Công chứng 2026', gt: 'Luật sư và nghề luật sư (Nguyễn Hữu Ước, Nguyễn Văn Điệp)' },
  { ten: 'Tội phạm học', tc: 2, nam: 'Nguyên nhân tội phạm, nhân thân, phòng ngừa.', vb: 'Bộ luật Hình sự 2026', gt: 'HLU: Tội phạm học; HLU: Tâm lý học tội phạm (2025)' },
  { ten: 'Pháp luật về quyền con người', tc: 2, nam: 'Chuẩn mực quốc tế, cơ chế bảo vệ.', vb: 'Hiến pháp chương II; Công ước ICCPR và ICESCR 1966', gt: 'Khoa Luật ĐHQG Hà Nội: Lý luận và pháp luật về quyền con người' },
  { ten: 'Luật tài chính', tc: 2, nam: 'Ngân sách, phân cấp thu chi.', vb: 'Luật Ngân sách nhà nước 2026', gt: 'HLU: Luật Ngân sách nhà nước (2025)' },
  { ten: 'Ngoại ngữ 3', tc: 2, nam: 'Giao tiếp, bắt đầu từ vựng pháp lý.', gt: TRUONG },
  { ten: 'Tâm lý học đại cương', tc: 2, tuChon: 1, nam: 'Nhận thức, tình cảm, ý chí, nhân cách.', gt: 'Tâm lý học đại cương (Nguyễn Quang Uẩn) *' },
  { ten: 'Xã hội học đại cương', tc: 2, tuChon: 1, nam: 'Cơ cấu xã hội, thiết chế, phân tầng, phương pháp điều tra xã hội.', gt: 'Xã hội học đại cương (Phạm Tất Dong, Lê Ngọc Hùng) *' },
  { ten: 'Luật học so sánh', tc: 2, tuChon: 1, nenChon: 1, nam: 'Dân luật và thông luật, phương pháp so sánh.', gt: 'HLU: Luật so sánh (2025)' },
  ] },
{ so: 4, tc: 20, trongTam: 'Tố tụng hành chính, gia đình, doanh nghiệp',
  loiKhuyen: 'Học kỳ nặng, lại có Thực tế chuyên ngành 1. Liên hệ nơi thực tế trước khi kỳ bắt đầu ít nhất một tháng.',
  viec: ['Khi đi thực tế, dự ít nhất hai phiên tòa công khai và viết một trang cho mỗi phiên.', 'Môn doanh nghiệp: soạn thử điều lệ một công ty trách nhiệm hữu hạn hai thành viên.'],
  tuChon: 'Chọn 1 trong 2 môn', goiY: 'Thanh tra, khiếu nại, tố cáo gần với Tố tụng hành chính và gặp thường xuyên khi đi làm.',
  mon: [
  { ten: 'Luật tố tụng hành chính', tc: 2, chinh: 1, nam: 'Đối tượng khởi kiện, thời hiệu, thẩm quyền.', vb: 'Luật Tố tụng hành chính 2015, sửa đổi bởi Luật 85/2025/QH15', gt: 'HLU: Luật Tố tụng hành chính (Hoàng Văn Sao, Nguyễn Phúc Thành)' },
  { ten: 'Luật hôn nhân và gia đình', tc: 2, nam: 'Kết hôn, chế độ tài sản, ly hôn, nuôi con.', vb: 'Luật Hôn nhân và gia đình 2014; Luật Nuôi con nuôi 2026', gt: 'HLU (2025); ULAW: Nguyễn Văn Tiến' },
  { ten: 'Pháp luật cộng đồng ASEAN', tc: 2, nam: 'Ba trụ cột, cơ chế ra quyết định, tự do thương mại.', vb: 'Hiến chương ASEAN', gt: 'HLU: Pháp luật Cộng đồng ASEAN (2025)' },
  { ten: 'Pháp luật về phòng chống tham nhũng', tc: 2, nam: 'Hành vi tham nhũng, kê khai tài sản, xử lý.', vb: 'Luật Phòng, chống tham nhũng 2018, sửa đổi bởi Luật 132/2025/QH15', gt: 'Khoa Luật ĐHQG Hà Nội: Lý luận và pháp luật về phòng, chống tham nhũng' },
  { ten: 'Pháp luật về doanh nghiệp và phá sản', tc: 2, chinh: 1, nam: 'Loại hình doanh nghiệp, vốn, quản trị, phục hồi, phá sản.', vb: 'Luật Doanh nghiệp 2020, sửa đổi 2025; Luật Phục hồi, phá sản 2025', gt: 'ULAW: Chủ thể kinh doanh (Hà Thị Thanh Bình); HLU: Luật thương mại tập I (2025)' },
  { ten: 'Ngoại ngữ 4', tc: 3, nam: 'Đọc văn bản dài, viết đoạn.', gt: TRUONG },
  { ten: 'Tư tưởng Hồ Chí Minh', tc: 2, nam: 'Độc lập dân tộc, nhà nước của dân, đạo đức.', gt: 'Giáo trình của Bộ Giáo dục và Đào tạo' },
  { ten: 'Thực tế chuyên ngành Luật 1', tc: 3, nam: 'Quan sát hoạt động nghề, viết nhật ký thực tế.', vb: 'Quy định của khoa', gt: 'Mẫu báo cáo của khoa' },
  { ten: 'Luật trách nhiệm bồi thường của nhà nước', tc: 2, tuChon: 1, nam: 'Phạm vi bồi thường, thiệt hại được bồi thường, thủ tục yêu cầu, trách nhiệm hoàn trả.', vb: 'Luật số 15/2026/QH16' },
  { ten: 'Pháp luật về thanh tra, khiếu nại, tố cáo', tc: 2, tuChon: 1, nenChon: 1, nam: 'Phân biệt khiếu nại và tố cáo, thời hạn, thẩm quyền.', vb: 'Luật Thanh tra 2025; Luật Khiếu nại 2011 và Luật Tố cáo 2018, sửa đổi bởi Luật 136/2025/QH15', gt: 'Dùng văn bản hợp nhất' },
  ] },
{ so: 5, tc: 20, trongTam: 'Tố tụng và luật chuyên ngành',
  loiKhuyen: 'Học hai môn tố tụng bằng sơ đồ quy trình và thời hạn, không học thuộc từng điều. Ôn lại Dân sự và Hình sự trước khi vào kỳ.',
  viec: ['Ghi lại các vấn đề còn tranh cãi gặp trong bản án. Danh sách đó là nguồn đề tài khóa luận.'],
  tuChon: 'Chọn 1 trong 3 môn', goiY: 'An sinh xã hội đi cùng Luật lao động và hợp với khu công nghiệp Đồng Nai. Chọn Môi trường nếu muốn làm về dự án, đất đai.',
  mon: [
  { ten: 'Lịch sử Đảng Cộng sản Việt Nam', tc: 2, nam: 'Các giai đoạn và cương lĩnh chính.', gt: 'Giáo trình của Bộ Giáo dục và Đào tạo' },
  { ten: 'Luật lao động', tc: 2, nam: 'Hợp đồng, kỷ luật, tiền lương, đình công.', vb: `${BLLD}, sửa đổi bởi ${L52}`, gt: `ULAW: Trần Hoàng Hải; HLU: tập II (2025); ${HCNS}, xem quy định áp dụng thực tế` },
  { ten: 'Luật tố tụng dân sự và thi hành án dân sự', tc: 2, chinh: 1, nam: 'Thẩm quyền, chứng cứ, sơ thẩm, phúc thẩm, thi hành án.', vb: 'Bộ luật Tố tụng dân sự 2015 ([bản hợp nhất 21/VBHN-VPQH](https://thuvienphapluat.vn/chinh-sach-phap-luat-moi/vn/ho-tro-phap-luat/chinh-sach-moi/106963/vbhn-bo-luat-to-tung-dan-su-moi-nhat-2026-van-ban-hop-nhat-21-vbhn-vpqh-nam-2026)); Luật Thi hành án dân sự 2025', gt: 'HLU (2025); ULAW: Nguyễn Thị Hoài Phương' },
  { ten: 'Luật tố tụng hình sự', tc: 2, chinh: 1, nam: 'Khởi tố, điều tra, truy tố, xét xử, chứng cứ điện tử, thủ tục tự nguyện nhận tội.', vb: '[Bộ luật Tố tụng hình sự 2026](https://lsvn.vn/quoc-hoi-thong-qua-bo-luat-to-tung-hinh-su-sua-doi-a182913.html)', gt: 'ULAW: Võ Thị Kim Oanh. Chọn bản in theo bộ luật 2026' },
  { ten: 'Luật đất đai', tc: 2, chinh: 1, nam: 'Giao đất, thu hồi, bồi thường, giấy chứng nhận, tranh chấp.', vb: 'Luật Đất đai 2026', gt: 'HLU: Luật Đất đai. Chọn bản in theo luật 2026' },
  { ten: 'Luật thương mại', tc: 2, nam: 'Mua bán hàng hóa, dịch vụ, chế tài.', vb: 'Luật Thương mại 2005, sửa đổi bởi Luật 27/2026/QH16', gt: 'ULAW: Thương mại hàng hóa và dịch vụ (Phan Huy Hồng); HLU: tập II (2025)' },
  { ten: 'Ngoại ngữ 5', tc: 3, nam: 'Tiếng Anh pháp lý, đọc hợp đồng.', gt: TRUONG },
  { ten: 'Thực tế chuyên ngành Luật 2', tc: 3, nam: 'Làm việc với hồ sơ thật.', vb: 'Quy định của khoa', gt: 'Mẫu báo cáo của khoa' },
  { ten: 'Pháp luật về an sinh xã hội', tc: 2, tuChon: 1, nenChon: 1, nam: 'Bảo hiểm xã hội, y tế, thất nghiệp.', vb: `${BHXH}, sửa đổi bởi ${L53}; ${VIECLAM}`, gt: `HLU: Luật An sinh xã hội (2025); ${HCNS}` },
  { ten: 'Pháp luật về môi trường', tc: 2, tuChon: 1, nam: 'Đánh giá tác động môi trường, giấy phép môi trường, quản lý chất thải, trách nhiệm pháp lý.', vb: 'Luật Bảo vệ môi trường 2020, sửa đổi bởi Luật 46/2026/QH16', gt: 'HLU: Lê Hồng Hạnh và Vũ Thu Hạnh (2024)' },
  { ten: 'Pháp luật về bình đẳng giới', tc: 2, tuChon: 1, nam: 'Phân biệt đối xử về giới, biện pháp thúc đẩy bình đẳng, lồng ghép giới.', vb: `Luật Bình đẳng giới 2006, sửa đổi bởi ${L52}; Công ước CEDAW` },
  ] },
{ so: 6, tc: 18, trongTam: 'Hội nhập quốc tế và kỹ năng nghề',
  loiKhuyen: 'Kỳ này chuyển từ học luật sang dùng luật. Cũng là lúc chốt hình thức tốt nghiệp và nơi thực tập.',
  viec: ['Tập soạn trọn một bộ: thư tư vấn, hợp đồng, đơn khởi kiện, bản luận cứ.', 'Tham gia phiên tòa giả định nếu khoa tổ chức.', 'Giữa kỳ, nộp hồ sơ thực tập cho ít nhất ba nơi, hoặc gặp giảng viên hướng dẫn khóa luận.'],
  tuChon: 'Chọn 1 trong 2 môn', goiY: 'Nếu học kỳ 7 theo hình thức thực tập, bạn sẽ học thương lượng và trọng tài ở đó, nên môn Giải quyết tranh chấp ngoài tòa án trùng nhiều.',
  mon: [
  { ten: 'Ngoại ngữ 6', tc: 3, nam: 'Ôn chuẩn đầu ra, viết thư pháp lý.', gt: TRUONG },
  { ten: 'Pháp luật về thuế', tc: 2, nam: 'Giá trị gia tăng, thu nhập doanh nghiệp, thu nhập cá nhân, quản lý thuế.', vb: `Luật 48/2024/QH15; Luật 67/2025/QH15; ${TNCN}; Luật 108/2025/QH15; các luật sửa đổi 09/2026/QH16 và 33/2026/QH16`, gt: 'HLU: Luật Thuế (Phạm Thị Giang Thu, 2024); ULAW: Nguyễn Thị Thủy' },
  { ten: 'Luật sở hữu trí tuệ', tc: 2, chinh: 1, nam: 'Quyền tác giả, sáng chế, nhãn hiệu, xâm phạm quyền.', vb: 'Luật Sở hữu trí tuệ 2005, sửa đổi gần nhất bởi Luật 61/2026/QH16', gt: 'ULAW: Nguyễn Hồ Bích Hằng' },
  { ten: 'Tư pháp quốc tế', tc: 2, chinh: 1, nam: 'Xung đột pháp luật, thẩm quyền, công nhận bản án.', vb: 'Bộ luật Dân sự 2015, phần thứ năm; Bộ luật Tố tụng dân sự 2015; Luật Tương trợ tư pháp về dân sự 2025', gt: 'HLU (2025); ULAW: Đỗ Thị Mai Hạnh' },
  { ten: 'Luật thương mại quốc tế', tc: 2, nam: 'WTO, hiệp định thương mại tự do, mua bán quốc tế.', vb: 'GATT 1994; Công ước CISG 1980', gt: 'ULAW: Trần Việt Dũng' },
  { ten: 'Kỹ thuật xây dựng văn bản pháp luật', tc: 2, nam: 'Thẩm quyền, thể thức, ngôn ngữ, quy trình.', vb: '[Luật Văn bản quy phạm pháp luật 2026](https://danchuphapluat.vn/doi-moi-quy-trinh-xay-dung-ban-hanh-van-ban-tu-0132027-10922.html)', gt: 'HLU: Kĩ năng soạn thảo văn bản hành chính thông dụng (2025)' },
  { ten: 'Kỹ năng tư vấn pháp luật', tc: 3, chinh: 1, nam: 'Tiếp khách hàng, xác định yêu cầu, viết thư tư vấn.', vb: 'Luật Luật sư 2026', gt: 'Học viện Tư pháp: Kỹ năng tư vấn pháp luật và tham gia giải quyết tranh chấp ngoài tòa án (Nguyễn Thị Vân Anh, Nguyễn Thị Minh Huệ)' },
  { ten: 'Kỹ năng tranh tụng', tc: 2, tuChon: 1, nenChon: 1, nam: 'Lập kế hoạch vụ án, luận cứ, hỏi tại tòa.', vb: 'Các bộ luật tố tụng', gt: 'Học viện Tư pháp: Kỹ năng của luật sư khi tham gia giải quyết các vụ án hình sự' },
  { ten: 'Giải quyết tranh chấp ngoài tòa án', tc: 2, tuChon: 1, nam: 'Thương lượng, hòa giải, trọng tài.', vb: 'Luật Trọng tài thương mại 2010', gt: 'Học viện Tư pháp: Kỹ năng tư vấn pháp luật và tham gia giải quyết tranh chấp ngoài tòa án' },
  ] },
{ so: 7, tc: 10, trongTam: 'Tốt nghiệp',
  loiKhuyen: 'Chọn 1 trong 2 hình thức, mỗi hình thức 10 tín chỉ. Muốn đi làm ngay thì chọn thực tập và hai môn thay thế. Muốn học thạc sĩ, giảng dạy hoặc nghiên cứu thì chọn khóa luận. Điều kiện điểm để làm khóa luận cần hỏi khoa.',
  viecTen: 'Lịch 15 tuần nếu làm khóa luận',
  viec: ['Tuần 1 và 2: chốt câu hỏi nghiên cứu, đề cương.', 'Tuần 3 đến 6: viết phần lý luận và quy định hiện hành.', 'Tuần 7 đến 10: phân tích bản án, chỉ ra vướng mắc.', 'Tuần 11 đến 13: viết kiến nghị, sửa theo góp ý.', 'Tuần 14 và 15: kiểm tra trích dẫn và đạo văn, tập bảo vệ.'],
  mon: [
  { ten: 'Khóa luận tốt nghiệp', tc: 10, nhom: 'Hình thức 1: Khóa luận tốt nghiệp', nam: 'Hợp với người viết tốt, có đề tài từ học kỳ 5. Tránh đề tài quá rộng.', gt: 'Chuẩn bị đề cương và 20 tài liệu tham khảo trước khi vào kỳ' },
  { ten: 'Thực tập cuối khóa', tc: 4, nhom: 'Hình thức 2: Thực tập và môn thay thế', nam: 'Hợp với người muốn có kinh nghiệm và quan hệ nghề. Hỏi trước nơi thực tập sẽ giao việc gì.', gt: 'Có nơi thực tập xác nhận trước khi vào kỳ' },
  { ten: 'Kỹ năng thương lượng và đàm phán', tc: 3, nhom: 'Hình thức 2: Thực tập và môn thay thế', nam: 'Chuẩn bị phương án, tách con người khỏi vấn đề, tìm lợi ích chung.', gt: 'Getting to Yes (Roger Fisher, William Ury) *' },
  { ten: 'Kỹ năng giải quyết tranh chấp bằng trọng tài', tc: 3, nhom: 'Hình thức 2: Thực tập và môn thay thế', nam: 'Thỏa thuận trọng tài, tố tụng trọng tài, công nhận và thi hành phán quyết.', vb: 'Luật Trọng tài thương mại 2010 ([đang lấy ý kiến sửa đổi](https://thuvienphapluat.vn/hoi-dap-phap-luat/du-thao-luat-sua-doi-luat-trong-tai-thuong-mai-nam-2026-co-noi-dung-gi-138105849.html)); Công ước New York 1958' },
  ] },
];

/* môn, bản cũ, bản mới, ngày hiệu lực (năm-tháng-ngày) */
const LUAT_MOI = [
['Luật tài chính', 'Luật Ngân sách nhà nước 2025', 'Luật 59/2026/QH16', '2027-01-01'],
['Luật hình sự, Tội phạm học', 'Bộ luật Hình sự 2015 (sửa đổi)', 'Bộ luật 36/2026/QH16', '2027-03-01'],
['Luật tố tụng hình sự', 'Bộ luật Tố tụng hình sự 2015 (sửa đổi)', 'Bộ luật 50/2026/QH16', '2027-03-01'],
['Lý luận về nhà nước và pháp luật, Kỹ thuật xây dựng văn bản', 'Luật Ban hành văn bản quy phạm pháp luật 2025', 'Luật 32/2026/QH16', '2027-03-01'],
['Trách nhiệm bồi thường của nhà nước', 'Luật Trách nhiệm bồi thường của Nhà nước 2017', 'Luật 15/2026/QH16', '2027-03-01'],
['Định hướng nghề luật, Kỹ năng tư vấn', 'Luật Luật sư 2006 (sửa đổi)', 'Luật 30/2026/QH16', '2027-03-01'],
['Hôn nhân và gia đình (phần nuôi con nuôi)', 'Luật Nuôi con nuôi 2010', 'Luật 31/2026/QH16', '2027-03-01'],
['Luật lao động, Bình đẳng giới', 'Bộ luật Lao động 2019, Luật Bình đẳng giới 2006', `${L52} (sửa đổi)`, '2027-03-01'],
['An sinh xã hội', 'Luật Bảo hiểm xã hội 2024', `${L53} (sửa đổi)`, '2027-03-01'],
['Môi trường', 'Luật Bảo vệ môi trường 2020', 'Luật 46/2026/QH16 (sửa đổi)', '2027-03-01'],
['Sở hữu trí tuệ', 'Luật Sở hữu trí tuệ 2005 (sửa đổi)', 'Luật 61/2026/QH16 (sửa đổi)', '2027-03-01'],
['Luật đất đai', 'Luật Đất đai 2024', 'Luật 47/2026/QH16', '2027-07-01'],
['Luật thương mại', 'Luật Thương mại 2005', 'Luật 27/2026/QH16 (sửa đổi)', '2027-07-01'],
['Luật hành chính (xử phạt)', 'Luật Xử lý vi phạm hành chính 2012 (sửa đổi)', 'Luật 40/2026/QH16', '2028-01-01'],
];

/* nguồn, dùng để, ghi chú */
const NGUON = [
['[Thư viện Đại học Lạc Hồng](https://lib.lhu.edu.vn)', 'Mượn giáo trình, đọc ProQuest', 'Phòng A201, mượn 7 ngày, gia hạn tối đa 2 lần. Dữ liệu số tại [tainguyen.lhu.edu.vn](https://tainguyen.lhu.edu.vn)'],
['[Cổng văn bản Chính phủ](https://vanban.chinhphu.vn/)', 'Tải luật, nghị định bản chính thức', 'Ưu tiên văn bản hợp nhất của Văn phòng Quốc hội'],
['[Cơ sở dữ liệu quốc gia về pháp luật](https://vbpl.vn/)', 'Kiểm tra tình trạng hiệu lực', 'Trang của Bộ Tư pháp'],
['[Thư viện pháp luật](https://thuvienphapluat.vn/) và [LuatVietnam](https://luatvietnam.vn/)', 'Tìm nhanh, xem lược đồ văn bản', 'Trang tư nhân, một số tính năng thu phí'],
['[Danh sách 90 án lệ](https://thuvienphapluat.vn/banan/tin-tuc/tong-hop-72-an-le-da-duoc-cong-bo-o-viet-nam-6712)', 'Tập phân tích án', 'Đủ các mảng dân sự, đất đai, hình sự, lao động, gia đình'],
['[Công bố bản án của Tòa án](https://congbobanan.toaan.gov.vn/)', 'Đọc bản án thật', 'Trang của Tòa án nhân dân tối cao'],
['[Tạp chí Tòa án](https://tapchitoaan.vn/) và [Tạp chí Luật sư Việt Nam](https://lsvn.vn/)', 'Bài phân tích luật mới, vướng mắc thực tế', 'Đọc miễn phí'],
['[Tạp chí Khoa học pháp lý Việt Nam](https://vjol.info.vn/tckhphaplyVN) và [chuyên san Luật học của ĐHQG Hà Nội](https://vjol.info.vn/vnu-tckh-luathoc/vi)', 'Trích dẫn cho tiểu luận, khóa luận', 'Bài nghiên cứu khoa học'],
['[Thư viện nghe nhìn về luật quốc tế của Liên Hợp Quốc](https://legal.un.org/avl/intro/introduction.html?tab=2)', 'Bài giảng luật quốc tế, luyện nghe tiếng Anh pháp lý', 'Có bản podcast'],
];
