<#
.SYNOPSIS
Syncs canonical skills from ./skills/ into agent discovery directories:
  - .agents/skills/ (Antigravity & Codex)
  - .claude/skills/ (Claude Code)
  - .kiro/skills/ (Kiro IDE)

By default creates NTFS directory junctions on Windows (no admin required)
or falls back to copies when -Copy is specified.
#>
param(
    [switch]$Copy,
    [switch]$Clean
)

$ErrorActionPreference = 'Stop'
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$CanonicalDir = Join-Path $RepoRoot 'skills'
$Targets = @(
    (Join-Path $RepoRoot '.agents\skills'),
    (Join-Path $RepoRoot '.claude\skills'),
    (Join-Path $RepoRoot '.kiro\skills')
)

if (-not (Test-Path $CanonicalDir)) {
    throw "Canonical skills directory not found: $CanonicalDir"
}

$Skills = Get-ChildItem -Path $CanonicalDir -Directory | Sort-Object Name

foreach ($TargetRoot in $Targets) {
    if ($Clean -and (Test-Path $TargetRoot)) {
        Get-ChildItem -Path $TargetRoot -Force | ForEach-Object {
            if ($_.Attributes -band [IO.FileAttributes]::ReparsePoint) {
                cmd /c rmdir "`"$($_.FullName)`"" | Out-Null
            } else {
                Remove-Item -Path $_.FullName -Recurse -Force
            }
        }
    }
    New-Item -ItemType Directory -Force -Path $TargetRoot | Out-Null

    $FallbackUsed = $false
    foreach ($Skill in $Skills) {
        $Dest = Join-Path $TargetRoot $Skill.Name
        if (Test-Path $Dest) {
            $Item = Get-Item -Path $Dest -Force
            if ($Item.Attributes -band [IO.FileAttributes]::ReparsePoint) {
                cmd /c rmdir "`"$Dest`"" | Out-Null
            } else {
                Remove-Item -Path $Dest -Recurse -Force
            }
        }

        if ($Copy) {
            Copy-Item -Path $Skill.FullName -Destination $Dest -Recurse -Force
        } else {
            $prevPref = $ErrorActionPreference
            $ErrorActionPreference = 'Continue'
            $null = cmd /c mklink /J "`"$Dest`"" "`"$($Skill.FullName)`"" 2>&1
            $mkExit = $LASTEXITCODE
            $ErrorActionPreference = $prevPref
            if ($mkExit -ne 0 -or -not (Test-Path $Dest)) {
                Copy-Item -Path $Skill.FullName -Destination $Dest -Recurse -Force
                $FallbackUsed = $true
            }
        }
    }
    $Mode = if ($Copy -or $FallbackUsed) { 'copy' } else { 'junction' }
    Write-Host "[OK] Synced $($Skills.Count) skills -> $TargetRoot ($Mode)"
}
