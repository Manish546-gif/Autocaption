# Generates the landing-page demo clip used by the live demo section.
#
# The clip is 100% self-produced: the narration is synthesised locally with the
# Windows speech engine and the picture is an animated monochrome gradient
# rendered by ffmpeg. No stock footage, no third-party assets, no fake client
# data. The words in the narration are exactly the words shown by the caption
# demo, so the preview is real speech with real word timings.
#
# Usage (Windows, from the repository root):
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/make-demo-clip.ps1
#
# On other platforms, render the narration with any local TTS to
# `client/public/assets/demo-loop.wav` and run the ffmpeg command that the
# script prints.

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$assets = Join-Path $root "client\public\assets"
$wav = Join-Path $assets "demo-loop.wav"
$mp4 = Join-Path $assets "demo-loop.mp4"

$ffmpeg = Join-Path $root "node_modules\ffmpeg-static\ffmpeg.exe"
if (-not (Test-Path $ffmpeg)) {
  $ffmpeg = (Get-Command ffmpeg -ErrorAction SilentlyContinue).Source
}
if (-not $ffmpeg -or -not (Test-Path $ffmpeg)) {
  throw "ffmpeg not found. Install it or run `npm install` so ffmpeg-static is available."
}

New-Item -ItemType Directory -Force -Path $assets | Out-Null

$narration = "Look, simple and clean, no? Make it feel cinematic. Every corner holds a frame."

if (-not (Test-Path $wav)) {
  Add-Type -AssemblyName System.Speech
  $synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
  $synth.Rate = -1
  $synth.SetOutputToWaveFile($wav)
  $synth.Speak($narration)
  $synth.Dispose()
  Write-Output "Narration written: $wav"
}

# 540x960 (9:16), 30 fps — animated monochrome gradient + vignette.
# The gradient stream is generated long; `-shortest` cuts it to the narration.
$filter = "gradients=s=540x960:r=30:c0=0x0d0d0d:c1=0x3d3d3d:x0=120:y0=120:x1=420:y1=840:type=radial:speed=0.012:d=60,format=yuv420p,vignette=PI/5"

& $ffmpeg -y `
  -f lavfi -i $filter `
  -i $wav `
  -shortest `
  -c:v libx264 -pix_fmt yuv420p -preset medium -crf 24 `
  -c:a aac -b:a 128k `
  -movflags +faststart `
  $mp4

if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed with exit code $LASTEXITCODE" }
Write-Output "Demo clip written: $mp4"
