#!/usr/bin/env bash
# createtext_round.sh <project dir> : one unattended sigmacreatetext round, then exit. For cron, a workflow runner
# or a systemd timer. Windows twin: createtext_round.ps1. Needs bash and timeout (macOS: brew coreutils, gtimeout).
#
# Settings (environment):
#   CREATETEXT_HARNESS    harness command, shell-quoted literals (Python 3 shlex) (quote an argument that holds spaces).
#                         When unset, auto-detects the first available CLI on PATH:
#                         codex, claude, dsh, agy, opencode, grok, agent, pi, gemini.
#   CREATETEXT_PROMPT_VIA arg (default: prompt is the last argument) | stdin (prompt on stdin, e.g. T3).
#   CREATETEXT_WAIT_RC    an exit code the harness uses for "waiting for input" (T3: 2). Default: none.
#   CREATETEXT_HOURS      time cap per round in hours (default 4). CREATETEXT_STALE_MIN: stale lock age (default 300).
# Result: the last non-empty stdout line, either the text marker
#   ROUND <id> OK | ROUND <id> PARKED | ROUND <id> NEEDS OWNER <k> open | ROUND <id> BLOCKED
# or one JSON object on that line, e.g. {"round":"r3","status":"NEEDS_OWNER","open":2}.
# Precedence: timeout -> 1; the wait code -> 3; any other non-zero exit -> 1, whatever the output says;
# exit 0 -> the marker: OK or PARKED -> 0, NEEDS OWNER or BLOCKED -> 3, missing or malformed -> 1.
# Exit: 0 OK, PARKED or skipped · 1 failed · 3 needs the owner. One line per run goes to log/rounds.tsv.
set -uo pipefail
dir=${1:?usage: createtext_round.sh <project dir>}
cd "$dir" || exit 1
mkdir -p log
hours=${CREATETEXT_HOURS:-4}
tbin=timeout; command -v timeout >/dev/null 2>&1 || tbin=gtimeout
command -v "$tbin" >/dev/null 2>&1 || { echo "FAILED: no timeout command (macOS: brew install coreutils)"; exit 1; }

# One driver at a time: flock when present, else a lock folder holding the pid and start time.
if command -v flock >/dev/null 2>&1; then
  exec 9>.createtext.lock
  flock -n 9 || { echo "SKIP: round running"; exit 0; }
else
  L=.createtext.lockdir
  if ! mkdir "$L" 2>/dev/null; then
    read -r opid ostart < "$L/owner" 2>/dev/null || { opid=0; ostart=0; }
    age=$(( ($(date +%s) - ${ostart:-0}) / 60 ))
    if kill -0 "${opid:-0}" 2>/dev/null || [ "$age" -lt "${CREATETEXT_STALE_MIN:-300}" ]; then
      echo "SKIP: round running (lock pid $opid, $age min old)"; exit 0
    fi
    echo "stale lock from pid $opid ($age min, not running): cleared" >&2
    rm -rf "$L"; mkdir "$L" || exit 1
  fi
  echo "$$ $(date +%s)" > "$L/owner"
  trap 'rm -rf .createtext.lockdir' EXIT
fi

# DONE stops for good. PARKED and BLOCKED wait until the owner (or an authorized driver) sets Status: RUNNING.
[ -f LOOP.md ] && grep -qE '^Status: (DONE|PARKED|BLOCKED)' LOOP.md && { echo "SKIP: $(grep -m1 '^Status' LOOP.md)"; exit 0; }

run="$(date +%Y%m%d_%H%M%S)_$$"
out="log/round_$run.out"; err="log/round_$run.err"
P="Use sigmacreatetext, mode U, run id $run. Read LOOP.md, BRIEF.md and SOURCES.md. If LOOP.md shows an unfinished Step from an earlier run id, finish that round first and reuse any version, log entry or commit it already made. Run exactly one round. Never ask: write [OPEN] in LOOP.md and take the starred default. Write Lock: $run $(date -u +%Y-%m-%dT%H:%M:%SZ) in LOOP.md while you work and Lock: free at the end. Update LOOP.md and version the output. Commit by path only if LOOP.md authorizes commits. Last line exactly one of: ROUND r<n> OK | ROUND r<n> PARKED | ROUND r<n> NEEDS OWNER <k> open | ROUND r<n> BLOCKED."

py=python3; command -v python3 >/dev/null 2>&1 || py=python
if [ -n "${CREATETEXT_HARNESS:-}" ]; then
  h=()
  while IFS= read -r -d '' arg; do h+=("$arg"); done < <(
    "$py" -I -c 'import os, shlex, sys
for arg in shlex.split(os.environ["CREATETEXT_HARNESS"]):
    sys.stdout.buffer.write(os.fsencode(arg) + bytes(1))'
  )
  (( ${#h[@]} )) || { echo "FAILED: CREATETEXT_HARNESS does not parse"; exit 1; }
elif command -v codex >/dev/null 2>&1; then
  h=(codex exec --skip-git-repo-check --sandbox workspace-write)
elif command -v claude >/dev/null 2>&1; then
  h=(claude -p --permission-mode auto --output-format text)
elif command -v dsh >/dev/null 2>&1; then
  h=(dsh --profile headless --permission-mode workspace-write --approval-policy never)
elif command -v agy >/dev/null 2>&1; then
  h=(agy -p)
elif command -v opencode >/dev/null 2>&1; then
  h=(opencode run --auto)
elif command -v grok >/dev/null 2>&1; then
  h=(grok -p --always-approve)
elif command -v agent >/dev/null 2>&1; then
  h=(agent -p --force --trust)
elif command -v pi >/dev/null 2>&1; then
  h=(pi -p)
elif command -v gemini >/dev/null 2>&1; then
  h=(gemini --approval-mode yolo -p)
else
  echo "FAILED: no harness CLI found on PATH; set CREATETEXT_HARNESS" >&2
  exit 1
fi
if [ "${CREATETEXT_PROMPT_VIA:-arg}" = stdin ]; then
  printf '%s\n' "$P" | "$tbin" "${hours}h" "${h[@]}" > "$out" 2> "$err"; rc=$?
else
  "$tbin" "${hours}h" "${h[@]}" "$P" < /dev/null > "$out" 2> "$err"; rc=$?
fi
# Examples: CREATETEXT_HARNESS='codex exec --skip-git-repo-check --sandbox workspace-write'
#           CREATETEXT_HARNESS='claude -p --permission-mode auto --output-format text'
#           CREATETEXT_HARNESS='dsh --profile headless --permission-mode workspace-write --approval-policy never'
#           CREATETEXT_HARNESS='agy -p'   (can exit 0 on a soft deny: then the marker decides)
#           CREATETEXT_HARNESS='opencode run --auto'
#           CREATETEXT_HARNESS='grok -p --always-approve'   (or 'agent -p --force --trust')
#           CREATETEXT_HARNESS='pi -p'
#           CREATETEXT_HARNESS='gemini --approval-mode yolo -p'   (rc 53 = turn limit: halve the round)
#           CREATETEXT_HARNESS="t3 thread send $THREAD - --wait" CREATETEXT_PROMPT_VIA=stdin CREATETEXT_WAIT_RC=2

last=$(grep -v '^[[:space:]]*$' "$out" 2>/dev/null | tail -n 1 | tr -d '\r')
last=${last#"${last%%[![:space:]]*}"}; last=${last%"${last##*[![:space:]]}"}
status=""
if [[ $last =~ ^ROUND\ ([^[:space:]]+)\ (OK|PARKED|NEEDS\ OWNER\ [0-9]+\ open|BLOCKED)$ ]]; then
  status=${BASH_REMATCH[2]%% *}
elif [[ $last == "{"* ]]; then
  status=$(printf '%s' "$last" | "$py" -I -c 'import json, sys
try:
    value = json.load(sys.stdin).get("status")
    if value in ("OK", "PARKED", "NEEDS_OWNER", "BLOCKED"):
        print(value.split("_")[0])
except ValueError:
    pass')
fi
if [ "$rc" -eq 124 ]; then
  result="FAILED timeout after ${hours}h"; code=1
elif [ -n "${CREATETEXT_WAIT_RC:-}" ] && [ "$rc" -eq "$CREATETEXT_WAIT_RC" ]; then
  result="NEEDS OWNER (harness waits for input, rc=$rc)"; code=3
elif [ "$rc" -ne 0 ]; then
  result="FAILED rc=$rc${status:+ (output claimed $status; ignored)}"; code=1
else
  case $status in
    OK|PARKED) result=$last; code=0 ;;
    NEEDS|BLOCKED) result=$last; code=3 ;;
    *) result="FAILED rc=0, no valid result line"; code=1 ;;
  esac
fi
printf '%s\t%s\t%s\t%s\n' "$(date -Iseconds 2>/dev/null || date)" "$run" "$rc" "$result" >> log/rounds.tsv
echo "$result (log: $out, errors: $err)"
exit $code
