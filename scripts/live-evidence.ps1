# Usage: .\scripts\live-evidence.ps1 -Url https://your-app.vercel.app
param([Parameter(Mandatory)][string]$Url)
$Url = $Url.TrimEnd("/")
$pw = Read-Host "Shop password"
$tmp = New-Item -ItemType Directory -Force "$env:TEMP\dukaan"
$enc = New-Object Text.UTF8Encoding $false
[IO.File]::WriteAllText("$tmp\ok.json", (@{password=$pw} | ConvertTo-Json -Compress), $enc)
[IO.File]::WriteAllText("$tmp\bad.json", '{"password":"guess"}', $enc)
[IO.File]::WriteAllText("$tmp\sale.json", '{"productId":1,"quantity":-500,"recordedBy":"owner"}', $enc)
$json = "Content-Type: application/json"
& {
  "== Response headers"; curl.exe -sI "$Url/login"
  "== Customers without a session (expect 401)"; curl.exe -s -w " HTTP %{http_code}`n" "$Url/api/customers"
  "== Forged middleware header (expect 401)"
  curl.exe -s -w " HTTP %{http_code}`n" -H "x-middleware-subrequest: middleware:middleware:middleware:middleware:middleware" "$Url/api/customers"
  "== Bad sale with a valid session (expect 400)"
  curl.exe -s -o NUL -c "$tmp\jar" -H $json --data-binary "@$tmp\ok.json" "$Url/api/login"
  curl.exe -s -w " HTTP %{http_code}`n" -b "$tmp\jar" -H $json --data-binary "@$tmp\sale.json" "$Url/api/sales"
  "== Repeated wrong passwords (expect 429)"
  1..7 | ForEach-Object { curl.exe -s -o NUL -w "attempt $_ : HTTP %{http_code}`n" -H $json --data-binary "@$tmp\bad.json" "$Url/api/login" }
} | Tee-Object live-evidence.txt
Remove-Item -Recurse -Force $tmp
