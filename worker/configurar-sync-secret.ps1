# Cria uma senha aleatória e grava no Worker e no GitHub como SYNC_SECRET.
# A senha nunca aparece na tela nem fica salva em arquivo.
# Uso: powershell -ExecutionPolicy Bypass -File <caminho>\configurar-sync-secret.ps1
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$bytes = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
$segredo = ([Convert]::ToBase64String($bytes) -replace '[+/=]', '')

$segredo | npx --yes wrangler@4 secret put SYNC_SECRET
gh secret set SYNC_SECRET --repo luisxl15/desanta-bounty --body $segredo

Remove-Variable segredo, bytes
Write-Host "SYNC_SECRET gravado no Worker e no GitHub." -ForegroundColor Green
