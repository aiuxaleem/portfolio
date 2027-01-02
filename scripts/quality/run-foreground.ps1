# Runs one node script of this repository the way Windows runs a program the user is looking at: held on the
# performance cores, and with it and every program it starts (the shells, the build, the browsers) marked as not to be
# power-throttled.
#
# Why (docs/AUDIT_FINDINGS.md, L-150 and L-151): on a processor with performance and efficiency cores, Windows 11 puts a
# program started from an editor's extension or a background task on the efficiency cores and slows it to save power.
# The tap-timing test of check-mobile.mjs (test 11) then misses its 200 ms by three to five times on any build, the
# published one included, on mains as on battery. To tell this state from a slow page, time one node loop three ways:
# free, with ProcessorAffinity 0x1 (a performance core) and with 0x8000 (an efficiency core). Free as slow as the
# efficiency core is this state.
#
# What it does not do: it changes no test, no budget and no page. The script it runs is the same file with the same
# arguments; only where and how fast Windows lets it run. A run made through it is named as such where its result is
# recorded.
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/quality/run-foreground.ps1 -Out reports/quality/gate.log scripts/quality/run.mjs --quick
#
# -Out    where the script's output goes, from the repository's root (errors beside it, in <Out>.err).
# -Cores  the performance cores as a hexadecimal mask of logical processors. 0xFFF is processors 0 to 11, the six
#         performance cores of the owner's laptop (Core i7-13620H); 12 to 15 are its efficiency cores.
# The rest of the line is handed to node as it is. It ends with node's exit code.
[CmdletBinding(PositionalBinding = $false)] # -Out and -Cores by name only, so the script's path is never read as one of them
param(
  [string]$Out = 'reports/quality/foreground.log',
  [string]$Cores = '0xFFF',
  [Parameter(ValueFromRemainingArguments = $true)][string[]]$NodeArgs
)
if (-not $NodeArgs -or $NodeArgs.Count -eq 0) { Write-Error 'run-foreground: name the node script to run, then its arguments.'; exit 2 }

$sig = @'
using System; using System.Runtime.InteropServices;
public static class ForegroundQos {
  [StructLayout(LayoutKind.Sequential)] public struct STATE { public uint Version; public uint ControlMask; public uint StateMask; }
  [DllImport("kernel32.dll", SetLastError=true)] public static extern IntPtr OpenProcess(uint access, bool inherit, int pid);
  [DllImport("kernel32.dll", SetLastError=true)] public static extern bool SetProcessInformation(IntPtr h, int cls, ref STATE s, int size);
  [DllImport("kernel32.dll")] public static extern bool CloseHandle(IntPtr h);
  // ProcessPowerThrottling (class 4), execution speed in the control mask and not in the state mask: never throttled.
  public static bool Full(int pid) { IntPtr h = OpenProcess(0x1200, false, pid); if (h == IntPtr.Zero) return false; STATE s = new STATE(); s.Version = 1; s.ControlMask = 1; s.StateMask = 0; bool ok = SetProcessInformation(h, 4, ref s, Marshal.SizeOf(typeof(STATE))); CloseHandle(h); return ok; }
}
'@
Add-Type -TypeDefinition $sig

$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
Set-Location $root
$outDir = Split-Path -Parent $Out
if ($outDir -and -not (Test-Path $outDir)) { New-Item -ItemType Directory -Force $outDir | Out-Null }

$mask = [Convert]::ToInt64($Cores, 16)
$every = ([int64]1 -shl [Environment]::ProcessorCount) - 1
$rest = $every -band (-bnot $mask)
$me = Get-Process -Id $PID
$me.ProcessorAffinity = [IntPtr]$mask # a program takes its cores from the one that starts it

# An argument with a space in it (a path under "My Files") is quoted, so node reads it as one.
$line = ($NodeArgs | ForEach-Object { if ($_ -match '[\s"]') { '"' + ($_ -replace '"', '\"') + '"' } else { $_ } }) -join ' '
$started = Get-Date
$p = Start-Process node -ArgumentList $line -NoNewWindow -PassThru -RedirectStandardOutput $Out -RedirectStandardError ($Out + '.err')
$null = $p.Handle # kept, so the exit code can be read once it has ended
[void][ForegroundQos]::Full($p.Id)
if ($rest -ne 0) { $me.ProcessorAffinity = [IntPtr]$rest } # this watcher steps aside, onto the other cores

$marked = @{}; $marked[[int]$p.Id] = 1
while (-not $p.HasExited) {
  $all = Get-CimInstance Win32_Process -Filter "Name='node.exe' OR Name='cmd.exe' OR Name='msedge.exe' OR Name='chrome.exe'" -Property ProcessId, ParentProcessId
  $grew = $true
  while ($grew) {
    $grew = $false
    foreach ($e in $all) {
      if ($marked.ContainsKey([int]$e.ParentProcessId) -and -not $marked.ContainsKey([int]$e.ProcessId)) { [void][ForegroundQos]::Full([int]$e.ProcessId); $marked[[int]$e.ProcessId] = 1; $grew = $true }
    }
  }
  Start-Sleep -Milliseconds 250
}
$p.WaitForExit()
"run-foreground: node $line; started $($started.ToString('yyyy-MM-dd HH:mm:ss')), ended $((Get-Date).ToString('yyyy-MM-dd HH:mm:ss')), exit code $($p.ExitCode); cores $Cores; processes marked: $($marked.Count)"
exit $p.ExitCode
