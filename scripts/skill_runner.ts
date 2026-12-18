import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
