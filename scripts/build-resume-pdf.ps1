# Generate assets/documents/Said-Abdullah-Resume.pdf (requires Python + fpdf2).
# Does not replace assets/documents/resume.pdf.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..

python -m pip install fpdf2 --quiet
python .\scripts\generate-resume-pdf.py

if (Test-Path .\assets\documents\Said-Abdullah-Resume.pdf) {
  Write-Host "OK: assets\documents\Said-Abdullah-Resume.pdf"
} else {
  Write-Host "Failed. Open assets\documents\resume.html in Edge/Chrome -> Print -> Save as PDF."
}
