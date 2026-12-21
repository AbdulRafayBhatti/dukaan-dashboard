# Runs the OLD, vulnerable version on your own PC only, to screenshot its headers in DevTools.
# It has critical known flaws: never deploy it, and stop it (Ctrl+C) straight after.
$ErrorActionPreference = "Stop"
git worktree add ..\dukaan-before before
Set-Location ..\dukaan-before
npm ci
$env:NEXT_PUBLIC_ADMIN_API_KEY = "demo-admin-key-7f3a91"
$env:ADMIN_PASSWORD = "demo-pass-123"
npm run build
Write-Host "Open http://localhost:3000/login , press F12, Network, reload, click 'login', screenshot Response Headers."
npx next start -H 127.0.0.1 -p 3000
