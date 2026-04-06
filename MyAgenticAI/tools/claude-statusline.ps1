# Claude Code status line: reads session JSON from stdin, prints one line.
# Docs: https://code.claude.com/docs/en/statusline.md
# Install: copy to ~/.claude/statusline.ps1 and set statusLine in ~/.claude/settings.json

$ErrorActionPreference = 'Stop'
try {
    $stdin = [Console]::OpenStandardInput()
    $reader = [System.IO.StreamReader]::new($stdin)
    $raw = $reader.ReadToEnd()
} catch {
    exit 0
}

if ([string]::IsNullOrWhiteSpace($raw)) { exit 0 }

try {
    $data = $raw | ConvertFrom-Json
} catch {
    exit 0
}

$model = $data.model.display_name
if (-not $model) { $model = '?' }

$pctRaw = $data.context_window.used_percentage
$pct = 0
if ($null -ne $pctRaw -and $pctRaw -ne '') {
    try { $pct = [math]::Floor([double]$pctRaw) } catch { $pct = 0 }
}
if ($pct -lt 0) { $pct = 0 }
if ($pct -gt 100) { $pct = 100 }

# Left segment: agent name, session name, output style, or placeholder (no "levels" in official schema)
$left = '—'
if ($data.agent -and $data.agent.name) {
    $left = [string]$data.agent.name
} elseif ($data.session_name) {
    $left = [string]$data.session_name
} elseif ($data.output_style -and $data.output_style.name) {
    $left = [string]$data.output_style.name
}

$barWidth = 12
$filled = [math]::Floor($pct * $barWidth / 100)
if ($filled -lt 0) { $filled = 0 }
if ($filled -gt $barWidth) { $filled = $barWidth }
$empty = $barWidth - $filled

$esc = [char]0x1b
$green = "$esc[32m"
$dim = "$esc[90m"
$reset = "$esc[0m"
$fillCh = [char]0x2588   # FULL BLOCK
$emptyCh = [char]0x2591  # LIGHT SHADE

$barInner = $green + ($fillCh.ToString() * $filled) + $dim + ($emptyCh.ToString() * $empty) + $reset
$barSegment = "[$barInner]$reset $pct%"

Write-Output ("{0} | {1} | {2}" -f $left, $model, $barSegment)
