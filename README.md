# Quy trình bàn giao từ Sales sang Vận hành/CSKH sau khi ký hợp đồng

> **Nhóm chuyên môn:** Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng | **Kho độc lập:** `vbc-official/sls-customer-onboarding-handoff` | **Giấy phép:** MIT

Chuẩn hóa quy trình chuyển giao thông tin khách hàng từ đội ngũ Kinh doanh sang bộ phận Triển khai/Vận hành/CSKH ngay khi chốt hợp đồng, đảm bảo không mất thông tin, tổ chức Kick-off chuyên nghiệp và rút ngắn thời gian đạt giá trị đầu tiên (Time-to-Value).

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Quy trình bàn giao từ Sales sang Vận hành/CSKH sau khi ký hợp đồng** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Khách hàng vừa ký hợp đồng xong đã phàn nàn vì phải kể lại từ đầu nhu cầu của mình cho đội Triển khai/CSKH.
- Đội Kỹ thuật/Vận hành phát hiện Sales đã hứa những tính năng hoặc tiến độ không có trong hợp đồng nhưng không bàn giao lại.
- Tỷ lệ khách hàng hủy dịch vụ ngay trong 30-90 ngày đầu (Early Churn) cao do trải nghiệm sau bán rời rạc.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `sls-customer-onboarding-handoff` để thực hiện: Quy trình bàn giao từ Sales sang Vận hành/CSKH sau khi ký hợp đồng."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Quy trình bàn giao từ Sales sang Vận hành/CSKH sau khi ký hợp đồng."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Quy trình bàn giao từ Sales sang Vận hành/CSKH sau khi ký hợp đồng."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Khung quản trị Customer Onboarding (Sales-to-CS Handoff, Internal Sync, Kick-off Call, First Value Milestone).
- Nguyên tắc 'Single Source of Truth' trên CRM: Toàn bộ thông tin cam kết, phạm vi hợp đồng và kỳ vọng khách hàng phải được ghi nhận tại một nơi duy nhất.
- Chỉ số Time-to-Value (TTV): Thời gian từ lúc ký hợp đồng đến khi khách hàng nhận được giá trị thực tế đầu tiên.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Hồ sơ hợp đồng & Báo giá cuối cùng** | Hợp đồng đã ký, Phụ lục phạm vi công việc (SOW), điều khoản thanh toán và tiến độ cam kết. |
| **Thông tin khám phá nhu cầu (Discovery/MEDDIC)** | Mục tiêu kinh doanh của khách hàng, nỗi đau cần giải quyết gấp, danh sách đầu mối nhân sự. |
| **Các cam kết đặc biệt (nếu có)** | Các ưu đãi ngoài chuẩn, tính năng tùy biến hoặc ngoại lệ đã được ban lãnh đạo duyệt. |
| **Nhân sự tiếp nhận** | Customer Success Manager (CSM) hoặc Project Manager được phân công phụ trách triển khai. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Hồ sơ hợp đồng & Báo giá cuối cùng": "<Hợp đồng đã ký, Phụ lục phạm vi công việc (SOW),>",
  "Thông tin khám phá nhu cầu (Discovery/MEDDIC)": "<Mục tiêu kinh doanh của khách hàng, nỗi đau cần >",
  "Các cam kết đặc biệt (nếu có)": "<Các ưu đãi ngoài chuẩn, tính năng tùy biến hoặc >",
  "Nhân sự tiếp nhận": "<Customer Success Manager (CSM) hoặc Project Mana>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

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

## 6. Công thức, Định mức & Quy tắc kiểm soát

- SLA Bàn giao vàng: Phiếu bàn giao phải được gửi trong <= 24 giờ sau khi Closed-Won và buổi họp Kick-off diễn ra trong <= 3-5 ngày làm việc.
- Nguyên tắc 'Không hỏi lại thông tin đã có': CSKH phải đọc kỹ Phiếu bàn giao trước buổi Kick-off để chỉ hỏi bổ sung chi tiết triển khai, không hỏi lại những gì khách đã nói với Sales.
- Mục tiêu Onboarding: Đưa khách hàng đạt First Value (ví dụ: go-live hệ thống, chạy chiến dịch đầu tiên) trong thời gian ngắn nhất có thể.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Sales nhắn vội một câu qua Zalo 'Chốt rồi nhé, bên vận hành liên hệ khách làm tiếp đi' mà không có tài liệu hay thông tin bối cảnh gì.
- [!] Sales cắt liên lạc hoàn toàn ngay sau khi ký hợp đồng khiến khách hàng hụt hẫng khi có vấn đề phát sinh ở tuần đầu.
- [!] Không kiểm tra sự khớp nhau giữa lời hứa miệng của Sales và hợp đồng văn bản, gây bùng nổ tranh chấp ngay tuần đầu triển khai.

### Checklist đầu ra bắt buộc
- [ ] Mẫu Phiếu bàn giao Sales-to-CS (Handoff Form) tích hợp trên CRM.
- [ ] Checklist chuẩn bị và điều phối buổi họp nội bộ (Internal Sync).
- [ ] Mẫu Email giới thiệu chuyển giao (Warm Intro) và Bộ slide Kick-off Meeting.
- [ ] Lộ trình theo dõi Time-to-Value và Khảo sát CSAT sau Onboarding.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/sls-customer-onboarding-handoff.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\sls-customer-onboarding-handoff` (Windows) hoặc `~/.gemini/config/plugins/sls-customer-onboarding-handoff` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/sls-customer-onboarding-handoff/` vào `.agents/skills/sls-customer-onboarding-handoff` hoặc `.claude/skills/sls-customer-onboarding-handoff`.

### Cấu trúc tệp trong Repository
```text
sls-customer-onboarding-handoff/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/sls-customer-onboarding-handoff/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
