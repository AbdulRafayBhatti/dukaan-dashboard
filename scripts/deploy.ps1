# Deploys the fixed version to Vercel. Run from the project folder.
$ErrorActionPreference = "Stop"
function Check { if ($LASTEXITCODE -ne 0) { throw "Command failed (see the message above)." } }
$pw = Read-Host "Choose a shop password (12+ characters, do not reuse one)"
if ($pw.Length -lt 12) { throw "Use at least 12 characters." }
$bytes = New-Object byte[] 48
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
$secret = [Convert]::ToBase64String($bytes)

npm ci; Check
npx --yes vercel@69 login; Check
npx --yes vercel@69 link --yes --project dukaan-dashboard; Check
npx --yes vercel@69 env add SESSION_SECRET production --value $secret --sensitive --force --yes; Check
npx --yes vercel@69 env add ADMIN_PASSWORD production --value $pw --sensitive --force --yes; Check
npx --yes vercel@69 deploy --prod; Check
Write-Host "Copy the production URL shown above."
