# 写真から文字 / Photo to Text

付せんやメモの写真から文字を読み取るアプリです。 Turn a photo of sticky notes or a list into text.

**オフラインAI入り（約100 MB）。手書きは英語が中心です。**
**Includes offline AI (~100 MB). Handwriting reading is English-focused.**

Live: https://gutsmcd-cmd.github.io/photo-to-text/

## 読み方 / Readers
- **活字（ネットなし）/ Printed (offline)** — Tesseract.js 5 with Japanese + English data, served from this site (no CDN).
- **手書き（ネットなし・英語）/ Handwriting (offline, English)** — TrOCR-small handwritten (quantized ONNX, transformers.js). The photo is split into lines and each line is read on your device.
- **Gemini（任意）/ Gemini (optional)** — add your own free Gemini key in ⚙ Settings for Japanese handwriting. The photo is sent to Google only when you choose this reader.

After the first visit everything except Gemini works with no signal. 初回のあとは Gemini 以外すべて電波なしで動きます。

Models: microsoft/trocr-small-handwritten (MIT) via Xenova ONNX; Tesseract traineddata (Apache-2.0).
