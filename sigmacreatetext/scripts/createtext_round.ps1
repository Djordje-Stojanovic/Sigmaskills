<#
createtext_round.ps1 <project dir> : one unattended sigmacreatetext round, then exit. For Task Scheduler.
The PowerShell twin of createtext_round.sh (Windows PowerShell 5.1 or PowerShell 7); same settings and exits.
Settings (environment):
  CREATETEXT_HARNESS     harness command; double-quote an argument that holds spaces. When unset, auto-detects
                         the first installed CLI on PATH: codex, claude, dsh, agy, opencode, grok, agent, pi, gemini.
  CREATETEXT_PROMPT_VIA  arg (default: prompt is the last argument) | stdin (prompt on stdin, e.g. T3).
  CREATETEXT_WAIT_RC     an exit code the harness uses for "waiting for input" (T3: 2). Default: none.
  -Hours                 time cap per round (default 4). On timeout the harness and its children are stopped.
Result: the last non-empty stdout line, either "ROUND <id> OK|PARKED|NEEDS OWNER <k> open|BLOCKED"
or one JSON object such as {"round":"r3","status":"NEEDS_OWNER","open":2}.
Precedence: timeout -> 1; the wait code -> 3; any other non-zero exit -> 1, whatever the output says;
exit 0 -> the marker: OK or PARKED -> 0, NEEDS OWNER or BLOCKED -> 3, missing or malformed -> 1.
Task Scheduler action: powershell -NoProfile -ExecutionPolicy Bypass -File <skill>\scripts\createtext_round.ps1 <project dir>
#>
param([Parameter(Mandatory = $true)][string]$Dir, [double]$Hours = 4)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $Dir
New-Item -ItemType Directory -Force -Path log | Out-Null
try {
    # An exclusive handle is the lock: a second run cannot open it, and Windows frees it if this process dies.
    $lock = [System.IO.File]::Open((Join-Path (Get-Location) '.createtext.lock'), 'OpenOrCreate', 'ReadWrite', 'None')
} catch {
    Write-Output 'SKIP: round running'
    exit 0
}

function Stop-Tree([int]$Id) {
    Get-CimInstance Win32_Process -Filter "ParentProcessId=$Id" -ErrorAction SilentlyContinue |
        ForEach-Object { Stop-Tree $_.ProcessId }
    Stop-Process -Id $Id -Force -ErrorAction SilentlyContinue
}

function Resolve-DefaultHarness {
    $candidates = @(
        @('codex', 'exec', '--skip-git-repo-check', '--sandbox', 'workspace-write'),
        @('claude', '-p', '--permission-mode', 'auto', '--output-format', 'text'),
        @('dsh', '--profile', 'headless', '--permission-mode', 'workspace-write', '--approval-policy', 'never'),
        @('agy', '-p'),
        @('opencode', 'run', '--auto'),
        @('grok', '-p', '--always-approve'),
        @('agent', '-p', '--force', '--trust'),
        @('pi', '-p'),
        @('gemini', '--approval-mode', 'yolo', '-p')
    )
    foreach ($c in $candidates) {
        if (Get-Command $c[0] -ErrorAction SilentlyContinue) { return $c }
    }
    return $null
}

try {
    # DONE stops for good. PARKED and BLOCKED wait until the owner (or an authorized driver) sets Status: RUNNING.
    if (Test-Path LOOP.md) {
        $st = Select-String -Path LOOP.md -Pattern '^Status: (DONE|PARKED|BLOCKED)' | Select-Object -First 1
        if ($st) { Write-Output "SKIP: $($st.Line)"; exit 0 }
    }
    $run = '{0}_{1}' -f (Get-Date -Format 'yyyyMMdd_HHmmss'), $PID
    $here = (Get-Location).Path
    $out = Join-Path $here "log\round_$run.out"
    $err = Join-Path $here "log\round_$run.err"
    $pidf = Join-Path $here "log\round_$run.pid"
    $now = (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
    $P = "Use sigmacreatetext, mode U, run id $run. Read LOOP.md, BRIEF.md and SOURCES.md. If LOOP.md shows an unfinished Step from an earlier run id, finish that round first and reuse any version, log entry or commit it already made. Run exactly one round. Never ask: write [OPEN] in LOOP.md and take the starred default. Write Lock: $run $now in LOOP.md while you work and Lock: free at the end. Update LOOP.md and version the output. Commit by path only if LOOP.md authorizes commits. Last line exactly one of: ROUND r<n> OK | ROUND r<n> PARKED | ROUND r<n> NEEDS OWNER <k> open | ROUND r<n> BLOCKED."
    if ($env:CREATETEXT_HARNESS) {
        $cmd = @([regex]::Matches($env:CREATETEXT_HARNESS, '"([^"]*)"|(\S+)') |
            ForEach-Object { if ($_.Groups[1].Success) { $_.Groups[1].Value } else { $_.Groups[2].Value } })
    } else {
        $cmd = Resolve-DefaultHarness
        if (-not $cmd) {
            Write-Error 'FAILED: no harness CLI found on PATH; set CREATETEXT_HARNESS'
            exit 1
        }
    }
    $viaStdin = ($env:CREATETEXT_PROMPT_VIA -eq 'stdin')
    $job = Start-Job -ScriptBlock {
        param($wd, $exe, $rest, $prompt, $stdin, $o, $e, $pf)
        Set-Location -LiteralPath $wd
        Set-Content -Path $pf -Value $PID
        if ($stdin) { $prompt | & $exe @rest 2> $e | Out-File -FilePath $o -Encoding utf8 }
        else { $null | & $exe @rest $prompt 2> $e | Out-File -FilePath $o -Encoding utf8 }
        $LASTEXITCODE
    } -ArgumentList $here, $cmd[0], @($cmd | Select-Object -Skip 1), $P, $viaStdin, $out, $err, $pidf
    if (Wait-Job $job -Timeout ([math]::Max(1, [int]($Hours * 3600)))) {
        $rc = [int](Receive-Job $job | Select-Object -Last 1)
        $timedOut = $false
    } else {
        if (Test-Path $pidf) { Stop-Tree ([int](Get-Content $pidf | Select-Object -First 1)) }
        Stop-Job $job
        $rc = 124
        $timedOut = $true
    }
    Remove-Job $job -Force
    Remove-Item $pidf -ErrorAction SilentlyContinue

    $last = ''
    if (Test-Path $out) { $last = Get-Content $out | Where-Object { $_.Trim() } | Select-Object -Last 1 }
    if ($null -eq $last) { $last = '' }
    $last = $last.Trim().TrimStart([char]0xFEFF)
    $status = ''
    if ($last -cmatch '^ROUND \S+ (OK|PARKED|NEEDS OWNER \d+ open|BLOCKED)$') { $status = ($Matches[1] -split ' ')[0] }
    elseif ($last.StartsWith('{')) {
        $python = Get-Command python, py, python3 -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
        if ($python) {
            $OutputEncoding = [System.Text.UTF8Encoding]::new($false)
            $status = $last | & $python.Source -I -S "$PSScriptRoot/createtext_check.py" --round-status
        }
    }

    $waitRc = $env:CREATETEXT_WAIT_RC
    if ($timedOut) { $result = "FAILED timeout after $Hours h"; $code = 1 }
    elseif ($waitRc -and $rc -eq [int]$waitRc) { $result = "NEEDS OWNER (harness waits for input, rc=$rc)"; $code = 3 }
    elseif ($rc -ne 0) {
        $result = "FAILED rc=$rc"
        if ($status) { $result += " (output claimed $status; ignored)" }
        $code = 1
    }
    elseif ($status -in @('OK', 'PARKED')) { $result = $last; $code = 0 }
    elseif ($status -in @('NEEDS', 'BLOCKED')) { $result = $last; $code = 3 }
    else { $result = 'FAILED rc=0, no valid result line'; $code = 1 }
    Add-Content -Path log\rounds.tsv -Value ("{0}`t{1}`t{2}`t{3}" -f (Get-Date -Format s), $run, $rc, $result)
    Write-Output "$result (log: $out, errors: $err)"
    exit $code
} finally {
    $lock.Dispose()
}
