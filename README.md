# 写真から文字 / Photo to Text

付せんやメモの写真から文字を読み取るアプリです。 Turn a photo of sticky notes or a list into text.

**オフラインAI：初回のみ 73 MB ダウンロード。手書きは英語が中心です。**
**Offline AI: 73 MB one-time download. Handwriting reading is English-focused.**

Live: https://gutsmcd-cmd.github.io/photo-to-text/

## 読み方 / Readers
- **活字（ネットなし）/ Printed (offline)** — Tesseract.js 5 with Japanese + English data, served from this site (no CDN).
- **手書き（ネットなし・英語）/ Handwriting (offline, English)** — TrOCR-small handwritten (quantized ONNX, transformers.js; with the printed-text OCR data, 73 MB one-time download from this site). The photo is split into lines and each line is read on your device.
- **Gemini（任意）/ Gemini (optional)** — add your own free Gemini key in ⚙ Settings for Japanese handwriting. The photo is sent to Google only when you choose this reader.

After the first visit everything except Gemini works with no signal. 初回のあとは Gemini 以外すべて電波なしで動きます。

Models: microsoft/trocr-small-handwritten (MIT) via Xenova ONNX; Tesseract traineddata (Apache-2.0).

## Offline AI download / オフラインAIのダウンロード

Tap **Download offline AI** once (Wi-Fi recommended). The model files come from this same site, in small parts that are each checked (SHA-256). If the connection drops it retries by itself and continues where it left off, even after closing the app. When the card says **Ready**, the AI works with no internet, in the browser, the installed app (PWA) and the Android app alike.

「オフラインAIをダウンロード」を一度押すだけ（Wi-Fi推奨）。モデルはこのサイトから小分けで届き、1つずつ検査（SHA-256）します。途中で切れても自動で再試行し、アプリを閉じても続きから再開。「準備完了」と出たら、ブラウザ・ホーム画面アプリ・Androidアプリのどれでもネットなしで使えます。
