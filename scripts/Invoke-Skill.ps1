<#
.SYNOPSIS
PowerShell runner for standalone skill repository sls-customer-onboarding-handoff.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sls-customer-onboarding-handoff'
)

$ErrorActionPreference = 'Stop'
$SkillId = '192'
$SkillSlug = 'sls-customer-onboarding-handoff'
$RepoUrl = 'https://github.com/vbc-official/sls-customer-onboarding-handoff.git'

$RequiredInputs = @(
    @{ Field = 'Hồ sơ hợp đồng & Báo giá cuối cùng'; Detail = 'Hợp đồng đã ký, Phụ lục phạm vi công việc (SOW), điều khoản thanh toán và tiến độ cam kết.' },
    @{ Field = 'Thông tin khám phá nhu cầu (Discovery/MEDDIC)'; Detail = 'Mục tiêu kinh doanh của khách hàng, nỗi đau cần giải quyết gấp, danh sách đầu mối nhân sự.' },
    @{ Field = 'Các cam kết đặc biệt (nếu có)'; Detail = 'Các ưu đãi ngoài chuẩn, tính năng tùy biến hoặc ngoại lệ đã được ban lãnh đạo duyệt.' },
    @{ Field = 'Nhân sự tiếp nhận'; Detail = 'Customer Success Manager (CSM) hoặc Project Manager được phân công phụ trách triển khai.' }
)
$Checklist = @(
    'Mẫu Phiếu bàn giao Sales-to-CS (Handoff Form) tích hợp trên CRM.',
    'Checklist chuẩn bị và điều phối buổi họp nội bộ (Internal Sync).',
    'Mẫu Email giới thiệu chuyển giao (Warm Intro) và Bộ slide Kick-off Meeting.',
    'Lộ trình theo dõi Time-to-Value và Khảo sát CSAT sau Onboarding.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Quy trình bàn giao từ Sales sang Vận hành/CSKH sau khi ký hợp đồng'
            Category = 'Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
