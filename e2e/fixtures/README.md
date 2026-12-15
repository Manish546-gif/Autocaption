# E2E fixtures

## `speech-sample.mp4`

A 6.6-second, 640×360, 25 fps H.264/AAC clip with a dark background and a
spoken sentence: *"Hello and welcome to Subscript. This is a test recording
for caption transcription."*

It exists so the Playwright happy path can exercise the **real** upload →
transcription → editor → export flow:

- With `STT_PROVIDER=assemblyai` (and a key) the worker extracts the audio and
  AssemblyAI returns real word-level timings.
- With `STT_PROVIDER=mock` (development default without a key) the worker
  returns its deterministic transcript and ignores the audio.

Because of that, the test never asserts a specific transcript word — it selects
the first caption clip positionally.

### Provenance and licence

The narration was synthesised locally with the Windows speech engine
(`System.Speech`, see `make-speech.ps1`) and muxed with `ffmpeg-static` into
the MP4. No third-party recording, stock footage or music is used, and the
clip contains no personal data.

Regenerate on Windows:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File e2e/fixtures/make-speech.ps1
```

`make-speech.ps1` writes `speech-sample.wav`; mux it with:

```powershell
ffmpeg -y -f lavfi -i "color=c=0x141414:s=640x360:r=25" -i speech-sample.wav `
  -shortest -c:v libx264 -pix_fmt yuv420p -preset veryfast -crf 28 `
  -c:a aac -b:a 96k -movflags +faststart speech-sample.mp4
```

`speech-sample.wav` is kept in the repository so the MP4 can be rebuilt on any
platform with ffmpeg alone.
