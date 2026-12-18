#!/usr/bin/env python3
"""Python runner and input validator for sls-customer-onboarding-handoff."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "192",
  "slug": "sls-customer-onboarding-handoff",
  "title": "Quy trình bàn giao từ Sales sang Vận hành/CSKH sau khi ký hợp đồng",
  "description": "Chuẩn hóa quy trình chuyển giao thông tin khách hàng từ đội ngũ Kinh doanh sang bộ phận Triển khai/Vận hành/CSKH ngay khi chốt hợp đồng, đảm bảo không mất thông tin, tổ chức Kick-off chuyên nghiệp và rút ngắn thời gian đạt giá trị đầu tiên (Time-to-Value).",
  "category": "Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Hồ sơ hợp đồng & Báo giá cuối cùng",
      "detail": "Hợp đồng đã ký, Phụ lục phạm vi công việc (SOW), điều khoản thanh toán và tiến độ cam kết."
    },
    {
      "field": "Thông tin khám phá nhu cầu (Discovery/MEDDIC)",
      "detail": "Mục tiêu kinh doanh của khách hàng, nỗi đau cần giải quyết gấp, danh sách đầu mối nhân sự."
    },
    {
      "field": "Các cam kết đặc biệt (nếu có)",
      "detail": "Các ưu đãi ngoài chuẩn, tính năng tùy biến hoặc ngoại lệ đã được ban lãnh đạo duyệt."
    },
    {
      "field": "Nhân sự tiếp nhận",
      "detail": "Customer Success Manager (CSM) hoặc Project Manager được phân công phụ trách triển khai."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Hoàn tất Phiếu bàn giao (Handoff Form) trên CRM ngay khi Closed-Won",
      "actions": [
        "Trong vòng 24 giờ kể từ khi ký hợp đồng/nhận đặt cọc, Sales điền đầy đủ Phiếu bàn giao gồm: Mục tiêu khách hàng, Phạm vi đã chốt, Đầu mối liên hệ, Rủi ro tiềm ẩn.",
        "Đính kèm bản ghi âm cuộc gọi Discovery/Demo quan trọng và file Hợp đồng/SOW bản cuối."
      ]
    },
    {
      "stepTitle": "Họp chuyển giao nội bộ 15-30 phút (Internal Handoff Sync)",
      "actions": [
        "Sales và CSM/Triển khai rà soát nhanh phiếu bàn giao trước khi gặp khách hàng để thống nhất cách hiểu về phạm vi công việc.",
        "Kiểm tra chéo các lời hứa của Sales với năng lực thực thi của Vận hành; nếu có điểm vênh phải xử lý thống nhất phương án trước khi Kick-off."
      ]
    },
    {
      "stepTitle": "Gửi Email giới thiệu chuyển giao (Warm Introduction Email)",
      "actions": [
        "Sales gửi email giới thiệu chính thức người phụ trách triển khai/CSKH mới cho khách hàng, tóm tắt lại mục tiêu hợp tác và đính kèm lịch đặt hẹn Kick-off.",
        "Thể hiện sự liên tục và trân trọng để khách hàng không có cảm giác bị 'đem con bỏ chợ' sau khi đã trả tiền."
      ]
    },
    {
      "stepTitle": "Tổ chức buổi họp Khởi động (Kick-off Meeting)",
      "actions": [
        "Sales tham gia 10 phút đầu để kết nối và xác nhận lại mục tiêu, sau đó chuyển quyền điều phối chính cho CSM/Triển khai.",
        "Thống nhất Lộ trình triển khai, phân công đầu việc hai bên, kênh giao tiếp chính (Zalo nhóm/Email/Portal) và cột mốc đạt giá trị đầu tiên (First Value)."
      ]
    },
    {
      "stepTitle": "Theo dõi 30 ngày đầu và nghiệm thu bàn giao",
      "actions": [
        "CSM gửi khảo sát nhanh mức độ hài lòng sau Onboarding (Onboarding CSAT) khi hoàn thành thiết lập.",
        "Sales chỉ hoàn tất trách nhiệm hỗ trợ bàn giao khi khách hàng đã qua mốc First Value an toàn."
      ]
    }
  ],
  "rules": [
    "SLA Bàn giao vàng: Phiếu bàn giao phải được gửi trong <= 24 giờ sau khi Closed-Won và buổi họp Kick-off diễn ra trong <= 3-5 ngày làm việc.",
    "Nguyên tắc 'Không hỏi lại thông tin đã có': CSKH phải đọc kỹ Phiếu bàn giao trước buổi Kick-off để chỉ hỏi bổ sung chi tiết triển khai, không hỏi lại những gì khách đã nói với Sales.",
    "Mục tiêu Onboarding: Đưa khách hàng đạt First Value (ví dụ: go-live hệ thống, chạy chiến dịch đầu tiên) trong thời gian ngắn nhất có thể."
  ],
  "pitfalls": [
    "Sales nhắn vội một câu qua Zalo 'Chốt rồi nhé, bên vận hành liên hệ khách làm tiếp đi' mà không có tài liệu hay thông tin bối cảnh gì.",
    "Sales cắt liên lạc hoàn toàn ngay sau khi ký hợp đồng khiến khách hàng hụt hẫng khi có vấn đề phát sinh ở tuần đầu.",
    "Không kiểm tra sự khớp nhau giữa lời hứa miệng của Sales và hợp đồng văn bản, gây bùng nổ tranh chấp ngay tuần đầu triển khai."
  ],
  "checklist": [
    "Mẫu Phiếu bàn giao Sales-to-CS (Handoff Form) tích hợp trên CRM.",
    "Checklist chuẩn bị và điều phối buổi họp nội bộ (Internal Sync).",
    "Mẫu Email giới thiệu chuyển giao (Warm Intro) và Bộ slide Kick-off Meeting.",
    "Lộ trình theo dõi Time-to-Value và Khảo sát CSAT sau Onboarding."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
