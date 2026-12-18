#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="192"
SKILL_SLUG="sls-customer-onboarding-handoff"
REPO_URL="https://github.com/vbc-official/sls-customer-onboarding-handoff.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Hồ sơ hợp đồng & Báo giá cuối cùng" "Hợp đồng đã ký, Phụ lục phạm vi công việc (SOW), điều khoản thanh toán và tiến độ cam kết."
  printf '  - %s: %s\n' "Thông tin khám phá nhu cầu (Discovery/MEDDIC)" "Mục tiêu kinh doanh của khách hàng, nỗi đau cần giải quyết gấp, danh sách đầu mối nhân sự."
  printf '  - %s: %s\n' "Các cam kết đặc biệt (nếu có)" "Các ưu đãi ngoài chuẩn, tính năng tùy biến hoặc ngoại lệ đã được ban lãnh đạo duyệt."
  printf '  - %s: %s\n' "Nhân sự tiếp nhận" "Customer Success Manager (CSM) hoặc Project Manager được phân công phụ trách triển khai."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Mẫu Phiếu bàn giao Sales-to-CS (Handoff Form) tích hợp trên CRM."
  printf '%s\n' "2. [ ] Checklist chuẩn bị và điều phối buổi họp nội bộ (Internal Sync)."
  printf '%s\n' "3. [ ] Mẫu Email giới thiệu chuyển giao (Warm Intro) và Bộ slide Kick-off Meeting."
  printf '%s\n' "4. [ ] Lộ trình theo dõi Time-to-Value và Khảo sát CSAT sau Onboarding."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
