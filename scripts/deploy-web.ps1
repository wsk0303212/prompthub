# 将前端外壳同步到公开托管仓库 prompthub-web，触发 GitHub Pages 重建
# 用法（在仓库根目录）：pwsh -File .\scripts\deploy-web.ps1
# 或：pwsh -File .\scripts\deploy-web.ps1 -Message "feat: 新增筛选"
param(
    [string]$Message = 'deploy: sync shell',
    [string]$TargetRepo = 'wsk0303212/prompthub-web'
)

$ErrorActionPreference = 'Stop'

# 仓库根目录 = 本脚本所在目录的上一级
$root = Split-Path -Parent $PSScriptRoot
$files = @('index.html', 'manifest.json', 'sw.js', 'icon.svg')  # 只推外壳，绝不推 prompts/ 与 index.json

# 确认 gh 已登录
gh auth status *> $null
if ($LASTEXITCODE -ne 0) { throw 'gh 未登录，先执行 gh auth login' }

foreach ($f in $files) {
    $local = Join-Path $root $f
    if (-not (Test-Path -LiteralPath $local)) { throw "缺少文件：$local" }

    $b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($local))
    $body = @{ message = "$Message ($f)"; content = $b64; branch = 'main' }

    # 已存在则带上 sha 做更新
    $sha = gh api "repos/$TargetRepo/contents/$f" --jq '.sha' 2>$null
    if ($LASTEXITCODE -eq 0 -and $sha) { $body.sha = $sha }

    $tmp = Join-Path ([IO.Path]::GetTempPath()) ("gh_put_" + [guid]::NewGuid().ToString('N') + '.json')
    [IO.File]::WriteAllText($tmp, ($body | ConvertTo-Json -Compress), [Text.UTF8Encoding]::new($false))
    try {
        gh api --method PUT "repos/$TargetRepo/contents/$f" --input $tmp *> $null
        if ($LASTEXITCODE -ne 0) { throw "上传失败：$f" }
        Write-Host "OK  $f"
    }
    finally {
        Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue
    }
}

Start-Sleep -Seconds 15
Write-Host "已推送，等待 Pages 重建后访问：https://wsk0303212.github.io/prompthub-web/"
