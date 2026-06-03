$ErrorActionPreference = "Stop"

$root = Resolve-Path "$PSScriptRoot\.."
$node = "D:\Program Files\nodejs\node.js\node.exe"
$output = & $node "$root\stage1_priority_notifications.js" | Out-String
$lines = $output.TrimEnd().Split([Environment]::NewLine)

Add-Type -AssemblyName System.Drawing

$font = New-Object System.Drawing.Font("Consolas", 13)
$padding = 24
$lineHeight = 22
$width = 1580
$height = ($lines.Count * $lineHeight) + ($padding * 2)

$bitmap = New-Object System.Drawing.Bitmap($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.Clear([System.Drawing.Color]::FromArgb(17, 24, 39))
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

$brush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(229, 231, 235))
$titleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(94, 234, 212))

for ($i = 0; $i -lt $lines.Count; $i++) {
  $lineBrush = if ($i -lt 2) { $titleBrush } else { $brush }
  $graphics.DrawString($lines[$i], $font, $lineBrush, $padding, $padding + ($i * $lineHeight))
}

$bitmap.Save("$root\stage1_output.png", [System.Drawing.Imaging.ImageFormat]::Png)
$graphics.Dispose()
$bitmap.Dispose()
$font.Dispose()
$brush.Dispose()
$titleBrush.Dispose()
