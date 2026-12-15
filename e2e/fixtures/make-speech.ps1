try {
  Add-Type -AssemblyName System.Speech
  $path = Join-Path $PSScriptRoot "speech-sample.wav"
  $synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
  $synth.Rate = -1
  $synth.SetOutputToWaveFile($path)
  $synth.Speak("Hello and welcome to Subscript. This is a test recording for caption transcription.")
  $synth.Dispose()
  Write-Output "WAV written: $path"
} catch {
  Write-Error ("Speech synthesis failed: " + $_.Exception.Message)
}
