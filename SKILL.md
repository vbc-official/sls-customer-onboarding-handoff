---
name: sls-customer-onboarding-handoff
description: >-
  Kích hoạt khi: Khách hàng vừa ký hợp đồng xong đã phàn nàn vì phải kể lại từ đầu nhu cầu của mình cho đội Triển khai/CSKH. Chuẩn hóa quy trình chuyển giao thông tin khách hàng từ đội ngũ Kinh doanh sang bộ phận Triển khai/Vận hành/CSKH ngay khi chốt hợp đồng, đảm bảo không mất thông tin, tổ chức Kick-off chuyên nghiệp và rút ngắn thời gian đạt giá trị đầu tiên (Time-to-Value). Đầu ra: Mẫu Phiếu bàn giao Sales-to-CS (Handoff Form) tích hợp trên CRM.
---

# Quy trình bàn giao từ Sales sang Vận hành/CSKH sau khi ký hợp đồng

> **Nhóm chuyên môn:** Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng | **Repository:** `vbc-official/sls-customer-onboarding-handoff`

## 1. Khi nào kích hoạt
- Khách hàng vừa ký hợp đồng xong đã phàn nàn vì phải kể lại từ đầu nhu cầu của mình cho đội Triển khai/CSKH.
- Đội Kỹ thuật/Vận hành phát hiện Sales đã hứa những tính năng hoặc tiến độ không có trong hợp đồng nhưng không bàn giao lại.
- Tỷ lệ khách hàng hủy dịch vụ ngay trong 30-90 ngày đầu (Early Churn) cao do trải nghiệm sau bán rời rạc.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Khung quản trị Customer Onboarding (Sales-to-CS Handoff, Internal Sync, Kick-off Call, First Value Milestone).
- Nguyên tắc 'Single Source of Truth' trên CRM: Toàn bộ thông tin cam kết, phạm vi hợp đồng và kỳ vọng khách hàng phải được ghi nhận tại một nơi duy nhất.
- Chỉ số Time-to-Value (TTV): Thời gian từ lúc ký hợp đồng đến khi khách hàng nhận được giá trị thực tế đầu tiên.

## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Hồ sơ hợp đồng & Báo giá cuối cùng** | Hợp đồng đã ký, Phụ lục phạm vi công việc (SOW), điều khoản thanh toán và tiến độ cam kết. |
| **Thông tin khám phá nhu cầu (Discovery/MEDDIC)** | Mục tiêu kinh doanh của khách hàng, nỗi đau cần giải quyết gấp, danh sách đầu mối nhân sự. |
| **Các cam kết đặc biệt (nếu có)** | Các ưu đãi ngoài chuẩn, tính năng tùy biến hoặc ngoại lệ đã được ban lãnh đạo duyệt. |
| **Nhân sự tiếp nhận** | Customer Success Manager (CSM) hoặc Project Manager được phân công phụ trách triển khai. |

## 4. Quy trình thực hiện từng bước
### Bước 1: Hoàn tất Phiếu bàn giao (Handoff Form) trên CRM ngay khi Closed-Won
  - Trong vòng 24 giờ kể từ khi ký hợp đồng/nhận đặt cọc, Sales điền đầy đủ Phiếu bàn giao gồm: Mục tiêu khách hàng, Phạm vi đã chốt, Đầu mối liên hệ, Rủi ro tiềm ẩn.
  - Đính kèm bản ghi âm cuộc gọi Discovery/Demo quan trọng và file Hợp đồng/SOW bản cuối.

### Bước 2: Họp chuyển giao nội bộ 15-30 phút (Internal Handoff Sync)
  - Sales và CSM/Triển khai rà soát nhanh phiếu bàn giao trước khi gặp khách hàng để thống nhất cách hiểu về phạm vi công việc.
  - Kiểm tra chéo các lời hứa của Sales với năng lực thực thi của Vận hành; nếu có điểm vênh phải xử lý thống nhất phương án trước khi Kick-off.

### Bước 3: Gửi Email giới thiệu chuyển giao (Warm Introduction Email)
  - Sales gửi email giới thiệu chính thức người phụ trách triển khai/CSKH mới cho khách hàng, tóm tắt lại mục tiêu hợp tác và đính kèm lịch đặt hẹn Kick-off.
  - Thể hiện sự liên tục và trân trọng để khách hàng không có cảm giác bị 'đem con bỏ chợ' sau khi đã trả tiền.

### Bước 4: Tổ chức buổi họp Khởi động (Kick-off Meeting)
  - Sales tham gia 10 phút đầu để kết nối và xác nhận lại mục tiêu, sau đó chuyển quyền điều phối chính cho CSM/Triển khai.
  - Thống nhất Lộ trình triển khai, phân công đầu việc hai bên, kênh giao tiếp chính (Zalo nhóm/Email/Portal) và cột mốc đạt giá trị đầu tiên (First Value).

### Bước 5: Theo dõi 30 ngày đầu và nghiệm thu bàn giao
  - CSM gửi khảo sát nhanh mức độ hài lòng sau Onboarding (Onboarding CSAT) khi hoàn thành thiết lập.
  - Sales chỉ hoàn tất trách nhiệm hỗ trợ bàn giao khi khách hàng đã qua mốc First Value an toàn.

## 5. Công thức & Quy tắc kiểm soát
- SLA Bàn giao vàng: Phiếu bàn giao phải được gửi trong <= 24 giờ sau khi Closed-Won và buổi họp Kick-off diễn ra trong <= 3-5 ngày làm việc.
- Nguyên tắc 'Không hỏi lại thông tin đã có': CSKH phải đọc kỹ Phiếu bàn giao trước buổi Kick-off để chỉ hỏi bổ sung chi tiết triển khai, không hỏi lại những gì khách đã nói với Sales.
- Mục tiêu Onboarding: Đưa khách hàng đạt First Value (ví dụ: go-live hệ thống, chạy chiến dịch đầu tiên) trong thời gian ngắn nhất có thể.

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Sales nhắn vội một câu qua Zalo 'Chốt rồi nhé, bên vận hành liên hệ khách làm tiếp đi' mà không có tài liệu hay thông tin bối cảnh gì.
- [!] Sales cắt liên lạc hoàn toàn ngay sau khi ký hợp đồng khiến khách hàng hụt hẫng khi có vấn đề phát sinh ở tuần đầu.
- [!] Không kiểm tra sự khớp nhau giữa lời hứa miệng của Sales và hợp đồng văn bản, gây bùng nổ tranh chấp ngay tuần đầu triển khai.

### Checklist đầu ra bắt buộc
- [ ] Mẫu Phiếu bàn giao Sales-to-CS (Handoff Form) tích hợp trên CRM.
- [ ] Checklist chuẩn bị và điều phối buổi họp nội bộ (Internal Sync).
- [ ] Mẫu Email giới thiệu chuyển giao (Warm Intro) và Bộ slide Kick-off Meeting.
- [ ] Lộ trình theo dõi Time-to-Value và Khảo sát CSAT sau Onboarding.
