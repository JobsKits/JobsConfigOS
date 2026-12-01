#requires -Version 5.1
# 打开本仓的 Git 管理面板，写入须在面板内预览并确认。
param([string]$Repository)
$applicationArguments = $args

# 从本文件目录找到当前 Windows 构建，只接受交付清单指定的本地 EXE。
function Get-BuiltApplication {
    param([string]$Delivery)
    $manifest = Join-Path $Delivery 'latest-windows.json'
    if (-not (Test-Path -LiteralPath $manifest -PathType Leaf)) {
        throw '缺少本机应用包。请在隐藏源码目录运行 Windows 打包入口。'
    }
    $relative = (Get-Content -LiteralPath $manifest -Raw -Encoding UTF8 | ConvertFrom-Json).executable
    if ($relative -isnot [string] -or $relative.Contains('..') -or $relative -notmatch '^dist/WindowsOS/[^/\:]+/JobsGitManager/JobsGitManager\.exe$') {
        throw 'Windows 构建清单中的应用路径无效。'
    }
    $target = Join-Path $Delivery $relative
    if (-not (Test-Path -LiteralPath $target -PathType Leaf)) {
        throw ('缺少本机应用包：' + $target + '。请运行 Windows 打包入口。')
    }
    return $target
}
# 终端保留错误文本，桌面宿主有图形能力时显示同一条错误。
function Show-LaunchError {
    param([string]$Message)
    [Console]::Error.WriteLine($Message)
    if ([Environment]::OSVersion.Platform -ne [PlatformID]::Win32NT -or -not [Environment]::UserInteractive) {
        return
    }
    try {
        Add-Type -AssemblyName System.Windows.Forms
        [void][System.Windows.Forms.MessageBox]::Show($Message, 'Git 仓库管理')
    } catch {
        [Console]::Error.WriteLine($_.Exception.Message)
    }
}
function Main {
    Write-Host 'Git 仓库管理：打开只读面板；写入需在 GUI 预览并确认。'
    $delivery = Split-Path -Parent $PSScriptRoot
    $target = Get-BuiltApplication $delivery
    $repositoryPath = $Repository
    if ([string]::IsNullOrWhiteSpace($repositoryPath)) {
        $repositoryPath = Split-Path -Parent $delivery
    }
    & $target --repo $repositoryPath @applicationArguments
}
try {
    $ErrorActionPreference = 'Stop'
    Main
    exit $LASTEXITCODE
} catch {
    Show-LaunchError $_.Exception.Message
    exit 1
}
