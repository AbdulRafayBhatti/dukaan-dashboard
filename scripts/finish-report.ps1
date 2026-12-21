# Fills in your details and screenshots, then exports A4_<RegNo>.pdf. Needs Microsoft Word.
# Run from the folder that holds A4_report.docx. Close that file in Word first.
param(
  [Parameter(Mandatory)][string]$Name, [Parameter(Mandatory)][string]$RegNo,
  [Parameter(Mandatory)][string]$Section, [Parameter(Mandatory)][string]$Url,
  [Parameter(Mandatory)][string]$Repo, [Parameter(Mandatory)][string]$BeforeShot,
  [Parameter(Mandatory)][string]$LiveShot
)
$ErrorActionPreference = "Stop"
$src = (Resolve-Path ".\A4_report.docx").Path
$pics = @{ "[[BEFORE_SHOT]]" = (Resolve-Path $BeforeShot).Path; "[[LIVE_SHOT]]" = (Resolve-Path $LiveShot).Path }
$pdf = Join-Path (Get-Location) ("A4_" + ($RegNo -replace '[\\/:*?"<>|]', '-') + ".pdf")
$word = New-Object -ComObject Word.Application
try {
  $doc = $word.Documents.Open($src, $false, $true)
  $map = @{ "[[NAME]]"=$Name; "[[REG]]"=$RegNo; "[[SECTION]]"=$Section; "[[URL]]"=$Url; "[[REPO]]"=$Repo }
  foreach ($key in $map.Keys) {
    $range = $doc.Content
    while ($range.Find.Execute($key)) { $range.Text = $map[$key]; $range.Collapse(0) }
  }
  foreach ($key in $pics.Keys) {
    $range = $doc.Content
    if ($range.Find.Execute($key)) {
      $range.Text = ""
      $img = $doc.InlineShapes.AddPicture($pics[$key], $false, $true, $range)
      $img.LockAspectRatio = -1
      if ($img.Width -gt 400) { $img.Width = 400 }
      if ($img.Height -gt 170) { $img.Height = 170 }
    }
  }
  $doc.ExportAsFixedFormat($pdf, 17)
  $pages = $doc.ComputeStatistics(2)
  Write-Host "Saved $pdf ($pages pages including title and references; expect 8 to 10)."
  $doc.Close($false)
} finally { $word.Quit() }
