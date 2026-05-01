# Push this project to GitHub (run in PowerShell from this folder)
#
# --- Easiest (GitHub CLI; login opens browser once) ---
#   winget install GitHub.cli
#   gh auth login
#   gh repo create anpurna-tour-travels --public --source=. --remote=origin --push
#
# --- Manual repo first ---
# 1) https://github.com/new  → name e.g. anpurna-tour-travels, Public, NO README
# 2) .\push-github.ps1 -GitHubUser "yourusername" -RepoName "anpurna-tour-travels"

param(
  [Parameter(Mandatory = $true, HelpMessage = "Your GitHub username")]
  [string] $GitHubUser,
  [Parameter(Mandatory = $false)]
  [string] $RepoName = "anpurna-tour-travels"
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path .git)) {
  Write-Error "No .git folder here. Open the project folder and run again."
}

$originUrl = "https://github.com/$GitHubUser/$RepoName.git"
Write-Host "Remote: $originUrl" -ForegroundColor Cyan

git remote remove origin 2>$null
git remote add origin $originUrl
git branch -M main

Write-Host "Pushing to GitHub (browser or Git Credential Manager may ask you to sign in)..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
  Write-Host ""
  Write-Host "Success. Live site (after you turn on Pages): https://$GitHubUser.github.io/$RepoName/" -ForegroundColor Green
  Write-Host "Enable: GitHub repo > Settings > Pages > Build: Deploy from branch > main / (root) > Save" -ForegroundColor Green
}
