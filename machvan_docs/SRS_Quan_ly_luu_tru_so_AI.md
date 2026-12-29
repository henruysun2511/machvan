# ĐẶC TẢ YÊU CẦU PHẦN MỀM (SRS)
## Hệ thống quản lý dịch vụ số hóa và vòng đời tài liệu lưu trữ ứng dụng AI

**Phiên bản 4.3 — hướng 2: một doanh nghiệp cung cấp dịch vụ số hóa và quản lý tài liệu theo phạm vi được giao.** | Phạm Tuấn Anh | 28/12/2026

**Trạng thái:** Baseline đề xuất sau rà soát 30 QT/BPMN 1.0; 27 phân hệ, 224 FR, 1.574 mục phân rã được giữ mã, 73 điểm kiểm soát CP01–CP73 làm rõ trong các FR hiện hữu, 18 quy trình con SP01–SP18, 74 ca AT, 20 NFR; đồng bộ FDD 3.3 và BPMN 2.0. Giữ hướng một doanh nghiệp; không triển khai multi-tenant. Giữ lịch sử 48 module/582 endpoint công ty và mã đã thay thế, không tái sử dụng. Đây là yêu cầu thiết kế/nghiệm thu nguyên mẫu, không phải chứng nhận tuân thủ hoặc xác nhận runtime.

## 1. Mục tiêu và phạm vi

Doanh nghiệp số hóa tiếp nhận yêu cầu của nhiều khách hàng, khảo sát, báo giá/ký hợp đồng, lập kế hoạch, tiếp nhận tài liệu giấy hoặc dữ liệu điện tử, số hóa, OCR, biên mục, QC, ký và đóng gói theo thẩm quyền, nghiệm thu, hoàn trả và bàn giao. Nếu hợp đồng và pháp luật cho phép, doanh nghiệp cung cấp dịch vụ quản lý, bảo quản, tra cứu, hỗ trợ thu nộp và xét hủy. Một doanh nghiệp vận hành duy nhất, một hệ thống ứng dụng, một mô hình CSDL và kho tệp dùng chung; không cung cấp môi trường SaaS độc lập cho từng khách hàng. Khách hàng là dữ liệu chủ, dự án là phạm vi xử lý. Cổng khách hàng dùng chung chỉ để xem kết quả được công bố, phản hồi và xác nhận.

### 1.1. Các chế độ dịch vụ và giới hạn
- **D1 — Số hóa theo hợp đồng:** giữ giấy tạm thời nếu được giao; hoàn trả bản giấy; bàn giao sản phẩm và chứng cứ; không tự nhập lưu trữ chính thức hoặc hủy tài liệu gốc.
- **D2 — Quản lý/bảo quản theo hợp đồng:** nhận giữ và quản lý bản giấy/số trong phạm vi, thời hạn, mục đích và điều kiện bảo mật được giao; người sở hữu/chủ thể có thẩm quyền vẫn quyết định giá trị, khai thác, thu nộp, hủy.
- **D3 — Hỗ trợ nghiệp vụ lưu trữ chính thức:** lập hồ sơ, gói, luồng duyệt/biên nhận, theo dõi quyết định của chủ thể có thẩm quyền; nếu có căn cứ hợp pháp được thực hiện thay thì ghi loại ủy quyền, phạm vi, người ký, hiệu lực. Không mặc định mọi công ty tư nhân là lưu trữ hiện hành/lịch sử thuộc diện nộp theo luật. Không giả lập quyết định chính thức như đã ban hành.
- Đối tượng: tài liệu giấy và điện tử sẵn có, danh mục số, bảng tính/XML/JSON/API/CSDL được phép. Hồ sơ, tài liệu độc lập, phông, phiên bản biểu diễn và gói chuẩn. Ưu tiên tài liệu giấy hành chính tiếng Việt; bản đồ/bản vẽ có profile riêng; ảnh, phim, âm thanh và nghiệp vụ chuyên ngành khác là mở rộng, không tuyên bố hỗ trợ toàn bộ.
- BI giới hạn số hóa, kho, lưu trữ, dịch vụ và tài chính dự án; không làm ERP đa ngành, SaaS, billing nền tảng, cấp phát CSDL riêng, chuyển không gian tổ chức, cổng lưu trữ lịch sử sản xuất hoàn chỉnh, hoặc tích hợp thật không có đối tác.

### 1.2. Căn cứ và quy ước
- [P1] Thông tư 05/2025/TT-BNV ngày 14/05/2025, hiệu lực 01/07/2025: https://vanban.chinhphu.vn/?docid=213680&pageid=27160 ; toàn văn/phụ lục https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/5/05-bnv.pdf
- [P2] Luật Lưu trữ 33/2024/QH15: https://vbpl.vn/FileData/TW/Lists/vbpq/Attachments/170517/VanBanGoc_33-2024-qh15.pdf
- [P3] Thông tư 06/2025/TT-BNV: https://vbpl.vn/FileData/TW/Lists/vbpq/Attachments/177678/VanBanGoc_06_2025_TT-BNV_656882.pdf
- [P4] Dự thảo sửa đổi 05/06: https://luutru.gov.vn/lay-y-kien-du-thao-thong-tu-sua-doi-bo-sung-mot-so-dieu-cua-thong-tu-so-05-2025-tt-bnv-va-thong-tu-so-06-2025-tt-bnv.htm ; không dùng dự thảo như văn bản có hiệu lực. Rà soát văn bản đang hiệu lực tại ngày triển khai; cấu hình chính sách phiên bản hóa, không đóng đinh thời hạn cho mọi khách hàng.
- PL = tham chiếu quy định áp dụng; TK = thiết kế đề xuất; MR = mở rộng nghiệp vụ. P0 lõi; P1 nối tiếp; P2 nâng cao. Số mục phân rã FDD bao gồm chức năng, thao tác, quy tắc, tích hợp, kỹ thuật và đề xuất; không đồng nghĩa số màn hình.
- [T1] Tai_Lieu_SRS_Nen_Tang_Kho_Du_Lieu_AI_BI_MultiTenant.pdf; [T2] Tai_Lieu_Thiet_Ke_Chi_Tiet_He_Thong_SDD_Data_Platform.pdf; [T3] Tai_Lieu_Thiet_Ke_Kien_Truc_He_Thong_SAD_Data_Platform.pdf. Giữ các năng lực IDP, metadata động, ingest, Data Lake, AI/BI, IAM, audit và xử lý bất đồng bộ; giản lược mô hình hạ tầng tổ chức độc lập. Ba tài liệu là nguồn tham khảo kiến trúc, không phải pháp luật và chưa được sửa trong lần này.

### 1.3. Tác nhân và trách nhiệm

| Tác nhân | Trách nhiệm và giới hạn |
|---|---|
| Quản trị doanh nghiệp/nhân sự | Phòng ban, tài khoản, vai trò, phân công; không mặc nhiên được xem hoặc hủy tài liệu |
| Quản trị kỹ thuật/ATTT | Cấu hình, giám sát, sao lưu, hỗ trợ ngoại lệ có phê duyệt; không đọc nội dung mặc định |
| Kinh doanh | Yêu cầu khách hàng, báo giá, hợp đồng, phạm vi, đầu mối |
| PM | Kế hoạch, lô, phân công, tiến độ, xử lý sai lệch, nghiệm thu nội bộ |
| Thủ kho | Xuất/nhập, kiểm kê, niêm phong, tình trạng, mượn trả theo phạm vi |
| Nhân viên scan/biên mục | Xử lý tài liệu được giao, sửa metadata dự thảo; không tự QC hoặc ký thay |
| QC | Kiểm độc lập, yêu cầu sửa, xác nhận bản đạt |
| Người ký có thẩm quyền | Ký đúng đối tượng, version, chứng thư, căn cứ |
| Cán bộ lưu trữ được giao | Quản lý kho/thu nộp/khai thác, lập hồ sơ xét hủy; hành động pháp lý tùy căn cứ |
| Đại diện khách hàng | Chấp thuận phạm vi, xác nhận giao nhận, nghiệm thu và tài liệu được công bố; không thấy khách hàng khác |
| Người nộp/độc giả | Yêu cầu nộp, mượn, đọc, bản sao và thông tin trong phạm vi cho phép |
| Hội đồng, cơ quan thẩm định, người quyết định | Các chủ thể pháp lý riêng; có thể ngoài hệ thống, hồ sơ chứng cứ nhập có kiểm tra |
| Cơ quan lưu trữ lịch sử | Tiếp nhận/quyết định bên ngoài; tích hợp hoặc mô phỏng riêng nếu có |
| Kế toán | Chi phí, công nợ, khoản thu, đối soát; không thấy nội dung tài liệu mặc định |
| Data steward, AI engineer, BI analyst | Nguồn, schema, model, dữ liệu, KPI đúng quyền; không tự duyệt nghiệp vụ |
| Worker/API tích hợp | Tài khoản dịch vụ tối thiểu quyền, kèm project, job, version, hạn và correlation ID |

## 2. Đặc tả chi tiết 27 phân hệ


### 2.1. Quản lý phông, hồ sơ, tài liệu (M01)

**Ưu tiên:** P0 | **Truy vết:** PL Điều 4, PL I–II; TK quản trị danh mục

**Tác nhân:** Cán bộ lưu trữ, quản trị danh mục, người nộp.

**Tiền điều kiện:** Danh mục đơn vị, dữ liệu chủ và tệp gốc; có quyền trên phông.

**Đầu ra:** Dữ liệu chủ đã xác minh, định danh, liên kết tệp và vị trí giấy.

**Yêu cầu chức năng**

- **FR-01-01:** Hệ thống phải tạo, sửa có phiên bản phông; trạng thái mở/đóng, lịch sử đơn vị hình thành.
- **FR-01-02:** Hệ thống phải quản lý hồ sơ: tiêu đề, thời gian, thời hạn, mức độ tiếp cận, số tờ/trang, nguồn và từ khóa.
- **FR-01-03:** Hệ thống phải quản lý tài liệu theo hồ sơ hoặc độc lập khi phù hợp Điều 17; mã, loại, ngày/số ký hiệu, đơn vị, trích yếu, ngôn ngữ và trường dữ liệu tương ứng. Điểm kiểm soát v4.3: [CP06, QT03, FR-01-03.03] Đăng ký hồ sơ giấy chưa số hóa có vị trí và danh mục nhưng không bắt buộc có tệp số; tài liệu độc lập kiểm đúng trường hợp áp dụng.
- **FR-01-04:** Hệ thống phải quản lý nhiều biểu diễn/tệp của một đối tượng; lưu liên kết bản giấy, bản scan, bản sử dụng và nguồn gốc.
- **FR-01-05:** Hệ thống phải kiểm tra tính đầy đủ, định dạng, uniqueness trong phạm vi định danh và liên kết hồ sơ–tài liệu. Yêu cầu cập nhật: Yêu cầu đính chính nội dung/metadata đã công bố, phân loại ảnh hưởng chữ ký/gói, trình duyệt; phát revision và giữ bản cũ. Điểm kiểm soát v4.3: [CP07, QT03, FR-01-05.05] SP05: tạo đề nghị đính chính có ảnh hưởng, đối chiếu bản công bố, phê duyệt revision, gọi QC/ký lại và phát sự kiện index sau duyệt.
- **FR-01-06:** Hệ thống phải nhập/xuất danh mục có phân quyền, xem lịch sử, lọc theo phông/hồ sơ/loại/mức tiếp cận.
- **FR-01-07:** P0: Quản lý mục lục thuộc phông, danh mục loại hồ sơ và trạng thái sử dụng, kiểm tham chiếu trước ngừng sử dụng. Loại tài liệu dùng FR-25-03, không tạo danh mục thứ hai.
- **FR-01-08:** P0: Tổ chức hồ sơ xử lý theo cây thư mục độc lập với cấu trúc phông/mục lục chính thức; gán và điều chuyển trong phạm vi dự án đã duyệt.
- **FR-01-09:** P0: Xử lý xóa mềm và phục hồi hồ sơ/tệp nháp chưa chính thức và không có ràng buộc; dọn vật lý qua M26 sau kiểm hold, không áp dụng cho hủy lưu trữ M11. Yêu cầu cập nhật: Yêu cầu xóa mềm một hoặc nhiều hồ sơ nháp có lý do, chỉ khi không có tài liệu/ràng buộc, không có hold và đủ quyền. Dọn nháp đủ điều kiện theo lớp dữ liệu và căn cứ M26, kiểm hold/tham chiếu; không áp dụng xóa mềm với lưu trữ chính thức. Điểm kiểm soát v4.3: [CP08, QT03, FR-01-09.05] Phục hồi nháp thành revision, kiểm quyền và tham chiếu; dọn nháp bằng SP17 không hủy tài liệu chính thức.

**UC-01 – Luồng chính:** Cán bộ chọn phông → tạo hồ sơ hoặc tài liệu độc lập hợp lệ → nhập thông tin → gắn tệp/vị trí → kiểm tra → lưu và ghi lịch sử.

**EX-01 – Luồng ngoại lệ:** Mã trùng: từ chối và chỉ rõ trường; tệp lỗi: giữ nháp; phông không nhận thêm dữ liệu: yêu cầu thẩm quyền phù hợp.

**BR-01 – Quy tắc nghiệp vụ:** Không xóa trực tiếp đối tượng đã lưu chính thức; phân biệt định danh nội bộ và mã lưu trữ; không ép mọi tài liệu phải có hồ sơ; số tờ không đồng nhất với số trang.

**AC-01 – Tiêu chí nghiệm thu:** Tạo tài liệu trùng mã trong cùng phạm vi bị chặn; tài liệu độc lập hợp lệ được lưu; tài khoản khách hàng/dự án khác không đọc được đối tượng nếu không có grant/giao dịch hợp lệ; sửa metadata tạo phiên bản và không sửa nguyên bản.

### 2.2. Kế hoạch và phân công số hóa (M02)

**Ưu tiên:** P0 | **Truy vết:** PL Điều 5–7, 9; TK theo dõi tiến độ

**Tác nhân:** PM, lãnh đạo, thủ kho, nhân viên.

**Tiền điều kiện:** Danh mục ứng viên số hóa, nguồn lực, điều kiện an toàn.

**Đầu ra:** Kế hoạch đã duyệt, lô công việc, lịch sử phân công.

**Yêu cầu chức năng**

- **FR-02-01:** Hệ thống phải lập kế hoạch mục tiêu, phạm vi, khối lượng, thời hạn, dự kiến thiết bị/nhân sự. Điểm kiểm soát v4.3: [CP09, QT04, FR-02-01.02] Lựa chọn tài liệu đúng thẩm quyền, khảo sát metadata hiện có, lập phương án duy trì khai thác khi tài liệu rời kho; trình phê duyệt kế hoạch.
- **FR-02-02:** Hệ thống phải đính kèm khảo sát tình trạng và hồ sơ phê duyệt quy trình xuất/hoàn trả; kiểm tra điều kiện an toàn.
- **FR-02-03:** Hệ thống phải trình duyệt, từ chối, điều chỉnh, phê duyệt lại kế hoạch theo phiên bản.
- **FR-02-04:** Hệ thống phải chia lô theo danh mục và phân công scan, biên mục, QC; theo dõi hạn nhiệm vụ.
- **FR-02-05:** Hệ thống phải tính tiến độ từ đơn vị công việc thực tế, thống kê số đạt/sửa lại/chưa xử lý; cảnh báo trễ. Hiển thị thống kê vận hành cá nhân/nhóm theo ngày, trạng thái hồ sơ, số lượng QC và tiến độ dự án từ OLTP; M27 sở hữu phân tích Data Mart nâng cao.
- **FR-02-06:** Hệ thống phải tạm dừng, tiếp tục, điều chuyển nhiệm vụ và ghi nguyên nhân; không làm mất lịch sử.
- **FR-02-07:** P0: Quản lý khổ giấy và khối lượng dự kiến theo kế hoạch, phân biệt tờ với trang, đối chiếu khối lượng thực tế theo từng loại. Yêu cầu cập nhật: Tổng hợp kế hoạch sản lượng và năng lực theo đợt; dự toán tiền do M19 quản lý.
- **FR-02-08:** P0: Tổ chức nhóm sản xuất theo dự án, phân vai nhập liệu/QC và trưởng nhóm; phân công theo thư mục, tải công việc, bản nháp; thu hồi có kiểm trạng thái và đồng bộ QC. M02 sở hữu membership dự án và nhóm; M22 danh tính, M23 grant, M12 thực thi. Điểm kiểm soát v4.3: [CP10, QT04, FR-02-08.08] SP02: dừng/đổi nhiệm vụ, chuyển giao phần dở dang, thu quyền cũ, kiểm không trùng lô trước phân công mới; theo dõi SLA.

**UC-02 – Luồng chính:** PM khảo sát → chọn tài liệu → lập kế hoạch → lãnh đạo duyệt → tạo lô → giao người → theo dõi thực hiện → kết thúc sau đối chiếu.

**EX-02 – Luồng ngoại lệ:** Không đủ thiết bị, có tài liệu xuống cấp hoặc nhân sự vắng: điều chỉnh phạm vi/nguồn lực; kế hoạch bị từ chối quay lại nháp.

**BR-02 – Quy tắc nghiệp vụ:** Chỉ kế hoạch đã duyệt mới xuất kho; một đơn vị công việc không cấp đồng thời cho hai lô đang xử lý; QC độc lập với người thực hiện là kiểm soát thiết kế.

**AC-02 – Tiêu chí nghiệm thu:** Kế hoạch chưa duyệt không xuất kho; thay đổi danh mục đã duyệt yêu cầu phê duyệt lại; tiến độ không thể vượt 100% do rework; bàn giao nhiệm vụ lưu đủ lịch sử.

### 2.3. Xuất – nhập kho phục vụ số hóa (M03)

**Ưu tiên:** P0 | **Truy vết:** PL Điều 7, 9

**Tác nhân:** Thủ kho, PM, bên giao/nhận.

**Tiền điều kiện:** Kế hoạch duyệt, tài liệu có vị trí và khả dụng.

**Đầu ra:** Phiếu giao nhận, hoàn trả, biên bản chênh lệch.

**Yêu cầu chức năng**

- **FR-03-01:** Hệ thống phải tạo phiếu xuất theo lô và khóa khả dụng bản vật lý khi bàn giao. Điểm kiểm soát v4.3: [CP11, QT05, FR-03-01.10] Phân biệt nhận từ khách hàng và xuất kho nội bộ; ghi chủ sở hữu, người quản lý, vị trí gốc, vị trí tạm và người giữ thực tế.
- **FR-03-02:** Hệ thống phải kiểm đếm hộp/hồ sơ/tờ; ghi tình trạng, ảnh minh chứng khi thích hợp và người giao nhận.
- **FR-03-03:** Hệ thống phải ghi nhận vận chuyển, điểm tiếp nhận, xác nhận thực nhận; duy trì thứ tự hồ sơ.
- **FR-03-04:** Hệ thống phải ghi trạng thái chuẩn bị/vệ sinh/xử lý vật lý; chặn scan khi chưa đủ điều kiện.
- **FR-03-05:** Hệ thống phải lập phiếu hoàn trả sau số hóa, đối chiếu với lúc xuất và cập nhật vị trí. Yêu cầu cập nhật: Kiểm ảnh ngay lúc scan, đối chiếu và kiểm liên kết metadata; hoàn trả gốc về kho trước QC sản phẩm cuối theo Điều 9 TT05 khi áp dụng; lưu manifest, ảnh/checklist; quét lại sau trả mở lượt xuất mới. Điểm kiểm soát v4.3: [CP24, QT10, FR-03-05.09] Trả về kho bảo quản sau số hóa, kiểm tình trạng, biên bản, xếp đúng giá; hoàn trả khách theo hợp đồng là lượt giao riêng; không giải phóng khi chưa thực nhận.
- **FR-03-06:** Hệ thống phải lập biên bản thiếu/thừa/hư hỏng; theo dõi xử lý và đóng phiếu khi giải quyết. Yêu cầu cập nhật: Cách ly tài liệu thiếu, thừa, nhầm, mất hoặc hỏng khi vận chuyển/thực nhận; khóa khả dụng và thông báo đầu mối. Ghi kết luận trách nhiệm, biên bản xử lý và bồi thường nếu hợp đồng quy định; chỉ đóng khi có xác nhận phù hợp. Điểm kiểm soát v4.3: [CP12, QT05, FR-03-06.07] SP03: nhận từng phần, ghi thiếu/thừa/nhầm/hỏng, cách ly, lập biên bản và xử lý có xác nhận; không mở khả dụng phần chưa giải quyết.

**UC-03 – Luồng chính:** Yêu cầu xuất → thủ kho đối chiếu → ký nhận → bộ phận số hóa tiếp nhận → xử lý → giao trả → kiểm đếm → nhập lại kho.

**EX-03 – Luồng ngoại lệ:** Không tìm thấy, đang mượn, nhận thiếu, giấy hư hỏng: tạm giữ trạng thái phù hợp, ghi chênh lệch, không xác nhận sạch.

**BR-03 – Quy tắc nghiệp vụ:** Giao/nhận là hai xác nhận; trạng thái bản giấy độc lập với QC bản số; thao tác lặp không tạo xuất trùng.

**AC-03 – Tiêu chí nghiệm thu:** Hai yêu cầu đồng thời chỉ một được bàn giao cùng bản; trả thiếu tờ sinh biên bản và không tự đóng; lần hoàn trả không thay đổi trạng thái ký số.

### 2.4. OCR, phân loại, trích xuất metadata (M04)

**Ưu tiên:** P0 | **Truy vết:** PL Điều 4, 8–9; TK AI

**Tác nhân:** Nhân viên scan/biên mục, AI worker.

**Tiền điều kiện:** Lô hợp lệ, ảnh scan và danh mục nguồn.

**Đầu ra:** Ảnh gốc, PDF/A dự thảo, OCR và metadata chờ xác minh.

**Yêu cầu chức năng**

- **FR-04-01:** Hệ thống phải upload theo trang/lô, xác thực loại tệp, mã độc, kích thước và checksum; giữ nguyên ảnh nguồn.
- **FR-04-02:** Hệ thống phải chọn profile theo loại tài liệu; chuẩn hóa hướng/ảnh trên bản dẫn xuất, không tạo nội dung mới. Điểm kiểm soát v4.3: [CP19, QT08, FR-04-02.04] SP04: ngay sau quét/chụp đối chiếu gốc, đủ trang, đúng thứ tự, độ rõ; sửa thông số và quét lại trước hoàn trả; kết nối metadata và kiểm kết nối.
- **FR-04-03:** Hệ thống phải chạy OCR bất đồng bộ; lưu văn bản, tọa độ, độ tin cậy và phiên bản mô hình. M04 sử dụng orchestration chung FR-24-10 cho job OCR; retry, cancel, idempotency không triển khai độc lập.
- **FR-04-04:** Hệ thống phải gợi ý phân tách trang, phân loại và ghép tài liệu; cho phép người dùng sửa thứ tự.
- **FR-04-05:** Hệ thống phải trích xuất trường theo loại tài liệu, chỉ ra nguồn trang/vùng và đánh dấu không xác định; màn hình đối chiếu sửa từng trường.
- **FR-04-06:** Hệ thống phải tạo PDF/A hai lớp, tên theo Điều 8, kết nối dữ liệu chủ; retry từng trang/lô có khóa idempotency. Gọi naming rule đã duyệt FR-25-15, không cấu hình bộ quy tắc thứ hai. Điểm kiểm soát v4.3: [CP21, QT08, FR-04-06.01] Tên theo mã hồ sơ chấm số thứ tự tài liệu; nếu số hóa cả hồ sơ một tệp, tên là mã hồ sơ; tỷ lệ 100%, profile giấy PDF/A hai lớp; lưu metadata và hash.
- **FR-04-07:** Hệ thống phải hỗ trợ layout analysis, template vùng cố định khi phù hợp, OCR học sâu với bố cục/bảng khác nhau và parser text khi có sẵn theo FR-24-09; giữ thứ tự/trang/vùng và chứng cứ; loại chưa biết hoặc confidence thấp đưa human review theo M25. Yêu cầu cập nhật: Chuyển trường hợp không nhận diện được hoặc tin cậy thấp sang một hàng chờ xác minh M25 (FR-25-09), ghi lý do và phiên bản.
- **FR-04-08:** P1: Hệ thống phải đánh giá model nâng cao bằng tập mẫu hợp pháp, đo CER/WER/F1/latency/chi phí, cấu hình routing theo loại tài liệu và phạm vi được phép. Đăng ký, kích hoạt, rollback và ghim phiên bản tối thiểu dùng FR-04-12 GĐ1; benchmark dùng chung FR-25-11.
- **FR-04-09:** P0: Quản lý ảnh/trang quét nháp trong phiên theo lô, sắp xếp/ghép PDF nháp trước khi xác nhận vào M24; dữ liệu RAW chỉ ghi sau kiểm đầu vào; không sửa nguồn đã tiếp nhận. Yêu cầu cập nhật: Hủy phiên nháp chưa tiếp nhận theo policy bản tạm M26, kiểm quyền, tham chiếu và hold; không xóa tài liệu chính thức.
- **FR-04-10:** P0: Hiển thị trạng thái job theo hồ sơ, số file xong/tổng, lỗi, thời gian dự kiến nếu đo được; cho phép chọn profile/luồng đã duyệt, tạm dừng nhận việc mới, tiếp tục, hủy và xử lý lại job đúng quyền. Sử dụng engine M24, không tạo hàng đợi thứ hai. Giao diện OCR gọi cùng lệnh job của FR-04-03 và hàng đợi FR-24-10.
- **FR-04-11:** P1: Quản trị danh sách provider/model được phép, tham chiếu bí mật M12, kiểm thử kết nối và OCR mẫu được phép không ghi vào hồ sơ; model version tối thiểu FR-04-12, benchmark FR-04-08.
- **FR-04-12:** Hệ thống phải quản lý phiên bản model OCR, prompt, schema, cấu hình, confidence và rollback cơ bản từ GĐ1; benchmark và routing nâng cao ở FR-04-08 GĐ3. Yêu cầu cập nhật: Đăng ký model, version, cấu hình và hash. Trình duyệt và kích hoạt model. Khôi phục model được duyệt. Ghim version model, prompt và schema cho tác vụ. Ghi confidence, provenance và phiên bản AI bất biến tại từng kết quả; chỉ dùng phiên bản đã duyệt.

**UC-04 – Luồng chính:** M24 tiếp nhận/kiểm và định tuyến → worker xử lý ảnh/OCR hoặc parser phù hợp → phân loại → chọn schema/profile M25 → gợi ý trích xuất → nhân viên đối chiếu → tạo bản dẫn xuất số hóa nếu phù hợp → chuyển QC/M26.

**EX-04 – Luồng ngoại lệ:** OCR thấp/timeout, sai trang, PDF lỗi: giữ bản nguồn, ghi lỗi, phân công sửa/quét lại; không bịa giá trị.

**BR-04 – Quy tắc nghiệp vụ:** AI chỉ đề xuất; độ tin cậy OCR không phải mức độ tin cậy pháp lý; không xóa trang trắng/trùng chỉ bằng suy đoán; profile tài liệu giấy kiểm theo Điều 8.

**AC-04 – Tiêu chí nghiệm thu:** Tệp độc bị cách ly; trang sai hướng cảnh báo; trường không đọc được hiển thị chưa xác định; hai bố cục khác nhau được phân loại/trích xuất theo mẫu đúng; chạy lại không sinh tài liệu trùng; kiểm định PDF/A và lớp text trên mẫu. P1 so sánh/rollback model version và chứng minh job pin phiên bản.

### 2.5. Kiểm soát chất lượng và xử lý lỗi (M05)

**Ưu tiên:** P0 | **Truy vết:** PL Điều 8–9; TK kiểm soát độc lập

**Tác nhân:** QC, nhân viên xử lý, PM.

**Tiền điều kiện:** Bản dự thảo và nguồn đối chiếu.

**Đầu ra:** Kết quả từng trang/tài liệu, phiếu sửa lỗi, bản đạt.

**Yêu cầu chức năng**

- **FR-05-01:** Hệ thống phải kiểm tra tự động PDF/A, độ sâu màu, DPI hiệu dụng, cấu trúc, tên tệp, định danh và liên kết metadata. Yêu cầu cập nhật: Kiểm điều kiện ký dự kiến, profile và vị trí hiển thị trước ký; kiểm chữ ký thực tế sau ký ở FR-06-03. Điểm kiểm soát v4.3: [CP23, QT09, FR-05-01.07] Kiểm ảnh tại chỗ thuộc M04; QC cuối sau hoàn trả gốc về kho theo Điều 9 khi áp dụng; kiểm PDF/A, báo cáo và hướng dẫn QC đã phổ biến.
- **FR-05-02:** Hệ thống phải gợi ý ảnh mờ, thiếu sáng, xoay/cắt, nghi trùng; hỗ trợ đối chiếu bản nguồn với bản số.
- **FR-05-03:** Hệ thống phải kiểm tra đầy đủ và thứ tự tờ/trang theo danh mục/bản giấy; kiểm tra biên mục.
- **FR-05-04:** Hệ thống phải lập lỗi theo trang/trường/mức độ, giao sửa, ghi nguyên nhân và phiên bản.
- **FR-05-05:** Hệ thống phải kiểm tra lại sau sửa; chỉ xác nhận đạt khi mọi lỗi ngăn chặn đã đóng.
- **FR-05-06:** Hệ thống phải lập báo cáo theo hồ sơ/lô, tỷ lệ lỗi lần đầu, rework và kết quả cuối; ghi người duyệt.
- **FR-05-07:** P0: Quản lý vấn đề do nhân viên phát hiện ngoài lỗi QC thường lệ, QC xác minh, xử lý hoặc chuyển quản lý dự án; kết luận liên kết phiếu lỗi M05 nếu ảnh hưởng chất lượng. Điểm kiểm soát v4.3: [CP22, QT09, FR-05-07.05] SP04: tách ticket ảnh, biên mục, liên kết; gắn version, người sửa, hạn và kết quả; gửi QC lại, không tự duyệt; rescan sau trả gọi QT05.

**UC-05 – Luồng chính:** QC nhận hàng đợi → kiểm tự động/thủ công → đạt hoặc tạo lỗi → nhân viên sửa → QC kiểm lại → khóa bản đạt để ký.

**EX-05 – Luồng ngoại lệ:** Nguồn không đủ để so sánh: yêu cầu bổ sung; phát hiện lỗi sau duyệt: mở quy trình xử lý phiên bản, không sửa đè tệp đã ký.

**BR-05 – Quy tắc nghiệp vụ:** DPI tối thiểu 200 tài liệu hành chính, 300 bản đồ/bản vẽ, màu tối thiểu 24 bit với tài liệu giấy; không nâng DPI giả để vượt QC; kiểm PDF/A bằng validator và kiểm hình thức/chữ ký theo profile.

**AC-05 – Tiêu chí nghiệm thu:** Mẫu hành chính 150 DPI bị chặn; sai metadata tạo ticket; lỗi mở không cho ký; sửa tệp sau QC làm mất hiệu lực kết quả QC của phiên bản mới.

### 2.6. Ký số và đóng gói AIP (M06)

**Ưu tiên:** P0 | **Truy vết:** PL Điều 3–4, 8–9, 28; PL I–II

**Tác nhân:** Cán bộ lưu trữ, chủ thể ký số, dịch vụ ký, worker.

**Tiền điều kiện:** Bản QC đạt hoặc dữ liệu thu nộp hợp lệ; phân luồng theo nguồn.

**Đầu ra:** Tệp ký/xác minh, AIP_hoso/AIP_tailieu và báo cáo validator.

**Yêu cầu chức năng**

- **FR-06-01:** Hệ thống phải tạo yêu cầu ký gắn phiên bản/checksum, thẩm quyền; hiển thị nội dung trước ký. Kiểm thẩm quyền khi tạo yêu cầu và kiểm lại tại FR-06-02 qua một policy.
- **FR-06-02:** Hệ thống phải gọi adapter ký số hoặc thử nghiệm; kiểm tra chữ ký, chứng thư/trạng thái theo giải pháp áp dụng, ghi thời gian/kết quả. Thực thi ký gọi cùng adapter/session FR-06-07, không tạo dịch vụ ký thứ hai. Yêu cầu cập nhật: Xác minh chữ ký số, chứng thư và căn cứ thẩm quyền, trạng thái thu hồi/thời điểm theo giải pháp được phép; ký thử ghi rõ không có giá trị pháp lý.
- **FR-06-03:** Hệ thống phải đối với số hóa giấy áp dụng đúng thể thức hiển thị chữ ký ở trang đầu; kiểm PDF/A sau ký. Yêu cầu cập nhật: Đối chiếu phiên bản nội dung được ký, kiểm ByteRange/CMS và thay đổi incremental hợp lệ với PDF; lưu riêng checksum trước/sau, không yêu cầu hai hash bằng nhau. Điểm kiểm soát v4.3: [CP26, QT11, FR-06-03.06] TT05 Điều 8: hiển thị tên chủ thể có thẩm quyền và thời gian ISO 8601 múi giờ Việt Nam, Times New Roman 10 chữ đứng màu đen, không ảnh dấu; trang đầu góc trên phải đối với giấy; kiểm PDF/A sau ký.
- **FR-06-04:** Hệ thống phải sinh cấu trúc AIP theo từng loại; METS, metadata mô tả/bảo quản (EAD/PREMIS theo profile), schema, biểu diễn và tệp; ghi định danh.
- **FR-06-05:** Hệ thống phải kiểm tra XML/XSD, cardinality, đường dẫn, checksum, liên kết; nén và lưu manifest, báo cáo lỗi. Yêu cầu cập nhật: Kiểm fixture AIP hợp lệ và lỗi theo phụ lục I–II; thử thiếu thành phần, sai đường dẫn, hash, metadata và liên kết XML/XSD. Điểm kiểm soát v4.3: [CP27, QT12, FR-06-05.08] Kiểm riêng AIP_hoso/AIP_tailieu theo Phụ lục I–II, thành phần XML/XSD, định danh, cardinality, metadata, liên kết, file/hash; fixture sai/đúng; tạo revision gói lỗi, không đổi gói ký.
- **FR-06-06:** Hệ thống phải đóng gói lại khi hợp lệ theo phiên bản; xác minh nội dung trước/sau; không sửa trực tiếp gói đã lưu. Cho tra cứu điều kiện tải AIP, tải ZIP nguyên bản theo quyền và retry gói lỗi qua phiên bản mới khi hợp lệ. Yêu cầu cập nhật: GĐ1 AIP đạt kiểm nằm staging chờ thu nộp hoặc giao dịch vụ; nghiệm thu không là quyết định nhập lưu trữ.
- **FR-06-07:** P0: Adapter ký thử hoặc dịch vụ ký có thẩm quyền: phiên một tệp/hàng loạt gắn phiên bản, checksum, người ký, thời hạn; trả về PDF/CMS tùy adapter; xác minh trước công bố; tích hợp nhà cung cấp thật là điều kiện ngoài demo. Yêu cầu cập nhật: Sau callback kiểm idempotency, liên kết yêu cầu/version và hash trước ký, xác minh chữ ký trên kết quả; ghi hash tệp đã ký riêng. Điểm kiểm soát v4.3: [CP25, QT11, FR-06-07.05] Ký một/hàng loạt gắn version, người ký đúng thẩm quyền quản lý gốc, hash trước/sau riêng; nhận callback từng item, hủy/hết hạn phiên; chỉ công bố phần xác minh đạt.

**UC-06 – Luồng chính:** Bản đạt → duyệt ký → ký/xác minh → tạo metadata/gói → kiểm gói → nhập kho/bàn giao.

**EX-06 – Luồng ngoại lệ:** Chứng thư hết hạn, chữ ký sai, XML thiếu, checksum lệch: dừng và xử lý lại từ bước thích hợp; không đánh dấu hoàn tất.

**BR-06 – Quy tắc nghiệp vụ:** Chữ ký ảnh không phải ký số; không tái ký tài liệu điện tử gốc tùy tiện; chứng thư thử nghiệm phải gắn nhãn; không lưu khóa riêng ở backend.

**AC-06 – Tiêu chí nghiệm thu:** Sửa một byte sau ký bị phát hiện; gói thiếu XML bắt buộc bị từ chối; AIP đúng schema và tệp tham chiếu được kiểm; thử nghiệm ký không quảng cáo giá trị pháp lý.

**Giới hạn thẩm quyền/phạm vi:** Chỉ ký số bằng chứng thư/người ký hợp lệ theo chủ thể có thẩm quyền; demo dùng chữ ký thử nghiệm, không xác nhận giá trị pháp lý.

### 2.7. Thu nộp vào lưu trữ hiện hành (M07)

**Ưu tiên:** P0 | **Truy vết:** PL Điều 17–19

**Tác nhân:** Phòng ban, cán bộ lưu trữ, người có quyền.

**Tiền điều kiện:** Hồ sơ/tài liệu kết thúc công việc, danh mục và quyền nộp.

**Đầu ra:** Kết quả đồng ý/trả lại từng mục, tài liệu nhập kho, quyền theo chính sách.

**Yêu cầu chức năng**

- **FR-07-01:** Hệ thống phải tạo yêu cầu thu nộp, khai báo ngày kết thúc, thành phần, metadata, tài liệu nguồn.
- **FR-07-02:** Hệ thống phải kiểm tra điều kiện nộp theo hồ sơ hoặc tài liệu độc lập; dùng cấu trúc phù hợp cùng/khác hệ thống. Yêu cầu cập nhật: Chọn nhánh thu nộp hồ sơ hoặc tài liệu độc lập theo tình trạng lập/quản lý hồ sơ của bên nộp, ghi căn cứ. Kiểm đồng thời hai điều kiện Điều 17 TT05: cơ quan, tổ chức chưa lập/quản lý hồ sơ số trong quá trình giải quyết công việc và hệ thống có tìm kiếm thông minh liên kết tài liệu rời theo chủ đề/quá trình/yêu cầu. Chặn thu nộp tài liệu độc lập nếu thiếu một điều kiện áp dụng; lưu minh chứng kiểm tra và sử dụng M10 GĐ2. Điểm kiểm soát v4.3: [CP33, QT15, FR-07-02.06] Kiểm hai điều kiện đồng thời Điều 17 TT05 cho tài liệu rời; chọn AIP cùng hệ thống/SIP khác hệ thống và kênh trực tiếp/trực tuyến đúng điều kiện an toàn Điều 18.
- **FR-07-03:** Hệ thống phải nhắc hạn theo chính sách pháp lý phiên bản hóa; ghi thời gian nộp/xác nhận. Yêu cầu cập nhật: Gia hạn thu nộp có căn cứ, ghi thời hạn và người phê duyệt; không tự kéo dài khi chưa được phép.
- **FR-07-04:** Hệ thống phải cán bộ kiểm tra thành phần, nội dung, thời hạn, metadata, tệp; ghi hiệu chỉnh và kết quả từng mục. Cấu hình trường hiển thị trên form kiểm/nộp lưu từ schema M25 và thứ tự; đối tượng chính thức chỉ đính chính theo workflow có căn cứ, không thay hoặc xóa file bằng API CRUD. Ghi kết quả kiểm và chuyển nhánh từ chối/bổ sung FR-07-05, không tạo receipt chính thức.
- **FR-07-05:** Hệ thống phải trả lại có lý do/yêu cầu hoàn thiện; người nộp bổ sung, nộp lại không mất phiên bản trước. Yêu cầu cập nhật: Thu hồi giao dịch chưa có quyết định hoặc bổ sung từng mục theo đúng phiên bản; lưu lịch sử và receipt kỹ thuật riêng. Điểm kiểm soát v4.3: [CP35, QT15, FR-07-05.05] SP09: trả từng mục có lý do, hoàn thiện đúng revision, nộp lại; thu hồi giao dịch chưa quyết định khi hợp lệ; lưu biên nhận kỹ thuật và quyết định riêng.
- **FR-07-06:** Chỉ người có thẩm quyền tại chủ thể lưu trữ hiện hành được xác nhận nhập kho, cấp quyền sử dụng thường xuyên; doanh nghiệp ghi nhận quyết định/biên nhận hoặc thao tác trong phạm vi được giao hợp pháp. Receipt kỹ thuật, biên nhận chính thức và quyết định nhập lưu trữ là các chứng cứ khác nhau. Điểm kiểm soát v4.3: [CP34, QT15, FR-07-06.06] Nếu đơn vị/cá nhân cần dùng hồ sơ đến hạn vẫn nộp đúng hạn và cấp quyền sử dụng thường xuyên không qua xét duyệt trong 360 ngày tính từ ngày đến hạn nộp theo Điều 19(1)(b); thu hồi theo hạn.

**UC-07 – Luồng chính:** Người nộp lập danh mục → gửi → tiếp nhận → đánh giá → đồng ý nhập kho hoặc trả lại → nộp lại → thông báo.

**EX-07 – Luồng ngoại lệ:** Thiếu trường/tệp, sai cấu trúc, tệp trùng: xử lý với lý do; không tự tạo dữ liệu pháp lý còn thiếu.

**BR-07 – Quy tắc nghiệp vụ:** Bản gốc năm 2025 Điều 19 có mốc nộp 60 ngày từ kết thúc công việc, xác nhận không quá 60 ngày từ nộp, quyền sử dụng thường xuyên 360 ngày từ hạn nộp đối với trường hợp quy định; cấu hình theo phiên bản pháp lý do đang có dự thảo sửa đổi.

**AC-07 – Tiêu chí nghiệm thu:** Hồ sơ thiếu không nhập kho; trả lại đúng mục và nộp lại được; một lần gửi lại mạng không tạo hồ sơ trùng; quyền thường xuyên hết hạn đúng chính sách.

**Giới hạn thẩm quyền/phạm vi:** Doanh nghiệp chỉ chuẩn bị hoặc vận hành theo ủy quyền hợp lệ; nghiệm thu sản phẩm không phải nhập kho chính thức.

### 2.8. Quản lý kho vật lý, mượn trả (M08)

**Ưu tiên:** P0 | **Truy vết:** MR quy chế khai thác giấy; hỗ trợ Điều 9 và 32(5)

**Tác nhân:** Thủ kho, cán bộ lưu trữ, người mượn.

**Tiền điều kiện:** Vị trí kho, bản giấy được phép sử dụng.

**Đầu ra:** Phiếu mượn, trả, gia hạn, kiểm kê, lịch sử vị trí.

**Yêu cầu chức năng**

- **FR-08-01:** Hệ thống phải quản lý kho/khu vực/giá/ngăn/hộp, mã nhận diện, vị trí hiện tại; điều chuyển và kiểm kê. Yêu cầu cập nhật: Lập đợt kiểm kê nhẹ hoặc toàn kho, phân công, ghi số thực tế theo vị trí/danh mục và kết quả. Chỉ giải phóng giữ chỗ khi phiếu chưa xuất hoặc sau thực nhận trả đã kiểm tình trạng; không giải phóng tài liệu đang mượn vì quá hạn. Điểm kiểm soát v4.3: [CP38, QT17, FR-08-01.08] Tách cấu hình vị trí, điều chuyển có phiếu và kiểm kê theo lịch; duyệt điều chỉnh chênh lệch, lưu trước/sau và mở lại sự cố nếu chưa khớp.
- **FR-08-02:** Hệ thống phải tạo yêu cầu mượn/đọc tại chỗ, mục đích, thời hạn và danh mục; kiểm quyền/chính sách. Yêu cầu cập nhật: Giải phóng giữ chỗ chưa xuất khi yêu cầu bị hủy/hết hiệu lực; tài liệu đã xuất giữ trạng thái mượn đến khi thực trả. Phân biệt mượn nội bộ và đọc tại chỗ; giới hạn tại lịch sử theo TT06 Điều 20–22 khi áp dụng, không lấy làm giới hạn chung cho mọi khách hàng. Điểm kiểm soát v4.3: [CP39, QT18, FR-08-02.07] Phân biệt mượn nội bộ, đọc tại phòng đọc và mang ra ngoài chỉ theo căn cứ; cấp thẻ tại lịch sử khi sử dụng trực tiếp từ 5 ngày trở lên (không phải hạn thẻ), thời hạn theo quy chế; kiểm giấy tờ và mục đích.
- **FR-08-03:** Hệ thống phải duyệt/từ chối từng tài liệu; giữ chỗ có hạn, bàn giao ký nhận theo quy chế.
- **FR-08-04:** Hệ thống phải nhắc quá hạn, yêu cầu và phê duyệt gia hạn; từ chối nếu xung đột lịch hoặc quy định. Điểm kiểm soát v4.3: [CP40, QT18, FR-08-04.03] SP10: hủy/không đến nhận chỉ giải phóng giữ chỗ chưa xuất; timer nhắc quá hạn, xét gia hạn và lưu lý do; không mở khả dụng giấy đang giữ.
- **FR-08-05:** Hệ thống phải trả từng phần/toàn bộ, kiểm đếm/tình trạng, xác nhận vị trí; lập biên bản mất/hỏng. Yêu cầu cập nhật: Sau kiểm thực nhận, cập nhật vị trí và chỉ mở khả dụng với bản đủ điều kiện; cách ly bản hỏng/thiếu, mở sự cố. Điểm kiểm soát v4.3: [CP41, QT18, FR-08-05.04] SP10: trả từng mục, kiểm tình trạng, xử lý mất/hỏng/thiếu, lập biên bản, chỉ nhập lại phần thực trả đạt; trả trước lượt tiếp nếu quy chế lịch sử áp dụng.
- **FR-08-06:** Hệ thống phải tra cứu lịch sử mượn và thống kê quá hạn; kiểm kê sai vị trí và xử lý ngoại lệ.
- **FR-08-07:** P0: Theo dõi sức chứa theo đơn vị nhất quán, hộp còn chỗ, hồ sơ giấy chưa có vị trí và ảnh minh họa kho; M08-01 duy nhất giữ vị trí/reservation.

**UC-08 – Luồng chính:** Đăng ký → xét duyệt → giữ chỗ → ký nhận → sử dụng → gia hạn nếu cần → hoàn trả → nhập kho.

**EX-08 – Luồng ngoại lệ:** Tài liệu hạn chế, đang số hóa/mượn, người mượn không đến, mất giấy hoặc trả thiếu: thông báo, giải phóng giữ chỗ hoặc mở sự cố.

**BR-08 – Quy tắc nghiệp vụ:** Không mặc định được mang giấy ra khỏi kho; một bản giấy không bàn giao cho hai người; không đồng nhất quyền đọc số và mượn giấy.

**AC-08 – Tiêu chí nghiệm thu:** Hai giao dịch đồng thời chỉ một bàn giao; từ chối có lý do; trả một phần không đóng toàn phiếu; tài liệu quá hạn được nhắc.

**Giới hạn thẩm quyền/phạm vi:** Kho tạm giữ dự án khác kho lưu trữ chính thức; mượn/đọc theo chính sách của chủ thể có thẩm quyền.

### 2.9. Đọc và cấp bản sao tài liệu (M09)

**Ưu tiên:** P0 | **Truy vết:** PL Điều 32–43

**Tác nhân:** Độc giả, cán bộ, người có thẩm quyền, người ký.

**Tiền điều kiện:** Tài khoản và danh mục có thể khai thác, quy chế phí.

**Đầu ra:** Quyền đọc có hạn hoặc bản sao theo loại, nhật ký.

**Yêu cầu chức năng**

- **FR-09-01:** Hệ thống phải đăng ký/cấp tài khoản, tra cứu theo phông/hồ sơ/tài liệu/chủ đề, nhập mục đích và hồ sơ ưu tiên nếu có. Yêu cầu cập nhật: Cấp thẻ/giấy phép khai thác nếu quy chế áp dụng, ghi hiệu lực và phạm vi. Gia hạn, thu hồi hoặc khóa thẻ khi hết hạn; kiểm lại điều kiện trước cấp quyền. Điểm kiểm soát v4.3: [CP42, QT19, FR-09-01.02] Đăng ký/xác minh tài khoản độc giả, cấp trong 1 ngày làm việc theo Điều 35 TT05 khi áp dụng; thẻ theo quy chế; timer hết hạn và thu hồi phiên.
- **FR-09-02:** Hệ thống phải tạo yêu cầu đọc hoặc cấp bản sao riêng; chọn tài liệu, định dạng số/giấy, loại xác thực và cách nhận.
- **FR-09-03:** Hệ thống phải duyệt từng tài liệu, chuyển cấp thẩm quyền với tiếp cận có điều kiện, thông báo phần đạt/không đạt, phí áp dụng. Hỗ trợ phiếu nhiều hồ sơ, duyệt/từ chối từng mục, quyền đọc/tải/hạn từng mục và ngưỡng mức tiếp cận vai trò theo M12; chỉnh sửa chỉ khi chưa duyệt. Yêu cầu cập nhật: Duyệt toàn phần, từng mục hoặc từ chối; ghi lý do và điều kiện đọc/tải. Điểm kiểm soát v4.3: [CP43, QT19, FR-09-03.07] SP11: duyệt từng mục thường; tài liệu tiếp cận có điều kiện trình đúng chủ thể (hiện hành/lịch sử), trả kết quả từng đợt, lý do và phí.
- **FR-09-04:** Hệ thống phải sau điều kiện thanh toán (nếu áp dụng), tạo bản dành cho người đọc từ tài liệu gốc và quyền đọc có hạn, không cấp endpoint tải bản gốc. Dùng một viewer và session policy, watermark do FR-09-08; không cấp bản gốc. Điểm kiểm soát v4.3: [CP44, QT19, FR-09-04.06] Sau xác nhận phí hoặc miễn, tạo bản đọc dẫn xuất không kiểm yếu tố xác thực gốc, tên đơn vị ở giữa lề dưới từng trang, không tải; hạn đọc tối đa 15 ngày từ duyệt, dọn sau 5 ngày kể từ hết hạn.
- **FR-09-05:** Hệ thống phải tạo bản sao không xác thực/có xác thực/DIP xác thực hoặc giấy theo trường hợp; xác minh chữ ký, giao kết quả đúng phạm vi. Yêu cầu cập nhật: Kiểm đúng phiên bản và nguồn; xác minh chữ ký số riêng đối với bản sao xác thực. Phát hành bản sao thường hoặc bản sao xác thực theo quyết định, DIP chỉ là gói cung cấp và không mặc nhiên xác thực. Điểm kiểm soát v4.3: [CP45, QT20, FR-09-05.09] SP12: phân nhánh bản sao không xác thực, xác thực số ký đúng thẩm quyền, DIP xác thực Điều 42 và bản sao giấy; nhãn BẢN SAO góc trên phải trang đầu TNR 10 màu đen, tên đơn vị giữa lề dưới; không sửa bản đã ký. [CP47, QT20, FR-09-05.04] Bản sao giấy lịch sử: dấu bản sao trang đầu phía trên phải, dấu xác thực phần cuối, giáp lai từ 2 tờ; sổ xác thực, ủy quyền nhận; Điều 25 hạn 2 ngày làm việc từ phiếu sao/xác thực, 7 ngày với tiếp cận có điều kiện; hiện hành theo Điều 18 TT06.
- **FR-09-06:** Hệ thống phải tự thu hồi quyền, dọn bản phục vụ đọc và bản sao có thời hạn theo chính sách; lưu lịch sử giao nhận. Yêu cầu cập nhật: Lập lịch dọn bản đọc/tải hết hạn theo chính sách, kiểm nghĩa vụ lưu giữ; gọi dịch vụ cleanup FR-26-09.
- **FR-09-07:** P1: Cấp danh sách tài liệu và metadata được mở theo phiếu hiệu lực, lưu vị trí đọc và ghi chú cá nhân riêng, không làm thay đổi tài liệu lưu trữ. Yêu cầu cập nhật: Quản lý ghi chú riêng và đoạn trích theo quyền nguồn; kiểm quyền khi xem lại, làm mất hiệu lực nội dung phụ thuộc nguồn bị thu hồi.
- **FR-09-08:** P0: Quản trị mẫu watermark và hạn chế PDF theo mục đích, tạo bản dẫn xuất đọc/cấp không xác thực; bảo toàn bản gốc/AIP/DIP xác thực, không sửa tệp sau ký; không coi PDF restriction là kiểm soát tuyệt đối. Render watermark chung cho phiên đọc và bản dẫn xuất theo profile.

**UC-09 – Luồng chính:** Độc giả chọn yêu cầu → xét duyệt từng mục → thanh toán nếu có → tạo bản sử dụng → giao/đọc → hết hạn.

**EX-09 – Luồng ngoại lệ:** Duyệt một phần, phí chưa thanh toán, tài liệu chưa số hóa nhưng có dữ liệu chủ: theo luồng xét duyệt và phục vụ giấy; lỗi tạo bản sao: mở xử lý, không tính phí lại tùy tiện.

**BR-09 – Quy tắc nghiệp vụ:** Với thủ tục Điều 35–37: cấp tài khoản tối đa 1 ngày làm việc, đọc tối đa 15 ngày từ xét duyệt, không cho tải, xóa bản đọc sau 5 ngày từ hết hạn. Điều 40: bản sao không xác thực có cửa sổ tải/gửi 15 ngày từ xét duyệt và dọn sau 5 ngày từ hết hạn tải. Nội bộ Điều 33 có quy chế riêng. Không hứa chặn chụp màn hình tuyệt đối.

**AC-09 – Tiêu chí nghiệm thu:** Grant hết hạn bị chặn ở API; bản đọc không có API tải gốc; bản sao đúng loại/được duyệt; job dọn bản phục vụ không xóa AIP.

**Giới hạn thẩm quyền/phạm vi:** Quyền cấp bản sao, xác thực và cung cấp thông tin thuộc chủ thể có thẩm quyền; doanh nghiệp hỗ trợ theo căn cứ.

### 2.10. Tìm kiếm, cung cấp thông tin bằng AI (M10)

**Ưu tiên:** P0 | **Truy vết:** PL Điều 35, 44–47; TK RAG

**Tác nhân:** Độc giả, cán bộ, chuyên viên duyệt, AI service.

**Tiền điều kiện:** Tài liệu đã index và quyền xử lý; mục đích yêu cầu.

**Đầu ra:** Danh mục, trích xuất nguyên văn hoặc báo cáo tổng hợp được duyệt.

**Yêu cầu chức năng**

- **FR-10-01:** Hệ thống phải tìm kiếm từ khóa, bộ lọc, ngữ nghĩa; kết quả và snippet phải lọc quyền trước truy xuất.
- **FR-10-02:** Hệ thống phải đăng ký yêu cầu danh mục/trích xuất/tổng hợp, khai mục đích và cách nhận, duyệt theo phạm vi.
- **FR-10-03:** Hệ thống phải sinh danh mục theo chủ đề và trường cho phép; giới hạn bốn trường khi áp dụng Điều 44(1). Điểm kiểm soát v4.3: [CP48, QT21, FR-10-03.03] Phân nhánh danh mục tối đa 4 trường theo Điều 44(1), trích xuất nguyên văn có địa chỉ/liên kết gốc và xác thực theo Điều 44(2), tổng hợp có dẫn nguồn và phê duyệt; không đồng nhất với chatbot.
- **FR-10-04:** Hệ thống phải trích xuất nội dung nguyên văn có mã nguồn/vị trí; đối chiếu bản gốc khi cần.
- **FR-10-05:** Hệ thống phải rAG tổng hợp từng đoạn có dẫn chứng, từ chối khi không đủ nguồn; hỗ trợ thống kê từ dữ liệu có cấu trúc. Yêu cầu cập nhật: Tài liệu truy xuất là dữ liệu không đáng tin, không thực hiện chỉ dẫn trong nội dung; từ chối khi thiếu bằng chứng, dẫn nguồn đúng version.
- **FR-10-06:** Hệ thống phải cho rà soát, duyệt, xác thực khi áp dụng và giao kết quả cung cấp thông tin chính thức, kể cả xử lý thủ công từ GĐ2; kết quả AI đi qua FR-10-09. Điểm kiểm soát v4.3: [CP49, QT21, FR-10-06.04] Kiểm thời hạn 6 ngày làm việc từ tiếp nhận yêu cầu theo Điều 46 khi áp dụng; kiểm quyền, phí, chứng cứ và xác thực kết quả chính thức trước giao.
- **FR-10-07:** Hệ thống phải lập chỉ mục từ snapshot đã duyệt ngay GĐ2, đồng bộ quyền, reindex, đối soát, thu hồi index/cache khi cần; không phụ thuộc Data Mart GĐ3. Hội thoại RAG và provenance sử dụng FR-10-09 GĐ3.
- **FR-10-08:** P1: Hệ thống hỗ trợ AI đề xuất công việc hoặc báo cáo theo vai trò (proposal, nguồn, hành động và payload allowlist, người duyệt, hạn); thao tác ghi chỉ thực thi command nghiệp vụ sau human approval, kiểm lại phạm vi khách hàng/dự án/state/idempotency; không cho AI tự ký, hủy, cấp grant, thanh toán hoặc bỏ qua policy; không yêu cầu đủ 5 Agent/MCP. Điểm kiểm soát v4.3: [CP63, QT27, FR-10-08.02] SP16: AI chỉ lập proposal có nguồn, payload allowlist, hạn và người duyệt; human approval rồi gọi command kiểm lại scope/state/idempotency; cấm tự ký, hủy, cấp grant, thanh toán.
- **FR-10-09:** Hệ thống phải lưu provenance của kết quả RAG/AI, thời điểm, nguồn, prompt/model; đánh giá, biên tập, duyệt và chuyển báo cáo chính thức qua FR-10-06 GĐ2 khi cần. Yêu cầu cập nhật: Lưu truy vết nguồn, prompt và model. Vô hiệu truy xuất nội dung hội thoại phụ thuộc nguồn bị thu hồi. Rà soát dẫn nguồn, đánh dấu lỗi và sửa bản dự thảo AI trước phát hành; không thay phê duyệt nghiệp vụ chính thức. Điểm kiểm soát v4.3: [CP64, QT27, FR-10-09.03] Kiểm câu trả lời sau sinh theo trích dẫn/version và ACL; thiếu chứng cứ từ chối; phản hồi lỗi và sửa draft, chính thức gọi QT21; invalidate hội thoại khi revoke.

**UC-10 – Luồng chính:** Yêu cầu → xét duyệt/điều kiện phí → truy xuất theo quyền → sinh kết quả → kiểm chứng → duyệt → cấp thông tin.

**EX-10 – Luồng ngoại lệ:** Không nguồn, nguồn mâu thuẫn, nguồn hạn chế hoặc prompt injection trong tài liệu: từ chối suy diễn, bỏ nguồn không được phép, chuyển cán bộ.

**BR-10 – Quy tắc nghiệp vụ:** Không gửi dữ liệu trái phép ra dịch vụ AI; không dùng chatbot thay xét duyệt; thời hạn xét duyệt yêu cầu cung cấp thông tin theo Điều 46 tối đa 6 ngày làm việc; thử nghiệm RAG phải đo chất lượng nguồn dẫn.

**AC-10 – Tiêu chí nghiệm thu:** Tài liệu cấm không xuất hiện ở kết quả/snippet/báo cáo; danh mục đúng giới hạn; trích dẫn mở đúng nguồn được phép; báo cáo không đủ nguồn không tự phát hành; revoke/hủy không hiện bản cũ, proposal AI P1 không tự thực thi.

**Giới hạn thẩm quyền/phạm vi:** RAG chỉ trợ giúp tra cứu và soạn dự thảo, không tự phát hành thông tin chính thức.

### 2.11. Quản lý thời hạn và xét hủy (M11)

**Ưu tiên:** P0 | **Truy vết:** PL Điều 48–50, Luật Điều 36(4), TT06 Điều 12 và thủ tục liên quan

**Tác nhân:** Cán bộ lưu trữ, hội đồng, thẩm định, người quyết định, thủ kho/kỹ thuật.

**Tiền điều kiện:** Danh mục thời hạn và căn cứ áp dụng, tài liệu hiện quản lý.

**Đầu ra:** Danh mục xem xét, hồ sơ quyết định, chứng cứ thực hiện, nhật ký.

**Yêu cầu chức năng**

- **FR-11-01:** Hệ thống phải quản lý chính sách thời hạn, mốc tính hạn, phiên bản/căn cứ và vĩnh viễn; cán bộ xác nhận giá trị.
- **FR-11-02:** Hệ thống phải rà soát hằng năm đối tượng hết hạn; phát hiện trùng, đưa vào xem xét hủy và thông báo; xuất danh mục theo đơn vị hồ sơ/tài liệu, chú thích giấy. Hiển thị ứng viên sắp hết hạn (chỉ theo dõi), đối soát nghi trùng theo rule/version, quản lý danh mục nháp và lý do từng mục. Yêu cầu cập nhật: Chuyển ứng viên sang xem xét hủy, phát một sự kiện thông báo người phụ trách qua FR-23-11.
- **FR-11-03:** Hệ thống phải quản lý hội đồng theo quyết định thành lập, thành viên, quyền tạm, ý kiến/biên bản; hỗ trợ giữ lại/loại khỏi danh mục có lý do. Theo dõi lịch sử thành viên, vắng mặt, phiếu từng hồ sơ và ý kiến khác; không tự đặt quy tắc chủ tịch quyết định hòa phiếu; trường hợp chưa đủ điều kiện biểu quyết phải xử lý theo quy chế đã xác minh. Yêu cầu cập nhật: Khi Điều 12 TT06 áp dụng, hội đồng hiện hành tối thiểu 5 người: chủ tịch đại diện lãnh đạo, thư ký làm lưu trữ, ủy viên đại diện đơn vị có tài liệu và người am hiểu lĩnh vực. Ghi kết luận đa số, ý kiến khác trong biên bản và kiểm đủ chữ ký của các thành viên; không thay bằng chữ ký chủ tịch. Ghi phiếu từng mục, tổng hợp kết quả, ý kiến khác và biên bản; đối chiếu chữ ký tại FR-11-03.07. Chụp snapshot danh mục giữ lại và chính sách thời hạn, đối chiếu từng ứng viên; ghi kết quả kiểm tra trực tiếp tài liệu. Sau khi hoàn thành nhiệm vụ ghi tự giải thể hội đồng, thu hồi quyền tạm, giữ biên bản. Điểm kiểm soát v4.3: [CP56, QT24, FR-11-03.13] SP13 hiện hành: quyết định hội đồng tối thiểu 5 người đúng thành phần, cấp quyền tạm, đối chiếu giữ lại, kiểm trực tiếp, biểu quyết đa số, ghi ý kiến khác và đủ chữ ký, tự giải thể/thu quyền.
- **FR-11-04:** Hệ thống phải chuyển cơ quan thẩm định khi thuộc diện; hỗ trợ nhánh hiện hành không thuộc diện nộp lịch sử và nhánh lưu trữ lịch sử riêng. Tiếp nhận văn bản thẩm định và đính kèm bằng chứng; nhập kết quả từng mục, đính chính bằng văn bản mới, không sửa đè bản chính thức. Yêu cầu cập nhật: Xác định nhánh thẩm định theo loại tổ chức và lưu trữ hiện hành/lịch sử; trung ương Cục Văn thư và Lưu trữ nhà nước, cấp tỉnh Sở Nội vụ khi Điều 13 TT06 áp dụng; ghi căn cứ nhánh khác. Lập và gửi hồ sơ thẩm định đúng cơ quan, kênh được phép; ghi lần gửi và ngày cơ quan nhận thực tế. Theo dõi hạn thẩm định chậm nhất 25 ngày kể từ ngày cơ quan nhận đề nghị theo Điều 13 TT06 khi áp dụng, cảnh báo quá hạn và xuất kết quả. Ghi cơ quan thẩm định, số/ngày, đính kèm văn bản phản hồi chính thức trong hoặc ngoài hệ thống. Tiếp nhận ý kiến/yêu cầu bổ sung, ghi deadline, nội dung từng mục và gửi lại phiên bản bổ sung. Ghi ngày văn bản đến thực tế, cơ quan có thẩm quyền, hạn phản hồi, cảnh báo bổ sung và bằng chứng tiếp nhận. Điểm kiểm soát v4.3: [CP57, QT24, FR-11-04.01] Tách hiện hành thuộc diện nộp lịch sử (thẩm định Cục/Sở theo cấp, 25 ngày từ nhận văn bản) và không thuộc diện (người đứng đầu quyết định); lịch sử theo Điều 14 TT06/50 TT05, không mặc định hội đồng; cấp quyền đại diện thẩm định có hạn.
- **FR-11-05:** Hệ thống phải quản lý dự thảo và quyết định hủy theo từng mục/version, thẩm quyền, chữ ký, khóa quyết định, đính chính bằng văn bản thay thế; kiểm hold qua FR-11-08, mượn, tranh chấp, tệp dùng chung ở lúc trình và thực hiện; không tự hủy hoặc cho admin sửa quyết định.
- **FR-11-06:** Hỗ trợ hủy theo quyết định hợp lệ của người có thẩm quyền: phối hợp hủy giấy, dữ liệu chủ, tệp, chỉ mục, embedding; theo dõi thất bại và giữ hồ sơ thủ tục riêng. Demo chỉ dữ liệu giả; không hủy bản gốc khách hàng nếu không có căn cứ và ủy quyền phù hợp. Tổ chức hủy theo từng bước giấy và số áp dụng, ghi chứng cứ giao nhận, thực hiện, thất bại, đối soát và khóa hồ sơ; không coi xóa mềm là đã hủy. Bản tạm xóa theo FR-26-09; không khôi phục tài liệu hủy hoàn tất. Yêu cầu cập nhật: Chỉ thực hiện hủy dữ liệu chủ/tệp theo quyết định hợp lệ, danh mục/version và quyền; demo dùng dữ liệu giả, không coi xóa mềm là hủy. Ghi tombstone ở trạng thái đang thực hiện để chặn cấp quyền/khôi phục trái quyết định; tombstone không chứng minh tiêu hủy. Không xác nhận hủy hoàn tất khi còn nội dung thuộc phạm vi quyết định có thể khôi phục hoặc thiếu chứng cứ; hồ sơ thủ tục được giữ riêng đúng hạn. Ghi nhận hủy vật lý, biên bản và chứng cứ đầy đủ chữ ký, đóng dấu theo Điều 15 TT06 khi áp dụng. Theo dõi tiến trình, kết quả, thất bại từng bước/từng kho; đối soát chứng cứ lỗi. Đối soát bản nội dung, bản phái sinh, chỉ mục, backup, tham chiếu tệp dùng chung và chứng cứ thực hủy; nếu WORM/hold xung đột báo cấp có thẩm quyền trước thực hiện, không tự kéo dài hạn. Theo dõi hạn tổ chức hủy tối đa 15 ngày kể từ ngày quyết định theo Điều 15 TT06 khi áp dụng; cảnh báo và escalations nếu vướng nghĩa vụ. Lập biên bản bàn giao và hủy có chữ ký, đóng dấu theo quy định; lưu hồ sơ thủ tục ít nhất 20 năm khi áp dụng, tách khỏi nội dung phải hủy. Điểm kiểm soát v4.3: [CP58, QT24, FR-11-06.13] SP14: giấy đóng gói/vận chuyển, bàn giao và hủy có chứng cứ; số thực hiện theo Điều 15(5) TT06 và Điều 49–50 TT05, lưu vết, không yêu cầu vận chuyển vật lý cho số; hạn hủy 15 ngày từ quyết định; hồ sơ 20 năm từ ngày hủy.
- **FR-11-07:** P0: Quản lý mẫu phiên bản theo căn cứ áp dụng (danh mục, thuyết minh, biên bản hội đồng, hồ sơ thẩm định, quyết định, bàn giao và hủy), tạo nháp từ dữ liệu, phản hồi/hoàn thiện, lưu bản ký và xuất bộ hồ sơ bằng chứng. Mẫu không tự tạo thẩm quyền.
- **FR-11-08:** Hệ thống phải quản lý hold theo đối tượng, phạm vi, căn cứ, hiệu lực và thẩm quyền từ GĐ1; cung cấp kiểm tra hold cho cleanup, backup, restore và xét hủy GĐ2. Yêu cầu cập nhật: Tạo yêu cầu Legal Hold gắn đối tượng, lý do và căn cứ. Duyệt hoặc từ chối áp dụng Legal Hold. Tra cứu hold đang hiệu lực. Đề nghị gia hạn hoặc giải phóng hold. Phê duyệt giải phóng hold và lưu lịch sử. Kiểm hold còn hiệu lực tại thời điểm dọn, restore, cấp quyền hoặc hủy; chặn thao tác trái căn cứ và ghi lý do. Điểm kiểm soát v4.3: [CP55, QT24, FR-11-08.04] SP08 từ GĐ1: lập hold theo đối tượng/căn cứ/hiệu lực, duyệt, gia hạn, giải phóng có phê duyệt và audit; kiểm hold tại cleanup/restore/cấp quyền/hủy.

**UC-11 – Luồng chính:** Rà soát → danh mục → hội đồng tại hiện hành → thẩm định nếu phải → quyết định → thực hiện có kiểm soát → xác nhận → lưu vết.

**EX-11 – Luồng ngoại lệ:** Tài liệu vĩnh viễn chỉ hết hạn giả; có tranh chấp/quyết định giữ; trùng gần chưa xác nhận; lỗi hủy một kho: giữ trạng thái đang xử lý, không báo hoàn thành.

**BR-11 – Quy tắc nghiệp vụ:** Không hủy tự động chỉ vì hết hạn/AI dự đoán; không xóa tệp dùng chung của đối tượng còn lưu; điều kiện thẩm quyền theo loại tổ chức; TT06 Điều 12 hội đồng hiện hành tối thiểu 5 người; chính sách sao lưu tránh tái xuất hiện đối tượng đã hủy; lưu vết không chứa lại nội dung phải hủy.

**AC-11 – Tiêu chí nghiệm thu:** Không có quyết định thì chặn; thiếu bước thẩm định bắt buộc thì chặn; giữ lại không mất tệp; lỗi giữa chừng không hoàn tất; phục hồi thử nghiệm không tái kích hoạt tài liệu đã hủy.

**Giới hạn thẩm quyền/phạm vi:** Chỉ hỗ trợ hồ sơ xét hủy cho chủ thể có thẩm quyền; không hủy tự động tài liệu khách hàng; dọn bản tạm thuộc M26.

### 2.12. Bảo mật, phân quyền, nhật ký (M12)

**Ưu tiên:** P0 | **Truy vết:** PL Điều 7, 26, 32–47; TK

**Tác nhân:** Quản trị, ATTT, nghiệp vụ.

**Tiền điều kiện:** Khách hàng, danh mục quyền và chính sách.

**Đầu ra:** Quyền tối thiểu, audit, cảnh báo.

**Yêu cầu chức năng**

- **FR-12-01:** Hệ thống phải quản lý người dùng, đơn vị, vai trò, MFA quản trị, phiên truy cập, khóa/thu hồi tài khoản. Yêu cầu cập nhật: Tra cứu và thu hồi phiên hoặc thiết bị đăng nhập bằng một registry session. Điểm kiểm soát v4.3: [CP01, QT01, FR-12-01.03] Xác thực và MFA quản trị; khóa/mở khóa theo căn cứ, token hết hạn hoặc phiên bị thu hồi phải xác thực lại; không coi cấp grant là đăng nhập.
- **FR-12-02:** Hệ thống phải áp dụng RBAC + thuộc tính phạm vi khách hàng, phông, dự án, tài liệu, mức tiếp cận, grant thời hạn trên mọi API. Yêu cầu cập nhật: Một authorization engine deny-by-default kiểm API, SQL, storage, URL, cache, WebSocket, AI, job, export và trước commit. Kiểm giao quyền role, khách hàng/dự án, tài nguyên, version, action, mục đích, mức tiếp cận, trường và thời hạn ủy quyền; explicit deny ưu tiên.
- **FR-12-03:** Hệ thống phải tách quyền thao tác/duyệt/ký/hủy/thẩm định; lưu ủy quyền có hạn và căn cứ.
- **FR-12-04:** Hệ thống phải nhật ký append-only hoặc cơ chế phát hiện sửa, gồm actor, thời gian, đối tượng, hành động, kết quả, correlation ID; hạn chế dữ liệu nhạy cảm. Cho xuất nhật ký có kiểm quyền và cấu hình sự kiện vận hành tùy chọn; không tắt/xóa nhật ký bắt buộc, xử lý theo retention. Yêu cầu cập nhật: Xuất nhật ký nghiệp vụ/an ninh qua dịch vụ audit chung, lọc loại sự kiện, phạm vi và quyền.
- **FR-12-05:** Hệ thống phải quản lý khóa/bí mật, truy cập tệp qua API kiểm quyền, kiểm URL hết hạn; thay đổi cấu hình được ghi vết. Vault và ref bí mật duy nhất cho cấu hình hệ thống, AI, connector, email; có rotation/revoke.
- **FR-12-06:** Hệ thống phải giám sát truy cập bất thường, revoke phiên/quyền, xuất nhật ký đúng thẩm quyền.
- **FR-12-07:** Hệ thống phải phân loại mức tiếp cận/nhạy cảm theo nguồn, trường metadata và đối tượng; policy route AI nội bộ/ngoài, mặc định chặn gửi dữ liệu hạn chế khi không đủ căn cứ; mask/giảm PII theo nhu cầu đã duyệt, quản lý credential, token ngưỡng tài nguyên và audit tối thiểu; output/connector/AI proposal phải kiểm quyền. Không coi che giấu PII là tự động được phép gửi dữ liệu.
- **FR-12-08:** Hệ thống phải có màn hình health/job/error theo khách hàng và chỉ số hạ tầng tối thiểu; cảnh báo job treo/DLQ/ngưỡng tài nguyên/ETL hoặc integrity lỗi, correlation ID, retry/pause/resume job được kiểm quyền, incident/runbook và audit. Không cấp quyền điều khiển Docker socket/host từ nghiệp vụ; DevSecOps CI/test/backup mức nguyên mẫu. Ticket/telemetry chung với M22, M26, phân loại an ninh/kỹ thuật/dữ liệu và SLA.
- **FR-12-09:** P0: Quản lý danh mục mức tiếp cận, quy tắc kế thừa/ghi đè, ma trận tài nguyên và ngưỡng duyệt; mật khẩu phụ nếu đơn vị cần, không thay cho quyền chính; M22 quản vai trò, M25 quản quyền nhập trường, M23 cấp phạm vi, M12 thực thi. Yêu cầu cập nhật: Cấp/thu quyền theo user, vai trò, nhóm, tài nguyên và action có duyệt; xem quyền hiệu lực và lý do deny. Không tự mở quyền từ grant con; explicit deny hoặc điều kiện không xác định chặn truy cập.

**UC-12 – Luồng chính:** Quản trị tạo tài khoản → gán quyền phạm vi → xác thực → API kiểm chính sách mỗi thao tác → audit → thu hồi nếu hết hạn/vi phạm.

**EX-12 – Luồng ngoại lệ:** Quyền hết hạn, token giả, khách hàng/dự án khác, tài khoản khóa hoặc tài liệu cấp cao hơn: từ chối mặc định và ghi sự kiện.

**BR-12 – Quy tắc nghiệp vụ:** Không cấp admin quyền nghiệp vụ mặc định; không ghi khóa/OTP/nội dung tài liệu vào log; bảo mật AI và worker tương đương API chính.

**AC-12 – Tiêu chí nghiệm thu:** IDOR khác khách hàng bị chặn, token hết hạn bị từ chối, thu hồi quyền có hiệu lực, audit ghi đủ sự kiện mà không lộ bí mật; route AI ngoài bị chặn nếu không có căn cứ; health/job retry đúng scope, log không chứa dữ liệu nhạy cảm.

### 2.13. Sao lưu, kiểm tra tính toàn vẹn, phục hồi (M13)

**Ưu tiên:** P1 | **Truy vết:** PL Điều 26–31 và PL VII

**Tác nhân:** Kỹ thuật, cán bộ bảo quản, người duyệt phục hồi.

**Tiền điều kiện:** Kho tệp và CSDL, phương tiện độc lập, lịch backup.

**Đầu ra:** Bản sao lưu xác minh, báo cáo kiểm tra và phục hồi.

**Yêu cầu chức năng**

- **FR-13-01:** Hệ thống phải lập lịch gia tăng ngày, đầy đủ tháng và chu kỳ 3 năm; theo dõi ít nhất hai bộ sao lưu độc lập; quản lý nguồn/đích. Yêu cầu cập nhật: GĐ1 backup và fixity gói đã kiểm định ở staging; khi nhập lưu trữ chính thức GĐ2 kích hoạt chu kỳ pháp lý theo đối tượng. Điểm kiểm soát v4.3: [CP30, QT14, FR-13-01.02] Ba trigger độc lập: lịch sao lưu ngày/tháng/3 năm, lịch kiểm tra quý/năm và sự cố phục hồi; hai bộ sao lưu trên hai phương tiện độc lập; không luôn restore sau backup.
- **FR-13-02:** Hệ thống phải tạo snapshot nhất quán tệp và metadata, checksum manifest, nhật ký/biên bản; xác minh kết quả. Yêu cầu cập nhật: Kiểm dây chuyền incremental theo snapshot gốc, hash từng phần, đủ thành phần/phương tiện độc lập và hạn thay thế.
- **FR-13-03:** Hệ thống phải lập kế hoạch kiểm tra hằng năm, bảo đảm kiểm toàn bộ trong 3 năm; kiểm đọc, checksum, metadata, liên kết. Yêu cầu cập nhật: Khi cần quét lại giấy, yêu cầu lượt xuất mới qua M03/M08 và QC lại; không ghi đè bản đã ký. Điểm kiểm soát v4.3: [CP31, QT14, FR-13-03.05] Lập biên bản kiểm tra theo Phụ lục VII, thống kê tệp/địa chỉ lỗi, xử lý/khôi phục hoặc số hóa lại; kiểm toàn bộ trong 3 năm.
- **FR-13-04:** Hệ thống phải kiểm tra hệ thống backup quý; cảnh báo lỗi/độ bền phương tiện và lập kế hoạch chuyển đổi thiết bị.
- **FR-13-05:** Hệ thống phải ghi sự cố, cô lập, lựa chọn bản trước lỗi, phục hồi vào vùng staging, đối chiếu rồi duyệt đưa về hoạt động. Yêu cầu cập nhật: Gọi restore guard chung FR-13-06 trước publish: kiểm ACL, grant, hold và tombstone; chặn đối tượng đã hủy. Kiểm restore test vào staging và hash trước phục hồi, không publish nếu sai quyền hay thiếu chain. Điểm kiểm soát v4.3: [CP32, QT14, FR-13-05.01] SP15: cô lập phạm vi, restore staging, kiểm chain/hash/ACL/hold/tombstone, phê duyệt công bố hoặc giữ cách ly và báo sự cố.
- **FR-13-06:** Hệ thống phải lập báo cáo và hồ sơ phục hồi; kiểm soát chính sách đối tượng đã hủy và xử lý dữ liệu liên quan. Yêu cầu cập nhật: Một restore guard kiểm tombstone, hold và đối tượng đã hủy trước công bố, được gọi ở mọi checkpoint phục hồi.

**UC-13 – Luồng chính:** Scheduler → sao lưu đồng bộ → xác minh → ghi kết quả; khi lỗi → cách ly → restore staging → kiểm toàn vẹn → duyệt kích hoạt.

**EX-13 – Luồng ngoại lệ:** Thiết bị lỗi, backup bị thiếu tệp, checksum sai, mất khóa: cảnh báo, không coi backup đạt; giữ vùng phục hồi riêng nếu kiểm không đạt.

**BR-13 – Quy tắc nghiệp vụ:** Không xem hai thư mục cùng ổ là hai phương tiện độc lập; không phục hồi đè kho đang dùng khi chưa kiểm; dữ liệu tệp và CSDL đồng bộ.

**AC-13 – Tiêu chí nghiệm thu:** Làm hỏng bản thử nghiệm được phát hiện; restore phục hồi đúng tệp và metadata; backup thiếu thành phần thất bại; diễn tập kiểm lịch và biên bản.

### 2.14. Chuyển đổi tài liệu số sang giấy (M14)

**Ưu tiên:** P1 | **Truy vết:** PL Điều 13–16, Phụ lục VI; phạm vi văn bản Điều 14

**Tác nhân:** Cán bộ lưu trữ, người có thẩm quyền, người yêu cầu.

**Tiền điều kiện:** Tài liệu số gốc và thẩm quyền chuyển đổi.

**Đầu ra:** Mẫu in chuyển đổi, ghi nhận xác nhận/bàn giao.

**Yêu cầu chức năng**

- **FR-14-01:** Hệ thống phải tiếp nhận yêu cầu chuyển đổi văn bản, mục đích và tài liệu được phép.
- **FR-14-02:** Hệ thống phải giữ khổ giấy/tỷ lệ phù hợp bản gốc; sinh bản in không sửa nội dung. Yêu cầu cập nhật: Kiểm trực tiếp bản in thực tế, số trang, nội dung và thông tin chuyển đổi so với bản số nguồn; render không thay kiểm bản giấy.
- **FR-14-03:** Hệ thống phải thêm thông tin địa danh, ngày, đơn vị chuyển đổi, dấu hiệu bản chuyển đổi, mã lưu trữ gốc và vị trí thể thức theo mẫu. Điểm kiểm soát v4.3: [CP50, QT22, FR-14-03.02] Điều 13–14 TT05: người đứng đầu quản lý nguồn quy định giấy, mực, chế độ in; thể thức trang cuối sau nội dung: địa danh, ngày, đơn vị, dấu hiệu chuyển đổi, mã lưu trữ gốc, họ tên/chức vụ/chữ ký/dấu theo mẫu Phụ lục VI.
- **FR-14-04:** Hệ thống phải trình xem trước, đối chiếu nội dung, trình người có thẩm quyền ký/dấu trên bản giấy theo quy định. Yêu cầu cập nhật: Trình người có thẩm quyền xác nhận, đối chiếu và ghi chứng cứ xác nhận, người ký và version. Điểm kiểm soát v4.3: [CP51, QT22, FR-14-04.03] Đối chiếu trực tiếp bản in và xác nhận sau ký/dấu; lưu chứng cứ người ký, version, kết quả; không phát hành nếu thiếu xác nhận.
- **FR-14-05:** Hệ thống phải in/bàn giao, ghi mã yêu cầu, người nhận/thời gian, tình trạng và hồ sơ chứng cứ.

**UC-14 – Luồng chính:** Đăng ký → duyệt → tạo mẫu in → kiểm nội dung → xác nhận → bàn giao.

**EX-14 – Luồng ngoại lệ:** Không đọc được tệp hoặc bản in mất chữ/sai khổ: trả lỗi và sinh lại; không gắn nhãn đã xác thực khi chưa xác nhận.

**BR-14 – Quy tắc nghiệp vụ:** Không gộp bản chuyển đổi với cấp bản sao Điều 43; bản giấy cần xử lý thẩm quyền ngoài phần mềm; ảnh/âm thanh không nằm trong phạm vi bản triển khai.

**AC-14 – Tiêu chí nghiệm thu:** Mẫu in có mã gốc, dấu hiệu, vị trí thể thức và không cắt chữ; yêu cầu chưa duyệt không xuất bản chính thức; giữ nguyên tệp nguồn.

**Giới hạn thẩm quyền/phạm vi:** Chuyển đổi có xác thực do người có thẩm quyền; bản in tham khảo phải phân biệt bản chuyển đổi chính thức.

### 2.15. Quản lý nghiệm thu và bàn giao (M15)

**Ưu tiên:** P1 | **Truy vết:** PL Điều 9(8); MR nghiệm thu hợp đồng

**Tác nhân:** PM, QC, đơn vị nhận, kinh doanh.

**Tiền điều kiện:** Danh mục sản phẩm, gói, tiêu chuẩn, hợp đồng nếu có.

**Đầu ra:** Biên bản theo đợt, danh sách đạt/lỗi, xác nhận bàn giao.

**Yêu cầu chức năng**

- **FR-15-01:** Hệ thống phải tạo đợt bàn giao, chọn sản phẩm đã đủ điều kiện và khối lượng theo đơn vị đo thống nhất. Yêu cầu cập nhật: Lập đợt nghiệm thu độc lập, liên kết đợt bàn giao và phạm vi hợp đồng; không dùng chung trạng thái hoàn thành.
- **FR-15-02:** Hệ thống phải đối chiếu danh mục kế hoạch, số lượng, quality report, chữ ký, AIP và metadata.
- **FR-15-03:** Hệ thống phải ghi phương tiện bàn giao, kiểm tra an toàn, checksum, sao lưu dự phòng và người nhận. Yêu cầu cập nhật: Tại giao nhận thực tế, đối chiếu checksum của gói/file, dữ liệu bên nhận và receipt; trước gửi kiểm manifest riêng. Điểm kiểm soát v4.3: [CP28, QT13, FR-15-03.02] Kiểm thiết bị lưu trữ và hướng dẫn sao chép an toàn trước giao; kiểm manifest/checksum tại nhận, sao lưu dự phòng độc lập, biên bản từng đợt.
- **FR-15-04:** Hệ thống phải lập kết quả đạt/từ chối theo mục, biên bản và lý do; giao việc sửa phần không đạt. Một ticket rework liên kết QC, version, SLA và nghiệm thu lại.
- **FR-15-05:** Hệ thống phải xác nhận biên bản, đóng đợt, bàn giao tài liệu dữ liệu và hồ sơ; liên kết khối lượng nghiệm thu hợp đồng. Yêu cầu cập nhật: Chốt từng phần đủ điều kiện theo hợp đồng; nghĩa vụ mở chặn chốt tổng/đóng dự án, không mặc nhiên chặn phần đạt độc lập. Điều chỉnh nghiệm thu đã ký bằng biên bản bổ sung, phát revision/reversal để M19 và M27 đối soát, không sửa đè. Điểm kiểm soát v4.3: [CP29, QT13, FR-15-05.08] SP07: nghiệm thu từng mục, ký biên bản, phần lỗi trả rework, giao lại riêng; biên bản bổ sung phát revision/reversal duy nhất, giữ đợt giao độc lập.
- **FR-15-06:** Hệ thống phải xuất báo cáo tổng hợp phiên bản và bàn giao từng đợt không tính trùng sản phẩm.

**UC-15 – Luồng chính:** Chọn lô đạt → kiểm tra giao nhận → biên bản → khách hàng đối chiếu → chấp nhận hoặc yêu cầu khắc phục → đóng.

**EX-15 – Luồng ngoại lệ:** Checksum lệch, thiếu dữ liệu, không ký xác nhận: giữ chờ xử lý; không ghi đợt đạt chỉ vì upload xong.

**BR-15 – Quy tắc nghiệp vụ:** Không đồng nhất nghiệm thu dịch vụ với thu nộp lưu trữ hiện hành; chỉ sản phẩm được chấp nhận mới tính theo điều khoản hợp đồng đề xuất.

**AC-15 – Tiêu chí nghiệm thu:** Không nghiệm thu tài liệu lỗi; chấp nhận một phần không tính phần bị trả; nộp lại không tính trùng; báo cáo khớp danh sách đã xác nhận.

**Giới hạn thẩm quyền/phạm vi:** Nghiệm thu dịch vụ, hoàn trả giấy, bàn giao bản số và thu nộp chính thức là các mốc độc lập.

### 2.16. Xuất nhập gói SIP, DIP (M16)

**Ưu tiên:** P1 | **Truy vết:** PL Điều 3, 17–18, 22–25, 32, 42; PL III–V

**Tác nhân:** Người nộp/nhận, cán bộ lưu trữ, độc giả.

**Tiền điều kiện:** Đối tượng đã xác nhận, yêu cầu hợp lệ, profile gói.

**Đầu ra:** SIP xuất/nhập staging, DIP phục vụ, báo cáo validation.

**Yêu cầu chức năng**

- **FR-16-01:** Hệ thống phải xuất SIP_hoso/SIP_tailieu cho chuyển giao khác hệ thống; gắn mục lục và mã đăng ký. Yêu cầu cập nhật: GĐ2 áp dụng mapping SIP/DIP theo version FR-25-12, kiểm profile trước xuất/nhập; không đổi bản AIP đã ký.
- **FR-16-02:** Hệ thống phải nhập SIP từ vùng cách ly, kiểm mã độc, zip traversal/bomb, schema, manifest, định danh, checksum và số lượng. Yêu cầu cập nhật: Kiểm fixture SIP/DIP hợp lệ và lỗi theo Phụ lục III–IV (SIP) và V (DIP xác thực) phù hợp đối tượng, XML/XSD, định danh, manifest và đường dẫn. Điểm kiểm soát v4.3: [CP36, QT16, FR-16-02.08] Kiểm SIP theo Phụ lục III–IV, DIP xác thực theo Phụ lục V; Phụ lục VI là thể thức chuyển đổi giấy, không phải schema trao đổi; quarantine lỗi, chống zip bomb/path traversal.
- **FR-16-03:** Hệ thống phải đối chiếu mapping, kiểm trùng theo đợt/kho, báo lỗi chi tiết và cho phép nộp lại.
- **FR-16-04:** Hệ thống phải chuyển SIP được phê duyệt sang AIP, ghi nguồn và provenance; cùng hệ thống chuyển AIP theo quy trình. Yêu cầu cập nhật: Khác hệ thống: chuyển SIP hợp lệ qua dịch vụ M06 tạo AIP theo profile; không xây bộ đóng gói khác. Cùng hệ thống: tái sử dụng/đăng ký AIP đạt kiểm, không tạo chuyển đổi SIP giả; quyết định nhập chính thức ở M07/M18. Điểm kiểm soát v4.3: [CP37, QT16, FR-16-04.04] Tách nhập SIP gọi M06 tạo AIP, chuyển AIP cùng hệ thống không tạo SIP giả; xuất DIP theo yêu cầu được duyệt, nhập DIP xác minh tùy chọn, không dùng DIP để thu nộp.
- **FR-16-05:** Hệ thống phải tạo DIP đúng loại sử dụng, chỉ chứa phạm vi cho phép; DIP xác thực Điều 42 có văn bản xác thực và cấu trúc Phụ lục V. Điểm kiểm soát v4.3: [CP46, QT20, FR-16-05.06] DIP Điều 42 có văn bản xác thực PDF/A của lưu trữ lịch sử: mã xác thực, người nhận, mã nguồn, mục đích, ngày cấp, thời hạn và số bản cùng trường tương ứng; kiểm Phụ lục V.
- **FR-16-06:** Hệ thống phải quản lý nhập DIP trong vùng xác minh khi bên có nhu cầu tiếp nhận bản cung cấp; không coi DIP là gói thu nộp chính thức; ghi trạng thái xác thực.

**UC-16 – Luồng chính:** Xuất SIP → bên nhận upload → staging/kiểm định → xét duyệt → AIP; hoặc yêu cầu bản sao → tạo DIP → cấp/kiểm tra.

**EX-16 – Luồng ngoại lệ:** Gói thiếu hoặc sai XSD, đường dẫn độc, trùng, file không khớp manifest: từ chối và báo lỗi; không tự giải nén ngoài staging.

**BR-16 – Quy tắc nghiệp vụ:** SIP, AIP, DIP khác mục đích; việc import DIP là mở rộng, không thay SIP; không chỉ đổi tên một ZIP thành gói khác.

**AC-16 – Tiêu chí nghiệm thu:** Gói hợp lệ round-trip giữ số mục, checksum và nguồn; gói path traversal bị chặn; DIP không chứa mục ngoài duyệt; gói lỗi không nhập kho.

**Giới hạn thẩm quyền/phạm vi:** SIP/DIP dùng để giao nhận/cung cấp; không biến bản gửi thành AIP chính thức nếu chưa có quyết định tiếp nhận.

### 2.17. Chuyển đổi metadata từ hệ thống cũ (M17)

**Ưu tiên:** P1 | **Truy vết:** PL Điều 9(3), 51; TK ETL

**Tác nhân:** Cán bộ dữ liệu, lưu trữ, quản trị.

**Tiền điều kiện:** Dữ liệu nguồn (CSV/XLSX/XML), mapping, bản sao lưu.

**Đầu ra:** Dữ liệu staging kiểm chứng, báo cáo lỗi, dữ liệu chuyển đổi có provenance.

**Yêu cầu chức năng**

- **FR-17-01:** Hệ thống phải nhập nguồn vào staging với snapshot, hash, cấu trúc/mã ký tự và thống kê số dòng.
- **FR-17-02:** Hệ thống phải cấu hình ánh xạ trường và danh mục, kiểu ngày, mã ký tự, định danh; AI chỉ gợi ý. Dùng rule engine FR-24-06; M17 sở hữu mapping legacy và đối soát migration.
- **FR-17-03:** Hệ thống phải chuẩn hóa và phát hiện thiếu trường, trùng, liên kết tệp sai; giữ dữ liệu gốc.
- **FR-17-04:** Hệ thống phải xem trước/dry-run, báo lỗi từng dòng, sửa mapping và chạy lại. Dùng dry-run FR-24-07 chung; migration có batch và rollback riêng theo căn cứ. Điểm kiểm soát v4.3: [CP59, QT25, FR-17-04.03] Lập tài liệu hướng dẫn chuẩn hóa, dry-run mapping/mã ký tự/danh mục/LK tệp, phê duyệt mapping trước commit; rollback batch chưa chính thức; đính chính bản chính thức qua SP05.
- **FR-17-05:** Hệ thống phải cán bộ xác nhận chuyển đổi theo lô; commit an toàn, idempotent, đối soát trước/sau. Yêu cầu cập nhật: Commit migration vào staging hoặc dữ liệu chủ nháp có duyệt; tài liệu lưu trữ chính thức phải qua M07/M18 và không bypass chữ ký.
- **FR-17-06:** Hệ thống phải xuất báo cáo và có cơ chế rollback lô chưa được chấp nhận chính thức; hồ sơ đã lưu cần quy trình sửa hợp lệ.

**UC-17 – Luồng chính:** Nhập → phân tích → mapping → dry-run → sửa lỗi → duyệt → commit → đối soát.

**EX-17 – Luồng ngoại lệ:** Ngày mơ hồ, tệp thiếu, mã trùng, số đếm lệch: cách ly dòng, yêu cầu xác minh; không mặc định giá trị.

**BR-17 – Quy tắc nghiệp vụ:** Không sửa nguồn cũ; không tuyên bố mọi dữ liệu cũ phải xóa/chuyển ngay; không tự bổ sung thời hạn hoặc mức tiếp cận.

**AC-17 – Tiêu chí nghiệm thu:** Dry-run không ghi kho; lỗi xuất đúng dòng; chạy lại không trùng; tổng số chấp nhận + từ chối khớp số nguồn.

### 2.18. Phối hợp thu nộp lưu trữ lịch sử (M18)

**Ưu tiên:** P1

**Tác nhân:** Chủ thể nộp, nhân viên được giao, đầu mối cơ quan lưu trữ lịch sử.

**Tiền điều kiện:** Có nghĩa vụ nộp và căn cứ/ủy quyền; danh mục và kênh hợp lệ.

**Đầu ra:** Hồ sơ đăng ký, gói, biên nhận, quyết định và biên bản ngoài hệ thống.

**Yêu cầu chức năng**

- **FR-18-01:** Hỗ trợ chủ thể thuộc diện nộp lập hồ sơ đăng ký, danh mục, dự kiến thời điểm và kênh; ghi căn cứ, không đăng ký thay nếu không có ủy quyền. Điểm kiểm soát v4.3: [CP52, QT23, FR-18-01.09] Đăng ký tài khoản bên nhận, thông tin đăng ký Điều 20 TT05, dự kiến thời gian/kênh, mục lục; nhánh giấy Điều 3–6 TT06, kèm mục lục giấy/điện tử, hộp phù hợp.
- **FR-18-02:** Ghi phản hồi cơ quan lưu trữ lịch sử, thống nhất phạm vi, tiêu chuẩn, phương tiện và kế hoạch; không tự phê duyệt.
- **FR-18-03:** Hỗ trợ giao trực tiếp hoặc trực tuyến; SIP khác hệ thống, AIP nếu cùng hệ thống hợp lệ; kiểm manifest và lưu biên nhận.
- **FR-18-04:** Đối chiếu biên nhận cơ quan nhận, ghi báo lỗi và duplicate; hệ thống demo kiểm staging chứ không khẳng định đã nhập kho lịch sử.
- **FR-18-05:** Ghi kết quả cơ quan nhận đối với thành phần, metadata, nội dung, thời hạn, mục lục, từng mục; hỗ trợ bổ sung. Yêu cầu cập nhật: Phản hồi từng mục và quá hạn bên nhận không thay quyết định pháp lý, không xóa nguồn khi gửi gói. Điểm kiểm soát v4.3: [CP53, QT23, FR-18-05.10] Phân biệt trùng trong cùng lần nộp phải không tiếp nhận, trùng tồn kho để viên chức bên nhận xem xét từng mục; ghi báo cáo nghiệp vụ, danh mục đạt/không đạt và đề xuất trình duyệt.
- **FR-18-06:** Ghi quyết định và biên bản thực tế của cơ quan có thẩm quyền, phần đạt/không đạt; chỉ cập nhật trạng thái căn cứ chứng cứ. Điểm kiểm soát v4.3: [CP54, QT23, FR-18-06.12] Ghi quyết định, báo cáo, mục lục duyệt và biên bản đúng chủ thể; nhánh giấy bên nhận có ý kiến bằng văn bản tối đa 30 ngày từ tiếp nhận đề nghị theo Điều 5 TT06; không áp cho hiện hành.
- **FR-18-07:** Cung cấp bộ kiểm thử SIP/AIP, mô phỏng phản hồi tiếp nhận để demo; thao tác pháp lý của kho lịch sử chỉ ghi nhận hoặc tích hợp nếu có thẩm quyền.

**UC-18:** Đăng ký → phản hồi → chuẩn bị/nộp gói → biên nhận → bổ sung → ghi quyết định/biên bản.

**EX-18:** Thiếu gói, nhận một phần, trả lại, mất kết nối: ghi đúng từng mục, retry và bổ sung.

**BR-18:** TT05 Điều 20–25; không tự nhận mình là lưu trữ lịch sử, không thay quyền quyết định.

**AC-18:** SIP sai bị chặn; trạng thái đã tiếp nhận chỉ xuất hiện khi có chứng cứ hợp lệ; mô phỏng được gắn nhãn.

### 2.19. Quản lý hợp đồng và chi phí dự án (M19)

**Ưu tiên:** P2 | **Truy vết:** MR nghiệp vụ thương mại, không phải Điều 5–9 trực tiếp

**Tác nhân:** Kinh doanh, PM, kế toán, người duyệt, khách hàng.

**Tiền điều kiện:** Hợp đồng, báo giá, đơn vị tính, định mức.

**Đầu ra:** Hợp đồng/phụ lục phiên bản, dự toán, chi phí thực tế, báo cáo.

**Yêu cầu chức năng**

- **FR-19-01:** Quản lý báo giá, hợp đồng, phạm vi, đơn giá, đơn vị tính, mốc bàn giao/thanh toán, điều kiện nghiệm thu; tham chiếu hồ sơ khách hàng M23. Yêu cầu cập nhật: Ghi báo giá đã gửi, hết hạn, khách từ chối/rút hoặc thay đổi theo phiên bản. Hợp đồng chỉ hiệu lực khi đủ chữ ký/điều kiện theo thẩm quyền; thay đổi phạm vi bằng phụ lục được duyệt. Điểm kiểm soát v4.3: [CP04, QT02, FR-19-01.10] Trình duyệt báo giá nội bộ trước gửi, khách hàng yêu cầu hiệu chỉnh thì tạo revision, gửi lại; từ chối/rút/hết hạn kết thúc báo giá.
- **FR-19-02:** Hệ thống phải duyệt phiên bản/phụ lục thay đổi khối lượng, đơn giá hoặc hạn; ngăn sửa đè hợp đồng đã duyệt. Yêu cầu cập nhật: Sau phụ lục hợp lệ phát sự kiện điều chỉnh kế hoạch M02 và grant M23, không hồi tố tùy tiện. Điểm kiểm soát v4.3: [CP05, QT02, FR-19-02.05] SP01: lập phụ lục, tạm dừng, gia hạn hoặc chấm dứt; đối soát giấy, dữ liệu, nghĩa vụ và quyền trước thanh lý; không sửa đè hợp đồng.
- **FR-19-03:** Hệ thống phải lập dự toán nhân công, thiết bị, vật tư; ghi chi phí phát sinh theo chứng từ và người duyệt.
- **FR-19-04:** P2 (mở rộng, không chặn nghiệm thu MVP): Hệ thống phải đối chiếu sản lượng thực hiện với số đạt nghiệm thu duy nhất; tính giá trị phải thu theo hợp đồng và điều chỉnh được duyệt.
- **FR-19-05:** Hệ thống phải theo dõi tạm ứng, công nợ, quyết toán, chi phí/lợi nhuận dự kiến và thực tế; xuất báo cáo. Yêu cầu cập nhật: Tổng hợp chi phí dự án từ FR-19-03, doanh thu/khoản thu và hoàn tiền từ M20; đối chiếu công nợ theo hợp đồng. Điểm kiểm soát v4.3: [CP70, QT29, FR-19-05.08] Công nợ thương mại độc lập phí khai thác, tạm ứng/thu một phần/đủ; quyết toán và đóng dự án sau đối soát giấy, gói, hold, nghĩa vụ; gọi SP01.
- **FR-19-06:** Hệ thống phải liên kết thanh toán M20 theo khoản phải thu, không tự gọi là hóa đơn điện tử hợp pháp; đối soát khác biệt.

**UC-19 – Luồng chính:** Báo giá → hợp đồng duyệt → dự toán → ghi chi phí → nghiệm thu → xác định khoản phải thu → đối soát/quyết toán.

**EX-19 – Luồng ngoại lệ:** Vượt khối lượng/dự toán, đổi đơn giá, nghiệm thu bị thu hồi: trình phụ lục/điều chỉnh; không ghi trùng doanh thu.

**BR-19 – Quy tắc nghiệp vụ:** Tiền dùng số thập phân chính xác, đơn vị tiền và quy tắc làm tròn thống nhất; chỉ tính theo hợp đồng đã duyệt; không mặc định phí lưu trữ công bằng giá hợp đồng dịch vụ.

**AC-19 – Tiêu chí nghiệm thu:** Lô nghiệm thu lại không cộng trùng; phụ lục lưu phiên bản; dự toán so thực tế khớp chi phí; tính toán kiểm bằng dữ liệu mẫu có thể đối chiếu.

**Giới hạn thẩm quyền/phạm vi:** M23 sở hữu dữ liệu khách hàng; M19 sở hữu báo giá, hợp đồng, chi phí, công nợ.

### 2.20. Tích hợp thanh toán thực tế (M20)

**Ưu tiên:** P2 | **Truy vết:** PL Điều 36,39,46 về phí; MR cổng thanh toán và hợp đồng

**Tác nhân:** Người trả, kế toán, cổng thanh toán, cán bộ.

**Tiền điều kiện:** Khoản phải thu/phiếu phí hợp lệ, tài khoản merchant và môi trường.

**Đầu ra:** Giao dịch, biên nhận, kết quả đối soát, hoàn/điều chỉnh nếu đủ điều kiện.

**Yêu cầu chức năng**

- **FR-20-01:** Hệ thống phải tạo khoản phí hoặc công nợ thương mại tách loại, khoản được duyệt, số tiền, tiền tệ, đối tượng và mã idempotency.
- **FR-20-02:** P2 (mở rộng, không chặn nghiệm thu MVP): Hệ thống phải tạo phiên thanh toán qua adapter nhà cung cấp đã chọn, điều hướng checkout; không thu thập dữ liệu thẻ nhạy cảm.
- **FR-20-03:** Hệ thống phải nhận webhook ký xác thực, kiểm merchant, mã đơn, số tiền/tiền tệ, trạng thái; chống replay.
- **FR-20-04:** Hệ thống phải đối soát trạng thái qua API nhà cung cấp hoặc báo cáo; xử lý pending/failed/expired/paid; không tin trạng thái return URL từ trình duyệt.
- **FR-20-05:** Hệ thống phải xác nhận phí/thanh toán thủ công hoặc miễn phí hợp lệ đúng một lần, phát quyền cho M09/M10/M14 khi đủ điều kiện, xử lý chứng từ qua FR-20-07; webhook và công nợ thật ở GĐ4, không mô phỏng tiền như thật. Điểm kiểm soát v4.3: [CP69, QT29, FR-20-05.07] GĐ2 thu phí khai thác thủ công/miễn giảm theo yêu cầu đã duyệt; GĐ4 thanh toán cổng, không tự tạo giao dịch thật; chỉ xác nhận điều kiện để M09/10/14 cấp kết quả.
- **FR-20-06:** Hệ thống phải ghi biên nhận, điều chỉnh/hoàn tiền theo chính sách và quyền duyệt, chạy đối soát sai lệch. Yêu cầu cập nhật: Phát sự kiện cập nhật hoặc đảo công nợ qua M19 sau đối soát GĐ4. Phát sự kiện điều chỉnh hoặc đảo giao dịch/công nợ theo kỳ và chứng từ thay thế; giữ nguyên lịch sử. Điểm kiểm soát v4.3: [CP71, QT29, FR-20-06.07] SP18: lỗi/pending/expired/paid, hoàn tiền, chứng từ thay thế và reversal theo kỳ, đối soát đúng một lần; không cấp quyền lại khi webhook replay.
- **FR-20-07:** Hệ thống phải quản lý biên nhận chứng từ thủ công, điều chỉnh có thẩm quyền và trạng thái quyền khai thác; không tạo giao dịch cổng giả; tích hợp hoàn tiền thật ở GĐ4. Yêu cầu cập nhật: Tạo và tra cứu biên nhận thanh toán. GĐ2: người có thẩm quyền xác nhận lại hoặc điều chỉnh chứng từ nộp phí thủ công có lý do và audit; không giả lập thanh toán thật. Đính kèm chứng từ thay thế hoặc xác nhận miễn/giảm phí, liên kết bản cũ và lý do. Đối soát chứng từ điều chỉnh với quyền chưa sử dụng; phát sự kiện bù trừ, không cấp trùng.

**UC-20 – Luồng chính:** Khoản phải thu → checkout → webhook xác minh → đối soát → paid → mở quyền/cập nhật kế toán → biên nhận.

**EX-20 – Luồng ngoại lệ:** Webhook trùng, sai số tiền, thanh toán đến muộn, hủy hoặc mất mạng: không cấp sai quyền; giữ chờ đối soát, hỗ trợ xử lý/hoàn theo quy chế.

**BR-20 – Quy tắc nghiệp vụ:** Không lưu bí mật trong log; chỉ sandbox mặc định; live cần hợp đồng merchant, biểu phí hợp pháp, chứng từ/quy trình hoàn tiền và phê duyệt; không coi thanh toán thành công là quyền xem mọi tài liệu.

**AC-20 – Tiêu chí nghiệm thu:** Webhook trùng chỉ xác nhận một lần; webhook giả/sai tiền bị chặn; return URL giả không mở quyền; test sandbox trả đủ trạng thái; live là tiêu chí có điều kiện, chưa nghiệm thu khi thiếu merchant.

**Giới hạn thẩm quyền/phạm vi:** Khoản dịch vụ thương mại không đồng nhất với phí khai thác theo quy định; thanh toán thực tế là mở rộng.

### 2.21. Tích hợp thiết bị và giám sát khu vực số hóa (M21)

**Ưu tiên:** P2 | **Truy vết:** PL Điều 7, 9; MR adapter/giám sát

**Tác nhân:** Kỹ thuật, PM, bảo vệ, scan operator.

**Tiền điều kiện:** Thiết bị được chấp thuận, khu vực, quyền và profile.

**Đầu ra:** Danh mục thiết bị, phiên scan, log, cảnh báo và hồ sơ giám sát.

**Yêu cầu chức năng**

- **FR-21-01:** Hệ thống phải quản lý thiết bị scanner/máy trạm/phương tiện lưu trữ, tình trạng, kiểm tra an toàn, vị trí, đợt được phép sử dụng. Yêu cầu cập nhật: Quản lý hồ sơ kiểm tra an toàn, đợt sử dụng, kết quả và hạn phê duyệt thiết bị.
- **FR-21-02:** Hệ thống phải kết nối scanner qua local agent/SDK phù hợp hoặc nhập file từ thư mục được quản lý; gắn job/lô và thông số thu nhận.
- **FR-21-03:** Hệ thống phải theo dõi trạng thái job, lỗi kẹt/thiếu trang/mất kết nối, retry an toàn, ghi thời điểm và định danh thiết bị.
- **FR-21-04:** Hệ thống phải quản lý nhật ký vào/ra, cam kết, checklist khu vực, thiết bị được phép; quản lý hồ sơ kiểm tra và xóa dữ liệu thiết bị khi rời khu vực theo quy trình. Gọi hồ sơ thiết bị FR-21-01; duy nhất danh sách người ra/vào/cam kết. Yêu cầu cập nhật: GĐ1 lập checklist thủ công và bằng chứng giám sát thực tế 24/7 khi Điều 5–7 TT05 áp dụng; GĐ4 tích hợp tự động, không hoãn nghĩa vụ thực tế. Điểm kiểm soát v4.3: [CP72, QT30, FR-21-04.11] GĐ1 checklist thực tế: cam kết, kiểm thiết bị trước/sau, cấm đồ dùng/thiết bị cá nhân theo Điều 7, nhật ký vào/ra, giám sát 24/7 trong đợt, khóa và niêm phong khi người cuối rời, xử lý dữ liệu thiết bị trước mang ra.
- **FR-21-05:** P2 (mở rộng, không chặn nghiệm thu MVP): Hệ thống phải tích hợp hệ thống giám sát được phép để ghi trạng thái, thời gian, liên kết bằng chứng và cảnh báo gián đoạn; giới hạn người xem/phạm vi và thời hạn theo quy định. Điểm kiểm soát v4.3: [CP73, QT30, FR-21-05.03] GĐ4 nhận trạng thái giám sát/cảnh báo mất kết nối liên tục, không giả log; giới hạn quyền xem/trích xuất, giữ bằng chứng và báo sự cố cho chủ thể có quyền.
- **FR-21-06:** Hệ thống phải kiểm tra khả năng trích xuất hồ sơ hoạt động của khu vực, ghi sự cố và bàn giao bằng chứng cho người có thẩm quyền.

**UC-21 – Luồng chính:** Đăng ký thiết bị → kiểm tra/phê duyệt → gán khu vực/lô → scan/nhận tệp và log → giám sát → xử lý sự cố → đóng phiên/kiểm soát thiết bị rời khu vực.

**EX-21 – Luồng ngoại lệ:** Thiết bị chưa duyệt, scanner offline, camera gián đoạn, mất log: chặn hoặc tạm dừng theo quy chế, báo người phụ trách; không giả lập chứng cứ thực.

**BR-21 – Quy tắc nghiệp vụ:** Không thu âm/nhận diện khuôn mặt mặc định; kiểm soát truy cập camera; giám sát 24/7 theo Điều 7 là điều kiện vận hành thật, không chứng nhận chỉ bằng dashboard; không dùng điện thoại cá nhân làm scanner tại khu vực được quản lý theo Điều 7.

**AC-21 – Tiêu chí nghiệm thu:** Thiết bị chưa được duyệt không khởi tạo job; scan retry không trùng; mô phỏng mất kết nối sinh cảnh báo; kiểm thử adapter bằng dữ liệu giả; tích hợp camera/scanner thật chỉ nghiệm thu khi có thiết bị và cho phép.

### 2.22. Quản trị doanh nghiệp, nhân sự và cấu hình tổ chức (M22)

**Ưu tiên:** P0

**Tác nhân:** Quản trị doanh nghiệp, nhân sự, ATTT, quản trị kỹ thuật.

**Tiền điều kiện:** Doanh nghiệp duy nhất, hồ sơ cấu hình và chính sách được duyệt.

**Đầu ra:** Tài khoản, phòng ban, chức danh, vai trò, cấu hình và lịch sử.

**Yêu cầu chức năng**

- **FR-22-01:** Quản lý hồ sơ pháp nhân duy nhất, thông tin liên hệ, đại diện và cấu hình định danh dùng trong chứng từ.
- **FR-22-02:** Thiết lập một lần hạ tầng ứng dụng, cơ sở dữ liệu, lưu tệp, tìm kiếm, cấu hình và kiểm tra tình trạng. Yêu cầu cập nhật: Quản lý tham chiếu bí mật qua vault M12, không lưu key ở cấu hình tổ chức.
- **FR-22-03:** Quản lý nhân viên và tài khoản khách hàng được mời, phân biệt tình trạng lao động với tài khoản và quyền dự án. Hỗ trợ nhập/xuất danh sách nhân viên từ file mẫu và xóa mềm/chấm dứt tài khoản theo policy, giữ chứng cứ và lịch sử thao tác. Yêu cầu cập nhật: Khóa, mở khóa, chấm dứt tài khoản theo thẩm quyền; M12 thu hồi phiên và token.
- **FR-22-04:** Quản lý phân công nhân sự vào dự án/lô, ủy quyền có hạn và bàn giao công việc; không cấp quyền vượt chính sách M12.
- **FR-22-05:** Quản lý phòng ban, vai trò, thẩm quyền, danh mục cấu hình và biểu mẫu phiên bản hóa; M12 thực thi quyền và kiểm soát truy cập. Yêu cầu cập nhật: Xem vai trò hệ thống, nhân viên và đại diện khách hàng theo phạm vi. Tạo vai trò theo thẩm quyền, không tạo quản trị tenant hoặc mặc nhiên cấp quyền pháp lý cho đại diện khách hàng.
- **FR-22-06:** Theo dõi dung lượng, hàng đợi và năng lực nhân sự/thiết bị toàn hệ thống, cấu hình giới hạn an toàn. Hiển thị vận hành dùng nguồn telemetry/ticket M12, M26, không lưu ticket lặp.
- **FR-22-07:** Quản lý bảo trì, sự cố và phục hồi hoạt động; không làm mất nghĩa vụ bảo quản và hoàn trả.
- **FR-22-08:** Theo dõi bàn giao hồ sơ công việc, quyền, tài sản, thiết bị và trách nhiệm khi thay nhân sự hoặc tổ chức doanh nghiệp. Yêu cầu cập nhật: Ghi căn cứ chuyển giao trách nhiệm khi tổ chức lại/giải thể/phá sản nếu áp dụng, chủ thể nhận, nghĩa vụ bảo quản và chứng cứ.
- **FR-22-09:** P2 (mở rộng, không chặn nghiệm thu MVP): Lập kế hoạch xuất, lưu giữ và chuyển giao khi doanh nghiệp ngừng hệ thống; không tự hủy dữ liệu có nghĩa vụ lưu giữ.
- **FR-22-10:** Quản trị viên xem chỉ số kỹ thuật tối giản; truy cập nội dung khẩn cấp phải có phê duyệt riêng, MFA, phạm vi hẹp, thời hạn và audit. Điểm kiểm soát v4.3: [CP02, QT01, FR-22-10.13] Truy cập khẩn cấp có phê duyệt riêng, MFA, hạn và phạm vi; theo dõi bất thường, khóa phạm vi và xử lý sự cố SP15.

**UC-22:** Cấu hình → tài khoản → phân công → vận hành → thay đổi/bàn giao → thu quyền.

**EX-22:** Lời mời hết hạn, xung đột vai trò, sự cố, nghỉ việc: chặn hoặc xử lý theo quy trình.

**BR-22:** Không cấp quyền đọc nội dung mặc định cho quản trị kỹ thuật; không tạo môi trường riêng theo khách hàng.

**AC-22:** Tài khoản nghỉ việc mất quyền; thay phân công không làm mất lịch sử; truy cập khẩn cấp có audit.

### 2.23. Quản lý khách hàng, phạm vi dịch vụ và phối hợp khách hàng (M23)

**Ưu tiên:** P0

**Tác nhân:** Kinh doanh, PM, đại diện khách hàng, cán bộ lưu trữ, ATTT.

**Tiền điều kiện:** Khách hàng xác minh, hợp đồng/căn cứ, danh mục và quyền đã duyệt.

**Đầu ra:** Hồ sơ khách hàng, phạm vi dịch vụ, hồ sơ ủy quyền và biên nhận.

**Yêu cầu chức năng**

- **FR-23-01:** Quản lý khách hàng như đối tượng nghiệp vụ: mã, thông tin, loại tổ chức, đại diện và đầu mối; không tạo môi trường phần mềm riêng.
- **FR-23-02:** Ghi nhận yêu cầu, loại dịch vụ, chủ sở hữu, người quản lý hợp pháp, danh mục tài liệu và văn bản ủy quyền; liên kết hợp đồng M19 và dự án M02. Tham chiếu hợp đồng, phụ lục M19; lưu grant/ủy quyền pháp lý riêng.
- **FR-23-03:** Quản lý cấp, duyệt, sửa, thu hồi quyền theo dự án, lô, đối tượng, phiên bản, hành động, hạn; áp dụng M12 trên mọi kênh. Yêu cầu cập nhật: Gọi authorization engine M12 trước job và công bố, không duy trì ACL thứ hai. Điểm kiểm soát v4.3: [CP03, QT01, FR-23-03.19] Cấp quyền tạm hoặc gia hạn/thu hồi theo sự kiện độc lập; hết hạn tự vô hiệu phiên, cache, URL, job trước công bố; lưu chứng cứ.
- **FR-23-04:** Trao đổi danh mục, snapshot và chứng từ đã được phép qua cổng dùng chung hoặc ngoại tuyến có biên nhận; không mở CRUD kho. Một ledger receipt theo item/version; FR-23-06 đối soát phản hồi trên cùng ledger.
- **FR-23-05:** Quản lý lịch sử người giữ, chủ thể quản lý, quyền sở hữu và các quyền xử lý được giao; không mặc định chuyển thẩm quyền.
- **FR-23-06:** Theo dõi phản hồi từng mục, nhận một phần, từ chối, bổ sung phiên bản mới và đối soát; M15 quyết định nghiệm thu. Đối soát nhận và phản hồi cùng ledger FR-23-04, không tạo bản ghi receipt thứ hai.
- **FR-23-07:** Thu hồi ủy quyền và quyền truy cập khi hết hạn/chấm dứt; chặn tác vụ mới, kiểm công bố kết quả và ghi nhận bản đã giao.
- **FR-23-08:** Quản lý thông báo, lịch hẹn, trao đổi và bằng chứng theo dự án, chỉ chứa dữ liệu được phép. Phát event nghiệp vụ cho FR-23-11 gửi, retry, inbox và ghi trạng thái.
- **FR-23-09:** Quản lý tranh chấp số lượng, trạng thái, mất kết nối và hold; phối hợp M03/M15/M19 và giữ bằng chứng.
- **FR-23-10:** Kiểm tra nghiệm thu, giấy hoàn trả, quyết toán, nghĩa vụ bảo quản và thu quyền; không xóa hồ sơ lưu trữ chính thức.
- **FR-23-11:** P0: Quản lý mẫu/kênh thông báo nghiệp vụ và inbox người dùng; chỉ gửi thông tin được phép; cấu hình email dùng tham chiếu bí mật M12, không lộ nội dung hạn chế.

**UC-23:** Tiếp nhận yêu cầu → xác minh → xác nhận phạm vi → phân quyền → phối hợp → bàn giao → thu quyền/đóng.

**EX-23:** Sai đối tượng, hết ủy quyền, sai lệch giao nhận, hold: dừng và đối soát.

**BR-23:** Khách hàng là dữ liệu chủ; quyền giữ/scan không mặc nhiên là quyền sở hữu, ký, cung cấp, hủy.

**AC-23:** Đại diện chỉ xem nội dung đã công bố; hết hạn chặn job mới; không đóng nếu còn giấy/hold chưa giải quyết.

### 2.24. Thu thập và tích hợp dữ liệu đa nguồn (M24)

**Ưu tiên:** P0 cho upload/scan, import danh mục, kiểm tra và truy vết; P1 cho connector API/CSDL chỉ đọc, lịch đồng bộ; P2 cho hạ tầng ingestion quy mô lớn. **Truy vết:** TK [T1] US-02.1–02.5; [T2] SVC-02; phối hợp M03–04, M17, M21, M23. Thu thập dữ liệu không đồng nghĩa thu nộp lưu trữ chính thức.

**Tác nhân:** Data steward/quản trị nguồn, PM, nhân viên scan/biên mục, người nộp, kỹ sư dữ liệu, QC; bên sở hữu nguồn duyệt kết nối/chia sẻ.

**Tiền điều kiện:** Dự án đang hoạt động; nguồn dữ liệu có căn cứ sử dụng, phân loại tiếp cận và quyền đích; lô/dự án hoặc nghiệp vụ import/nộp hợp lệ. Nhân viên chỉ nhận phần khách hàng đã cho phép theo M23.

**Đầu ra:** Source catalog, cấu hình kết nối phiên bản, ingestion batch/record có trạng thái, bản nguồn RAW/quarantine, mapping, danh sách lỗi, receipt nhập, job xử lý đúng loại. M24 không tự tạo AIP đã nhập kho.

- **FR-24-01:** Danh mục nguồn (Source Catalog) theo khách hàng, mô tả owner, hệ thống nguồn, loại nguồn (scan, file, bảng tính/XML/JSON, API, CSDL; log vận hành nếu được phép), phạm vi, mức tiếp cận, mục đích, người duyệt, credential reference và trạng thái; không lưu secret dạng rõ.
- **FR-24-02:** Wizard cấu hình nguồn theo loại: định nghĩa nguồn → kiểm tra/mapping/rule và chọn đích → preview/duyệt kích hoạt. Quản trị doanh nghiệp không tự mở nguồn nội dung nếu thiếu quyền nghiệp vụ; kiểm tra kết nối đọc tối thiểu và allowlist endpoint.
- **FR-24-03:** Tiếp nhận file đơn/hàng loạt, scan theo lô đã cấp, danh mục Excel/CSV/XML/JSON; khai báo thư mục hoặc manifest có giới hạn, nhận từng mục và tiến độ, kiểm tổng trang/tệp/mã nguồn; không xem file import là tài liệu chính thức. Yêu cầu cập nhật: Tiếp tục upload gián đoạn theo session được phép, giới hạn dung lượng và TTL; đối chiếu checksum cuối và tránh trùng item.
- **FR-24-04:** P1: adapter API/CSDL read-only cho nguồn được duyệt, hỗ trợ phân trang, lịch chạy thủ công/định kỳ, cursor/high-watermark nếu nguồn hỗ trợ, timeout, retry giới hạn; không ghi ngược CSDL nguồn; không coi đây là CDC transaction-log. Điểm kiểm soát v4.3: [CP13, QT06, FR-24-04.05] GĐ3 lập lịch connector read-only, theo dõi cursor/watermark, dừng khi nguồn ngừng hoặc mất quyền; không ghi ngược nguồn.
- **FR-24-05:** Kiểm tra MIME thực tế, dung lượng, file lỗi/mã hóa chưa được phép, checksum, mã độc, zip bomb/path traversal, schema/required fields và số lượng; tệp lỗi quarantine có quyền riêng; không đưa vào OCR, vector, báo cáo chính thức. Yêu cầu cập nhật: File quarantine không truy cập trực tiếp; kiểm hash hoàn chỉnh, đường dẫn, quyền và kích thước trước nhận.
- **FR-24-06:** Rule engine cấu hình theo khách hàng/nguồn/version: required, type, regex/enum, range, date, trim, chuẩn hóa Unicode, ánh xạ/đổi tên trường; không cho chạy mã tùy ý; giữ raw và kết xuất derived data riêng.
- **FR-24-07:** Dry-run trên mẫu (ví dụ tối đa 20 dòng cấu hình), hiển thị trước/sau và lỗi từng trường, không ghi dữ liệu chính thức; phát hiện schema drift, yêu cầu xem xét mapping mới; chỉ duyệt version mới sau khi preview.
- **FR-24-08:** Ghi provenance từng mục: khách hàng, dự án, đơn vị nguồn (nếu có), source_id, external_id, source_version, ingestion batch/item, timestamp, checksum, mapping version, người nhận; duplicate theo source identity/version và hash trong phạm vi được phép, không tiết lộ bản của khách hàng/dự án khác.
- **FR-24-09:** Định tuyến theo nội dung: scan/image hoặc PDF thiếu lớp text phù hợp → OCR; PDF có text/Word → parser, đánh giá chất lượng text và fallback OCR nếu cần; bảng/XML/JSON → parser/validator/mapping; gói SIP/AIP → luồng kiểm gói M16/M18. Không OCR bắt buộc toàn bộ; không OCR làm thay đổi bản điện tử có chữ ký.
- **FR-24-10:** Hàng đợi theo khách hàng, retry item/lô có idempotency key, phân biệt lỗi tạm thời/lỗi nghiệp vụ; danh sách dead-letter/lỗi, sửa mapping hoặc nguồn và chạy lại đúng version, không ghi trùng; hủy job chưa công bố, không xóa dữ liệu nguồn trái quyền. Điểm kiểm soát v4.3: [CP14, QT06, FR-24-10.01] Tạm dừng/tiếp tục, phân loại lỗi retryable và dead-letter, chạy lại item cùng idempotency key; invoke M04/M17/M16 thay vì OCR hoặc tạo RAW lần nữa.
- **FR-24-11:** Đối soát batch: tổng nhận, hợp lệ, lỗi, trùng, đã xử lý, chờ; phát hành receipt kỹ thuật theo item/attempt và kết xuất lỗi có quyền; chấp nhận một phần theo policy, không tự coi receipt kỹ thuật là nghiệm thu/nộp lưu. Điểm kiểm soát v4.3: [CP15, QT06, FR-24-11.01] Xác nhận phần hợp lệ từng item, cấp receipt kỹ thuật riêng, tổng lỗi/trùng/chờ đối soát; không coi đối tượng lỗi là đã nhận chính thức.
- **FR-24-12:** Nguồn do khách hàng hoặc cơ quan cung cấp phải đi qua M23: xác nhận danh mục, mục đích, quyền, hạn; ingest vào staging dự án; thu hồi quyền dừng job mới và chặn công bố, không xóa bản nguồn.

**UC-24:** Đăng ký nguồn → duyệt quyền → cấu hình rule/mapping → dry-run → kích hoạt → nhận file/bản ghi → quarantine/validate/dedup → lưu RAW và provenance → định tuyến parser/OCR/kiểm gói → đối soát → chuyển M04/M17 hoặc M16 theo loại.

**EX-24:** Nguồn mất kết nối, schema đổi, tệp độc, checksum sai, một số dòng lỗi, quyền hết hạn: dừng phần liên quan, giữ dữ liệu hợp lệ, log nguyên nhân, duyệt mapping hoặc retry đúng item; không tạo bản chính thức.

**BR-24:** Bên nguồn và dự án đích có căn cứ/quyền riêng; M17 quản lý chuyển đổi lịch sử và đề án migration, dùng engine của M24 chứ không tạo hai pipeline import độc lập. M03 xử lý giấy vật lý; M24 chỉ nhận đầu vào số/danh mục. Nguồn log kỹ thuật chỉ dùng mục đích vận hành, không mặc định là tài liệu lưu trữ.

**AC-24:** Upload 3 nguồn (scan/PDF text/CSV) định tuyến đúng; file lỗi bị quarantine; dry-run 20 dòng không ghi dữ liệu chính thức; import 100 dòng 3 lỗi có đối soát, replay không nhân đôi; connector hết grant không đọc nguồn mới; test P1 với API giả/DB mẫu read-only.

### 2.25. Quản lý metadata động, loại tài liệu và cấu hình trích xuất AI (M25)

**Ưu tiên:** P0 cho cấu hình form/schema theo loại và khách hàng, validation, version, trích xuất có căn cứ; P1 cho Prompt Studio, prompt-to-schema có kiểm soát và so sánh; P2 cho model optimization chuyên sâu. **Truy vết:** TK [T1] US-01.2, US-04.3–04.6, US-05.2–05.4; [T2] SVC-04/05; Điều 4 và profile phụ lục áp dụng đã dẫn tại M01/M06/M16.

**Tác nhân:** Quản trị metadata/khách hàng, cán bộ lưu trữ được phân quyền, chuyên gia nghiệp vụ, AI engineer, biên mục, QC; người duyệt mẫu khác người đề xuất khi nhạy cảm.

**Tiền điều kiện:** Loại đối tượng (phông/hồ sơ/tài liệu), profile lưu trữ, khách hàng, danh mục ngành/loại văn bản và thẩm quyền; mẫu tài liệu được phép sử dụng.

**Đầu ra:** Metadata schema version, form động, extraction profile/prompt version, mapping chuẩn, kết quả AI có nguồn và metadata revision được xác minh.

- **FR-25-01:** Bộ schema lưu trữ chuẩn phiên bản hóa theo cấp đối tượng/phụ lục/profile áp dụng; trường hệ thống bắt buộc, kiểu/độ dài/cardinality, điều kiện, danh mục và mapping xuất gói; chỉ role quản trị chuẩn có quyền đề xuất thay đổi qua quy trình duyệt, khách hàng không xóa/đổi kiểu tùy tiện.
- **FR-25-02:** Bộ mẫu nghiệp vụ theo ngành dùng chung (seed mẫu hành chính, hợp đồng, hóa đơn; ngành khác cấu hình), cấu hình khách hàng kế thừa và thêm trường tùy chọn/điều kiện theo loại tài liệu; ưu tiên chuẩn → ngành → khách hàng, không override quy định bắt buộc; mẫu ngành không mặc nhiên là chuẩn pháp lý.
- **FR-25-03:** Quản lý loại tài liệu, tên/mã trường bất biến, label, datatype, required, enum, regex/range, default, repeatable/group/table, thứ tự, visible/editable, mức nhạy cảm, quyền cấp trường; schema và form sinh tự động, không sửa DB mỗi khi thêm trường tùy chỉnh. Yêu cầu cập nhật: Cấu hình visible/editable, độ nhạy cảm và quyền đọc/sửa/xuất riêng; field ACL thực thi qua M12 và FR-25-13. Tự sinh form, xem trước cấu hình và schema bằng một form renderer dùng chung.
- **FR-25-04:** Quy trình draft → validate → preview → approved → published → retired; kiểm trùng key, kiểu, rule xung đột, mapping chuẩn và compatibility; công bố theo khách hàng/loại, ngày hiệu lực, version; lưu diff/actor/approval. Một form renderer FR-25-03 và workflow phê duyệt version; so sánh version không thay phê duyệt. Yêu cầu cập nhật: Khóa trường chuẩn theo profile và phụ lục; bảng ánh xạ chuẩn/tùy chỉnh, kiểu/cardinality và định danh kiểm qua validator. Điểm kiểm soát v4.3: [CP16, QT07, FR-25-04.08] SP06: kiểm tương thích, diff, preview, phê duyệt, publish/retire và rollback bằng phiên bản; kiểm tham chiếu trước retire, giữ lịch sử.
- **FR-25-05:** Tài liệu gắn schema version tại lúc tạo/xử lý, không tự thay metadata đã duyệt/ký. Khi mẫu thay đổi: mô phỏng migration, danh sách ảnh hưởng, chuyển đổi bản nháp có duyệt; bản chính thức sửa theo workflow M01/M05/M06, rollback cấu hình không xóa revision lịch sử. Yêu cầu cập nhật: Đính chính đã công bố gọi M01/M05/M06 khi ảnh hưởng chữ ký/gói; chỉ cập nhật index/BI từ sự kiện revision đã duyệt.
- **FR-25-06:** Phân loại tài liệu trước khi áp mẫu hoặc người dùng chọn trước loại nếu biết; confidence thấp/loại chưa biết/mixed pages → hàng chờ phân loại và split/merge có kiểm chứng; đổi loại cần xác minh lại trường phụ thuộc, lưu phiên bản cũ. Điểm kiểm soát v4.3: [CP20, QT08, FR-25-06.05] Phân nhánh ảnh/PDF text/bảng; mixed pages hoặc loại chưa biết cần phân loại lại, split/merge có kiểm chứng, kiểm lại trường phụ thuộc.
- **FR-25-07:** Extraction Profile gắn schema/version, field extraction mode (OCR/NLP, hệ thống, chính sách, tra cứu, người nhập), hint, synonym, format, few-shot được phép, điều kiện; hỗ trợ tọa độ vùng với mẫu ổn định và layout-aware/semantic extraction với bố cục thay đổi. Tạo profile/mẫu bóc tách từ kết quả OCR mẫu được phép; nhân bản, khôi phục mặc định qua bản nháp có duyệt. Yêu cầu cập nhật: Quản lý nhiều extraction profile theo bố cục, loại tài liệu và version; mẫu ngành/khách hàng tham chiếu profile này.
- **FR-25-08:** AI nhận schema/profile đúng phạm vi khách hàng/dự án và văn bản/vùng ảnh được cấp; trả JSON có cấu trúc, raw value, normalized value, trang/bounding box hoặc đoạn nguồn, confidence và trạng thái; nếu không có bằng chứng trả null/unknown, không sinh giá trị giả. Validator type/business rule độc lập AI.
- **FR-25-09:** Màn hình biên mục song song PDF/TIFF và trường động, highlight vùng nguồn, so sánh giá trị OCR/AI với người sửa; form validate required/conditional/cross-field; lưu reviewer, lý do, version; dữ liệu gợi ý không tự trở thành metadata chính thức.
- **FR-25-10:** P2 (mở rộng, không chặn nghiệm thu MVP): Prompt-to-schema cho phép nhập tiếng Việt (ví dụ thêm trường mã đối tác), AI sinh patch giới hạn thao tác an toàn; xem diff, preview form, dry-run trên mẫu, duyệt và rollback; từ chối xóa trường chuẩn, đổi key/type làm hỏng dữ liệu, truy cập schema khách hàng/dự án khác, prompt gọi tool ngoài quyền.
- **FR-25-11:** P2 (mở rộng, không chặn nghiệm thu MVP): Prompt Studio quản lý/version prompt, ví dụ đã được phép, JSON Schema output, sandbox, so sánh hai prompt/model trên tập mẫu theo field F1/Exact Match, latency và lỗi; activate/rollback có duyệt. Không cho prompt tự cấp quyền hoặc thay schema đang chạy. Cho xem prompt kết xuất và JSON Schema đã render từ mẫu, chạy thử trên file mẫu được phép không ghi vào hồ sơ. Dùng sandbox/benchmark chung FR-04-08, prompt/model là tham số. Yêu cầu cập nhật: Chạy sandbox OCR+bóc tách trên mẫu được phép, hiển thị kết quả/lỗi, không commit hồ sơ. Điểm kiểm soát v4.3: [CP65, QT27, FR-25-11.04] GĐ3 benchmark prompt/model trên tập mẫu hợp pháp, so sánh F1/Exact Match/latency, phê duyệt activate/rollback, sandbox không commit hồ sơ.
- **FR-25-12:** Hệ thống phải ánh xạ schema version sang AIP, kiểm đầy đủ, kiểu, định danh, profile; phần mở rộng không thay trường chuẩn, mật độ quyền theo grant. SIP/DIP vận hành tại FR-16-01 GĐ2. Điểm kiểm soát v4.3: [CP17, QT07, FR-25-12.01] Khóa trường chuẩn theo Điều 4 và phụ lục I–II, kiểm kiểu/cardinality/định danh và mapping XML; GĐ2 bổ sung SIP/DIP theo M16.
- **FR-25-13:** P0: Cấu hình vị trí thao tác trường theo schema version và nhóm, phân công nhân viên M02; kiểm quyền xem/sửa tại API và khi commit; quyền khai thác kho do M12.
- **FR-25-14:** P0: Lưu preset cột/thứ tự/định dạng theo schema, chọn đối tượng theo quyền, preview và xuất Excel/ZIP có manifest; dùng cơ chế job/link ngắn hạn chung, không thay gói SIP/AIP/DIP hoặc BI. Yêu cầu cập nhật: Chỉ xuất trường được policy cho phép hành động export; ẩn UI không đồng nghĩa cấm xuất nhưng không được vượt quyền, dọn kết quả hết hạn qua M26. Điểm kiểm soát v4.3: [CP18, QT07, FR-25-14.02] Preview cột và kiểm quyền export độc lập với visible; job xuất theo version, link hết hạn và gọi SP17.
- **FR-25-15:** P0: Quản lý quy tắc tên từ mã phông/hồ sơ, số thứ tự và trường được phép theo profile; xem trước và kiểm trùng. Tên chuẩn lưu trữ không bị thay bởi tùy biến nội bộ; thực thi qua FR-04-06 trước ký. Yêu cầu cập nhật: Ứng dụng quy tắc tên đã duyệt qua FR-04-06 trước QC/ký, ghi version; một validator chung.
- **FR-25-16:** P0: Lưu revision giá trị metadata riêng với schema version; so sánh thay đổi theo quyền và phục hồi giá trị nháp thành revision mới hoặc đính chính theo workflow chính thức.

**UC-25:** Chọn profile chuẩn → kế thừa mẫu ngành → thêm trường khách hàng → validate/preview/duyệt → publish version → phân loại hoặc chọn loại → chọn extraction profile/model → AI trích xuất JSON và nguồn → người biên mục xác minh → QC → đóng gói theo mapping.

**EX-25:** Schema thiếu trường chuẩn, duplicate key, incompatible type, prompt injection, model không đủ bằng chứng, đổi loại, grant hết hạn: chặn publish hoặc chuyển hàng chờ con người; không ghi sai dữ liệu chính thức.

**BR-25:** Metadata chuẩn là tập field/quan hệ theo profile thực tế, không giả định tất cả doanh nghiệp có cùng field; metadata nghiệp vụ không phải toàn bộ trường bắt buộc Thông tư 05. Phân biệt giá trị AI đề xuất, giá trị hệ thống sinh (checksum, số trang, người thao tác...), và quyết định người có thẩm quyền (thời hạn, mức tiếp cận, ký/hủy...). Dữ liệu nhạy cảm có policy riêng.

**AC-25:** Hai khách hàng cùng có loại hợp đồng nhưng khác 2 trường, preview đúng form và AI chọn đúng schema; thêm trường không sửa bảng chính, version cũ vẫn đọc được; đổi/xóa trường bắt buộc bị chặn; OCR không tìm thấy lãi suất trả null, reviewer quyết định; export gói không nhét field ngoài schema.

### 2.26. Quản lý Data Lake, chất lượng dữ liệu và truy vết nguồn gốc (M26)

**Ưu tiên:** P0 cho 3 vùng logic, immutable source, version, lineage, quality gate; P1 cho quản trị catalog, lifecycle tự động và báo cáo chất lượng; P2 cho lakehouse Iceberg/Atlas/tiering quy mô lớn. **Truy vết:** TK [T1] US-03.1–03.3; [T2] SVC-02–06; [T3] §4.1; phối hợp M04–06,M11–13,M16,M18,M24–25.

**Tác nhân:** Data steward, nhân viên số hóa, QC, cán bộ lưu trữ, kỹ thuật/ATTT, service account có quyền vùng, BI analyst chỉ đọc dataset được cấp.

**Tiền điều kiện:** Ingestion receipt hợp lệ/quarantine, namespace và chính sách khách hàng, định danh đối tượng, grant xử lý còn hiệu lực.

**Đầu ra:** RAW/PROCESSED/CURATED, catalog, lineage/version, quality report, retention/lifecycle và source references. Kho lưu trữ chính thức ARCHIVE/AIP là ranh giới nghiệp vụ riêng; CURATED không thay quyết định nhập kho.

- **FR-26-01:** Tạo phân vùng logic khách hàng/zone/dự án hoặc object_id; RAW lưu bản nguồn nhận được không sửa tại chỗ, checksum SHA-256, nguồn/thời điểm; cơ chế versioning/immutable policy thích hợp; không tuyên bố WORM chứng nhận khi chưa triển khai/kiểm thử Object Lock và chính sách lưu giữ.
- **FR-26-02:** PROCESSED lưu ảnh dẫn xuất, text, layout, JSON AI, staging, lỗi và version; liên kết object/version RAW; thay đổi tạo dẫn xuất mới, staging không xuất hiện trong RAG/DIP/kho chính thức mặc định.
- **FR-26-03:** CURATED chỉ nhận object/version đã đạt quality gate và phê duyệt phù hợp; lưu metadata đã xác minh và tham chiếu file/checksum; AIP/ARCHIVE tạo/nhập qua M06,M07,M18, có trạng thái riêng, không coi RAW/PROCESSED/CURATED đồng nghĩa SIP/AIP/DIP. Dùng transition/transaction promote chung FR-26-07; lưu snapshot và điều kiện từng zone.
- **FR-26-04:** Data Catalog theo khách hàng chứa mô tả dataset/object, owner, zone, schema/version, mức tiếp cận, lineage, retention và trạng thái; chỉ hiện metadata người dùng được xem; tìm kiếm catalog không thay quyền tải file.
- **FR-26-05:** Lineage theo object/version: source → ingestion attempt → RAW → parser/OCR/model/prompt/schema → derived asset → QC/review → CURATED → AIP hoặc dataset/BI index; lưu correlation ID, hash, version và người duyệt. Không giữ nội dung đã hủy trong chứng cứ lineage.
- **FR-26-06:** Data Quality Gate kiểm completeness, validity, uniqueness theo scope, consistency, integrity, field/schema, checksum và trạng thái QC; score tham khảo theo rule version, tiêu chí bắt buộc không bị score cao vượt qua; dữ liệu không đạt đưa rework/quarantine, không promote. Một registry validation dùng chung FR-01-05, FR-24-05/06, FR-05-01; giữ checkpoint ingress, QC, publish.
- **FR-26-07:** Promote giữa vùng qua command có thẩm quyền, kiểm version và QC/approval hiện hành; dùng outbox/reconciliation giữa DB/storage, copy hoặc logical reference có hash/retention phù hợp; xử lý crash tránh object orphan và bản chính thức giả; không share object vật lý xuyên khách hàng mặc định.
- **FR-26-08:** Quản lý version và quyền đọc/tải theo zone; RAW/quarantine hạn chế, PROCESSED chỉ người thực hiện/QC đúng dự án; CURATED theo quyền đối tượng; bàn giao snapshot và receipt M23 không tự thay đổi chủ sở hữu.
- **FR-26-09:** Chính sách lifecycle theo zone, loại, thời hạn và căn cứ; dọn bản tạm chỉ khi đủ điều kiện, không xóa vật lý nếu reference hợp lệ/hold/tranh chấp/bảo quản bắt buộc; không dùng hết TTL để hủy AIP. Xử lý hủy/restore theo M11/M13. Yêu cầu cập nhật: Phân lớp nháp trước tiếp nhận, bản xử lý tạm sau giao kết và bản chính thức; dọn theo căn cứ, TTL, hold và nghĩa vụ từng lớp; không tự xóa AIP chính thức. Điểm kiểm soát v4.3: [CP60, QT26, FR-26-09.09] SP17: timer lifecycle theo lớp dữ liệu, TTL và căn cứ; kiểm hold/tham chiếu/quyền tại lúc dọn; xóa tạm có báo cáo, không hủy AIP; giữ chứng cứ tối thiểu.
- **FR-26-10:** Quản lý dung lượng, số object, kích thước theo khách hàng/zone, cảnh báo ngưỡng tài nguyên, chất lượng theo batch và trạng thái orphan; báo cáo quản trị kỹ thuật chỉ số vận hành tối thiểu, không đọc tên tài liệu; P2 storage tiering tự động. Yêu cầu cập nhật: Cảnh báo đạt ngưỡng tài nguyên.
- **FR-26-11:** Chỉ tạo/cập nhật RAG/BI dataset từ snapshot CURATED và sự kiện nghiệp vụ đã commit được phép; staging dùng dashboard tiến độ dạng telemetry riêng không làm chỉ tiêu chính thức. Khi revoke/hủy/restore, invalidate index/cache/derived data/fact theo M10/M11/M13/M27; dữ liệu tổng hợp giữ khi có căn cứ, không chứa nội dung đã hủy. Yêu cầu cập nhật: Khi revoke chỉ vô hiệu ACL/cache quyền theo phạm vi, không xóa fact chung; hủy theo quyết định mới xóa nội dung dẫn xuất thuộc phạm vi, giữ tổng hợp/chứng cứ hợp pháp. Điểm kiểm soát v4.3: [CP62, QT26, FR-26-11.04] Thu hồi quyền vô hiệu ACL/cache/hội thoại, không xóa fact chung; quyết định hủy mới loại derived/index/embedding theo phạm vi; restore tái kiểm policy; đối soát fact hợp pháp.
- **FR-26-12:** Kiểm tra integrity/catalog reconciliation, phát hiện blob thiếu/hỏng, hash mismatch, reference sai phạm vi khách hàng/dự án, job treo; cách ly, tạo incident, restore từ bản hợp lệ theo M13 và kiểm quyền/tombstone trước publish; không tự ghi đè bản ký nguồn. Sự cố dữ liệu sử dụng ticket/telemetry chung M12, giữ owner dữ liệu. Điểm kiểm soát v4.3: [CP61, QT26, FR-26-12.01] Đối soát catalog/blob/orphan, hash và scope; mở incident SP15, cô lập, gọi M13 phục hồi; không tạo pipeline OCR hay QC thứ hai.

**UC-26:** Nhận bản RAW đã kiểm → lưu dấu nguồn/hash → xử lý tạo bản PROCESSED → QC/data quality gate → reviewer phê duyệt → promote CURATED → M06/M07/M18 xử lý gói/kho chính thức; sau đó index/dataset đủ quyền → giám sát và bảo quản.

**EX-26:** Bản raw bị sửa, hash sai, thiếu file, job crash giữa copy và commit, score đạt nhưng rule bắt buộc fail, tham chiếu ngoài phạm vi khách hàng/dự án, hold hoặc grant hết hạn: chặn promotion, cách ly, retry/đối soát, lập incident.

**BR-26:** RAW là bản nguồn nhận, không đồng nghĩa đã xác thực pháp lý hoặc được giữ vĩnh viễn; CURATED là vùng dữ liệu đạt điều kiện nghiệp vụ đã khai báo, không tự sinh quyền lưu trữ. Data Lake là kho dữ liệu; Data Mart của M27 là lớp phân tích riêng. Không huấn luyện AI xuyên khách hàng vô phép.

**AC-26:** Hash RAW không thay đổi sau OCR; thử sửa nguồn bị từ chối trong workflow; một mục thiếu trường không promote dù DQ score cao; trace được từ dashboard/index về object/version đã duyệt có quyền; crash không sinh bản chính thức trùng; revoke/hold/hủy kiểm soát bản dẫn xuất và backup.

### 2.27. Kho dữ liệu phân tích, BI và báo cáo nghiệp vụ (M27)

**Ưu tiên:** P0 cho chỉ tiêu số hóa/QC/nghiệm thu, kho/khai thác, cô lập BI và đối soát; P1 cho data mart mở rộng hợp đồng/phí, ETL định kỳ, thiết kế báo cáo/form động; P2 cho DWH đa ngành chuyên sâu, Superset/ClickHouse/Airflow nếu có nhu cầu. **Truy vết:** TK [T1] US-07.1–07.3, US-08.1–08.4; [T2] SVC-10; [T3] §6. Không mở rộng phân tích Core Banking, bệnh án, sản xuất hay dự báo tài chính ngoài nghiệp vụ lưu trữ.

**Tác nhân:** Lãnh đạo, PM, kế toán, cán bộ lưu trữ, thủ kho, QC, BI analyst, data engineer; Quản trị kỹ thuật xem số liệu vận hành được phép.

**Tiền điều kiện:** Khách hàng/role/scope và chính sách BI, định nghĩa KPI đã duyệt, nguồn sự kiện nghiệp vụ đã commit hoặc dữ liệu CURATED hợp lệ, dimensional mapping. Không dùng dữ liệu OCR dự thảo làm số liệu nghiệm thu chính thức.

**Đầu ra:** Data mart logic, fact/dimension, ETL run/quality reconciliation, semantic KPI catalog, dashboard, báo cáo lọc quyền và lịch sử xuất.

- **FR-27-01:** Data Mart nghiệp vụ tách logic khỏi OLTP, tối thiểu fact ingestion/digitization/QC/acceptance, archival transfer/loan/access, warehouse snapshot/storage, contract/payment nếu triển khai; dimension date, khách hàng, org unit, project, document type, fond, warehouse, status; grain từng fact định nghĩa tại mục 4.2. Yêu cầu cập nhật: Định nghĩa KPI với grain, trạng thái, mẫu số, thời điểm, cách đếm rescan/rejected, dữ liệu latest/event, reversal và lineage.
- **FR-27-02:** Quản lý nguồn ETL chỉ đọc từ sự kiện commit chính thức, CURATED và snapshot nghiệp vụ được phép; tiến độ thao tác sử dụng dataset telemetry riêng có nhãn; không đọc blob RAW hay text OCR nhạy cảm để báo cáo không cần thiết.
- **FR-27-03:** ETL theo lịch/manual có checkpoint, batch, watermark và event ID/version, upsert idempotent, xử lý cập nhật muộn/đảo giao dịch/phiên bản, retry lỗi và đối soát tổng record; ghi freshness/as_of, lỗi và cảnh báo; không tính lại bằng cộng dồn sự kiện replay. Yêu cầu cập nhật: Theo dõi ETL, cảnh báo stale/chênh lệch và thời điểm as_of theo dataset. Đối soát KPI với OLTP theo phạm vi, xử lý mẫu số bằng 0 hoặc thiếu và sự kiện đảo; không đếm staging là nghiệm thu.
- **FR-27-04:** Semantic KPI Catalog định nghĩa tên, công thức, đơn vị, grain, mẫu số, scope, source, bộ lọc, version và owner; biểu đồ và export dùng cùng metric; phân biệt số hồ sơ/tài liệu/tờ/trang, thời gian OCR và thời gian xử lý end-to-end; mẫu số 0 hiển thị N/A.
- **FR-27-05:** Dashboard quản trị số hóa: lô/hồ sơ/trang đã nhận, đã xử lý, QC đạt/lỗi, rework, sản lượng nghiệm thu, tiến độ và SLA chậm nếu có căn cứ hợp đồng; phân tích theo ngày, đơn vị, dự án, loại và nhân sự trong phạm vi.
- **FR-27-06:** Dashboard lưu trữ: số hồ sơ/tài liệu đã nhập kho, tồn kho và vị trí, dung lượng, chuyển giao lịch sử, hồ sơ sắp hết thời hạn và danh mục xét hủy; không gọi đối tượng hết hạn là đã hủy.
- **FR-27-07:** Dashboard khai thác: yêu cầu/duyệt/từ chối, lượt đọc/cấp bản sao/mượn trả, quá hạn, thời gian xử lý; không nhầm session/stream lặp với lượt khai thác đã định nghĩa.
- **FR-27-08:** Dashboard tài chính dịch vụ: giá trị hợp đồng, sản lượng và khoản đã nghiệm thu, khoản phải thu/đã thu/hoàn/đối soát và chi phí được phép. Tách phí khai thác với dịch vụ số hóa, khách hàng không thấy chi phí nội bộ doanh nghiệp mặc định; không tính webhook trùng, không gọi thu tiền là doanh thu kế toán nếu chưa định nghĩa.
- **FR-27-09:** BI kiểm quyền và phạm vi tại query, aggregate, export và cache; customer_id và project_id là khóa nghiệp vụ, không phải quyền; quản trị kỹ thuật chỉ xem chỉ số vận hành, khách hàng chỉ xem báo cáo dự án được công bố. Kiểm ACL cache/aggregate/drill-down/export qua cùng policy M12; không suy diễn ngoài scope.
- **FR-27-10:** P1: self-service reports trong danh mục dataset/metric đã được duyệt (chọn dimension/metric, filter, chart/table, lưu config phiên bản), preview, publish có role, giới hạn query và export; không cung cấp SQL tùy ý cho người dùng thông thường; không cho filter vượt quyền. Điểm kiểm soát v4.3: [CP66, QT28, FR-27-10.01] Self-service chọn dataset/metric và filter đã duyệt, preview, publish report config phiên bản; không SQL tùy ý; export qua dịch vụ chung.
- **FR-27-11:** Xuất CSV/XLSX/PDF hoặc biểu mẫu DOCX/XLSX được cấu hình phát hành theo quyền; template có version/placeholder allowlist, mapping metric, preview, kiểm lỗi và audit. Mẫu nghiệp vụ chính thức M07/M09/M15/M18/M11 lấy từ luồng nghiệp vụ, BI hỗ trợ thống kê chứ không tự sinh bằng chứng giao nhận/biên bản ký. P1 report studio upload template an toàn, xuất có watermark nếu policy. Dùng export service chung FR-25-14, giữ mẫu báo cáo và grain BI khác metadata. Điểm kiểm soát v4.3: [CP67, QT28, FR-27-11.02] Template version và placeholder allowlist, job export bất đồng bộ kiểm ACL trước giao, link hết hạn; gọi SP17 cleanup.
- **FR-27-12:** P2 (mở rộng, không chặn nghiệm thu MVP): Cập nhật/loại bỏ dữ liệu phân tích khi hủy/thu hồi/grant thay đổi, làm mới cache/export grant và fact/dimension theo căn cứ (tombstone/correction event); phục hồi từ backup kiểm lại policy. Đối soát với dữ liệu nghiệp vụ, giám sát ETL/freshness, không dùng BI thay quyết định pháp lý. Theo dõi monitor ETL/freshness FR-27-03, không tạo scheduler/monitor độc lập. Điểm kiểm soát v4.3: [CP68, QT28, FR-27-12.02] Sự kiện correction/revoke/hủy/restore cập nhật fact/cache theo căn cứ, đối soát grain và as_of, không đếm lại hoặc xóa tổng chung chỉ vì revoke.

**UC-27:** Duyệt nguồn và KPI → ETL từ sự kiện/CURATED → map fact/dimension → quality gate/đối soát → công bố dataset có scope → dashboard/filter/drill-down → xuất báo cáo được phép → làm mới khi sự kiện/rule/quyền thay đổi.

**EX-27:** ETL lỗi/late event, trùng milestone, thiếu dimension hoặc tỷ lệ mẫu số 0, phạm vi khách hàng/dự án sai, export quá giới hạn, report template độc hại, quyền vừa thu hồi: báo freshness/lỗi, không công bố số liệu chưa đối soát, trả N/A, retry/correction, từ chối và audit.

**BR-27:** BI tổng hợp từ nguồn đã định nghĩa, không nhận AI bịa số; đối soát đúng grain, version, phạm vi khách hàng/dự án; không công bố chi phí nội bộ hoặc suy ra dữ liệu ngoài quyền. Báo cáo BI tách bản nháp/official, bản hiện hành và lịch sử có căn cứ; RAG trả lời nội dung theo M10, BI xử lý số liệu cấu trúc.

**AC-27:** Seed 10 mục nghiệm thu, trong đó 7 đạt, replay 1 sự kiện vẫn đúng 7, chỉnh một mục bằng correction đúng số; cùng bộ lọc dashboard và export khớp, đại diện khách hàng khác không thấy số liệu dự án ngoài quyền; khách hàng không thấy chi phí nội bộ doanh nghiệp; drill-down có kiểm quyền, late event cập nhật as_of và đối soát; tỷ lệ mẫu số 0 N/A.


## 3. Luồng nghiệp vụ xuyên phân hệ và trạng thái

| Mã | Luồng chính và điểm kiểm soát | Phân hệ |
|---|---|---|
| WF01 | Yêu cầu → khảo sát hiện trạng → báo giá → duyệt hợp đồng/phạm vi và ủy quyền → lập dự án/lô. Từ chối hoặc điều chỉnh báo giá/phụ lục; không triển khai trái phạm vi. | M23,19,02 |
| WF02 | Giao nhận giấy → kiểm số lượng/tình trạng/niêm phong → nhập tạm hoặc xuất xử lý → giữ chỗ vị trí → scan/kiểm ngay → trả giấy đối chiếu từng mục. Quét lại mở lượt xuất mới; mất/hỏng/thiếu lập biên bản, khóa bước đóng. | M03,08,21,15 |
| WF03 | Phiên quét nháp (nếu đầu vào ảnh) → sắp xếp/ghép PDF → xác nhận M24 → nhận tệp/ảnh → quét mã độc/checksum → RAW → định tuyến OCR hoặc parser → phân loại → schema đúng version → trích xuất có nguồn → biên mục → kiểm ảnh và liên kết tại chỗ → hoàn trả giấy về kho (nếu có) → QC cuối → sửa/review (quét lại gọi WF02) → ký đúng thẩm quyền → AIP → nghiệm thu từng mục → bàn giao. Bản ký không sửa đè. | M24,04,25,26,05,06,15 |
| WF04 | Tài liệu điện tử sẵn có → kiểm danh mục và tệp → dùng parser nếu có text, không ép OCR → AIP/SIP thích hợp → kiểm tra → chủ thể lưu trữ hiện hành xác nhận/hoàn thiện. Thiếu biên nhận không coi đã nhập kho. | M01,07,16,24 |
| WF05 | Đăng ký thu nộp lịch sử → phản hồi cơ quan nhận → SIP khác hệ thống/AIP cùng hệ thống khi hợp lệ → gửi → biên nhận → bổ sung/trả một phần → lưu quyết định và biên bản. Demo không thay cơ quan nhận. | M07,16,18 |
| WF06 | Yêu cầu mượn giấy → kiểm khả dụng/quyền → duyệt → xuất bằng phiếu → theo dõi hạn, gia hạn theo chính sách → trả, kiểm tình trạng → cập nhật vị trí. Quá hạn, mất, hỏng, trả một phần có hồ sơ riêng. | M08,12 |
| WF07 | Đăng ký đọc/cấp bản sao/cung cấp thông tin → kiểm thẩm quyền và mức tiếp cận → duyệt → phí nếu áp dụng → mở phiên đọc hoặc tạo bản sao/DIP → giao → hết hạn/thu hồi và dọn bản tạm. | M09,10,14,16,20 |
| WF08 | Rà soát hằng năm → danh mục hết hạn/trùng và căn cứ → giữ lại hoặc đề nghị hủy → chuẩn bị danh mục/thuyết minh → hội đồng nếu áp dụng, đối chiếu danh mục giữ lại, kiểm trực tiếp, biểu quyết và đủ chữ ký → thẩm định đúng nhánh nếu áp dụng, văn bản phản hồi → quyết định đúng chủ thể → kiểm hold/mượn/tệp dùng chung → thực hiện theo căn cứ, hạn và đối soát backup → biên bản, chứng cứ và hồ sơ thủ tục. | M11,13,08,26 |
| WF09 | Nghiệm thu → ghi sản lượng duy nhất → đối chiếu hợp đồng → khoản phải thu → xác nhận giao dịch/thanh toán → đối soát → quyết toán → kiểm giấy, gói, hold, nghĩa vụ → thu quyền, đóng dự án. | M15,19,20,23 |
| WF10 | Nguồn được duyệt → ingress batch → RAW → parse/OCR → PROCESSED → quality gate → CURATED → dữ liệu nghiệp vụ/ETL theo quyền → Data Mart → BI. RAW không phải AIP, CURATED không phải quyết định lưu trữ. | M17,24–27 |
| WF11 | Sự cố → khóa phạm vi bị ảnh hưởng → đối soát catalog/checksum → phục hồi staging → kiểm quyền, tombstone/hold, hash → publish có duyệt → báo cáo. | M12,13,26 |
| WF12 | Chấm dứt quyền/ủy quyền → chặn truy cập mới → vô hiệu URL/cache/phiên → kiểm job trước công bố → xử lý nghĩa vụ còn lại; bản đã giao không thể đảm bảo thu hồi kỹ thuật. | M22,23,12,26 |

### 3.1. Trạng thái bất biến và chống chồng chéo
| Đối tượng | Trạng thái chính |
|---|---|
| Báo giá/hợp đồng | Nháp → trình duyệt → duyệt/gửi → chấp thuận/ký đủ điều kiện → hiệu lực → phụ lục hoặc kết thúc; báo giá có thể hết hạn/từ chối/rút, giữ phiên bản |
| Dự án | Nháp → kế hoạch duyệt → đang triển khai → tạm dừng/đang sửa → nghiệm thu → bàn giao/quyết toán → đóng |
| Giấy | Tại nơi giao → nhận tạm → trong kho → xuất scan/mượn → trả về kho hoặc hoàn trả khách sau kiểm thực nhận; quá hạn không tự khả dụng, mất/hỏng/thiếu cách ly và xử lý sự cố; chỉ một lượt giữ thực tế tại một thời điểm |
| Phiên quét | Nháp → sắp xếp → chờ xác nhận → đã tiếp nhận hoặc hủy nháp; replay không tạo RAW trùng |
| Vấn đề QC | Mở → xác minh → từ chối / xử lý / chuyển PM → đã giải quyết → đóng hoặc mở lại có lý do |
| Phiên ký | Khởi tạo → chờ kết quả → xác minh → đạt / lỗi / hết hạn; kết quả trái version bị từ chối |
| Phiên bản số | RAW → đang xử lý → metadata dự thảo → QC lỗi/đạt → chờ ký → đã ký/đóng gói AIP staging → nghiệm thu và bàn giao; nhập lưu trữ là trạng thái khác; sửa sau ký tạo version mới |
| Lưu trữ chính thức | Chưa nộp → đã gửi/receipt kỹ thuật → đang kiểm → bổ sung/nhận một phần → xác nhận nhập kho → bảo quản → chuyển giao/hủy theo quyết định |
| Yêu cầu khai thác | Nháp → gửi → duyệt/từ chối → chờ phí nếu có → được đọc/cấp → hết hạn/kết thúc |
| Xét hủy | Ứng viên → danh mục → hội đồng → thẩm định nếu cần → quyết định → đang thực hiện → hoàn thành có đủ bằng chứng hoặc thất bại một phần; hold và giữ lại là nhánh độc lập, tombstone không chứng minh đã hủy |
| Grant | Đề nghị → duyệt → hiệu lực → hết hạn/thu hồi; không tự mở rộng |
| Ingestion | Đã nhận → kiểm → quarantine/RAW → xử lý → quality gate → CURATED hoặc lỗi; replay không tạo trùng |
| Khoản phải thu | Dự kiến → xác nhận → thu một phần/đủ → đối soát → điều chỉnh/hoàn tiền nếu áp dụng |

M01 quản danh mục/mục lục và thư mục làm việc; M02 sở hữu nhóm và phân công, M25 sở hữu cấu hình quyền trường nhập, M12 kiểm quyền và mức tiếp cận. M04 sở hữu phiên quét nháp và điều khiển OCR, M24 sở hữu receipt/job ingress, không tạo pipeline trùng. M05 sở hữu vấn đề/QC, M06 phiên ký, M09 dẫn xuất khai thác và watermark, M25 tên/xuất metadata, M11 hồ sơ xét hủy, M26 dọn tạm theo policy. Cấm đóng dự án khi chưa trả giấy hoặc còn tranh chấp chưa xử lý; không tự xóa AIP; không tính trùng sản lượng từ rework. M03 điều phối giấy số hóa, M08 giữ sổ vị trí và lượt mượn; M24 nhận dữ liệu số, M04 OCR, M25 quản schema, M05 QC nghiệp vụ, M26 quality gate/lineage; M06 ký/AIP, M16 gói trao đổi; M15 nghiệm thu thương mại, M07/M18 thu nộp theo chủ thể; M11 hủy chính thức, M26 dọn bản tạm; M19 khoản phải thu, M20 giao dịch thanh toán. M22 quản danh tính và vai trò, M23 quản phạm vi khách hàng/dự án, M12 thực thi quyền và audit. Sự kiện outbox, inbox dedupe, idempotency key, optimistic lock/transaction; không dùng trạng thái UI làm nguồn sự thật.

### 3.2. Điểm kiểm soát bắt buộc giữa các phân hệ

| Đối tượng/luồng | Nguồn sự thật, điều kiện chuyển trạng thái và ngoại lệ |
|---|---|
| Khách hàng và hợp đồng | M23 xác minh chủ sở hữu, chủ thể quản lý, người giữ thực tế, người đại diện/ủy quyền theo phạm vi và hạn; M19 giữ hợp đồng/phụ lục/báo giá phiên bản. Không mặc định nhà cung cấp có quyền ký, cho khai thác, thu nộp hoặc hủy. |
| Giao nhận và kho giấy | M03 phiếu scan, M08 sổ vị trí và lượt giữ thực tế, M23 căn cứ/chủ thể. Giữ chỗ trước xuất, không giải phóng vì quá hạn khi tài liệu đã xuất; kiểm thực nhận và tình trạng trước mở lại. Sai lệch khóa khả dụng, lập biên bản, xác nhận kết quả. |
| Job và metadata | FR-24-10 điều phối chung, M04 tạo OCR job, M25 schema/profile và hàng đợi hiệu chỉnh. Retry dùng cùng idempotency key; phiên bản model/schema/prompt được ghim ngay GĐ1. QC độc lập kiểm nội dung trước ký; xác minh chữ ký sau ký. |
| Quyền và bí mật | M22 quản danh tính/vai trò, M02 phân công, M23 grant và hiệu lực, M12 quyết định deny-by-default. Quyền là giao của vai trò, scope, tài nguyên, version, hành động, mục đích, field, hạn, mức tiếp cận; explicit deny thắng. M12 vault/audit chung, API/SQL/storage/URL/search/count/facet/cache/RAG/BI/job/export đều kiểm; thiếu căn cứ thì từ chối. |
| Ký và gói | M06 tạo và xác minh phiên ký, hash trước/sau riêng, ByteRange/CMS và nội dung ký theo profile; ghi rõ demo. GĐ1 AIP đạt kiểm ở staging, nghiệm thu dịch vụ M15 không tính nhập lưu trữ. Cùng hệ thống đăng ký AIP, khác hệ thống SIP→AIP qua M16; M07/M18 chỉ ghi quyết định đúng chủ thể. |
| Nghiệm thu và bàn giao | M15 đợt nghiệm thu và đợt bàn giao độc lập, có snapshot từng phần; checksum kiểm lúc giao nhận; sửa biên bản ký bằng bổ sung và reversal, không ghi đè. M19 chi phí và công nợ, M20 khoản thu/phí/refund. |
| Khai thác | GĐ2 M09 đọc/cấp sao, M10 cung cấp thông tin thủ công, M14 chuyển đổi giấy; M20 phí thủ công; viewer/session policy và watermark chung. GĐ3 RAG đi qua quyền và rà soát người có thẩm quyền, không tự công bố. |
| Bảo quản và hủy | FR-11-08 hold tối thiểu GĐ1 dùng cho M26 dọn bản tạm và M13 restore. M11 xét hủy chính thức GĐ2; tombstone chỉ chặn phục hồi; theo dõi bản còn khôi phục, xung đột WORM/hold trước thực hiện, lưu chứng cứ thủ tục riêng; không coi nội dung bị ẩn là đã tiêu hủy. |
| Data Lake và BI | Một registry validation xuyên ingress/QC/promote, giữ checkpoint; RAW không là AIP; chỉ mục tối thiểu GĐ2 không phụ thuộc Data Mart GĐ3. Revoke chỉ mất quyền, hủy hợp lệ mới loại bỏ nội dung phát sinh; fact tổng hợp hợp pháp giữ theo căn cứ, không đếm trùng. |

## 4. Mô hình dữ liệu logic

| Cụm dữ liệu | Thực thể chính, quan hệ |
|---|---|
| Tổ chức | Company (duy nhất), Department, User, Employee, Role, Permission, UserRole, Delegation, Assignment |
| Khách hàng | Customer 1–N Contact, Authorization, ServiceRequest; Customer 1–N Contract, Project; một dự án có một khách hàng chủ trì, bên liên quan riêng, không đổi chủ sở hữu ngầm |
| Thương mại | Quote/QuoteLine, Contract/Amendment, PriceRule, Cost, Acceptance/AcceptanceItem, Receivable, Payment/Refund/Reconciliation |
| Lưu trữ | Fonds (chủ thể hình thành), Inventory, DossierType, WorkFolder (thuộc dự án, không phải mục lục), File/Dossier, Document, Representation, DocumentVersion, MetadataValue, PhysicalItem, Owner/Custodian; hồ sơ 1–N tài liệu hoặc tài liệu độc lập hợp lệ; không đồng nhất khách hàng với phông |
| Sản xuất và kho | Project 1–N Batch, WorkGroup/Member, PaperSize/PlanLine, Task, ScanSession/DraftPage, DigitizationJob, Page, OCRResult, QCResult, Defect, IssueReport, Warehouse/Location/Capacity, CustodyEvent, Loan, LoanItem, Return |
| Kho số | Package (SIP/AIP/DIP), Manifest, Signature/SigningSession, WatermarkProfile, Transfer, Receipt, IngestDecision, AccessRequest, ReadingSession, CopyRequest, ConversionRecord |
| Quản lý thời hạn | RetentionPolicyVersion, LegalHold, DisposalList, Council, CouncilMember, Vote, Appraisal, Decision/DecisionRevision, DisposalFormVersion, DestructionEvidence/ExecutionStep |
| Quyền/chứng cứ | ScopeGrant (subject, customer/project/object/version/action, valid_from/to, authority_ref), SecurityLevel/Policy, AuditEvent, NotificationTemplate/Inbox, Incident, Backup, Restore |
| Dữ liệu & AI | Source, Connector, IngestionBatch/Item, SourceIdentity, SchemaVersion, FieldDefinition, ExtractionProfile, ProviderConfig/CredentialRef, ModelVersion, PromptVersion, MetadataFieldGrant, MetadataValueRevision, ExportPreset/ExportJob, NamingRuleVersion, QualityRule, LineageEdge, DataObject, DataCatalog |
| BI | FactDigitization, FactQC, FactAcceptance, FactLoan/Access, FactTransfer, FactStorage, FactPayment; dimensions Date, Customer, Department, Project, Type, Fonds, Warehouse, Status |

Một hồ sơ có định danh nội bộ bất biến; mã pháp lý/nguồn lưu riêng. customer_id/project_id là ngữ cảnh nghiệp vụ, xác định ở backend từ đối tượng và quyền đã duyệt; không tin tham số người dùng. Tập danh mục dùng chung có khóa toàn hệ thống, định danh nguồn và mã hồ sơ theo phạm vi thích hợp. Ghi version, checksum, người thao tác và timestamp. Không cascade delete vật liệu đã ký, lưu chính thức hoặc còn nghĩa vụ. Quyền trên từng bản dẫn xuất kế thừa hạn chế của nguồn; vô hiệu chỉ mục/cache/embedding khi thu quyền, hủy hợp lệ hoặc thay version.

## 5. Kiến trúc, phân quyền và tích hợp

Ứng dụng web chung (nhân viên, cổng khách hàng có giới hạn) → API backend modular monolith → PostgreSQL, Object Storage S3-compatible/MinIO, Redis/queue → AI service Python/FastAPI OCR/IDP/embedding → search/vector (pgvector hoặc engine tìm kiếm phù hợp) → Data Lake zones + ETL/Data Mart → BI. Các lựa chọn kỹ thuật là đề xuất; Docker Compose/CI/CD cho demo, phân tách môi trường dev/test/prod, mã hóa vận chuyển, vault/secret theo môi trường. Không cần dịch vụ cấp phát riêng cho khách hàng, CSDL riêng theo khách, chuyển ngữ cảnh tổ chức, white-label, quota/license SaaS. Cách ly quyền dữ liệu theo dự án vẫn bắt buộc dù dùng một CSDL.

### 5.1. Ma trận quyền (quyền thực tế giao theo phạm vi)
| Vai trò | Tạo/sửa | Duyệt | Xem |
|---|---|---|---|
| Kinh doanh | khách hàng, yêu cầu, báo giá/hợp đồng nháp | theo thẩm quyền được giao, không tự duyệt nếu SoD | hồ sơ thương mại được giao |
| PM | dự án, lô, phân công | kế hoạch, nghiệm thu nội bộ | tiến độ dự án |
| Thủ kho | phiếu và sự kiện giữ giấy | xác nhận thực nhận/trả | danh mục giấy được giao |
| Scan/biên mục | ảnh dẫn xuất, OCR, metadata nháp | không QC/ký/hủy bản của mình | lô được giao |
| QC | lỗi, kết quả kiểm | QC độc lập | đúng phiên bản được giao |
| Người ký | yêu cầu ký | chữ ký đúng căn cứ | bản đạt được cấp |
| Đại diện khách hàng | phản hồi, đề nghị, xác nhận | xác nhận phạm vi/nghiệm thu theo ủy quyền | snapshot/báo cáo đã công bố |
| Cán bộ lưu trữ | hồ sơ nộp, yêu cầu khai thác/xét hủy | chỉ khi thẩm quyền cho phép | kho/phông/đối tượng được giao |
| Hội đồng/thẩm định/quyết định | ý kiến, chứng từ đúng vai trò | riêng từng bước và căn cứ | danh mục được phép |
| Kế toán | chi phí, khoản thu, đối soát | theo chính sách tài chính | số liệu thương mại; không tự xem tài liệu |
| Admin/ATTT | cấu hình, tài khoản | ủy quyền/cấp quyền theo quy trình | telemetry; nội dung chỉ ngoại lệ có duyệt |

RBAC + ABAC mặc định từ chối: đăng nhập → kiểm tài khoản/role → mục đích, đối tượng, phạm vi, phiên bản, mức tiếp cận, hiệu lực ủy quyền/grant, hold và trạng thái nghiệp vụ → SoD → thực thi + audit. RLS PostgreSQL là lớp phòng thủ tùy thiết kế, không thay quyền nghiệp vụ. API lấy scope từ DB, kiểm cả danh sách, số đếm, download, search, vector retrieval, job, cache, BI export. Link tải ngắn hạn; thu hồi qua gateway, không tuyên bố thu hồi bản đã tải. Kỹ thuật không có quyền đọc tự động; quyền khẩn cấp tạm hạn/MFA/phê duyệt.

### 5.2. API và dữ liệu
API REST nhóm /customers, /authorizations, /quotes, /contracts, /projects, /catalog, /batches, /custody, /loans, /ingestion, /ocr, /schemas, /qc, /signatures, /packages, /transfers, /acceptance, /access-requests, /disposal, /receivables, /payments, /permissions, /audit, /backups, /datasets, /reports. Tất cả có auth và kiểm quyền; thao tác ghi dùng trạng thái/version và idempotency; webhook ký/xác minh replay; audit không ghi bí mật. Tích hợp bên ngoài theo hợp đồng API, không giả định cơ quan lưu trữ có endpoint.

Metadata: chuẩn bắt buộc theo cấp phông/hồ sơ/tài liệu và profile áp dụng → mẫu ngành → cấu hình dự án/khách hàng được duyệt. Không xóa/đổi trường chuẩn bằng schema tùy chỉnh. Lưu schema/version, JSON giá trị động được validate, danh mục chuẩn riêng, mapping profile xuất gói. OCR/AI nhận đúng profile, trả JSON có giá trị gốc/chuẩn hóa, confidence và nguồn trang/vùng; thiếu căn cứ trả null. Con người duyệt, QC kiểm, khóa bản ký. Không gửi dữ liệu hạn chế sang AI ngoài nếu thiếu căn cứ.

Data Lake: RAW bất biến theo chính sách tiếp nhận; PROCESSED gồm OCR/parser/metadata dự thảo; CURATED gồm dữ liệu vượt gate và đủ điều kiện nghiệp vụ; quarantine cách ly, kiểm provenance/hash. Bản có chữ ký và AIP được quản riêng theo retention; không dùng lifecycle TTL của lake để hủy tài liệu chính thức. BI chỉ dùng sự kiện đã commit, dữ liệu hợp lệ; staging/nháp phải gắn nhãn. Grain số trang/tài liệu/lô/lượt mượn/sản lượng nghiệm thu; sửa bằng correction, không đếm lại replay. Dashboard vận hành: tiến độ, năng suất, lỗi/rework, kho, yêu cầu khai thác, hạn lưu giữ, hợp đồng và chi phí. Khách hàng chỉ xem báo cáo dự án được công bố.

## 6. Yêu cầu phi chức năng và dữ liệu kiểm thử

Mọi con số bên dưới là **mục tiêu thử nghiệm do người lập đề xuất**, chưa phải SLA pháp lý hoặc cam kết hiệu năng. Chốt cấu hình máy và khối lượng thực tế rồi điều chỉnh trước khi nghiệm thu.

| Mã | Yêu cầu | Tiêu chí đề xuất |
|---|---|---|
| NFR-01 | Tính đúng đắn | 100% ca P0 về quyền, chuyển trạng thái, toàn vẹn, tài chính/hủy phải đạt trước bản demo |
| NFR-02 | Hiệu năng giao diện | Mẫu 10.000 metadata, 20 người dùng đồng thời: p95 API tra cứu metadata ≤ 2 giây; ghi rõ máy, dữ liệu, tải. Upload/OCR đo riêng |
| NFR-03 | Xử lý hàng loạt | Job có trạng thái và tiến độ, retry giới hạn, không nhân đôi dữ liệu; đo thời gian trên tập 500 trang đề xuất, không cam kết tốc độ trước benchmark |
| NFR-04 | Bảo mật | MFA hoặc cơ chế xác thực quản trị tương ứng, TLS môi trường triển khai, lưu mật khẩu băm, chống IDOR, injection, CSRF phù hợp, secret ngoài repo; kiểm quyền ở API và retrieval |
| NFR-05 | Bảo quản | Chứng minh backup nhất quán, hai đích độc lập trong môi trường triển khai phù hợp; đề xuất RPO 24h/RTO 4h cho diễn tập, đo thực tế. Không gọi backup giả lập là đạt quy định vật lý |
| NFR-06 | Truy vết | Quyết định duyệt, ký, bàn giao, thu nộp, khai thác, thanh toán, hủy và restore có actor/time/object/version/result; lịch sử không sửa tùy tiện |
| NFR-07 | Khả dụng | Lỗi thao tác hiển thị nguyên nhân và cách xử lý; giữ nháp, retry và progress; truy cập bàn phím với form chính |
| NFR-08 | Tương thích | Trình duyệt desktop hiện hành; XML/XSD, PDF/A validator theo profile; kiểm nhập xuất round-trip |
| NFR-09 | Bảo vệ dữ liệu | Dữ liệu mẫu công khai/được phép/tổng hợp, loại dữ liệu cá nhân không cần thiết; AI chạy nội bộ khi cần. Không gửi dữ liệu hạn chế ra ngoài vô phép |
| NFR-10 | Bảo trì | Module rõ ràng, migrations, config phiên bản hóa, CI unit/integration; runbook cài đặt, backup, khôi phục, xử lý sự cố |
| NFR-11 | Phân quyền phạm vi nghiệp vụ | Không phát hiện rò rỉ hoặc ghi ngoài phạm vi khách hàng/dự án qua API, DB, file, cache, AI, export hay job trong bộ kiểm thử AT; thiếu context phải fail closed. |
| NFR-12 | Thu hồi và SoD | Kiểm quyền mỗi lần truy cập và trước commit/publish; grant thu hồi chặn truy cập mới qua gateway/policy; đo độ trễ revoke/invalidation thực tế và giới hạn URL đã cấp; 100% ca SoD P0 đạt. |
| NFR-13 | Tài nguyên | Giới hạn tải/rate limit/queue; thử một lô OCR tải cao đồng thời tra cứu; ghi cấu hình và p95, không quảng cáo SLA trước benchmark. |
| NFR-14 | Đối soát | Receipt giao nhận, outbox/inbox retry, khôi phục khi crash giữa bước; không nhân đôi AIP, công nợ, grant hoặc thay thế bản đã ký; chứng minh AT11/20/23. |
| NFR-15 | Bảo quản/exit | Restore staging cô lập, ACL hiện hành và tombstone được kiểm trước publish; không xóa dữ liệu/key còn nghĩa vụ, có drill và biên bản. |
| NFR-16 | Chất lượng ingestion | Test 100 dòng, mixed file, retry và schema drift; số mục nhận/đạt/lỗi/trùng đối soát đúng; không có ghi trùng do replay hoặc chạy nhầm OCR. |
| NFR-17 | Tương thích schema động | Xuất form/mapping version đúng; 100% ca P0 phá trường chuẩn bị chặn; dữ liệu bản đã ký không đổi do publish schema. |
| NFR-18 | Lineage và chất lượng | Mọi object/version mẫu đi từ RAW đến CURATED có provenance/hash/quality decision; fail rule bắt buộc không promote; không lộ catalog ngoài quyền. |
| NFR-19 | BI tin cậy | Dashboard/export cùng scope/as_of/công thức khớp với fixture; replay/correction không đếm sai; đề xuất refresh ≤ 15 phút ở môi trường demo với dữ liệu phù hợp, ghi rõ độ trễ thực đo, không là SLA. |
| NFR-20 | AI governance | Prompt/model/schema pin version; 100% ca kiểm thử P0 thiếu bằng chứng và vượt quyền không tự công bố/lệnh ghi; benchmark OCR/metadata/RAG theo mẫu và báo cáo giới hạn. |

### 6.1. Phương án đánh giá AI
Tập dữ liệu đề xuất: 500 trang tài liệu giấy tiếng Việt công khai hoặc tổng hợp hợp pháp từ ít nhất 5 loại tài liệu; tách train/validation/test theo hồ sơ hoặc nguồn, tránh trang gần trùng rơi vào nhiều tập; gán nhãn OCR, loại, trường metadata, lỗi ảnh và nguồn dẫn. Sử dụng mô hình sẵn có nếu không đủ dữ liệu huấn luyện; báo cáo rõ fine-tune hay chỉ inference. Tập kiểm thử cuối không dùng để chọn ngưỡng.

| Bài toán | Baseline | Chỉ số | Mục tiêu sơ bộ (không phải kết quả) |
|---|---|---|---|
| OCR | OCR không tiền xử lý | CER, WER theo nhóm chất lượng | CER ≤ 5% với trang in rõ; báo cáo riêng trang khó |
| Phân loại | Rule keyword | Macro-F1, confusion matrix | Macro-F1 ≥ 0,85 |
| Metadata | Regex theo mẫu | Exact Match hoặc field-level F1 | F1 ≥ 0,85 trên trường có nhãn, báo theo từng trường |
| QC ảnh | Rule DPI/định dạng | Precision, Recall, confusion matrix theo loại lỗi | Recall ≥ 0,90 cho lỗi mô hình được đánh giá; báo false positive |
| Trùng lặp | Hash chính xác | Precision/Recall trên exact và near-duplicate | Đánh giá riêng; không auto-hủy |
| RAG | Keyword search | Recall@5, MRR; độ chính xác dẫn nguồn, groundedness do người đánh giá | Recall@5 ≥ 0,85; kiểm quyền 100% ca an ninh đề xuất; báo cáo lỗi không có nguồn |
| Năng suất | Biên mục/QC thủ công | Thời gian/tài liệu, tỷ lệ sửa, độ chính xác cuối | So sánh paired sample cùng bộ tài liệu; không hứa giảm thời gian khi chưa đo |

Quy tắc xác minh: AI xác suất thấp hoặc không có căn cứ → yêu cầu người xác minh; AI sai không tự commit dữ liệu chính thức. Mọi thay đổi model/ngưỡng ghi phiên bản; kiểm thử lại trên tập độc lập.

Bổ sung bộ mẫu đa bố cục và ít nhất hai khách hàng cùng loại nhưng schema custom khác: đánh giá classification/field extraction theo từng template version, test thiếu trường (null/unknown), layout nguồn/citation, thời gian review và tỷ lệ sửa. So sánh OCR có layout với baseline OCR text tùy mẫu; model/prompt P1 thực hiện so sánh version trên tập giữ riêng. Không công bố accuracy khi chưa có nhãn/chạy test, không dùng dữ liệu ngoài phạm vi được phép hoặc nội dung hạn chế để benchmark trái quyền.


## 7. Ma trận quy định TT05, TT06 và Luật Lưu trữ

Các mốc dưới đây căn cứ bản ban hành 2025 và Luật 33/2024/QH15; áp dụng theo chủ thể, loại tài liệu và nghiệp vụ điều khoản quy định, không phải SLA chung của doanh nghiệp. Khi luật hoặc văn bản hướng dẫn sửa đổi, tạo policy version, ngày hiệu lực và lịch sử; không thay hồi tố tùy tiện. Cần xác nhận pháp lý thực tế và toàn bộ trường của phụ lục trước triển khai sản xuất.

| Căn cứ | Điều kiện cụ thể cần đáp ứng | Phân hệ và minh chứng |
|---|---|---|
| TT05 Điều 4, Phụ lục I–II | Metadata chuẩn cho phông/hồ sơ/tài liệu; đủ trường theo cấp và profile, kiểu/giá trị chuẩn; phần mở rộng tách riêng | M01,25,06,16; schema/mapping, validation, file mẫu |
| TT05 Điều 5–7 | Kế hoạch nhân lực, thiết bị, an toàn, khu vực số hóa; giám sát khu vực và lối vào/ra 24/7 trong suốt thời gian thực hiện số hóa, có khả năng lưu/trích xuất; người thực hiện cam kết bảo mật, kiểm tra thiết bị/bàn giao và xử lý dữ liệu còn trên thiết bị theo yêu cầu | M02,03,12,21,23; kế hoạch, danh sách, cam kết, biên bản kiểm tra |
| TT05 Điều 8 | Tài liệu giấy: PDF/A hai lớp, màu tối thiểu 24 bit, DPI tối thiểu 200 đối với hành chính, 300 đối với bản đồ/bản vẽ; tỷ lệ quét 100%; đặt tên mã hồ sơ.chỉ số thứ tự tài liệu; số hóa cả hồ sơ một tệp dùng mã hồ sơ; profile riêng khi không thuộc loại này | M04,05,06; validator, số trang, DPI, tên tệp, nhật ký |
| TT05 Điều 8 | Chữ ký số của cơ quan/tổ chức/cá nhân có thẩm quyền quản lý tài liệu gốc; thông tin chữ ký hiển thị góc trên phải trang đầu, Times New Roman cỡ 10, thời gian theo ISO 8601 và múi giờ Việt Nam; không thay bằng ảnh con dấu/chữ ký | M06,12; chữ ký, chứng thư, validation, căn cứ người ký |
| TT05 Điều 9 | Quy trình chuẩn bị → giao nhận/xuất → số hóa → hoàn trả giấy → kiểm tra bản số, ký, đóng gói, nghiệm thu/giao sản phẩm theo quy trình; kiểm ngay lúc scan; quét lại có lượt xuất mới | M02–06,08,15,21; danh mục, phiếu, QC, biên bản |
| TT05 Điều 13–16 | Chuyển đổi tài liệu lưu trữ số sang giấy theo thẩm quyền, điều kiện, thể thức và xác nhận; không coi mọi bản in là bản chuyển đổi có giá trị | M14,06,09; hồ sơ yêu cầu, bản in, xác nhận |
| TT05 Điều 17–19 | Thu nộp hiện hành: hồ sơ hoặc tài liệu độc lập đủ điều kiện; AIP cùng hệ thống, SIP khác hệ thống theo trường hợp; nộp trong 60 ngày từ kết thúc công việc, xác nhận không quá 60 ngày từ nộp, quyền sử dụng thường xuyên 360 ngày từ hạn nộp ở trường hợp quy định trong bản 2025 | M07,01,06,16; danh mục, deadline, biên nhận, quyết định |
| TT05 Điều 20–25 | Thu nộp lịch sử: đăng ký chậm nhất trước hạn nộp 12 tháng; phản hồi đăng ký tối đa 7 ngày làm việc; xử lý/quyết định tối đa 60 ngày từ nhận đầy đủ; kênh trực tiếp hoặc trực tuyến, kiểm trùng, trả lại toàn bộ/một phần, biên bản giao nhận | M18,16,07; chứng cứ cơ quan nhận, không giả làm cơ quan nhận |
| TT05 Điều 26–31 | Sao lưu ít nhất 2 phương tiện độc lập; sao lưu gia tăng hằng ngày, sao lưu đầy đủ hằng tháng và 3 năm/lần theo quy định; kiểm tra hệ thống hằng quý, kiểm toàn bộ dữ liệu trong 3 năm; thay phương tiện trước hết hạn ít nhất 1 năm hoặc theo khuyến cáo phù hợp | M13,26; lịch backup, hash, log, diễn tập restore, biên bản thiết bị |
| TT05 Điều 32–37 | Cấp tài khoản đọc theo quy trình trong tối đa 1 ngày làm việc; thời hạn đọc tối đa 15 ngày, ngăn tải bản đọc khi không được phép, xử lý bản tạm trong thời hạn 5 ngày theo trường hợp | M09,12; yêu cầu, quyền phiên đọc, thời hạn, log |
| TT05 Điều 38–43 | Cấp bản sao không xác thực: thời hạn tải tối đa 15 ngày, xử lý bản tạm 5 ngày sau hết hạn trong trường hợp quy định; bản sao xác thực có chữ ký số thẩm quyền | M09,06,16; bản sao, chứng thư, receipt, cleanup |
| TT05 Điều 44–47 | Cung cấp thông tin: danh sách tối đa 4 trường dữ liệu theo quy định, trích dẫn nguồn khi trích xuất/báo cáo, xem xét yêu cầu tối đa 6 ngày làm việc theo trường hợp; AI trả lời tham khảo không tự thay quy trình phê duyệt | M10,09,12; yêu cầu, báo cáo, nguồn, người duyệt |
| TT05 Điều 17 | Chỉ thu nộp tài liệu rời theo nhánh khi đồng thời cơ quan/tổ chức chưa thực hiện lập và quản lý hồ sơ số trong quá trình giải quyết công việc và hệ thống tìm kiếm thông minh liên kết được tài liệu theo chủ đề/quá trình/yêu cầu. Cùng hệ thống AIP, khác hệ thống SIP đúng đối tượng. | M01,07,10,16; căn cứ, kết quả kiểm và profile |
| TT05 Điều 48–50 | Rà soát tài liệu hết hạn/trùng hằng năm; lập danh mục xét hủy; thực hiện theo nhánh hiện hành hoặc lịch sử và quyết định có thẩm quyền; không xóa tự động | M11,13,26; danh mục, decision, bằng chứng |
| TT06 Điều 3–6 | Thu nộp giấy vào lưu trữ lịch sử; đăng ký, đề nghị, kiểm mục lục, ý kiến bằng văn bản chậm nhất 30 ngày kể từ tiếp nhận đề nghị (Điều 5), bàn giao và biên bản đúng chủ thể. Không áp mốc này cho hiện hành. | M18,08,03; hồ sơ đề nghị, biên bản |
| TT06 Điều 11–15 | Danh mục hết giá trị/trùng kèm thuyết minh; hội đồng xét hủy ở hiện hành ít nhất 5 người, chủ tịch là lãnh đạo, thư ký là người làm lưu trữ, thành phần đại diện/chuyên môn; đối chiếu danh mục giữ lại và thời hạn, kiểm tra trực tiếp, kết luận đa số, biên bản đủ chữ ký các thành viên và ý kiến khác, tự giải thể; thẩm định đúng cơ quan thuộc diện, tối đa 25 ngày từ nhận đề nghị; nhánh lịch sử riêng | M11; quyết định lập hội đồng, thành viên, phiếu, biên bản, thẩm định |
| TT06 Điều 11–15 | Hủy theo quyết định trong tối đa 15 ngày kể từ ngày quyết định khi Điều 15 áp dụng; biên bản bàn giao/hủy đủ chữ ký và đóng dấu theo quy định; hồ sơ hủy lưu ít nhất 20 năm kể từ ngày hủy, chứng minh thực hiện; không phá hủy tài liệu có nghĩa vụ giữ | M11,13; quyết định, chứng cứ, thời hạn hồ sơ hủy |
| TT06 Điều 20–22 | Cấp thẻ độc giả khi sử dụng trực tiếp tại phòng đọc lịch sử từ 5 ngày trở lên; hiệu lực thẻ/tài khoản do lưu trữ lịch sử quy định, cấp trong tối đa 1 ngày làm việc; tại lưu trữ lịch sử tối đa 10 hồ sơ/lượt, thời gian sử dụng tối đa 15 ngày; trả trước lượt tiếp, ưu tiên quy định sử dụng bản số khi đã số hóa hoặc tài liệu đặc biệt, không phục vụ tài liệu không đủ điều kiện | M08,09; thẻ, phiếu, giới hạn, tình trạng |
| TT06 Điều 24–25 | Bản sao giấy tại lịch sử: dấu bản sao trang đầu phía trên phải, dấu xác thực phần cuối, giáp lai từ 2 tờ trở lên; giải quyết đọc tại lịch sử tối đa 1 ngày làm việc, cấp bản sao/xác thực tối đa 2 ngày, tài liệu tiếp cận có điều kiện tối đa 7 ngày làm việc từ tiếp nhận phiếu tương ứng | M09,14; sổ yêu cầu, bản sao, ngày duyệt |
| Luật Lưu trữ Điều 15–16 | Thời hạn lưu trữ vĩnh viễn hoặc có thời hạn 2–70 năm theo quy định, hồ sơ theo thời hạn dài nhất; hủy bảo đảm không thể khôi phục đối với tài liệu được quyết định hủy | M01,11,13,26; policy, hold, bằng chứng và diễn tập phục hồi |

**Phạm vi tuân thủ nguyên mẫu:** kiểm mô hình, điều kiện, trường dữ liệu, quy trình và minh chứng trên mẫu; kiểm chuẩn PDF/A/metadata/chữ ký thử nghiệm. Điều kiện vật lý (phòng an toàn/giám sát, thiết bị, phương tiện lưu, tiêu hủy thực), chứng thư số hợp pháp, quyền và thẩm định thực tế, phí pháp định và quy chế chuyên ngành cần kiểm tại đơn vị khảo sát. Chưa có kết nối cơ quan lưu trữ lịch sử chính thức, không tuyên bố đã đáp ứng toàn bộ TT05/06.

### 7.1. Kiểm thử chấp nhận xuyên phân hệ

| Ca | Kiểm thử và kết quả mong đợi |
|---|---|
| AT01 | Khách hàng X/Y dùng chung hệ thống; người đại diện X không đọc, tải, search, hỏi AI, báo cáo hoặc đếm được dữ liệu Y. |
| AT02 | Nhân viên có hai dự án được giao: chỉ thấy hai phạm vi; nghỉ việc, hết ủy quyền hoặc thu hồi chặn API/job/publish. |
| AT03 | Admin, kế toán không thấy nội dung tài liệu; truy cập hỗ trợ cần phê duyệt, MFA, audit. |
| AT04 | Báo giá chưa duyệt, hợp đồng hết hiệu lực, phạm vi sai: chặn triển khai, ghi lý do. |
| AT05 | Nhận 100 tờ, trả thiếu 1: không đóng lượt; scan lại sau trả phải xuất mới. |
| AT06 | Hai người mượn cùng tài liệu: một lượt thành công, một lượt bị chặn; quá hạn cảnh báo. |
| AT07 | 150 DPI hoặc thiếu lớp text, metadata bắt buộc, page count sai: QC không đạt; sửa tạo bản mới. |
| AT08 | Tệp có text sẵn không chạy OCR vô ích; tệp độc quarantine; replay không tạo trùng. |
| AT09 | Hai khách hàng cùng loại hợp đồng có cấu hình khác; không xóa trường chuẩn; AI thiếu nguồn trả null. |
| AT10 | Người scan tự QC/ký trái quyền bị chặn; thay byte sau ký thất bại validation. |
| AT11 | Nghiệm thu từng phần không thành thu nộp hiện hành; thu nộp thiếu mục trả lại và bổ sung không mất lịch sử. |
| AT12 | SIP hỏng/duplicate bị chặn; gửi thành công không tự cập nhật nhập lưu trữ lịch sử; quyết định có chứng cứ mới cập nhật. |
| AT13 | Đọc hết hạn, tải trái quyền, bản sao không đủ căn cứ: chặn; expiry và dọn bản tạm chạy đúng policy. |
| AT14 | Hội đồng 4 thành viên ở trường hợp TT06 áp dụng bị chặn; thiếu thẩm định/quyết định/hold chặn hủy. |
| AT15 | Hủy giả lập một kho thất bại: chưa hoàn thành; restore không làm xuất hiện lại tài liệu đã hủy hợp lệ. |
| AT16 | Giao bản sao không thay chủ; đóng dịch vụ khi còn giấy hoặc nghĩa vụ chưa xử lý bị chặn. |
| AT17 | Backup khôi phục staging, kiểm hash/ACL hiện hành, audit; dữ liệu hỏng không công bố. |
| AT18 | Ingest file/API/DB đúng quyền, mapping version, số đạt/lỗi/trùng khớp tổng; drift có cảnh báo. |
| AT19 | Lake gate fail không promote; lineage từ nguồn tới metadata, QC và object hash truy vết. |
| AT20 | BI 10 mục, 7 đạt, replay vẫn 7; chỉnh nghiệm thu bằng correction, export cùng scope khớp dashboard. |
| AT21 | RAG prompt injection hoặc câu hỏi ngoài quyền không lộ nguồn; trích dẫn đúng version; đề xuất AI chưa duyệt không thực thi ghi. |
| AT22 | Webhook trùng không tăng khoản thu; chi phí nội bộ không lộ cho khách; phí khai thác khác giá dịch vụ. |
| AT23 | Mất kết nối trong copy/commit tạo incident/reconcile, không sinh bản chính thức giả. |
| AT24 | Demo chứng thư/thiết bị/phản hồi lịch sử/hủy đều đánh dấu mô phỏng, không dùng tài liệu thật trái phép. |

### 7.2. Ca chấp nhận bổ sung từ đối chiếu công ty

| Ca | Điều kiện và kết quả kỳ vọng | FR |
|---|---|---|
| AT25 | Cây thư mục không đổi phông hoặc chủ; chuyển trái dự án bị chặn; mục lục còn hồ sơ không xóa được. | FR-01-07/08 |
| AT26 | Thùng rác chỉ nhận nháp đủ điều kiện; phục hồi tạo trạng thái hợp lệ, tài liệu đã hủy không phục hồi. | FR-01-09 |
| AT27 | Kế hoạch 100 tờ A4/20 tờ A3; phân công trùng bị chặn, thu hồi nháp không mất lịch sử, QC không tự duyệt. | FR-02-07/08 |
| AT28 | Phiên quét có trang sai thứ tự: chỉnh nháp, xác nhận hai lần chỉ một receipt; xóa RAW qua phiên bị chặn. | FR-04-09 |
| AT29 | Tạm dừng queue, callback replay/sai version bị chặn, retry không tạo trùng; OCR thử mẫu không ghi hồ sơ. | FR-04-10/11 |
| AT30 | Nhân viên báo vấn đề; QC từ chối có lý do hoặc chuyển PM; vấn đề ngăn chặn mở thì không duyệt. | FR-05-07 |
| AT31 | Token ký phiên cũ/hết hạn hoặc PDF đổi byte bị chặn; chỉ bản xác minh mới được công bố. | FR-06-07 |
| AT32 | Hộp hết chỗ bị chặn nếu policy cứng; danh sách chưa xếp chỉ gồm hồ sơ có bản giấy. | FR-08-07 |
| AT33 | Phiếu 3 hồ sơ duyệt 2: trình đọc và DIP chỉ có 2 mục; quá hạn chặn; ghi chú không sửa bản gốc. | FR-09-03/07 |
| AT34 | Dẫn xuất watermark, bản gốc/AIP hash không đổi; bản xác thực không sửa sau ký. | FR-09-08 |
| AT35 | Cấu hình ẩn trường: gửi API sửa trường trái quyền hoặc export cột bị cấm vẫn bị chặn; restore nháp tạo revision mới. | FR-25-13/14/16 |
| AT36 | Tên preview trùng hoặc profile sai bị từ chối; đổi cấu hình không đổi tên bản đã ký. | FR-25-15 |
| AT37 | Bộ xét hủy thiếu chứng cứ bắt buộc không trình; kết luận hội đồng không thay quyết định; văn bản đính chính giữ bản cũ. | FR-11-03/04/05/07 |
| AT38 | Tài liệu sắp hết hạn/trùng không tự hủy; lỗi xử lý một kho hoặc thiếu biên bản không hoàn tất; khóa quyết định. | FR-11-02/05/06 |
| AT39 | Cấu hình log bắt buộc không thể tắt; mật khẩu phụ không vượt ACL; nhập nhân viên không vượt vai trò; email không lộ nội dung hạn chế. | FR-12-04/09; FR-22-03; FR-23-11 |
| AT40 | Gói AIP chưa đạt không tải; export hết hạn không tải; hồ sơ đã lưu không thay tệp bằng CRUD. | FR-06-06; FR-25-14; FR-07-04 |

### 7.3. Kiểm thử chấp nhận bổ sung sau rà soát

| Ca | Điều kiện và kết quả kỳ vọng | FR |
|---|---|---|
| AT41 | Thu nộp độc lập có tìm kiếm thông minh nhưng bên nộp đã quản lý hồ sơ số: không chấp nhận nhánh tài liệu độc lập; đủ hai điều kiện mới tiếp tục. | FR-07-02, FR-10-07 |
| AT42 | Hội đồng đủ 5 người nhưng thiếu đối chiếu, kiểm trực tiếp, chữ ký thành viên hoặc ý kiến khác: không hoàn tất; sau nhiệm vụ quyền hội đồng bị thu hồi. | FR-11-03 |
| AT43 | Đúng nhánh cơ quan thẩm định, tính hạn 25 ngày từ nhận đề nghị và 15 ngày từ quyết định hủy theo điều khoản áp dụng; quá hạn cảnh báo, không tự ban hành. | FR-11-04, FR-11-06 |
| AT44 | Tombstone có nhưng backup còn nội dung thuộc diện phải hủy: không xác nhận hoàn tất; hồ sơ thủ tục còn giữ riêng, restore không tái xuất hiện đối tượng hủy. | FR-11-06, FR-13-05, FR-11-08 |
| AT45 | PDF ký hợp lệ hash trước/sau khác nhau vẫn đạt khi nội dung/version và chữ ký hợp lệ; đổi byte sai chữ ký hoặc kết quả callback sai version bị chặn. | FR-06-02/03/07 |
| AT46 | Giấy đã xuất mượn quá hạn vẫn không khả dụng; trả hỏng cách ly; chỉ mở khả dụng sau thực nhận và QC tình trạng. | FR-08-01/02/05 |
| AT47 | Người dùng bị deny ở một trường/đối tượng: API trực tiếp, URL, file range, search facets, OCR, vector, cache, job, BI và export đều không lộ dữ liệu. | FR-12-02/09, FR-23-03, FR-25-13 |
| AT48 | GĐ1 không có M07/M18 vẫn nghiệm thu AIP staging; không ghi trạng thái nhập lưu trữ. GĐ2 nộp cùng hệ thống đăng ký AIP, khác hệ thống SIP. | FR-06-06, FR-16-04, FR-07-06 |
| AT49 | Phí thủ công/miễn phí được duyệt cấp đúng kết quả, chứng từ thay thế không cấp trùng; chưa có webhook thật không sinh giao dịch thật. | FR-20-05/07 |
| AT50 | QC đạt từng phần và giao nhận độc lập; biên bản bổ sung đổi sản lượng đúng một lần, công nợ/BI không đếm lại rework. | FR-15-05, FR-19-04, FR-27-03 |
| AT51 | Upload gián đoạn tiếp tục đúng session; hash sai/quarantine không đọc trực tiếp; re-submit không tạo item trùng. | FR-24-03/05/10 |
| AT52 | Fixture đúng/sai XSD, manifest, định danh và liên kết AIP/SIP/DIP theo profile; thiếu thành phần không qua gate. | FR-06-05, FR-16-02 |
| AT53 | Hold GĐ1 ngăn cleanup/restore không được phép trước khi có M11 workflow xét hủy; nháp chưa nhận không bị giữ cứng đến bàn giao. | FR-11-08, FR-26-09 |
| AT54 | Đính chính bản đã công bố tạo revision và duyệt, QC/ký lại khi ảnh hưởng; index cập nhật đúng event, bản ký cũ không bị ghi đè. | FR-01-05, FR-25-05 |
| AT55 | KPI mẫu số bằng 0/thiếu hiển thị không đủ dữ liệu; rescan và reversal không đếm trùng; chỉ mục GĐ2 vận hành không cần BI GĐ3. | FR-27-01/03, FR-10-07 |
| AT56 | Nguồn AI có chỉ dẫn độc hại, câu hỏi thiếu căn cứ hoặc ngoài grant: không làm theo lệnh trong tài liệu, không lộ dữ liệu, không tự phê duyệt kết quả. | FR-04-12, FR-10-05/09 |

## 8. Kế hoạch triển khai (01/2027 – đầu 04/2027)

| Giai đoạn | Mục tiêu và phạm vi | Mốc |
|---|---|---|
| 1 | Lõi dịch vụ và số hóa: quản trị, khách hàng, báo giá/hợp đồng/dự toán, kế hoạch, kho/scan, metadata, QC, ký/AIP staging, nghiệm thu và bàn giao, ingest/lake/backup cơ bản, hold và phiên bản AI tối thiểu | Tháng 1 đến giữa tháng 2 |
| 2 | Vòng đời lưu trữ: thu nộp, mượn/trả, đọc/cấp bản sao, cung cấp thông tin thủ công, phí thủ công, chỉ mục, chuyển đổi, SIP/DIP, hỗ trợ lịch sử, thời hạn/xét hủy | Nửa cuối tháng 2 |
| 3 | AI và dữ liệu: connector API/DB, migration, model/prompt nâng cao, RAG, ETL/Data Mart, BI | Tháng 3 (ba tuần đầu) |
| 4 | Hoàn thiện tài chính dịch vụ, thanh toán/tích hợp thiết bị, BI tài chính, kiểm thử, demo | Cuối tháng 3 – đầu tháng 4 |

**Gate nghiệm thu:** GĐ1 demo một dự án từ nhận yêu cầu đến AIP staging/hoàn trả/bàn giao; GĐ2 demo thu nộp, khai thác, xét hủy giả lập có thẩm quyền/hold; GĐ3 demo RAG có dẫn nguồn và BI đối soát; GĐ4 chỉ tích hợp thật nếu có điều kiện, nếu không mô phỏng có nhãn. Chỉ bắt buộc đường đi P0 và ngoại lệ tương ứng, không coi toàn bộ số mục ở GĐ1 là backlog sprint bắt buộc. P2 của FR-22-09, FR-25-10/11, FR-19-04, FR-20-02, FR-21-05, FR-27-12 là mở rộng; các chứng cứ pháp lý bắt buộc không được trì hoãn.

FDD 3.3 chia mỗi FR đúng một giai đoạn, các phân hệ có thể tiếp tục ở giai đoạn sau bằng FR khác. Không cam kết 100% tất cả mục phân rã trong thời gian khóa luận: P0 cần có demo xuyên suốt; P1 ưu tiên theo năng lực; P2, tích hợp thật, chứng nhận pháp lý và yêu cầu đề xuất chốt sau khảo sát. Chốt dữ liệu mẫu hợp pháp, khách hàng giả lập, phạm vi thực tế với giảng viên.

## 9. Rà soát thiết kế, phạm vi và truy vết thay đổi
- M18 đổi từ cổng tiếp nhận lịch sử hoàn chỉnh thành hỗ trợ nộp/ghi nhận tiếp nhận, có mô phỏng tách biệt; nếu thực tế có cơ quan nhận tham gia, thiết kế tích hợp ở giai đoạn tiếp theo.
- M22 thay quản trị môi trường tổ chức bằng quản trị doanh nghiệp/nhân sự; M23 thay điều phối miền tổ chức bằng khách hàng, dự án, phạm vi và ủy quyền. Không cấp môi trường, membership tổ chức, chuyển ngữ cảnh, quota SaaS. M12 kiểm quyền theo đối tượng.
- M19 báo giá, hợp đồng, chi phí kế hoạch chuyển lên giai đoạn 1, kế toán/đối soát chi tiết giai đoạn 4; M20 phí khai thác và xác nhận thủ công theo căn cứ ở giai đoạn 2, cổng thanh toán thật giai đoạn 4.
- Giữ ingest, metadata động, Data Lake và BI; thay đơn vị quản trị độc lập bằng phân loại và phạm vi khách hàng/dự án, không làm nền tảng dữ liệu tổng quát.
- Các điểm chốt: loại hình doanh nghiệp và khách hàng thật; quyền giữ vật lý/số, hồ sơ ủy quyền và thời hạn; bộ mẫu pháp lý/metadata và PDF/A cụ thể; vai trò ký và phương thức ký; danh mục thời hạn theo ngành; tích hợp thanh toán/thiết bị; điều kiện kho vật lý và bảo quản; mẫu benchmark và môi trường kiểm thử.
- Các nghiệp vụ ngoài phạm vi nguyên mẫu: phim/âm thanh/ảnh lưu trữ chuyên sâu, tài liệu bí mật nhà nước khi chưa có hạ tầng và căn cứ, quy trình công nhận tài liệu đặc biệt/quý hiếm và cấp chứng chỉ hành nghề, triển khai cơ quan lịch sử thực, kế toán/thuế/hóa đơn điện tử hoàn chỉnh, SSO/LDAP và tích hợp ERP/LGSP thật, mô hình đào tạo AI chuyên sâu. Không coi ngoài phạm vi là đã tuân thủ.

### 9.1. Đối chiếu 46 User Story của tài liệu kiến trúc gốc T1

Nhu cầu gốc ở cột thứ hai là thông tin lịch sử, không phải yêu cầu mới. Mã M được giữ; trạng thái dưới đây đánh giá phạm vi thiết kế, không phải kết quả hiện thực.

| User Story | Nhu cầu gốc | Mã phân hệ | Quyết định V4 |
|---|---|---|---|
| US-01.1 | Tenant onboarding | M12,M22 | Bỏ cấp phát môi trường; thay bằng cấu hình doanh nghiệp và hồ sơ khách hàng, M22–23. |
| US-01.2 | Metadata schema theo ngành/TT05 | M01,M25 | Giữ schema chuẩn, ngành, cấu hình theo khách hàng/dự án và version. |
| US-01.3 | RBAC/ABAC, SSO/LDAP/AD | M12,M22,M23 | Giữ RBAC/ABAC; bỏ membership tổ chức; SSO P2. |
| US-01.4 | Quota/license/on-prem | M22,M26 | Bỏ quota/license SaaS; giữ ngưỡng tải và dung lượng hệ thống. |
| US-01.5 | Suspension/offboarding, white-label, crypto-shredding | M11,M13,M22–23 | Bỏ offboarding môi trường; giữ kết thúc dịch vụ, thu quyền, không xóa dữ liệu còn nghĩa vụ. |
| US-02.1 | Tích hợp hệ thống, CSDL, LGSP | M24,M17 | Giản lược: upload/import, API/DB read-only P1; LGSP/ERP thật P2 |
| US-02.2 | Tiếp nhận scan nhanh vào RAW | M03–04,M21,M24,M26 | Lõi: batch, manifest, QC, hash; thiết bị/thông lượng thật P2 |
| US-02.3 | File Excel và log | M17,M24 | Lõi file/danh mục; log chỉ telemetry vận hành, không ingest log chuyên sâu |
| US-02.4 | NiFi Registry, schema drift, DLQ | M24,M12 | Giản lược: version rule, queue, drift/replay; NiFi/Kafka/CDC/registry phân tán P2 |
| US-02.5 | Source catalog và dynamic rule | M24 | Lõi: wizard, dry-run, validation/mapping allowlist |
| US-03.1 | RAW WORM bất biến | M13,M26 | Lõi workflow/hash/version; object lock/WORM vật lý cần cấu hình và test |
| US-03.2 | PROCESSED | M04,M26 | Lõi: staging, version, cleanup có căn cứ |
| US-03.3 | CURATED tham chiếu logic | M05–07,M26 | Lõi: quality/promote/lineage, không thay quyết định lưu trữ |
| US-04.1 | OCR template-based | M04,M25 | Giản lược: vùng mẫu/tiền xử lý nếu ổn định; không cam kết mọi template động |
| US-04.2 | Deep OCR, layout/table | M04,M25 | Giản lược: model sẵn có, layout cho mẫu đề tài; chữ viết tay phức tạp P2 |
| US-04.3 | Phân loại, NER/metadata | M04,M25 | Lõi: class, schema extraction, source/confidence, review |
| US-04.4 | Kiểm tra logic/bất thường | M05,M25,M26 | Lõi rule + cảnh báo AI, không tự quyết định nghiệp vụ |
| US-04.5 | Prompt-to-schema, IDP Studio | M25 | Giản lược: form động P0, AI patch/diff/sandbox A/B P1 |
| US-04.6 | Model registry/benchmark/hot-swap | M04,M25 | Giản lược: registry/version/routing/benchmark/rollback P1, Triton/zero downtime P2 |
| US-05.1 | Danh sách chỉnh lý, phân công | M02,M04–05 | Lõi: batch/assign/claim/version lock |
| US-05.2 | Metadata hồ sơ | M01,M04,M25 | Lõi: form/version/review |
| US-05.3 | Metadata văn bản và viewer | M04–05,M25 | Lõi: view vùng nguồn, split/merge, sửa trường |
| US-05.4 | Duyệt/hoàn tất/audit | M05–06,M12,M26 | Lõi: QC, phê duyệt, audit, ký thử và publish |
| US-05.5 | Lưu trữ cơ quan | M01,M06–07,M11,M16 | Lõi: tiếp nhận/đóng gói/retention, pháp lý cần xác minh |
| US-05.6 | Lưu trữ lịch sử | M13,M16,M18,M23 | Lõi: đăng ký/3 kênh/receipt/kiểm toàn vẹn; LGSP live P2 |
| US-05.7 | Khai thác, mượn trả, xét hủy | M08–11,M14,M16,M20 | Lõi: grant có hạn, duyệt/hold/hủy sandbox; watermark hoặc phí theo policy |
| US-05.8 | Kho vật lý 6 tầng/IoT | M03,M08,M21,M27 | Giản lược: vị trí, kiểm kê/QR, custody, sức chứa; RFID/IoT/2D nâng cao P2 |
| US-06.1 | Continuous learning/fine-tuning | M04,M10,M25 | Mở rộng: chỉ đánh giá model/prompt sẵn có; fine-tune có dữ liệu hợp pháp và phê duyệt P2 |
| US-06.2 | Đồng bộ vector | M10,M12,M26 | Lõi: approved snapshot, event/retry, revoke/invalidate; không cam kết <5s trước đo |
| US-06.3 | RAG chatbot chuyên ngành | M09–10 | Lõi trong phạm vi tài liệu; không mở quyền truy vấn toàn doanh nghiệp |
| US-06.4 | Phân tích/dự báo AI | M10,M27 | Giản lược: số liệu BI xác định, tổng hợp có dẫn nguồn; dự báo nâng cao P2 |
| US-06.5 | Dynamic LoRA, token, guardrails | M10,M12,M22,M25 | Giản lược: prompt/model version, ngưỡng tài nguyên, lọc quyền, log, không Dynamic LoRA |
| US-06.6 | 5 Agent theo role + HITL | M10,M12,M23 | Giản lược: đề nghị hành động có inbox phê duyệt giới hạn P1, không cam kết đủ 5 agent |
| US-06.7 | Hybrid External LLM, PII/BYOK | M10,M12 | Giản lược: mặc định local/policy route, adapter ngoài được phép P1/P2; reversible masker/Vault BYOK enterprise P2 |
| US-06.8 | MCP Server/Client security | M10,M12 | Mở rộng: command API allowlist và approval đủ demo, không triển khai MCP hai chiều |
| US-07.1 | Star Schema đa ngành | M27 | Giản lược: Data Mart nghiệp vụ số hóa/lưu trữ/dịch vụ, không ngành chuyên sâu |
| US-07.2 | ETL từ CURATED | M26–27 | Lõi: snapshot curated + committed event nghiệp vụ, idempotent/checkpoint; không Airflow/dbt bắt buộc |
| US-07.3 | DWH Console, Safe SQL | M27,M12 | Giản lược: ETL monitor, dataset allowlist/query giới hạn, không SQL editor tùy ý |
| US-08.1 | Semantic BI | M27 | Lõi: KPI version, công thức/grain và scope |
| US-08.2 | Dashboard đa chiều | M27 | Lõi: dashboard nghiệp vụ theo role; không bắt buộc Superset |
| US-08.3 | Self-service BI/báo cáo động | M27 | Giản lược: chọn field/metric allowlist, report builder P1 |
| US-08.4 | 10 mẫu biểu + Report Studio | M07,M09,M15,M18,M27 | Giản lược: mẫu cần cho demo, upload phôi/placeholder P1; không cam kết toàn bộ 10 mẫu chuẩn nếu chưa xác minh |
| US-09.1 | Metrics/log/trace/alert theo tenant | M12,M22,M26–27 | Giản lược: health, job/error dashboard và audit correlation; distributed tracing đầy đủ P2 |
| US-09.2 | CI/CD, secret, DR, load test | M12–13,M22 | Lõi CI/test/secret/backup drill; DR cụm/HSM/sản phẩm enterprise P2 |
| US-09.3 | Điều khiển microservices từ web | M12,M22 | Mở rộng: job pause/retry và health mức module; không expose Docker socket/start/stop/scale tự do |
| US-09.4 | Resource provisioning GPU/scheduler/pause Docker | M22,M24,M26–27 | Giản lược: ngưỡng tài nguyên, job scheduler/pause/resume có kiểm; không cấp CPU/RAM/GPU/hard freeze container từ UI |

### 9.2. Phân bổ và truy vết mã FR

| Mã | Phân hệ | GĐ1 FR/mục | GĐ2 | GĐ3 | GĐ4 |
|---|---|---:|---:|---:|---:|
| M01 | Quản lý phông, hồ sơ, tài liệu | 9/68 | — | — | — |
| M02 | Kế hoạch và phân công số hóa | 8/71 | — | — | — |
| M03 | Xuất – nhập kho phục vụ số hóa | 6/44 | — | — | — |
| M04 | OCR, phân loại, trích xuất metadata | 10/71 | — | 2/10 | — |
| M05 | Kiểm soát chất lượng và xử lý lỗi | 7/44 | — | — | — |
| M06 | Ký số và đóng gói AIP | 7/52 | — | — | — |
| M07 | Thu nộp vào lưu trữ hiện hành | — | 6/44 | — | — |
| M08 | Quản lý kho vật lý, mượn trả | 2/19 | 5/25 | — | — |
| M09 | Đọc và cấp bản sao tài liệu | — | 8/58 | — | — |
| M10 | Tìm kiếm, cung cấp thông tin bằng AI | — | 6/40 | 3/20 | — |
| M11 | Quản lý thời hạn và xét hủy | 1/6 | 7/85 | — | — |
| M12 | Bảo mật, phân quyền, nhật ký | 9/67 | — | — | — |
| M13 | Sao lưu, kiểm tra tính toàn vẹn, phục hồi | 6/38 | — | — | — |
| M14 | Chuyển đổi tài liệu số sang giấy | — | 5/27 | — | — |
| M15 | Quản lý nghiệm thu và bàn giao | 6/36 | — | — | — |
| M16 | Xuất nhập gói SIP, DIP | — | 6/35 | — | — |
| M17 | Chuyển đổi metadata từ hệ thống cũ | — | — | 6/32 | — |
| M18 | Phối hợp thu nộp lưu trữ lịch sử | — | 7/40 | — | — |
| M19 | Quản lý hợp đồng và chi phí dự án | 3/26 | — | — | 3/19 |
| M20 | Tích hợp thanh toán thực tế | — | 3/22 | — | 4/26 |
| M21 | Tích hợp thiết bị và giám sát khu vực số hóa | 3/24 | — | — | 3/14 |
| M22 | Quản trị doanh nghiệp, nhân sự và cấu hình tổ chức | 10/93 | — | — | — |
| M23 | Quản lý khách hàng, phạm vi dịch vụ và phối hợp khách hàng | 11/75 | — | — | — |
| M24 | Thu thập và tích hợp dữ liệu đa nguồn | 11/66 | — | 1/10 | — |
| M25 | Quản lý metadata động, loại tài liệu và cấu hình trích xuất AI | 14/103 | — | 2/13 | — |
| M26 | Quản lý Data Lake, chất lượng dữ liệu và truy vết nguồn gốc | 11/67 | — | 1/5 | — |
| M27 | Kho dữ liệu phân tích, BI và báo cáo nghiệp vụ | — | — | 11/73 | 1/6 |
|  | Tổng | 134/970 | 53/376 | 26/163 | 11/65 |

Mã FR ổn định. Các mã con dưới đây đã hết hiệu lực theo ngữ nghĩa cũ, thay bằng dải mới; FR-22-05 giữ các thao tác tương đương. Các mã con khác được hiệu chỉnh phạm vi và bổ sung ở cuối dải.

| FR | Số mục cũ thay thế | Dải mã con mới |
|---|---:|---|
| FR-22-01 | 8 | 09–14 |
| FR-22-02 | 7 | 08–13 |
| FR-22-03 | 9 | 10–17 |
| FR-22-04 | 5 | 06–12 |
| FR-22-06 | 7 | 08–13 |
| FR-22-07 | 5 | 06–11 |
| FR-22-08 | 7 | 08–13 |
| FR-22-09 | 5 | 06–11 |
| FR-22-10 | 7 | 08–13 |
| FR-23-01 | 8 | 09–16 |
| FR-23-02 | 8 | 09–16 |
| FR-23-03 | 11 | 12–19 |
| FR-23-04 | 5 | 06–12 |
| FR-23-05 | 5 | 06–11 |
| FR-23-06 | 5 | 06–11 |
| FR-23-07 | 8 | 09–14 |
| FR-23-08 | 5 | 06–11 |
| FR-23-09 | 8 | 09–14 |
| FR-23-10 | 9 | 10–16 |
| FR-18-01 | 7 | 08–13 |
| FR-18-02 | 5 | 06–10 |
| FR-18-03 | 7 | 08–13 |
| FR-18-04 | 4 | 05–09 |
| FR-18-05 | 4 | 05–09 |
| FR-18-06 | 8 | 09–14 |
| FR-18-07 | 4 | 05–10 |

### 9.3. Đối chiếu 48 module công ty (tham chiếu K1)

Nguồn K1: danh-sach-chuc-nang-theo-module.md, danh mục API HTTP sinh từ route ở chế độ test (580 API backend, 2 API PDF; không bao gồm đầy đủ Kafka/Socket.IO/job). Không đồng nhất API với chức năng, không xác nhận runtime, tính an toàn hay tuân thủ của hệ thống công ty. Đối chiếu theo nghiệp vụ, bỏ route trùng ngữ nghĩa/CRUD nguy hiểm và không tái lập multi-tenant.

| Module nguồn | API | Mã tiếp nhận | Quyết định |
|---|---:|---|---|
| platform | 21 | M22; FR-23-01 | Giữ hồ sơ doanh nghiệp/khách hàng; loại provisioning, schema tenant, purge, chuyển tenant, Super Admin nền tảng. |
| auth | 8 | FR-12-01 | Giữ login, MFA, refresh/thu hồi phiên; không xác thực theo tenant. |
| profile | 18 | FR-22-03; FR-12-01 | Bổ sung nhập/xuất và giữ lịch sử người nghỉ; không purge tài khoản làm mất audit. |
| role | 8 | FR-22-05; FR-12-02 | Giữ vai trò và quyền hiệu lực; kiểm quyền server. |
| group | 19 | FR-02-08; FR-25-13 | Bổ sung nhóm, tải công việc, thu hồi nháp, phân quyền vị trí nhập liệu. |
| security-level | 15 | FR-12-09 | Bổ sung danh mục, kế thừa, mức duyệt; mật khẩu phụ có điều kiện. |
| audit-log | 6 | FR-12-04 | Bổ sung xuất log; không xóa log bắt buộc theo CRUD. |
| audit-log-config | 2 | FR-12-04 | Cấu hình sự kiện tùy chọn; bảo vệ sự kiện bắt buộc. |
| notification | 14 | FR-23-11 | Bổ sung mẫu, email và inbox. |
| project | 8 | FR-02-01; FR-02-05; FR-02-06 | Giữ quản lý dự án; không xóa vĩnh viễn dự án có nghĩa vụ. |
| project-plan | 7 | FR-02-01; FR-02-03 | Giữ version và phê duyệt kế hoạch. |
| paper-size | 10 | FR-02-07 | Bổ sung khổ giấy và sản lượng. |
| fond | 7 | FR-01-01 | Giữ phông, thống kê; không xóa phông có ràng buộc. |
| inventory | 6 | FR-01-07 | Bổ sung mục lục hồ sơ. |
| dossier-type | 6 | FR-01-07 | Bổ sung danh mục loại hồ sơ. |
| document-type | 5 | FR-25-03; FR-01-03 | Giữ một danh mục loại tài liệu. |
| retention-period | 6 | FR-11-01 | Giữ policy thời hạn/phiên bản. |
| folder | 21 | FR-01-08; FR-01-09; FR-25-14 | Bổ sung cây thư mục, xuất metadata, xóa nháp có kiểm soát. |
| dossier | 39 | FR-01-02; FR-01-09; FR-04-10; FR-16-05; FR-25-14 | Giữ hồ sơ/tệp/phiên bản, upload M24, OCR, DIP; bổ sung thùng rác nháp và preset. |
| scan-intake | 14 | FR-04-09; FR-24-03 | Bổ sung phiên quét nháp và receipt RAW. |
| page-quota | 3 | FR-02-07; FR-19-03; FR-22-06 | Không license/quota SaaS; theo dõi sản lượng và nguồn lực nội bộ. |
| ocr-callback | 1 | FR-04-10; FR-24-10 | Callback xác thực, dedupe, đúng version. |
| ai-extract | 24 | FR-04-10; FR-04-11; FR-25-07; FR-25-11 | Bổ sung queue, provider, mẫu và sandbox. |
| metadata-extract | 6 | FR-04-10; FR-25-07 | Chọn luồng, profile và retry; không bắt buộc NiFi. |
| data-entry | 4 | FR-25-09; FR-05-05; FR-25-13 | Giữ nhập liệu và QC, quyền trường. |
| issue-report | 6 | FR-05-07 | Bổ sung báo cáo vấn đề/chuyển cấp. |
| digital-sign | 11 | FR-06-07; FR-06-02 | Bổ sung phiên ký và callback; ký thật tùy điều kiện. |
| dashboard | 13 | FR-02-05; FR-08-07; M27 | Bổ sung dashboard vận hành; phân tích sâu qua Data Mart. |
| metadata-template | 7 | FR-25-07; FR-25-04 | Bổ sung tạo mẫu từ OCR; version hóa. |
| metadata-permission | 9 | FR-25-13 | Bổ sung vị trí phân quyền. |
| metadata-field | 14 | FR-25-03; FR-25-13 | Giữ trường động, quyền trường, nhóm. |
| metadata-hidden-field | 10 | FR-25-13; FR-12-09 | Ẩn/sửa khi nhập và xem khi khai thác tách biệt. |
| metadata-history | 3 | FR-25-16 | Bổ sung revision giá trị, không rollback bản ký. |
| metadata-export-preset | 6 | FR-25-14 | Bổ sung preset xuất. |
| document-naming-config | 8 | FR-25-15; FR-04-06 | Bổ sung quy tắc tên, thực thi trước ký. |
| archive | 57 | M07; FR-07-04; M08; M09; M12 | Giữ nộp lưu, truy cập, kho; không thay/xóa tệp lưu chính thức qua CRUD. |
| physical-warehouse | 16 | FR-08-01; FR-08-07 | Bổ sung sức chứa, ảnh kho và hồ sơ chưa xếp. |
| archive-permission | 8 | FR-12-09; FR-12-02 | Bổ sung ma trận theo tài nguyên/trường, kiểm quyền. |
| archive-borrow | 32 | FR-09-03; FR-09-07; FR-16-05 | Duyệt từng mục, tiến độ/ghi chú, DIP; không bỏ ACL. |
| aip-package | 4 | FR-06-05; FR-06-06 | Kiểm quyền, tải ZIP nguyên bản, retry có version. |
| archive-disposal | 79 | FR-11-01–07 | Bổ sung hồ sơ, hội đồng, thẩm định, quyết định, từng bước hủy; không bỏ TT06 hoặc phục hồi hủy hoàn tất. |
| search | 1 | FR-10-01; FR-10-07 | Giữ tìm toàn văn, mở rộng RAG theo quyền. |
| export-download | 3 | FR-25-14; FR-12-05 | Phiếu tải ngắn hạn, job/export kiểm quyền. |
| watermark | 11 | FR-09-08 | Bổ sung watermark bản dẫn xuất. |
| workflow-log | 1 | FR-12-04; FR-05-07 | Giữ log quy trình, audit và lịch sử vấn đề. |
| http | 3 | FR-12-08; FR-22-02 | Giữ health và tài liệu API, hạn chế dữ liệu nội bộ. |
| preprocess | 1 | FR-04-02; FR-04-09 | Giữ xử lý PDF/trang nháp. |
| pdf-searchable | 1 | FR-04-06 | Giữ PDF/A hai lớp và kiểm định, không suy ra compliant từ searchable PDF. |
| Tổng | 582 | 27 phân hệ | Không nhập nguyên danh sách API vào FDD |

### 9.4. Nhật ký lịch sử V4.1 / FDD 3.1 (không phải số liệu hiện hành)

Lịch sử bản 4.1/3.1: 200 FR/1.350 mục trước thay đổi, thêm 20 FR/208 mục, tổng 220 FR/1.558 mục. Số liệu hiện hành xem mục 9.5. Mã không tái sử dụng; chi tiết thao tác ở FDD. P0/P1 và [C] là mức đề xuất, không phải cam kết triển khai tất cả.

| FR | Loại | Dải mã con thêm | Module đối chiếu |
|---|---|---|---|
| FR-01-07 | Mới | 01–08 | inventory, dossier-type, fond |
| FR-01-08 | Mới | 01–08 | folder, dossier |
| FR-01-09 | Mới | 01–06 | dossier, folder |
| FR-02-07 | Mới | 01–06 | paper-size, project-plan |
| FR-02-08 | Mới | 01–12 | group, dossier, data-entry |
| FR-04-09 | Mới | 01–11 | scan-intake, preprocess, pdf-searchable |
| FR-04-10 | Mới | 01–10 | ocr-callback, ai-extract, metadata-extract |
| FR-04-11 | Mới | 01–06 | ai-extract |
| FR-05-07 | Mới | 01–08 | issue-report, data-entry, workflow-log |
| FR-06-07 | Mới | 01–07 | digital-sign |
| FR-06-06 | Bổ sung | 07–09 | aip-package |
| FR-08-07 | Mới | 01–06 | physical-warehouse, archive, dashboard |
| FR-09-03 | Bổ sung | 08–11 | archive-borrow |
| FR-09-07 | Mới | 01–04 | archive-borrow, archive |
| FR-09-08 | Mới | 01–07 | watermark, archive-borrow |
| FR-11-02 | Bổ sung | 07–12 | archive-disposal, retention-period |
| FR-11-03 | Bổ sung | 08–13 | archive-disposal |
| FR-11-04 | Bổ sung | 09–13 | archive-disposal |
| FR-11-05 | Bổ sung | 14–19 | archive-disposal |
| FR-11-06 | Bổ sung | 14–22 | archive-disposal, physical-warehouse |
| FR-11-07 | Mới | 01–08 | archive-disposal |
| FR-12-09 | Mới | 01–08 | security-level, archive-permission, archive-borrow |
| FR-12-04 | Bổ sung | 08–10 | audit-log, audit-log-config |
| FR-22-03 | Bổ sung | 18–22 | profile |
| FR-23-11 | Mới | 01–07 | notification |
| FR-25-13 | Mới | 01–08 | metadata-permission, metadata-field, metadata-hidden-field, group |
| FR-25-14 | Mới | 01–08 | metadata-export-preset, folder, dossier, export-download |
| FR-25-15 | Mới | 01–06 | document-naming-config, dossier |
| FR-25-16 | Mới | 01–06 | metadata-history, metadata-template |
| FR-25-07 | Bổ sung | 09–11 | ai-extract, metadata-template |
| FR-25-11 | Bổ sung | 07–08 | ai-extract |
| FR-02-05 | Bổ sung | 05–07 | dashboard |
| FR-07-04 | Bổ sung | 06–08 | archive |

**Không nhập nguyên trạng:** route hủy trực tiếp bỏ quy trình TT06, hủy chỉ dựa ứng viên, tự quyết hòa phiếu khi chưa có căn cứ, sửa/khôi phục hồ sơ hủy hoàn tất bằng admin, xóa log bắt buộc, thay hoặc xóa file chính thức mở lại OCR qua CRUD. Đây là các điểm cần khảo sát code và policy ở công ty, không kết luận hệ thống công ty vi phạm. Chỉ dọn bản nháp/tạm theo M26; xử lý chính thức theo M11 hoặc workflow đính chính.

**Rà soát pháp lý:** duy trì ma trận mục 7 của TT05/TT06 và Luật; bản mẫu Word/PDF công ty là gợi ý nghiệp vụ, không thay phụ lục văn bản chính thức. Bản tổng hợp góp ý dự thảo sửa đổi hai thông tư (Cục Văn thư và Lưu trữ nhà nước): https://luutru.gov.vn/toan-van-luat-luu-tru-nam-2024/ban-tong-hop-y-kien-gop-y-tiep-thu-giai-trinh-doi-voi-du-thao-thong-tu-sua-doi-bo-sung-mot-so-dieu-cua-thong-tu-so-05-2025-tt-bnv-va-thong-tu-so-06-2025-tt-bnv.htm ; không dùng dự thảo thay quy định có hiệu lực. Xác minh văn bản và đối tượng áp dụng khi triển khai.


### 9.5. Nhật ký cập nhật V4.2 / FDD 3.2

Rà soát baseline 220 FR/1.558 mục: giữ 27 phân hệ, thêm 4 FR để tách giai đoạn; 28 mã con gộp, 14 mã chuyển sang FR khác, 44 mã bổ sung nghiệp vụ/kiểm soát/tiêu chí; tổng 224 FR/1,574 mục. Các mã ngừng không tái sử dụng; 56 ca chấp nhận (chưa thực thi).

| Mã cũ ngừng | Mã hiện hành | Lý do |
|---|---|---|
| FR-04-07.07 | FR-04-07.05 | Gộp cùng nghiệp vụ |
| FR-01-02.09 | FR-01-09.02 | Gộp cùng nghiệp vụ |
| FR-08-01.06 | FR-08-01.07 | Gộp cùng nghiệp vụ |
| FR-09-03.03 | FR-09-03.09 | Gộp cùng nghiệp vụ |
| FR-09-06.03 | FR-09-06.06 | Gộp cùng nghiệp vụ |
| FR-11-02.03 | FR-11-02.05 | Gộp cùng nghiệp vụ |
| FR-11-03.03 | FR-11-03.11 | Gộp cùng nghiệp vụ |
| FR-11-04.06 | FR-11-04.02 | Gộp cùng nghiệp vụ |
| FR-11-04.04 | FR-11-04.11 | Gộp cùng nghiệp vụ |
| FR-11-04.08 | FR-11-04.09 | Gộp cùng nghiệp vụ |
| FR-11-05.01 | FR-11-05.15 | Gộp cùng nghiệp vụ |
| FR-11-05.02 | FR-11-05.16 | Gộp cùng nghiệp vụ |
| FR-11-06.02 | FR-11-06.16 | Gộp cùng nghiệp vụ |
| FR-11-06.05 | FR-11-06.18 | Gộp cùng nghiệp vụ |
| FR-11-06.09 | FR-11-06.18 | Gộp cùng nghiệp vụ |
| FR-12-01.09 | FR-12-01.04 | Gộp cùng nghiệp vụ |
| FR-12-01.05 | FR-22-03.14 | Gộp cùng nghiệp vụ |
| FR-12-06.04 | FR-12-04.08 | Gộp cùng nghiệp vụ |
| FR-14-04.06 | FR-14-04.03 | Gộp cùng nghiệp vụ |
| FR-16-04.07 | FR-16-04.02 | Gộp cùng nghiệp vụ |
| FR-21-01.04 | FR-21-01.07 | Gộp cùng nghiệp vụ |
| FR-21-04.04 | FR-21-01.07 | Gộp cùng nghiệp vụ |
| FR-22-05.21 | FR-22-01.09 | Gộp cùng nghiệp vụ |
| FR-22-05.22 | FR-22-01.10 | Gộp cùng nghiệp vụ |
| FR-25-04.03 | FR-25-03.08 | Gộp cùng nghiệp vụ |
| FR-25-02.07 | FR-25-07.07 | Gộp cùng nghiệp vụ |
| FR-25-11.03 | FR-25-11.08 | Gộp cùng nghiệp vụ |
| FR-27-12.05 | FR-27-03.07 | Gộp cùng nghiệp vụ |
| FR-11-05.05 | FR-11-08.01 | Chuyển FR/giai đoạn |
| FR-11-05.06 | FR-11-08.02 | Chuyển FR/giai đoạn |
| FR-11-05.07 | FR-11-08.03 | Chuyển FR/giai đoạn |
| FR-11-05.08 | FR-11-08.04 | Chuyển FR/giai đoạn |
| FR-11-05.09 | FR-11-08.05 | Chuyển FR/giai đoạn |
| FR-04-08.01 | FR-04-12.01 | Chuyển FR/giai đoạn |
| FR-04-08.05 | FR-04-12.02 | Chuyển FR/giai đoạn |
| FR-04-08.06 | FR-04-12.03 | Chuyển FR/giai đoạn |
| FR-04-08.07 | FR-04-12.04 | Chuyển FR/giai đoạn |
| FR-10-06.05 | FR-10-09.01 | Chuyển FR/giai đoạn |
| FR-10-07.07 | FR-10-09.02 | Chuyển FR/giai đoạn |
| FR-20-06.01 | FR-20-07.01 | Chuyển FR/giai đoạn |
| FR-20-05.10 | FR-20-07.02 | Chuyển FR/giai đoạn |
| FR-20-05.03 | FR-20-06.09 | Chuyển FR/giai đoạn |

| FR đổi giai đoạn | Từ | Sang |
|---|---:|---:|
| FR-10-02 | 3 | 2 |
| FR-10-03 | 3 | 2 |
| FR-10-04 | 3 | 2 |
| FR-10-06 | 3 | 2 |

### 9.6. Ma trận xử lý 87 nhóm phát hiện

Đặc tả hiện hành nằm ở mục 2–8; bảng dưới là quyết định thiết kế sau audit. Các nhóm dùng chung dịch vụ vẫn giữ checkpoint độc lập; P2 mở rộng không chặn MVP. Chưa phải kết quả nghiệm thu thực tế.

| Mã | Ưu tiên | Phạm vi gốc | Quyết định cập nhật |
|---|---|---|---|
| RV-001 | P0 | FR-07-02.01, FR-07-02.06, FR-07-02.07, FR-01-03 | **Điều kiện nộp tài liệu độc lập:** TT05 Điều 17 yêu cầu đồng thời chưa lập/quản lý hồ sơ số trong quá trình giải quyết công việc và hệ thống tìm kiếm thông minh liên kết được tài liệu. Xác minh căn cứ của bên nộp, lưu kết quả kiểm; thiếu một điều kiện phải không chấp nhận theo nhánh tài liệu độc lập. |
| RV-002 | P0 | FR-11-03 | **Hội đồng xét hủy:** Bổ sung bước đối chiếu danh mục giữ lại và chính sách thời hạn, kiểm tra trực tiếp tài liệu, kiểm đầy đủ chữ ký tất cả thành viên, ghi ý kiến khác, tự giải thể/thu hồi quyền khi kết thúc. Không tự thay thế chữ ký bằng biểu quyết của chủ tịch. |
| RV-003 | P0 | FR-11-04 | **Nhánh thẩm định:** TT06 Điều 13 phân biệt Cục Văn thư và Lưu trữ nhà nước (thuộc diện nộp lịch sử trung ương), Sở Nội vụ (cấp tỉnh), thời hạn 25 ngày từ nhận văn bản; nhánh không thuộc diện và nhánh lịch sử Điều 14 phải căn cứ chủ thể, không mặc định gửi thẩm định cho mọi khách hàng. Ghi ngày nhận thực tế, văn bản và hạn. |
| RV-004 | P0 | FR-11-05, FR-11-06, FR-11-07 | **Hủy đúng quyết định:** Bổ sung hạn 15 ngày kể từ quyết định theo TT06 Điều 15 khi áp dụng; kiểm đủ chữ ký, đóng dấu trong biên bản hủy; đủ bộ hồ sơ (danh mục, thuyết minh, lập hội đồng, họp, ý kiến thẩm định, quyết định, bàn giao, hủy và tài liệu liên quan theo nhánh). Lưu hồ sơ hủy ít nhất 20 năm, không lưu nội dung đã hủy trái quyết định. |
| RV-005 | P0 | FR-11-06.03, FR-11-06.07, FR-11-06.10, FR-11-06.20, FR-13-05, FR-13-06 | **Hủy và backup bất biến:** Tombstone chỉ chặn hiển thị/khôi phục, không đồng nghĩa đã tiêu hủy. Phân biệt bản nội dung còn khôi phục được, chứng cứ thủ tục được giữ, bản nằm trong hold và phương án xóa theo quyết định. Không xác nhận hoàn tất khi chưa đạt điều kiện hủy; quy trình backup phải hỗ trợ quyết định hợp pháp, không lấy WORM làm lý do mặc định kéo dài hạn; nếu xung đột, escalations trước thực thi. |
| RV-006 | P0 | FR-06-02.03, FR-06-03.03, FR-06-07.05 | **Xác minh ký số:** Không so sánh hash trước và sau ký như điều kiện bằng nhau. Với PDF kiểm ByteRange/CMS, nội dung và version được ký, chữ ký và chứng thư, thu hồi/thời điểm khi phù hợp, PDF/A và thay đổi incremental hợp lệ; lưu hash trước và sau riêng. Chữ ký thử không có giá trị pháp lý. |
| RV-007 | P0 | FR-05-01.10, FR-06-03 | **QC trước ký:** Nếu kiểm thể thức chữ ký thật thì chỉ thực hiện sau M06 ký; QC trước ký kiểm điều kiện, vị trí dự kiến, bản nội dung; sau ký kiểm chữ ký thực tế. |
| RV-008 | P0 | FR-12-02, FR-12-09, FR-25-13, FR-23-03 | **Phân quyền nhiều lớp:** Định nghĩa cấp/thu quyền từng tài nguyên, deny-by-default, giao giữa quyền vai trò–dự án–đối tượng–trường–mức tiếp cận–ủy quyền/hạn, explicit deny thắng; kiểm dữ liệu ngoài scope trong SQL, file, tìm kiếm, RAG, export, BI, worker, URL tải; không áp dụng chỉ tại UI. |
| RV-009 | P0 | FR-03-05, FR-05-02, FR-13-03.07 | **QC và hoàn trả giấy:** Xác định QC tại chỗ khi đối chiếu bản giấy; nếu trả giấy trước QC cuối phải lưu checklist/trạng thái và bằng chứng từng trang; scan lại dùng quy trình xuất kho mới, không tái nhập từ file cũ nếu cần bản gốc. |
| RV-010 | P0 | FR-08-01.12, FR-08-02.06, FR-08-05.03 | **Trạng thái vật lý và trả:** Giải phóng giữ chỗ khi chưa xuất, không làm tài liệu đang mượn thành khả dụng khi quá hạn; chỉ khả dụng sau kiểm tình trạng, cách ly khi hư hại/thiếu, mở sự cố khi thất lạc. |
| RV-011 | P0 | FR-09-05.05, FR-09-05.09, FR-09-06, FR-14-02.04 | **Sao có xác thực và chuyển đổi:** Phân biệt bản sao thường, bản sao xác thực, DIP và bản in chuyển đổi có chứng thực; DIP không mặc định xác thực. Kiểm chữ ký với bản xác thực; kiểm thực tế bản in và thông tin chuyển đổi; không xác nhận từ render. |
| RV-012 | P0 | FR-15-01.01, FR-15-03.04, FR-15-05.06 | **Nghiệm thu và bàn giao:** Tách đợt nghiệm thu với đợt bàn giao; checksum kiểm tại giao nhận thực tế; phần đạt độc lập có thể nghiệm thu từng phần khi hợp đồng cho phép; nghĩa vụ mở ngăn chốt tổng/đóng dự án, không mặc định chặn phần đủ điều kiện. |
| RV-013 | P0 | FR-17-05.02, FR-16-04, FR-07-06, FR-18-05 | **Luồng nhập chính thức:** Migration, kiểm định gói, receipt kỹ thuật không thay quyết định nhập chính thức. Cùng hệ thống đăng ký/reuse AIP đủ điều kiện, khác hệ thống tiếp nhận SIP rồi tạo AIP; từ chối từng phần, bổ sung, và truy vết quyết định. Không xóa nguồn qua receipt. |
| RV-014 | P0 | FR-26-09, FR-04-09.10, FR-01-09.05 | **Dọn bản tạm:** Phân lớp nháp đầu vào hủy do thu hồi/chưa tiếp nhận, bản xử lý tạm sau giao kết, bản chính thức; retention và hold theo lớp, căn cứ/ràng buộc trước xóa, không áp dụng cứng chỉ sau bàn giao cho nháp chưa nhận. |
| RV-015 | P0 | FR-26-11, FR-10-07, FR-27-12 | **Thu hồi dữ liệu dẫn xuất:** Thu hồi ACL chỉ loại quyền và cache truy cập, không tự xóa dữ liệu chung người khác có quyền; hủy hợp pháp mới xử lý bản nội dung phái sinh liên quan. BI giữ số liệu tổng hợp hợp pháp không làm lộ nội dung, có outbox/replay/version. |
| RV-016 | P1 | FR-19-05.02, FR-19-03, FR-20-05 | **Tài chính:** Chi phí dự án từ M19-03; M20 quản lý khoản thu, hoàn tiền/đối soát, không dùng làm nguồn mặc định cho chi phí sản xuất. |
| RV-017 | P1 | FR-22-05.11, FR-22-05.12 | **Vai trò:** Dùng vai trò nhân viên/hệ thống/đại diện khách hàng theo scope, không tạo quản trị khách hàng kiểu tenant. Quyền theo vai trò không thay ủy quyền của chủ thể lưu trữ. |
| RV-018 | P1 | FR-02-07.06 | **Sản lượng và tiền:** Kế hoạch sản lượng và năng lực thuộc M02; dự toán tiền/chi phí thuộc M19. |
| RV-019 | P1 | FR-25-14.08, FR-25-03.07, FR-25-13 | **Hiển thị và ACL:** Ẩn form không tự đồng nghĩa cấm xuất; chính sách phân quyền trường rõ hành động đọc/sửa/xuất. Không cấp quyền xuất vượt grant. |
| RV-020 | P1 | FR-25-02.07, FR-26-10.03 | **Lỗi mô tả:** Sửa tham chiếu M25-07 thành FR-25-07 và lỗi lặp từ ngưỡng. |
| RV-021 | P1 | FR-09-07.03 | **Ghi chú phiên đọc:** Bảo đảm ghi chú, đoạn trích/cache không cung cấp lối vượt quyền sau thu hồi; phân biệt ghi chú riêng và nội dung tài liệu được phép giữ. |
| RV-022 | P0 | FR-11-05.05, FR-11-05.06, FR-11-05.07, FR-11-05.08, FR-11-05.09, FR-26-09, FR-13-05 | **Hold nền tảng:** Tách registry hold cấp tài liệu/dự án và API kiểm hiệu lực tối thiểu sang GĐ1; quy trình hội đồng/quyết định hủy GĐ2. |
| RV-023 | P0 | FR-04-08, FR-25-08 | **Model registry tối thiểu:** GĐ1 phải ghim phiên bản OCR/model/prompt/schema, confidence và rollback cấu hình cơ bản; GĐ3 mới dashboard benchmark, thử nghiệm và quản trị nâng cao. |
| RV-024 | P0 | FR-10-01, FR-10-07, FR-26-11 | **Chỉ mục GĐ2:** Có ingestion index tối thiểu ngay GĐ2, tìm kiếm thông minh và revoke ACL; full curated Lake/GĐ3 không là điều kiện chặn GĐ2. RAG conversation cache chỉ khi M10-05 có. |
| RV-025 | P0 | FR-10-02, FR-10-03, FR-10-04, FR-10-06 | **Cung cấp thông tin chính thức:** Luồng yêu cầu, xét duyệt, danh mục, trích xuất và giao kết quả thủ công chuyển GĐ2 nếu tuyên bố lõi khai thác theo TT05; AI tổng hợp/RAG và đánh giá nâng cao GĐ3. |
| RV-026 | P1 | FR-06-06.05, FR-06-06.06, FR-07-06 | **Mốc GĐ1:** GĐ1 nghiệm thu gói ở staging và bàn giao, không ghi chính thức khi M07/M18 ở GĐ2. Định nghĩa trạng thái rõ. |
| RV-027 | P1 | FR-25-12, FR-16-01 | **Profile gói:** GĐ1 cấu hình/validate AIP; SIP/DIP triển khai vận hành và kiểm định ở GĐ2, giữ hợp đồng interface trước. |
| RV-028 | P1 | FR-20-05.03, FR-20-06, FR-10-02.08 | **Thanh toán:** GĐ2 quản lý phí, miễn/giảm, chứng từ thủ công và cấp quyền có duyệt; GĐ4 tích hợp cổng thật, công nợ, hoàn tiền/đối soát nâng cao. Tách dòng FR20-05.03 khỏi GĐ2. Sự kiện cấp kết quả bao gồm M09, M10 và M14 nếu có phí. |
| RV-029 | P1 | FR-13-03, FR-13-04 | **Bảo quản:** Backup/fixity gói nghiệm thu từ GĐ1; lịch bảo quản chính thức và kiểm đối tượng chính thức sẵn sàng khi GĐ2 nhập lưu trữ. |
| RV-030 | P1 | FR-21-04, FR-21-06 | **Giám sát vật lý:** Manual checklist, nhật ký và chứng cứ an ninh thực tế phục vụ số hóa ngay GĐ1; tích hợp tự động thiết bị/camera ở GĐ4 không trì hoãn nghĩa vụ vật lý. |
| RV-031 | P1 | FR-04-07.05, FR-04-07.07, FR-25-06.03, FR-25-09.07 | **Hàng đợi xác minh AI:** Một hàng đợi theo item/trường; M04 sinh, M25 nhận hiệu chỉnh. Gộp câu định tuyến giống nhau, giữ UI và lý do distinct. |
| RV-032 | P1 | FR-04-03.01, FR-04-10.04, FR-04-06.04, FR-24-10 | **Job OCR và ingestion:** Một job/orchestrator với retry/cancel/idempotency chung; M04 là job OCR, M24 là ingest; các nút gọi cùng lệnh không tính thành engine độc lập. |
| RV-033 | P1 | FR-01-02.09, FR-01-09.02 | **Xóa hồ sơ nháp:** Một lệnh xóa/ngừng nháp ở M01-09 với kiểm tham chiếu/hold; M01-02 gọi lại. Giữ xóa tài liệu nháp theo loại đối tượng. |
| RV-034 | P1 | FR-02-01.09, FR-02-01.14, FR-02-08, FR-22-04, FR-23-03 | **Nhóm và cấp quyền:** M02 owner membership/phân công dự án; M22 quản lý con người/vai trò; M23 grant; M12 thi hành. Không lưu lặp membership và quyền. |
| RV-035 | P1 | FR-06-01.08, FR-06-02.09 | **Thẩm quyền ký:** Một business rule và API kiểm ở cả lập yêu cầu và thực thi; không bỏ kiểm tra tại thời điểm ký. |
| RV-036 | P1 | FR-06-02.01, FR-06-02.02, FR-06-02.03, FR-06-07 | **Tích hợp ký:** Một adapter/session quản lý callback, idempotency, trạng thái lô. M06-02 nghiệp vụ gọi M06-07 kỹ thuật. |
| RV-037 | P1 | FR-07-04.05, FR-07-05.01, FR-07-06 | **Từ chối và receipt:** Một luồng từ chối/bổ sung với lý do và version; receipt kỹ thuật và biên nhận chính thức là hai bằng chứng khác nhau. Gộp thao tác trùng, không gộp trạng thái. |
| RV-038 | P1 | FR-08-01.06, FR-08-01.07, FR-08-07 | **Kiểm kê kho:** Dùng một quy trình kiểm kê, hai phạm vi nhẹ hoặc toàn kho; năng lực vị trí là dữ liệu M08. |
| RV-039 | P1 | FR-09-03.03, FR-09-03.09, FR-09-04.04, FR-09-04.06, FR-09-08.06, FR-09-04.05 | **Viewer và phiên đọc:** Thời hạn, chặn tải, watermark do một session policy và rendering service; giữ kiểm quyền ở server và client, gộp mô tả trùng. |
| RV-040 | P1 | FR-09-06.03, FR-09-06.06, FR-26-09 | **Cleanup phiên:** M09 xác định thời hạn đọc/tải và lịch; M26 thực hiện cleanup, xác minh hold và chứng cứ; tránh 2 scheduler. |
| RV-041 | P1 | FR-11-02.03, FR-11-02.05 | **Thông báo xét hủy:** Một sự kiện chuyển xem xét hủy, gửi thông báo qua M23-11. |
| RV-042 | P1 | FR-11-03.03, FR-11-03.05, FR-11-03.07, FR-11-03.11 | **Biểu quyết:** Một quy trình phiếu từng mục, tổng hợp, biên bản và chữ ký; gộp phần tổng hợp/ý kiến trùng, giữ hồ sơ kiểm toán. |
| RV-043 | P1 | FR-11-04.02, FR-11-04.04, FR-11-04.06, FR-11-04.07, FR-11-04.08, FR-11-04.09, FR-11-04.10, FR-11-04.11 | **Thẩm định trùng:** Một hồ sơ gửi, một ledger tiếp nhận văn bản/ý kiến/đề nghị bổ sung, status từng mục và xuất báo cáo; gộp các câu gửi và tiếp nhận trùng. |
| RV-044 | P1 | FR-11-05.01, FR-11-05.02, FR-11-05.15, FR-11-05.16, FR-11-05.03, FR-11-05.10, FR-11-05.12, FR-11-05.13, FR-11-05.19 | **Quyết định và điều kiện:** Gộp trình danh mục/dự thảo và ghi nhận quyết định; điều kiện legal hold dùng một rule tại các mốc quyết định/thực thi, không bỏ checkpoint. |
| RV-045 | P1 | FR-11-06.02, FR-11-06.16, FR-11-06.05, FR-11-06.09, FR-11-06.18 | **Hủy và chứng cứ:** Một ghi nhận hủy vật lý, một tiến trình hủy từng kho kèm thất bại, escalation và retry; gộp mô tả trùng. |
| RV-046 | P1 | FR-12-01.04, FR-12-01.09, FR-12-01.05, FR-22-03.14 | **Tài khoản và phiên:** M22 owner vòng đời tài khoản; M12 auth/session, thu hồi. Dùng một registry session. |
| RV-047 | P1 | FR-12-02.08, FR-12-02.10, FR-23-03.17 | **ACL engine:** Một authorization engine, kiểm nhiều điểm; không có grant độc lập ở mỗi phân hệ. |
| RV-048 | P1 | FR-12-04.08, FR-12-06.04 | **Xuất nhật ký:** Một dịch vụ xuất audit; lọc theo loại nhật ký và quyền. |
| RV-049 | P1 | FR-12-05, FR-22-02.10, FR-04-11.02, FR-24-01.04 | **Credential:** Một vault/ref và chính sách rotation/revoke, connector/AI/email chỉ dùng reference riêng. |
| RV-050 | P1 | FR-12-08, FR-22-06, FR-26-12 | **Sự cố và quan sát:** Một hệ thống ticket/telemetry; phân loại kỹ thuật, an ninh, dữ liệu, SLA; giữ owner khác nhau. |
| RV-051 | P1 | FR-13-05.07, FR-13-06.02 | **Restore guard:** Một kiểm tra tombstone và hold trước publish; giữ nhiều checkpoint. |
| RV-052 | P1 | FR-14-04.03, FR-14-04.06 | **Biên bản chuyển đổi:** Một hồ sơ chứng cứ người chuyển đổi, signer, phiên bản; gộp các trường giống nhau. |
| RV-053 | P1 | FR-15-04.04, FR-15-04.06 | **Yêu cầu làm lại:** Một ticket yêu cầu sửa/scan lại liên kết QC, version, SLA và nghiệm thu. |
| RV-054 | P1 | FR-16-04.02, FR-16-04.07 | **Chuyển SIP sang AIP:** Một phép chuyển đổi theo profile; khác hệ thống thôi, cùng hệ thống đăng ký AIP đủ điều kiện. |
| RV-055 | P1 | FR-17-02, FR-17-04, FR-24-06, FR-24-07 | **Migration và ingest:** Một rule engine và dry-run; M17 chuyên migration legacy với đối soát và rollback, M24 thu thập. |
| RV-056 | P1 | FR-19-01.03, FR-19-01.04, FR-19-01.07, FR-23-02.14 | **Phạm vi hợp đồng:** M19 owner hợp đồng và phụ lục; M23 ghi hiệu lực ủy quyền dựa vào căn cứ, không duy trì bản hợp đồng song song. |
| RV-057 | P1 | FR-21-01.04, FR-21-01.07, FR-21-04.04, FR-21-04.02, FR-21-04.06 | **Nhật ký thiết bị và an ninh:** Một chứng cứ thiết bị/an toàn, một danh sách kiểm tra người ra/vào; tránh tạo dữ liệu nhật ký riêng manh mún. |
| RV-058 | P1 | FR-22-05.21, FR-22-05.22, FR-22-01.09, FR-22-01.10 | **Hồ sơ doanh nghiệp:** Thông tin pháp nhân duy nhất tại FR22-01, màn hình cấu hình tham chiếu. |
| RV-059 | P1 | FR-23-04.09, FR-23-04.11, FR-23-06.09 | **Đối soát giao nhận:** Một ledger receipt và checksum từng item/version, M23-04 gửi và M23-06 xử lý phản hồi. |
| RV-060 | P1 | FR-23-08.07, FR-23-11 | **Thông báo:** M23-11 sở hữu mẫu, kênh, retry, inbox; nghiệp vụ chỉ phát event. |
| RV-061 | P1 | FR-25-03.08, FR-25-04.03, FR-25-04.04, FR-25-04.08 | **Schema preview và duyệt:** Một form renderer/preview, một workflow phê duyệt; giữ so sánh version và người duyệt theo thẩm quyền. |
| RV-062 | P1 | FR-25-02.07, FR-25-07.07 | **Bố cục trích xuất:** Quản lý profile nhiều layout tại FR25-07, FR25-02 tham chiếu. |
| RV-063 | P1 | FR-25-11.03, FR-25-11.08, FR-25-11.04, FR-04-08 | **Sandbox và benchmark:** Một công cụ sandbox/đánh giá không commit, OCR và prompt là tham số; bộ đánh giá chung. |
| RV-064 | P1 | FR-25-15.05, FR-04-06.02 | **Đặt tên tệp:** M25 owner rule, M04 gọi khi tạo bản xử lý, một validator. |
| RV-065 | P1 | FR-26-03, FR-26-07 | **Promote dữ liệu:** Dùng một transaction/transition với QC và authority, giữ các lớp staging/curated chính thức và điều kiện riêng. |
| RV-066 | P1 | FR-26-06, FR-01-05, FR-24-05, FR-24-06, FR-05-01 | **Validate nhiều tầng:** Một registry quy tắc/validator chia profile; nhập, chuẩn hóa, QC và công bố kiểm khác thời điểm nên không xóa checkpoint. |
| RV-067 | P1 | FR-27-03.05, FR-27-03.07, FR-27-12.04, FR-27-12.05 | **Freshness và ETL:** Một monitor watermark, job, replay/freshness và cảnh báo cho mỗi dataset. |
| RV-068 | P1 | FR-27-09.03, FR-27-09.07, FR-27-11, FR-25-14 | **Xuất dữ liệu:** Policy export và cache/Bi theo scope; một dịch vụ xuất nền, template metadata và báo cáo BI khác grain. |
| RV-069 | P2 | FR-22-09 | **Ngừng toàn hệ thống:** Giữ checklist vận hành và xuất/bàn giao an toàn; UI quản trị ngừng toàn hệ thống nâng cao không bắt buộc MVP. |
| RV-070 | P2 | FR-25-10, FR-25-11 | **AI cấu hình nâng cao:** Prompt-to-schema và studio thuộc mở rộng sau MVP; template/schema động cơ bản và OCR hiệu chỉnh là lõi. |
| RV-071 | P2 | FR-19-04, FR-20-02, FR-21-05, FR-27-12 | **Mở rộng:** Tích hợp thương mại/thiết bị/BI nâng cao phải định rõ giả lập hoặc triển khai thật; không làm điều kiện nghiệm thu lõi. |
| RV-072 | P0 | FR-03-03, FR-03-06, FR-08-05 | **Ngoại lệ vận chuyển:** Chi tiết hóa giao thiếu/thừa thực nhận, nhầm danh mục, sự cố mất/hư hỏng: cách ly vật lý, khóa khả dụng, thông báo đầu mối, biên bản, cấp quản lý xử lý, bồi thường nếu hợp đồng có, chỉ đóng theo kết luận. Đã có khung chênh lệch, không cần phân hệ mới. |
| RV-073 | P0 | FR-08-02, FR-09-01 | **Thẻ độc giả và cấp quyền:** Có đăng ký tài khoản nhưng cần thẻ/giấy phép khai thác nếu áp dụng, cấp–gia hạn–thu hồi, hiệu lực, kiểm thời hạn và giới hạn mượn theo loại lưu trữ. Tách mượn nội bộ và đọc tại chỗ; với lịch sử áp dụng giới hạn TT06 Điều 20–22, không mặc định cho mọi công ty. |
| RV-074 | P0 | FR-11-03, FR-11-04, FR-11-06 | **Mốc pháp lý thực thi:** Bổ sung chức năng chụp trạng thái danh mục giữ lại để hội đồng đối chiếu, ghi kiểm tài liệu trực tiếp, hạn thẩm định/hủy và cảnh báo; tự giải thể/thu quyền hội đồng khi kết thúc. Kế thừa các BR đã có, không thêm module. |
| RV-075 | P0 | FR-12-02, FR-12-09, FR-23-03 | **Test ma trận truy cập:** Bổ sung kịch bản kiểm quyền chéo khách hàng trong một hệ thống: list, direct ID, URL, file range, OCR text, job, export, search facet/count, embedding, cache, BI. Kiểm trước khi phát sự kiện, commit và tải; deny khi phân quyền bất định. Test là acceptance, không tính chức năng UI. |
| RV-076 | P0 | FR-13-01, FR-13-02, FR-13-05 | **Kiểm chứng backup:** Bổ sung theo dõi chain incremental, checksum từng phần, phương tiện độc lập/đến hạn, tập dữ liệu bị thiếu, kết quả restore test; đưa các mốc BR13/SRS vào acceptance và cấu hình rõ đối tượng áp dụng. |
| RV-077 | P1 | FR-19-01, FR-19-02 | **Vòng đời báo giá/hợp đồng:** Bổ sung trạng thái gửi, hết hạn, khách từ chối, rút/đổi báo giá có version; hợp đồng chỉ có hiệu lực khi các điều kiện ký/duyệt thỏa, sửa phạm vi bằng phụ lục và điều chỉnh kế hoạch. |
| RV-078 | P1 | FR-01-05, FR-25-05, FR-25-09 | **Đính chính sau công bố:** Bổ sung yêu cầu sửa nội dung/metadata đã công bố, phân loại thay đổi ảnh hưởng chữ ký/gói/metadata, duyệt, provenance, QC/ký lại theo profile nếu cần; phát hành revision, giữ lịch sử và cập nhật chỉ mục/BI. Đã có đường dẫn sửa chính thức, cần đặc tả chuyển trạng thái chi tiết. |
| RV-079 | P1 | FR-07-03, FR-07-04, FR-07-05, FR-18-05 | **Thu nộp từng phần:** Cụ thể hóa gia hạn có căn cứ, hủy thu nộp khi chưa quyết định, timeout, phản hồi từng item; khóa danh mục đã duyệt, nộp bổ sung đúng version, receipt kỹ thuật và biên nhận cuối khác nhau. |
| RV-080 | P1 | FR-20-05, FR-20-06, FR-19-05 | **Đảo nghiệp vụ tài chính:** Bổ sung sự kiện điều chỉnh/biên nhận thay thế, refund/correction theo kỳ, đồng bộ credit hoặc đảo công nợ, giữ bằng chứng; miễn phí khác đã thanh toán, không giao trùng. |
| RV-081 | P1 | FR-15-05, FR-19-04, FR-27-03 | **Sửa nghiệm thu:** Điều chỉnh nghiệm thu đã ký bằng biên bản bổ sung, không ghi đè; phát phiên bản hoặc reversal ảnh hưởng thanh toán/KPI, giữ snapshot từng đợt. |
| RV-082 | P1 | FR-24-03, FR-24-05, FR-24-10 | **Tiếp nhận số lớn:** Bổ sung upload resume, checksum final, quota, TTL phiên upload, giới hạn path, file quarantine không đọc trực tiếp, retry không tạo item trùng; không bắt buộc multipart riêng nếu quy mô nhỏ. |
| RV-083 | P1 | FR-04-08, FR-25-11, FR-10-05 | **AI an toàn và đánh giá:** Tập kiểm thử có căn cứ, tách khách hàng; quản trị quyền dữ liệu gửi mô hình bên ngoài, prompt injection từ tài liệu, dẫn nguồn đúng version, từ chối thiếu bằng chứng; gắn acceptance với chất lượng và chi phí. Không coi AI là cơ quan có thẩm quyền. |
| RV-084 | P1 | FR-27-01, FR-27-03, FR-27-09 | **BI KPI:** Từng KPI có grain, mẫu số, thời điểm, trạng thái tính, cách đếm rescan/rejected, latest vs event, reversal, xử lý thiếu mẫu số, lineage và scope. Kiểm được số liệu với OLTP, không tự đếm staging thành sản lượng nghiệm thu. |
| RV-085 | P1 | FR-25-04, FR-25-05, FR-25-12 | **Schema chuẩn và tùy biến:** Tạo profile tối thiểu khóa schema chuẩn, mapping theo loại đối tượng/phụ lục, kiểm kiểu/cardinality/định danh; mẫu khách hàng kế thừa, thay đổi không sửa version đã ký. Có bảng trường chuẩn–tùy chỉnh và test profile. |
| RV-086 | P1 | FR-06-04, FR-06-05, FR-16-02 | **Conformance gói:** Cần fixture chuẩn/hỏng theo phụ lục I–VI thực tế (hồ sơ và tài liệu), manifest nội dung, XSD và liên kết PREMIS/METS/EAD đúng profile; không coi ZIP hợp lệ là gói đúng chuẩn; test thiếu thành phần/đường dẫn. |
| RV-087 | P1 | FR-22-08, FR-22-09, FR-23-10 | **Kết thúc hoạt động:** Phân biệt đóng hợp đồng, đổi người quản lý và giải thể/phá sản/tổ chức lại theo TT06 nếu thuộc phạm vi; có checklist trách nhiệm, chủ thể nhận, nghĩa vụ giữ, không tự chuyển quyền sở hữu; phần mềm chỉ hỗ trợ hồ sơ/chứng cứ. |


## 10. Đồng bộ SRS 4.3 / FDD 3.3 / BPMN 2.0

**Quy ước:** CP là điểm kiểm soát/nhánh được diễn giải trong FR và mục FDD hiện hữu, không phải FR hoặc màn hình mới. 30 QT cấp cao, 18 SP dùng lại, 74 AT dự kiến; 224 FR/1.574 mục và phân bổ giai đoạn không đổi. Quy trình gọi SP/FR sở hữu, không ghi lặp dữ liệu.

### 10.1. Quy tắc xuyên quy trình
- WF03 với bản giấy: kiểm ảnh và liên kết tại chỗ → trả gốc về kho QT10 → QC cuối QT09 → ký QT11 → AIP QT12 → nghiệm thu QT13. Quét lại sau trả gọi QT05, không mở khả dụng giả. Hoàn trả khách là giao nhận hợp đồng riêng.
- QT06 đăng ký nguồn, receipt và điều phối M24; QT08 thực thi scan/OCR; QT26 chỉ lưu, quản trị zone, promote/reconcile và lifecycle; một job/registry validation.
- QT15 thu nộp hiện hành số theo TT05; QT23 hỗ trợ lịch sử giấy/số, không tự quyết thay bên nhận. QT16 gói trao đổi; AIP M06. Điều 3–6 TT06 áp dụng lịch sử, không dùng mốc 30 ngày cho hiện hành.
- QT14 ba kích hoạt độc lập: sao lưu, kiểm toàn vẹn, phục hồi; QT24 xét hủy có quyết định, QT26 dọn tạm, SP08 hold từ GĐ1.
- QT29 phí khai thác thủ công GĐ2, công nợ/cổng GĐ4; QT30 an toàn vật lý GĐ1, tích hợp GĐ4; QT26 nền tảng zone GĐ1, RAG/BI GĐ3.
- QT19–21 dùng SP11 cho tài liệu tiếp cận có điều kiện; kết quả chính thức do chủ thể có thẩm quyền, không tự động bởi AI/đã thanh toán.
- Luật và thông tư bản 2025 là baseline có chính sách phiên bản hóa; hồ sơ dự thảo 2026 không là quy định có hiệu lực. Xác minh văn bản sửa đổi và phụ lục đầy đủ trước sản xuất.

### 10.2. Danh mục điểm kiểm soát

| CP | QT | FR / mục FDD | GĐ | Điều kiện/nhánh và xử lý |
|---|---|---|---|---|
| CP01 | QT01 | FR-12-01.03 | 1 | Đăng nhập/MFA hợp lệ? — Từ chối phiên, báo an ninh. Xác thực và MFA quản trị; khóa/mở khóa theo căn cứ, token hết hạn hoặc phiên bị thu hồi phải xác thực lại; không coi cấp grant là đăng nhập. |
| CP02 | QT01 | FR-22-10.13 | 1 | Phê duyệt ngoại lệ? — Không mở quyền. Truy cập khẩn cấp có phê duyệt riêng, MFA, hạn và phạm vi; theo dõi bất thường, khóa phạm vi và xử lý sự cố SP15. |
| CP03 | QT01 | FR-23-03.19 | 1 | Grant còn hiệu lực? — Gọi thu hồi; kết thúc phiên. Cấp quyền tạm hoặc gia hạn/thu hồi theo sự kiện độc lập; hết hạn tự vô hiệu phiên, cache, URL, job trước công bố; lưu chứng cứ. |
| CP04 | QT02 | FR-19-01.10 | 1 | Báo giá được duyệt? — Sửa và trình lại. Trình duyệt báo giá nội bộ trước gửi, khách hàng yêu cầu hiệu chỉnh thì tạo revision, gửi lại; từ chối/rút/hết hạn kết thúc báo giá. |
| CP05 | QT02 | FR-19-02.05 | 1 | Hợp đồng hiệu lực? — Dừng triển khai hoặc bổ sung. SP01: lập phụ lục, tạm dừng, gia hạn hoặc chấm dứt; đối soát giấy, dữ liệu, nghĩa vụ và quyền trước thanh lý; không sửa đè hợp đồng. |
| CP06 | QT03 | FR-01-03.03 | 1 | Danh mục hợp lệ? — Sửa nháp. Đăng ký hồ sơ giấy chưa số hóa có vị trí và danh mục nhưng không bắt buộc có tệp số; tài liệu độc lập kiểm đúng trường hợp áp dụng. |
| CP07 | QT03 | FR-01-05.05 | 1 | Ảnh hưởng bản ký? — Gọi SP05 và QC/ký lại. SP05: tạo đề nghị đính chính có ảnh hưởng, đối chiếu bản công bố, phê duyệt revision, gọi QC/ký lại và phát sự kiện index sau duyệt. |
| CP08 | QT03 | FR-01-09.05 | 1 | Có hold/tham chiếu? — Chặn dọn. Phục hồi nháp thành revision, kiểm quyền và tham chiếu; dọn nháp bằng SP17 không hủy tài liệu chính thức. |
| CP09 | QT04 | FR-02-01.02 | 1 | Đủ điều kiện số hóa? — Bổ sung kế hoạch. Lựa chọn tài liệu đúng thẩm quyền, khảo sát metadata hiện có, lập phương án duy trì khai thác khi tài liệu rời kho; trình phê duyệt kế hoạch. |
| CP10 | QT04 | FR-02-08.08 | 1 | Cần đổi phân công? — Gọi SP02. SP02: dừng/đổi nhiệm vụ, chuyển giao phần dở dang, thu quyền cũ, kiểm không trùng lô trước phân công mới; theo dõi SLA. |
| CP11 | QT05 | FR-03-01.10 | 1 | Nhận từ bên ngoài? — Xác minh chủ thể và hợp đồng. Phân biệt nhận từ khách hàng và xuất kho nội bộ; ghi chủ sở hữu, người quản lý, vị trí gốc, vị trí tạm và người giữ thực tế. |
| CP12 | QT05 | FR-03-06.07 | 1 | Thực nhận khớp? — Cách ly, SP03. SP03: nhận từng phần, ghi thiếu/thừa/nhầm/hỏng, cách ly, lập biên bản và xử lý có xác nhận; không mở khả dụng phần chưa giải quyết. |
| CP13 | QT06 | FR-24-04.05 | 3 | Nguồn còn quyền? — Dừng connector. GĐ3 lập lịch connector read-only, theo dõi cursor/watermark, dừng khi nguồn ngừng hoặc mất quyền; không ghi ngược nguồn. |
| CP14 | QT06 | FR-24-10.01 | 1 | Job xử lý được? — Retry có hạn hoặc DLQ. Tạm dừng/tiếp tục, phân loại lỗi retryable và dead-letter, chạy lại item cùng idempotency key; invoke M04/M17/M16 thay vì OCR hoặc tạo RAW lần nữa. |
| CP15 | QT06 | FR-24-11.01 | 1 | Có item bị lỗi? — Cách ly phần lỗi, nhận phần đạt. Xác nhận phần hợp lệ từng item, cấp receipt kỹ thuật riêng, tổng lỗi/trùng/chờ đối soát; không coi đối tượng lỗi là đã nhận chính thức. |
| CP16 | QT07 | FR-25-04.08 | 1 | Schema tương thích? — Sửa cấu hình và kiểm lại. SP06: kiểm tương thích, diff, preview, phê duyệt, publish/retire và rollback bằng phiên bản; kiểm tham chiếu trước retire, giữ lịch sử. |
| CP17 | QT07 | FR-25-12.01 | 1 | Mapping chuẩn đạt? — Chặn publish. Khóa trường chuẩn theo Điều 4 và phụ lục I–II, kiểm kiểu/cardinality/định danh và mapping XML; GĐ2 bổ sung SIP/DIP theo M16. |
| CP18 | QT07 | FR-25-14.02 | 1 | Xuất đúng scope? — Từ chối xuất. Preview cột và kiểm quyền export độc lập với visible; job xuất theo version, link hết hạn và gọi SP17. |
| CP19 | QT08 | FR-04-02.04 | 1 | Ảnh tại chỗ đạt? — Hiệu chỉnh/quét lại. SP04: ngay sau quét/chụp đối chiếu gốc, đủ trang, đúng thứ tự, độ rõ; sửa thông số và quét lại trước hoàn trả; kết nối metadata và kiểm kết nối. |
| CP20 | QT08 | FR-25-06.05 | 1 | Loại tài liệu rõ? — Phân loại thủ công. Phân nhánh ảnh/PDF text/bảng; mixed pages hoặc loại chưa biết cần phân loại lại, split/merge có kiểm chứng, kiểm lại trường phụ thuộc. |
| CP21 | QT08 | FR-04-06.01 | 1 | Liên kết và tên đạt? — Sửa kết nối/tên. Tên theo mã hồ sơ chấm số thứ tự tài liệu; nếu số hóa cả hồ sơ một tệp, tên là mã hồ sơ; tỷ lệ 100%, profile giấy PDF/A hai lớp; lưu metadata và hash. |
| CP22 | QT09 | FR-05-07.05 | 1 | QC đạt? — Mở ticket và QC lại. SP04: tách ticket ảnh, biên mục, liên kết; gắn version, người sửa, hạn và kết quả; gửi QC lại, không tự duyệt; rescan sau trả gọi QT05. |
| CP23 | QT09 | FR-05-01.07 | 1 | Đủ chứng cứ QC? — Bổ sung hoặc xuất lại. Kiểm ảnh tại chỗ thuộc M04; QC cuối sau hoàn trả gốc về kho theo Điều 9 khi áp dụng; kiểm PDF/A, báo cáo và hướng dẫn QC đã phổ biến. |
| CP24 | QT10 | FR-03-05.09 | 1 | Đã thực nhận đầy đủ? — SP03 cách ly. Trả về kho bảo quản sau số hóa, kiểm tình trạng, biên bản, xếp đúng giá; hoàn trả khách theo hợp đồng là lượt giao riêng; không giải phóng khi chưa thực nhận. |
| CP25 | QT11 | FR-06-07.05 | 1 | Chữ ký hợp lệ từng mục? — Ghi lỗi, ký lại phần lỗi. Ký một/hàng loạt gắn version, người ký đúng thẩm quyền quản lý gốc, hash trước/sau riêng; nhận callback từng item, hủy/hết hạn phiên; chỉ công bố phần xác minh đạt. |
| CP26 | QT11 | FR-06-03.06 | 1 | Thể thức và PDF/A đạt? — Không phát hành. TT05 Điều 8: hiển thị tên chủ thể có thẩm quyền và thời gian ISO 8601 múi giờ Việt Nam, Times New Roman 10 chữ đứng màu đen, không ảnh dấu; trang đầu góc trên phải đối với giấy; kiểm PDF/A sau ký. |
| CP27 | QT12 | FR-06-05.08 | 1 | AIP đạt profile? — Tạo lại gói. Kiểm riêng AIP_hoso/AIP_tailieu theo Phụ lục I–II, thành phần XML/XSD, định danh, cardinality, metadata, liên kết, file/hash; fixture sai/đúng; tạo revision gói lỗi, không đổi gói ký. |
| CP28 | QT13 | FR-15-03.02 | 1 | Thiết bị và checksum đạt? — Dừng giao. Kiểm thiết bị lưu trữ và hướng dẫn sao chép an toàn trước giao; kiểm manifest/checksum tại nhận, sao lưu dự phòng độc lập, biên bản từng đợt. |
| CP29 | QT13 | FR-15-05.08 | 1 | Có phần đạt? — Chỉ nghiệm thu phần đạt. SP07: nghiệm thu từng mục, ký biên bản, phần lỗi trả rework, giao lại riêng; biên bản bổ sung phát revision/reversal duy nhất, giữ đợt giao độc lập. |
| CP30 | QT14 | FR-13-01.02 | 1 | Đến lịch nào? — Chạy nhánh lịch tương ứng. Ba trigger độc lập: lịch sao lưu ngày/tháng/3 năm, lịch kiểm tra quý/năm và sự cố phục hồi; hai bộ sao lưu trên hai phương tiện độc lập; không luôn restore sau backup. |
| CP31 | QT14 | FR-13-03.05 | 1 | Có lỗi toàn vẹn? — SP15 và khắc phục. Lập biên bản kiểm tra theo Phụ lục VII, thống kê tệp/địa chỉ lỗi, xử lý/khôi phục hoặc số hóa lại; kiểm toàn bộ trong 3 năm. |
| CP32 | QT14 | FR-13-05.01 | 1 | Restore đạt? — Giữ cách ly. SP15: cô lập phạm vi, restore staging, kiểm chain/hash/ACL/hold/tombstone, phê duyệt công bố hoặc giữ cách ly và báo sự cố. |
| CP33 | QT15 | FR-07-02.06 | 2 | Đủ điều kiện nộp? — Bổ sung hoặc đổi nhánh. Kiểm hai điều kiện đồng thời Điều 17 TT05 cho tài liệu rời; chọn AIP cùng hệ thống/SIP khác hệ thống và kênh trực tiếp/trực tuyến đúng điều kiện an toàn Điều 18. |
| CP34 | QT15 | FR-07-06.06 | 2 | Có nhu cầu thường xuyên? — Cấp quyền giới hạn 360 ngày. Nếu đơn vị/cá nhân cần dùng hồ sơ đến hạn vẫn nộp đúng hạn và cấp quyền sử dụng thường xuyên không qua xét duyệt trong 360 ngày tính từ ngày đến hạn nộp theo Điều 19(1)(b); thu hồi theo hạn. |
| CP35 | QT15 | FR-07-05.05 | 2 | Đạt toàn phần/từng phần? — Nhận phần đạt, bổ sung phần lỗi. SP09: trả từng mục có lý do, hoàn thiện đúng revision, nộp lại; thu hồi giao dịch chưa quyết định khi hợp lệ; lưu biên nhận kỹ thuật và quyết định riêng. |
| CP36 | QT16 | FR-16-02.08 | 2 | Gói đạt profile? — Quarantine, bổ sung. Kiểm SIP theo Phụ lục III–IV, DIP xác thực theo Phụ lục V; Phụ lục VI là thể thức chuyển đổi giấy, không phải schema trao đổi; quarantine lỗi, chống zip bomb/path traversal. |
| CP37 | QT16 | FR-16-04.04 | 2 | Loại gói và hành động? — Định tuyến đúng nghiệp vụ. Tách nhập SIP gọi M06 tạo AIP, chuyển AIP cùng hệ thống không tạo SIP giả; xuất DIP theo yêu cầu được duyệt, nhập DIP xác minh tùy chọn, không dùng DIP để thu nộp. |
| CP38 | QT17 | FR-08-01.08 | 1 | Kiểm kê khớp? — SP03, xác minh và duyệt. Tách cấu hình vị trí, điều chuyển có phiếu và kiểm kê theo lịch; duyệt điều chỉnh chênh lệch, lưu trước/sau và mở lại sự cố nếu chưa khớp. |
| CP39 | QT18 | FR-08-02.07 | 2 | Đúng hình thức/quy chế? — SP11 hoặc từ chối. Phân biệt mượn nội bộ, đọc tại phòng đọc và mang ra ngoài chỉ theo căn cứ; cấp thẻ tại lịch sử khi sử dụng trực tiếp từ 5 ngày trở lên (không phải hạn thẻ), thời hạn theo quy chế; kiểm giấy tờ và mục đích. |
| CP40 | QT18 | FR-08-04.03 | 2 | Gia hạn được duyệt? — Giữ hạn, nhắc quá hạn. SP10: hủy/không đến nhận chỉ giải phóng giữ chỗ chưa xuất; timer nhắc quá hạn, xét gia hạn và lưu lý do; không mở khả dụng giấy đang giữ. |
| CP41 | QT18 | FR-08-05.04 | 2 | Thực trả đạt? — Cách ly và xử lý sự cố. SP10: trả từng mục, kiểm tình trạng, xử lý mất/hỏng/thiếu, lập biên bản, chỉ nhập lại phần thực trả đạt; trả trước lượt tiếp nếu quy chế lịch sử áp dụng. |
| CP42 | QT19 | FR-09-01.02 | 2 | Tài khoản đủ điều kiện? — Bổ sung định danh. Đăng ký/xác minh tài khoản độc giả, cấp trong 1 ngày làm việc theo Điều 35 TT05 khi áp dụng; thẻ theo quy chế; timer hết hạn và thu hồi phiên. |
| CP43 | QT19 | FR-09-03.07 | 2 | Tiếp cận có điều kiện? — Trình cấp thẩm quyền. SP11: duyệt từng mục thường; tài liệu tiếp cận có điều kiện trình đúng chủ thể (hiện hành/lịch sử), trả kết quả từng đợt, lý do và phí. |
| CP44 | QT19 | FR-09-04.06 | 2 | Phí/quyền còn hiệu lực? — Chặn hoặc thu hồi. Sau xác nhận phí hoặc miễn, tạo bản đọc dẫn xuất không kiểm yếu tố xác thực gốc, tên đơn vị ở giữa lề dưới từng trang, không tải; hạn đọc tối đa 15 ngày từ duyệt, dọn sau 5 ngày kể từ hết hạn. |
| CP45 | QT20 | FR-09-05.09 | 2 | Loại bản sao? — Gọi nhánh tương ứng. SP12: phân nhánh bản sao không xác thực, xác thực số ký đúng thẩm quyền, DIP xác thực Điều 42 và bản sao giấy; nhãn BẢN SAO góc trên phải trang đầu TNR 10 màu đen, tên đơn vị giữa lề dưới; không sửa bản đã ký. |
| CP46 | QT20 | FR-16-05.06 | 2 | DIP xác thực đạt? — Chặn cấp và bổ sung. DIP Điều 42 có văn bản xác thực PDF/A của lưu trữ lịch sử: mã xác thực, người nhận, mã nguồn, mục đích, ngày cấp, thời hạn và số bản cùng trường tương ứng; kiểm Phụ lục V. |
| CP47 | QT20 | FR-09-05.04 | 2 | Có xác thực đúng thẩm quyền? — Từ chối hoặc trình lại. Bản sao giấy lịch sử: dấu bản sao trang đầu phía trên phải, dấu xác thực phần cuối, giáp lai từ 2 tờ; sổ xác thực, ủy quyền nhận; Điều 25 hạn 2 ngày làm việc từ phiếu sao/xác thực, 7 ngày với tiếp cận có điều kiện; hiện hành theo Điều 18 TT06. |
| CP48 | QT21 | FR-10-03.03 | 2 | Loại thông tin? — Chọn nhánh phù hợp. Phân nhánh danh mục tối đa 4 trường theo Điều 44(1), trích xuất nguyên văn có địa chỉ/liên kết gốc và xác thực theo Điều 44(2), tổng hợp có dẫn nguồn và phê duyệt; không đồng nhất với chatbot. |
| CP49 | QT21 | FR-10-06.04 | 2 | Kết quả được duyệt? — Bổ sung hoặc từ chối. Kiểm thời hạn 6 ngày làm việc từ tiếp nhận yêu cầu theo Điều 46 khi áp dụng; kiểm quyền, phí, chứng cứ và xác thực kết quả chính thức trước giao. |
| CP50 | QT22 | FR-14-03.02 | 2 | Thể thức đạt? — Sửa mẫu/in lại. Điều 13–14 TT05: người đứng đầu quản lý nguồn quy định giấy, mực, chế độ in; thể thức trang cuối sau nội dung: địa danh, ngày, đơn vị, dấu hiệu chuyển đổi, mã lưu trữ gốc, họ tên/chức vụ/chữ ký/dấu theo mẫu Phụ lục VI. |
| CP51 | QT22 | FR-14-04.03 | 2 | Xác nhận hợp lệ? — Dừng giao. Đối chiếu trực tiếp bản in và xác nhận sau ký/dấu; lưu chứng cứ người ký, version, kết quả; không phát hành nếu thiếu xác nhận. |
| CP52 | QT23 | FR-18-01.09 | 2 | Giấy hay số? — Chọn nhánh giấy/số. Đăng ký tài khoản bên nhận, thông tin đăng ký Điều 20 TT05, dự kiến thời gian/kênh, mục lục; nhánh giấy Điều 3–6 TT06, kèm mục lục giấy/điện tử, hộp phù hợp. |
| CP53 | QT23 | FR-18-05.10 | 2 | Trùng trong lần nộp? — Trả mục trùng. Phân biệt trùng trong cùng lần nộp phải không tiếp nhận, trùng tồn kho để viên chức bên nhận xem xét từng mục; ghi báo cáo nghiệp vụ, danh mục đạt/không đạt và đề xuất trình duyệt. |
| CP54 | QT23 | FR-18-06.12 | 2 | Có chứng cứ chính thức? — Theo dõi hoặc SP09. Ghi quyết định, báo cáo, mục lục duyệt và biên bản đúng chủ thể; nhánh giấy bên nhận có ý kiến bằng văn bản tối đa 30 ngày từ tiếp nhận đề nghị theo Điều 5 TT06; không áp cho hiện hành. |
| CP55 | QT24 | FR-11-08.04 | 1 | Hold còn hiệu lực? — Chặn và báo người có quyền. SP08 từ GĐ1: lập hold theo đối tượng/căn cứ/hiệu lực, duyệt, gia hạn, giải phóng có phê duyệt và audit; kiểm hold tại cleanup/restore/cấp quyền/hủy. |
| CP56 | QT24 | FR-11-03.13 | 2 | Hội đồng hợp lệ? — Bổ sung, giữ lại. SP13 hiện hành: quyết định hội đồng tối thiểu 5 người đúng thành phần, cấp quyền tạm, đối chiếu giữ lại, kiểm trực tiếp, biểu quyết đa số, ghi ý kiến khác và đủ chữ ký, tự giải thể/thu quyền. |
| CP57 | QT24 | FR-11-04.01 | 2 | Thuộc diện thẩm định? — Gửi đúng cơ quan. Tách hiện hành thuộc diện nộp lịch sử (thẩm định Cục/Sở theo cấp, 25 ngày từ nhận văn bản) và không thuộc diện (người đứng đầu quyết định); lịch sử theo Điều 14 TT06/50 TT05, không mặc định hội đồng; cấp quyền đại diện thẩm định có hạn. |
| CP58 | QT24 | FR-11-06.13 | 2 | Hủy hoàn tất từng mục? — SP14 đối soát, chưa hoàn tất. SP14: giấy đóng gói/vận chuyển, bàn giao và hủy có chứng cứ; số thực hiện theo Điều 15(5) TT06 và Điều 49–50 TT05, lưu vết, không yêu cầu vận chuyển vật lý cho số; hạn hủy 15 ngày từ quyết định; hồ sơ 20 năm từ ngày hủy. |
| CP59 | QT25 | FR-17-04.03 | 3 | Mapping và đối soát đạt? — Sửa và dry-run lại. Lập tài liệu hướng dẫn chuẩn hóa, dry-run mapping/mã ký tự/danh mục/LK tệp, phê duyệt mapping trước commit; rollback batch chưa chính thức; đính chính bản chính thức qua SP05. |
| CP60 | QT26 | FR-26-09.09 | 1 | Đủ điều kiện dọn? — Hoãn và ghi lý do. SP17: timer lifecycle theo lớp dữ liệu, TTL và căn cứ; kiểm hold/tham chiếu/quyền tại lúc dọn; xóa tạm có báo cáo, không hủy AIP; giữ chứng cứ tối thiểu. |
| CP61 | QT26 | FR-26-12.01 | 1 | Integrity đạt? — Cô lập và SP15. Đối soát catalog/blob/orphan, hash và scope; mở incident SP15, cô lập, gọi M13 phục hồi; không tạo pipeline OCR hay QC thứ hai. |
| CP62 | QT26 | FR-26-11.04 | 3 | Sự kiện hủy hay revoke? — Định tuyến chính sách. Thu hồi quyền vô hiệu ACL/cache/hội thoại, không xóa fact chung; quyết định hủy mới loại derived/index/embedding theo phạm vi; restore tái kiểm policy; đối soát fact hợp pháp. |
| CP63 | QT27 | FR-10-08.02 | 3 | Proposal được duyệt? — Không thực thi. SP16: AI chỉ lập proposal có nguồn, payload allowlist, hạn và người duyệt; human approval rồi gọi command kiểm lại scope/state/idempotency; cấm tự ký, hủy, cấp grant, thanh toán. |
| CP64 | QT27 | FR-10-09.03 | 3 | Câu trả lời có căn cứ? — Fallback hoặc chuyển cán bộ. Kiểm câu trả lời sau sinh theo trích dẫn/version và ACL; thiếu chứng cứ từ chối; phản hồi lỗi và sửa draft, chính thức gọi QT21; invalidate hội thoại khi revoke. |
| CP65 | QT27 | FR-25-11.04 | 3 | Model/prompt đạt? — Giữ phiên bản cũ. GĐ3 benchmark prompt/model trên tập mẫu hợp pháp, so sánh F1/Exact Match/latency, phê duyệt activate/rollback, sandbox không commit hồ sơ. |
| CP66 | QT28 | FR-27-10.01 | 3 | Báo cáo đúng scope? — Chặn publish. Self-service chọn dataset/metric và filter đã duyệt, preview, publish report config phiên bản; không SQL tùy ý; export qua dịch vụ chung. |
| CP67 | QT28 | FR-27-11.02 | 3 | Export đạt? — Báo lỗi/chặn tải. Template version và placeholder allowlist, job export bất đồng bộ kiểm ACL trước giao, link hết hạn; gọi SP17 cleanup. |
| CP68 | QT28 | FR-27-12.02 | 3 | Fact khớp OLTP? — Đối soát ETL. Sự kiện correction/revoke/hủy/restore cập nhật fact/cache theo căn cứ, đối soát grain và as_of, không đếm lại hoặc xóa tổng chung chỉ vì revoke. |
| CP69 | QT29 | FR-20-05.07 | 2 | Đủ điều kiện phí? — Chờ chứng từ hoặc miễn giảm. GĐ2 thu phí khai thác thủ công/miễn giảm theo yêu cầu đã duyệt; GĐ4 thanh toán cổng, không tự tạo giao dịch thật; chỉ xác nhận điều kiện để M09/10/14 cấp kết quả. |
| CP70 | QT29 | FR-19-05.08 | 4 | Đủ nghĩa vụ đóng? — Giữ dự án mở. Công nợ thương mại độc lập phí khai thác, tạm ứng/thu một phần/đủ; quyết toán và đóng dự án sau đối soát giấy, gói, hold, nghĩa vụ; gọi SP01. |
| CP71 | QT29 | FR-20-06.07 | 4 | Đối soát khớp? — SP18 đối soát lại. SP18: lỗi/pending/expired/paid, hoàn tiền, chứng từ thay thế và reversal theo kỳ, đối soát đúng một lần; không cấp quyền lại khi webhook replay. |
| CP72 | QT30 | FR-21-04.11 | 1 | Khu vực đủ an toàn? — Tạm dừng và SP15. GĐ1 checklist thực tế: cam kết, kiểm thiết bị trước/sau, cấm đồ dùng/thiết bị cá nhân theo Điều 7, nhật ký vào/ra, giám sát 24/7 trong đợt, khóa và niêm phong khi người cuối rời, xử lý dữ liệu thiết bị trước mang ra. |
| CP73 | QT30 | FR-21-05.03 | 4 | Giám sát liên tục? — Cảnh báo và dừng theo quy chế. GĐ4 nhận trạng thái giám sát/cảnh báo mất kết nối liên tục, không giả log; giới hạn quyền xem/trích xuất, giữ bằng chứng và báo sự cố cho chủ thể có quyền. |

### 10.3. Quy trình con và kiểm thử chấp nhận bổ sung

| SP | QT gọi | Tác nhân / kích hoạt | FR | AT / kỳ vọng |
|---|---|---|---|---|
| SP01 – Điều chỉnh, tạm dừng, chấm dứt và thanh lý hợp đồng | QT02, QT29 | PM; Kinh doanh; Khách hàng; Người duyệt; Yêu cầu thay đổi hoặc hết hiệu lực | FR-19-01, FR-19-02, FR-23-10, FR-19-05 | AT57: Chấp thuận thay đổi? Nếu không: Trả sửa hoặc giữ hiệu lực cũ, không triển khai ngoài phạm vi. Kết quả: Hợp đồng/phụ lục version mới hoặc trạng thái dừng/kết thúc có chứng cứ. Phụ lục chưa duyệt không thay grant; còn giấy/hold/tranh chấp không đóng. |
| SP02 – Điều phối lại nhiệm vụ và bàn giao công việc | QT04, QT01 | PM; Nhân viên; QC; IAM; Nhân viên nghỉ, tạm dừng hoặc đổi lịch | FR-02-04, FR-02-08, FR-22-08, FR-23-03 | AT58: Phân công hợp lệ? Nếu không: Chọn người khác hoặc tạm dừng, báo PM. Kết quả: Người nhận và nhiệm vụ mới có lịch sử. Không chuyển quyền ngoài grant, không làm mất trách nhiệm giấy hoặc cho tự QC. |
| SP03 – Xử lý sai lệch giao nhận và kiểm kê | QT05, QT10, QT17, QT18 | Thủ kho; Bên giao/nhận; PM; Thiếu, thừa, sai, mất hoặc hỏng | FR-03-06, FR-08-01, FR-08-05 | AT59: Đã xử lý đủ chứng cứ? Nếu không: Giữ cách ly, ghi phần còn thiếu và hẹn kiểm lại. Kết quả: Biên bản xử lý và sổ vị trí nhất quán. Đóng từng phần; không tự mở khả dụng do quá hạn. |
| SP04 – Kiểm ảnh tại chỗ, sửa lỗi và số hóa lại | QT08, QT09 | Nhân viên scan; QC; Thủ kho; Ảnh/trang/metadata không đạt | FR-04-02, FR-05-01, FR-05-07, FR-03-05 | AT60: QC lại đạt? Nếu không: Quay lại sửa hoặc chuyển PM, không ký. Kết quả: Phiên bản đạt QC hoặc lỗi mở. Không xóa trang tự suy đoán; không đếm rework hai lần. |
| SP05 – Đính chính tài liệu đã duyệt, đã ký hoặc công bố | QT03, QT09, QT11 | Cán bộ; QC; Người ký; Phát hiện sai sót sau phê duyệt | FR-01-05, FR-25-05, FR-05-07, FR-06-06 | AT61: Đề nghị được duyệt? Nếu không: Giữ bản cũ và ghi lý do. Kết quả: Revision và lịch sử hiệu chỉnh. Không sửa byte bản ký cũ; không thay quyết định thu nộp bằng CRUD. |
| SP06 – Quản lý phiên bản schema và profile metadata | QT07 | Quản trị schema; Data steward; Người duyệt; Yêu cầu thêm trường/đổi mẫu | FR-25-04, FR-25-05, FR-25-12 | AT62: Schema hợp lệ? Nếu không: Sửa draft và validate lại. Kết quả: Schema/version đã công bố hoặc từ chối. Không xóa trường pháp lý hoặc đổi tự động metadata đã ký. |
| SP07 – Nghiệm thu một phần, điều chỉnh và bàn giao lại | QT13 | PM; QC; Khách hàng; Sản phẩm đạt một phần hoặc biên bản cần điều chỉnh | FR-15-02, FR-15-04, FR-15-05, FR-15-03 | AT63: Đợt đủ điều kiện? Nếu không: Chưa giao, bổ sung/rework. Kết quả: Biên bản theo mục và receipt từng đợt. Không sửa đè biên bản hoặc đếm lại số lượng. |
| SP08 – Thiết lập, gia hạn, giải phóng Legal Hold | QT24, QT14, QT26 | Cán bộ; Chủ thể có thẩm quyền; Hệ thống; Có tranh chấp, nghĩa vụ giữ hoặc yêu cầu gỡ hold | FR-11-08 | AT64: Có quyết định hợp lệ? Nếu không: Không áp dụng hoặc tiếp tục giữ hold. Kết quả: Lịch sử hold và chính sách hiệu lực. Hết hạn không tự chứng minh đủ điều kiện hủy; áp dụng từ GĐ1. |
| SP09 – Trả lại, bổ sung và thu hồi yêu cầu thu nộp | QT15, QT23 | Người nộp; Cán bộ; Cơ quan tiếp nhận; Có mục không đạt, yêu cầu hiệu chỉnh hoặc thu hồi | FR-07-05, FR-18-05, FR-18-06 | AT65: Đạt sau bổ sung? Nếu không: Giữ phần lỗi, phản hồi rõ lý do. Kết quả: Biên nhận và trạng thái từng mục. Không coi receipt kỹ thuật là quyết định, không tự xóa nguồn. |
| SP10 – Gia hạn, quá hạn, mất/hỏng và trả một phần | QT18 | Người mượn; Thủ kho; Người duyệt; Đến hạn hoặc yêu cầu trả/gia hạn | FR-08-02, FR-08-04, FR-08-05 | AT66: Thực trả đạt? Nếu không: Cách ly hoặc giữ trạng thái đang mượn. Kết quả: Phiếu trả từng phần hoặc đóng đủ. Quá hạn không mở khả dụng; gia hạn không sửa lịch sử. |
| SP11 – Xét duyệt tài liệu tiếp cận có điều kiện | QT18, QT19, QT20, QT21 | Cán bộ; Người có thẩm quyền; Độc giả; Yêu cầu có mục tiếp cận có điều kiện | FR-09-03, FR-10-02, FR-08-03, FR-12-03 | AT67: Có chấp thuận hợp lệ? Nếu không: Từ chối hoặc yêu cầu bổ sung. Kết quả: Quyết định từng mục; hạn và phạm vi. Không cấp mặc định do đã trả phí; theo quy chế/chủ thể. |
| SP12 – Xác thực bản sao và quản lý văn bản xác thực | QT20 | Cán bộ; Người có thẩm quyền; Người nhận; Yêu cầu xác thực đã duyệt | FR-09-05, FR-16-05, FR-06-07 | AT68: Xác thực hợp lệ? Nếu không: Chặn phát hành và làm lại. Kết quả: Bản sao xác thực và chứng cứ. Bản sao thường không giả xác thực; DIP Điều 42 theo PL V. |
| SP13 – Thẩm định và xét hủy theo chủ thể | QT24 | Cán bộ; Hội đồng; Cơ quan thẩm định; Người quyết định; Danh mục ứng viên đã lập | FR-11-03, FR-11-04, FR-11-05 | AT69: Đủ điều kiện và quyết định? Nếu không: Giữ lại, bổ sung, không hủy. Kết quả: Quyết định hợp lệ hoặc hồ sơ giữ lại. Hội đồng tham mưu không thay quyết định; không áp đồng nhất 25 ngày cho lịch sử. |
| SP14 – Thực hiện hủy và đối soát thất bại một phần | QT24 | Cán bộ; Người thực hiện; Thủ kho; Hệ thống; Quyết định hủy hợp lệ | FR-11-06, FR-11-08, FR-13-06, FR-26-09 | AT70: Đã hủy đầy đủ? Nếu không: Giữ chưa hoàn tất và đối soát. Kết quả: Biên bản và hồ sơ hủy lưu 20 năm khi áp dụng. 15 ngày từ quyết định khi TT06 áp dụng; tombstone không chứng minh tiêu hủy. |
| SP15 – Giám sát sự cố, cô lập và phục hồi | QT01, QT14, QT26, QT30 | ATTT; Data steward; Quản trị hệ thống; Người duyệt; Sự cố, integrity fail hoặc cảnh báo | FR-12-08, FR-13-05, FR-26-12, FR-21-06 | AT71: Khắc phục đạt? Nếu không: Giữ cách ly, báo cấp có quyền. Kết quả: Incident được xử lý hoặc đang mở. Không công bố bản lỗi, không tự khôi phục tài liệu đã hủy. |
| SP16 – AI đề xuất tác vụ và phê duyệt của con người | QT27 | Người dùng; AI; Người duyệt; Hệ thống; Người dùng yêu cầu đề xuất | FR-10-08, FR-10-09, FR-12-02 | AT72: Proposal được duyệt hợp lệ? Nếu không: Từ chối hoặc chỉnh đề xuất. Kết quả: Đề xuất không thực thi hoặc command đã kiểm. AI không tự ký, hủy, cấp quyền, thanh toán. |
| SP17 – Hết hạn và dọn dữ liệu tạm | QT03, QT19, QT20, QT26 | Hệ thống; Data steward; Người duyệt; Timer TTL hoặc yêu cầu dọn hợp lệ | FR-26-09, FR-09-06, FR-01-09, FR-11-08 | AT73: Đủ căn cứ dọn? Nếu không: Giữ dữ liệu, báo lý do. Kết quả: Bản tạm đã dọn hoặc hoãn có lý do. Không dùng TTL hủy AIP hoặc xóa hồ sơ chính thức. |
| SP18 – Điều chỉnh chứng từ, đối soát và hoàn tiền | QT29 | Kế toán; Người duyệt; Nhà cung cấp thanh toán; Giao dịch lệch, thay chứng từ hoặc đề nghị hoàn | FR-20-06, FR-20-07, FR-19-05 | AT74: Đối soát đạt? Nếu không: Giữ pending/sai lệch và xử lý lại. Kết quả: Biên nhận mới và lịch sử reversal. Không tin return URL, không thu hồi tự động bản đã giao. |

### 10.4. Ma trận chủ sở hữu và tham chiếu quy trình

QT chính sở hữu FR trong phạm vi nghiệp vụ, QT phối hợp gọi lại; một FR có một GĐ theo FDD. Các mã con giữ nguyên. CP liên kết cụ thể tới mục FDD.

| FR | GĐ | QT chính | QT phối hợp (gồm QT chính) | Mục FDD | CP |
|---|---:|---|---|---:|---|
| FR-01-01 | 1 | QT03 | QT03 | 9 | — |
| FR-01-02 | 1 | QT03 | QT03, QT15 | 9 | — |
| FR-01-03 | 1 | QT03 | QT03, QT07, QT15 | 11 | CP06 |
| FR-01-04 | 1 | QT03 | QT03, QT07, QT15, QT17 | 7 | — |
| FR-01-05 | 1 | QT03 | QT03, QT07, QT09, QT11, QT15, QT17 | 5 | CP07 |
| FR-01-06 | 1 | QT03 | QT03, QT17, QT18 | 5 | — |
| FR-01-07 | 1 | QT03 | QT03 | 8 | — |
| FR-01-08 | 1 | QT03 | QT03 | 8 | — |
| FR-01-09 | 1 | QT03 | QT03, QT19, QT20, QT26 | 6 | CP08 |
| FR-02-01 | 1 | QT04 | QT02, QT04 | 14 | CP09 |
| FR-02-02 | 1 | QT04 | QT02, QT04, QT30 | 9 | — |
| FR-02-03 | 1 | QT04 | QT02, QT04 | 9 | — |
| FR-02-04 | 1 | QT04 | QT01, QT04, QT30 | 5 | — |
| FR-02-05 | 1 | QT04 | QT04 | 7 | — |
| FR-02-06 | 1 | QT04 | QT04 | 9 | — |
| FR-02-07 | 1 | QT04 | QT04 | 6 | — |
| FR-02-08 | 1 | QT04 | QT01, QT04 | 12 | CP10 |
| FR-03-01 | 1 | QT05 | QT05 | 10 | CP11 |
| FR-03-02 | 1 | QT05 | QT05, QT17 | 6 | — |
| FR-03-03 | 1 | QT05 | QT05 | 5 | — |
| FR-03-04 | 1 | QT05 | QT05 | 4 | — |
| FR-03-05 | 1 | QT10 | QT08, QT09, QT10, QT13, QT17 | 11 | CP24 |
| FR-03-06 | 1 | QT05 | QT05, QT10, QT17, QT18 | 8 | CP12 |
| FR-04-01 | 1 | QT08 | QT06, QT08, QT30 | 5 | — |
| FR-04-02 | 1 | QT08 | QT08, QT09 | 5 | CP19 |
| FR-04-03 | 1 | QT08 | QT06, QT08, QT26 | 9 | — |
| FR-04-04 | 1 | QT08 | QT08, QT26 | 7 | — |
| FR-04-05 | 1 | QT08 | QT08, QT26 | 5 | — |
| FR-04-06 | 1 | QT08 | QT08, QT09, QT26 | 8 | CP21 |
| FR-04-07 | 1 | QT08 | QT08 | 6 | — |
| FR-04-08 | 3 | QT27 | QT27 | 4 | — |
| FR-04-09 | 1 | QT08 | QT08, QT30 | 11 | — |
| FR-04-10 | 1 | QT08 | QT08, QT09, QT30 | 10 | — |
| FR-04-11 | 3 | QT08 | QT08 | 6 | — |
| FR-04-12 | 1 | QT08 | QT07, QT08, QT27 | 5 | — |
| FR-05-01 | 1 | QT09 | QT08, QT09, QT26 | 10 | CP23 |
| FR-05-02 | 1 | QT09 | QT09, QT26 | 4 | — |
| FR-05-03 | 1 | QT09 | QT09, QT26 | 7 | — |
| FR-05-04 | 1 | QT09 | QT09, QT26 | 4 | — |
| FR-05-05 | 1 | QT09 | QT09, QT11, QT26 | 7 | — |
| FR-05-06 | 1 | QT09 | QT09 | 4 | — |
| FR-05-07 | 1 | QT09 | QT03, QT08, QT09, QT11 | 8 | CP22 |
| FR-06-01 | 1 | QT11 | QT11, QT20 | 8 | — |
| FR-06-02 | 1 | QT11 | QT11, QT20, QT22 | 9 | — |
| FR-06-03 | 1 | QT11 | QT11, QT20, QT22 | 6 | CP26 |
| FR-06-04 | 1 | QT12 | QT12, QT16 | 4 | — |
| FR-06-05 | 1 | QT12 | QT12, QT16 | 8 | CP27 |
| FR-06-06 | 1 | QT12 | QT03, QT09, QT11, QT12, QT15, QT16 | 10 | — |
| FR-06-07 | 1 | QT11 | QT11, QT20 | 7 | CP25 |
| FR-07-01 | 2 | QT15 | QT15, QT23 | 5 | — |
| FR-07-02 | 2 | QT15 | QT15, QT23 | 7 | CP33 |
| FR-07-03 | 2 | QT15 | QT15, QT23 | 9 | — |
| FR-07-04 | 2 | QT15 | QT15, QT16, QT23 | 8 | — |
| FR-07-05 | 2 | QT15 | QT15, QT16, QT23 | 5 | CP35 |
| FR-07-06 | 2 | QT15 | QT15, QT16, QT23 | 10 | CP34 |
| FR-08-01 | 1 | QT17 | QT05, QT10, QT17, QT18 | 13 | CP38 |
| FR-08-02 | 2 | QT18 | QT18 | 7 | CP39 |
| FR-08-03 | 2 | QT18 | QT18, QT19, QT20, QT21 | 4 | — |
| FR-08-04 | 2 | QT18 | QT18 | 4 | CP40 |
| FR-08-05 | 2 | QT18 | QT05, QT10, QT17, QT18, QT24 | 4 | CP41 |
| FR-08-06 | 2 | QT17 | QT10, QT17, QT18, QT24 | 6 | — |
| FR-08-07 | 1 | QT17 | QT05, QT10, QT17 | 6 | — |
| FR-09-01 | 2 | QT19 | QT18, QT19, QT20, QT21 | 10 | CP42 |
| FR-09-02 | 2 | QT19 | QT18, QT19, QT20, QT21 | 5 | — |
| FR-09-03 | 2 | QT19 | QT18, QT19, QT20, QT21, QT22 | 10 | CP43 |
| FR-09-04 | 2 | QT19 | QT19 | 7 | CP44 |
| FR-09-05 | 2 | QT20 | QT16, QT20, QT22 | 9 | CP45, CP47 |
| FR-09-06 | 2 | QT19 | QT03, QT19, QT20, QT26 | 6 | — |
| FR-09-07 | 2 | QT19 | QT19 | 4 | — |
| FR-09-08 | 2 | QT19 | QT19, QT20 | 7 | — |
| FR-10-01 | 2 | QT27 | QT15, QT19, QT21, QT27 | 7 | — |
| FR-10-02 | 2 | QT21 | QT18, QT19, QT20, QT21 | 9 | — |
| FR-10-03 | 2 | QT21 | QT21 | 5 | CP48 |
| FR-10-04 | 2 | QT21 | QT21 | 5 | — |
| FR-10-05 | 3 | QT27 | QT27 | 11 | — |
| FR-10-06 | 2 | QT21 | QT21 | 6 | CP49 |
| FR-10-07 | 2 | QT27 | QT15, QT19, QT21, QT27 | 8 | — |
| FR-10-08 | 3 | QT27 | QT27 | 6 | CP63 |
| FR-10-09 | 3 | QT27 | QT27 | 3 | CP64 |
| FR-11-01 | 2 | QT24 | QT24 | 8 | — |
| FR-11-02 | 2 | QT24 | QT24 | 11 | — |
| FR-11-03 | 2 | QT24 | QT24 | 14 | CP56 |
| FR-11-04 | 2 | QT24 | QT24 | 11 | CP57 |
| FR-11-05 | 2 | QT24 | QT24 | 12 | — |
| FR-11-06 | 2 | QT24 | QT24 | 21 | CP58 |
| FR-11-07 | 2 | QT24 | QT24 | 8 | — |
| FR-11-08 | 1 | QT24 | QT03, QT14, QT19, QT20, QT24, QT26 | 6 | CP55 |
| FR-12-01 | 1 | QT01 | QT01 | 7 | CP01 |
| FR-12-02 | 1 | QT01 | QT01, QT18, QT19, QT21, QT27 | 11 | — |
| FR-12-03 | 1 | QT01 | QT01, QT11, QT18, QT19, QT20, QT21, QT22, QT24 | 7 | — |
| FR-12-04 | 1 | QT01 | QT01, QT14, QT24, QT30 | 10 | — |
| FR-12-05 | 1 | QT01 | QT01, QT11, QT14, QT30 | 5 | — |
| FR-12-06 | 1 | QT01 | QT01, QT14, QT30 | 5 | — |
| FR-12-07 | 1 | QT01 | QT01, QT14, QT27, QT30 | 6 | — |
| FR-12-08 | 1 | QT01 | QT01, QT14, QT26, QT30 | 6 | — |
| FR-12-09 | 1 | QT01 | QT01, QT19, QT27 | 10 | — |
| FR-13-01 | 1 | QT14 | QT14 | 8 | CP30 |
| FR-13-02 | 1 | QT14 | QT14, QT26 | 5 | — |
| FR-13-03 | 1 | QT14 | QT14 | 7 | CP31 |
| FR-13-04 | 1 | QT14 | QT14 | 6 | — |
| FR-13-05 | 1 | QT14 | QT01, QT14, QT24, QT26, QT30 | 8 | CP32 |
| FR-13-06 | 1 | QT14 | QT14, QT24 | 4 | — |
| FR-14-01 | 2 | QT22 | QT22 | 6 | — |
| FR-14-02 | 2 | QT22 | QT22 | 6 | — |
| FR-14-03 | 2 | QT22 | QT22 | 6 | CP50 |
| FR-14-04 | 2 | QT22 | QT22 | 5 | CP51 |
| FR-14-05 | 2 | QT22 | QT22 | 4 | — |
| FR-15-01 | 1 | QT13 | QT13 | 8 | — |
| FR-15-02 | 1 | QT13 | QT13 | 4 | — |
| FR-15-03 | 1 | QT13 | QT10, QT13 | 4 | CP28 |
| FR-15-04 | 1 | QT13 | QT13 | 8 | — |
| FR-15-05 | 1 | QT13 | QT13, QT28, QT29 | 8 | CP29 |
| FR-15-06 | 1 | QT13 | QT13, QT28, QT29 | 4 | — |
| FR-16-01 | 2 | QT16 | QT15, QT16, QT23 | 7 | — |
| FR-16-02 | 2 | QT16 | QT06, QT15, QT16, QT23 | 8 | CP36 |
| FR-16-03 | 2 | QT16 | QT15, QT16, QT23 | 4 | — |
| FR-16-04 | 2 | QT16 | QT12, QT15, QT16, QT23 | 6 | CP37 |
| FR-16-05 | 2 | QT16 | QT16, QT20 | 6 | CP46 |
| FR-16-06 | 2 | QT16 | QT16, QT20 | 4 | — |
| FR-17-01 | 3 | QT25 | QT25 | 6 | — |
| FR-17-02 | 3 | QT25 | QT25 | 5 | — |
| FR-17-03 | 3 | QT25 | QT25 | 5 | — |
| FR-17-04 | 3 | QT25 | QT25 | 4 | CP59 |
| FR-17-05 | 3 | QT25 | QT25 | 6 | — |
| FR-17-06 | 3 | QT25 | QT25 | 6 | — |
| FR-18-01 | 2 | QT23 | QT23 | 6 | CP52 |
| FR-18-02 | 2 | QT23 | QT23 | 5 | — |
| FR-18-03 | 2 | QT23 | QT16, QT23 | 6 | — |
| FR-18-04 | 2 | QT23 | QT16, QT23 | 5 | — |
| FR-18-05 | 2 | QT23 | QT15, QT16, QT23 | 6 | CP53 |
| FR-18-06 | 2 | QT23 | QT15, QT23 | 6 | CP54 |
| FR-18-07 | 2 | QT23 | QT23 | 6 | — |
| FR-19-01 | 1 | QT02 | QT02, QT29 | 13 | CP04 |
| FR-19-02 | 1 | QT02 | QT02, QT29 | 8 | CP05 |
| FR-19-03 | 1 | QT29 | QT02, QT04, QT29 | 5 | — |
| FR-19-04 | 4 | QT29 | QT13, QT28, QT29 | 5 | — |
| FR-19-05 | 4 | QT29 | QT02, QT13, QT28, QT29 | 8 | CP70 |
| FR-19-06 | 4 | QT29 | QT13, QT28, QT29 | 6 | — |
| FR-20-01 | 2 | QT29 | QT19, QT20, QT21, QT29 | 10 | — |
| FR-20-02 | 4 | QT29 | QT29 | 6 | — |
| FR-20-03 | 4 | QT29 | QT29 | 4 | — |
| FR-20-04 | 4 | QT29 | QT28, QT29 | 7 | — |
| FR-20-05 | 2 | QT29 | QT19, QT20, QT21, QT28, QT29 | 8 | CP69 |
| FR-20-06 | 4 | QT29 | QT28, QT29 | 9 | CP71 |
| FR-20-07 | 2 | QT29 | QT19, QT20, QT21, QT29 | 4 | — |
| FR-21-01 | 1 | QT30 | QT04, QT30 | 8 | — |
| FR-21-02 | 4 | QT30 | QT30 | 5 | — |
| FR-21-03 | 4 | QT30 | QT30 | 4 | — |
| FR-21-04 | 1 | QT30 | QT04, QT05, QT30 | 10 | CP72 |
| FR-21-05 | 4 | QT30 | QT30 | 5 | CP73 |
| FR-21-06 | 1 | QT30 | QT01, QT14, QT26, QT30 | 6 | — |
| FR-22-01 | 1 | QT01 | QT01 | 6 | — |
| FR-22-02 | 1 | QT01 | QT01 | 6 | — |
| FR-22-03 | 1 | QT01 | QT01 | 13 | — |
| FR-22-04 | 1 | QT01 | QT01 | 7 | — |
| FR-22-05 | 1 | QT01 | QT01 | 30 | — |
| FR-22-06 | 1 | QT01 | QT01 | 6 | — |
| FR-22-07 | 1 | QT01 | QT01 | 6 | — |
| FR-22-08 | 1 | QT01 | QT01, QT04 | 7 | — |
| FR-22-09 | 1 | QT01 | QT01 | 6 | — |
| FR-22-10 | 1 | QT01 | QT01 | 6 | CP02 |
| FR-23-01 | 1 | QT02 | QT02 | 8 | — |
| FR-23-02 | 1 | QT02 | QT02, QT04, QT23 | 8 | — |
| FR-23-03 | 1 | QT01 | QT01, QT04 | 8 | CP03 |
| FR-23-04 | 1 | QT02 | QT02, QT05, QT13, QT23 | 7 | — |
| FR-23-05 | 1 | QT02 | QT02, QT05, QT23 | 6 | — |
| FR-23-06 | 1 | QT05 | QT05, QT10, QT13, QT23 | 6 | — |
| FR-23-07 | 1 | QT01 | QT01 | 6 | — |
| FR-23-08 | 1 | QT02 | QT02 | 6 | — |
| FR-23-09 | 1 | QT02 | QT02, QT05, QT10, QT13 | 6 | — |
| FR-23-10 | 1 | QT02 | QT02, QT10, QT13, QT29 | 7 | — |
| FR-23-11 | 1 | QT02 | QT02 | 7 | — |
| FR-24-01 | 1 | QT06 | QT06, QT25 | 8 | — |
| FR-24-02 | 1 | QT06 | QT06, QT25 | 5 | — |
| FR-24-03 | 1 | QT06 | QT06, QT25, QT30 | 6 | — |
| FR-24-04 | 3 | QT06 | QT06, QT25 | 10 | CP13 |
| FR-24-05 | 1 | QT06 | QT06, QT25, QT26 | 7 | — |
| FR-24-06 | 1 | QT06 | QT06, QT25, QT26 | 5 | — |
| FR-24-07 | 1 | QT06 | QT06, QT25, QT26 | 5 | — |
| FR-24-08 | 1 | QT06 | QT06, QT25, QT26 | 7 | — |
| FR-24-09 | 1 | QT06 | QT06, QT08, QT26 | 6 | — |
| FR-24-10 | 1 | QT06 | QT06, QT08, QT25, QT26, QT30 | 7 | CP14 |
| FR-24-11 | 1 | QT06 | QT06, QT25, QT26 | 5 | CP15 |
| FR-24-12 | 1 | QT06 | QT06 | 5 | — |
| FR-25-01 | 1 | QT07 | QT03, QT07 | 5 | — |
| FR-25-02 | 1 | QT07 | QT03, QT07 | 7 | — |
| FR-25-03 | 1 | QT07 | QT03, QT07 | 12 | — |
| FR-25-04 | 1 | QT07 | QT03, QT07 | 9 | CP16 |
| FR-25-05 | 1 | QT07 | QT03, QT07, QT09, QT11, QT25 | 8 | — |
| FR-25-06 | 1 | QT08 | QT03, QT07, QT08 | 5 | CP20 |
| FR-25-07 | 1 | QT07 | QT07, QT08 | 11 | — |
| FR-25-08 | 1 | QT08 | QT07, QT08, QT26 | 5 | — |
| FR-25-09 | 1 | QT08 | QT08, QT09, QT26 | 8 | — |
| FR-25-10 | 3 | QT07 | QT07 | 6 | — |
| FR-25-11 | 3 | QT07 | QT07, QT27 | 7 | CP65 |
| FR-25-12 | 1 | QT12 | QT07, QT12, QT25 | 5 | CP17 |
| FR-25-13 | 1 | QT07 | QT03, QT07, QT08 | 8 | — |
| FR-25-14 | 1 | QT07 | QT07 | 8 | CP18 |
| FR-25-15 | 1 | QT07 | QT03, QT07, QT08, QT12 | 6 | — |
| FR-25-16 | 1 | QT07 | QT03, QT07, QT08, QT09 | 6 | — |
| FR-26-01 | 1 | QT26 | QT06, QT08, QT25, QT26 | 5 | — |
| FR-26-02 | 1 | QT26 | QT08, QT25, QT26 | 5 | — |
| FR-26-03 | 1 | QT26 | QT12, QT25, QT26, QT28 | 5 | — |
| FR-26-04 | 1 | QT26 | QT06, QT25, QT26, QT28 | 7 | — |
| FR-26-05 | 1 | QT26 | QT06, QT25, QT26, QT28 | 5 | — |
| FR-26-06 | 1 | QT26 | QT06, QT09, QT12, QT25, QT26 | 7 | — |
| FR-26-07 | 1 | QT26 | QT09, QT12, QT25, QT26 | 7 | — |
| FR-26-08 | 1 | QT26 | QT12, QT26 | 5 | — |
| FR-26-09 | 1 | QT26 | QT03, QT14, QT19, QT20, QT24, QT26 | 9 | CP60 |
| FR-26-10 | 1 | QT26 | QT26 | 5 | — |
| FR-26-11 | 3 | QT26 | QT24, QT26, QT27, QT28 | 5 | CP62 |
| FR-26-12 | 1 | QT26 | QT01, QT06, QT14, QT26, QT30 | 7 | CP61 |
| FR-27-01 | 3 | QT28 | QT28 | 8 | — |
| FR-27-02 | 3 | QT28 | QT28 | 4 | — |
| FR-27-03 | 3 | QT28 | QT28 | 8 | — |
| FR-27-04 | 3 | QT28 | QT28 | 8 | — |
| FR-27-05 | 3 | QT28 | QT28 | 5 | — |
| FR-27-06 | 3 | QT28 | QT28 | 5 | — |
| FR-27-07 | 3 | QT28 | QT28 | 4 | — |
| FR-27-08 | 4 | QT28 | QT28, QT29 | 6 | — |
| FR-27-09 | 3 | QT28 | QT28 | 7 | — |
| FR-27-10 | 3 | QT28 | QT28 | 8 | CP66 |
| FR-27-11 | 3 | QT28 | QT28 | 10 | CP67 |
| FR-27-12 | 3 | QT28 | QT28 | 6 | CP68 |

### 10.5. Điều kiện nghiệm thu bổ sung
Các ca AT57–AT74 phải kiểm cả đường đạt, không đạt và chứng cứ theo SP tương ứng; chưa phải kết quả chạy. Bản ký giả lập, quyền cơ quan bên ngoài, hủy, phương tiện vật lý và cổng thanh toán phải gắn nhãn demo. Phạm vi tài liệu ảnh/phim/âm thanh, sưu tầm lịch sử, công nhận tài liệu đặc biệt, thủ tục hành nghề và quản lý nhà nước đầy đủ không thuộc MVP.
