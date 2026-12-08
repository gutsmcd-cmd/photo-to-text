import { modelCard, CARD_CSS } from './modelui'
import { MODELS_BASE, transformersCache } from './modelstore'
import './style.css'
type Lang = 'ja' | 'en'
const T = {
  ja: { app: '写真から文字', big: '大きい文字', lead: '付せんやメモの写真から、文字を読み取ります。', take: '📷 写真をとる', pick: '🖼 写真をえらぶ',
    cropHint: '指でなぞると、読みたい所だけを切り取れます。', reset: '元にもどす', mode: '読み方：', mAi: 'Gemini（キー・ネット）', mOcr: '活字（ネットなし）', mHand: '手書き（ネットなし・英語）',
    read: '文字を読む', copy: 'コピー', share: '共有', save: '.txt で保存', copied: 'コピーしました', loading: '読んでいます…',
    aiFail: 'AIがうまくいかなかったので、ネットなしの「活字」で読みました（手書きは苦手です）。', done: 'できました。まちがいは直せます。',
    usedAi: '読んだ方法：AI（{p}）。まちがいは直せます。', usedOcr: '読んだ方法：活字（ネットなし）。まちがいは直せます。', usedHand: '読んだ方法：手書きAI（ネットなし・{n}行）。まちがいは直せます。', prep: '手書きAIを準備中…', needDl: '先に上の「オフラインAI」をダウンロードしてください（ネット接続が必要です）。', lineN: '{i}/{n} 行目を読んでいます…', offl: 'オフラインAI（{mb} MB、初回のみダウンロード）。手書きは英語が中心です。日本語の手書きは ⚙ 設定の Gemini キー（任意）で読めます。', noKey: 'AIキーがないので、「活字」で読みました。⚙ 設定でキーを入れると手書きも読めます。',
    set: '⚙ 設定', setT: 'AIキーの設定', prov: 'AIサービス：', keyL: 'キー（この端末にだけ保存）', saveK: '保存', testK: 'キーを試す', rmK: 'キーを消す',
    saved: '保存しました。', removed: 'キーを消しました。', testing: '確認中…', ok: 'キーは使えます ✅', bad: 'キーが使えません：', none: 'まだキーがありません。',
    howT: '無料の Gemini キーのとり方', close: '閉じる',
    how: '1. aistudio.google.com/apikey を開き、Googleアカウントで入る。\n2. はじめてなら利用規約に同意する（プロジェクトとキーが自動でできることもあります）。\n3. 「Create API key（APIキーを作成）」を押し、プロジェクトをえらぶ。\n4. できたキーをコピーして、ここに貼り「保存」→「キーを試す」。\n支払い設定をしなければ無料枠のままです（回数に上限あり）。無料枠では送った写真がGoogleの改善に使われることがあります。',
    note: 'キーはこの端末の中だけに保存され、AIで読むときだけ写真と一緒にGoogle（またはPollinations）へ送られます。ひみつの写真には「活字」か「手書き」を使ってください（写真は端末から出ません）。' },
  en: { app: 'Photo to Text', big: 'Large text', lead: 'Turn a photo of sticky notes or a list into text.', take: '📷 Take photo', pick: '🖼 Pick photo',
    cropHint: 'Drag a box with your finger to read only part of the photo.', reset: 'Reset', mode: 'Reader:', mAi: 'Gemini (key, online)', mOcr: 'Printed (offline)', mHand: 'Handwriting (offline, English)',
    read: 'Read text', copy: 'Copy', share: 'Share', save: 'Save .txt', copied: 'Copied', loading: 'Reading…',
    aiFail: 'The AI didn’t work, so I read it with the offline “Printed” reader (it is weak on handwriting).', done: 'Done. You can fix any mistakes.',
    usedAi: 'Read with: AI ({p}). You can fix any mistakes.', usedOcr: 'Read with: Printed (offline). You can fix any mistakes.', usedHand: 'Read with: Handwriting AI (offline, {n} lines). You can fix any mistakes.', prep: 'Getting the handwriting AI ready…', needDl: 'Download the offline AI above first (needs internet once).', lineN: 'Reading line {i} of {n}…', offl: 'Offline AI ({mb} MB, one-time download). Handwriting reading is English-focused. For Japanese handwriting, add an optional Gemini key in ⚙ Settings.', noKey: 'No AI key yet, so I used the “Printed” reader. Add a key in ⚙ Settings to read handwriting.',
    set: '⚙ Settings', setT: 'AI key settings', prov: 'AI service:', keyL: 'Key (saved only on this device)', saveK: 'Save', testK: 'Test key', rmK: 'Remove key',
    saved: 'Saved.', removed: 'Key removed.', testing: 'Checking…', ok: 'The key works ✅', bad: 'The key didn’t work: ', none: 'No key saved yet.',
    howT: 'How to get a free Gemini key', close: 'Close',
    how: '1. Open aistudio.google.com/apikey and sign in with a Google account.\n2. If it is your first time, accept the terms (a project and key may be made for you).\n3. Tap “Create API key” and choose a project.\n4. Copy the key, paste it here, tap Save, then Test key.\nIf you never set up billing it stays on the free tier (with daily limits). On the free tier Google may use what you send to improve its products.',
    note: 'Your key stays only on this device and is sent, with the photo, only to Google (or Pollinations) when you use the AI reader. Use “Printed” or “Handwriting” for private photos (they never leave your device).' },
}
const $ = <E extends HTMLElement>(id: string) => document.getElementById(id) as E
let lang: Lang = (localStorage.getItem('p2t-lang') as Lang) || 'en'
document.head.append(Object.assign(document.createElement('style'), { textContent: CARD_CSS }))
const card = modelCard(() => lang)
document.getElementById('aicard')!.append(card.el)
const t = (k: keyof typeof T.ja) => T[lang][k]
function applyLang() {
  document.documentElement.lang = lang
  document.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => (el.textContent = t(el.dataset.t as keyof typeof T.ja).replace('{mb}', __OFFLINE_MB__)))
  $('lang').textContent = lang === 'ja' ? 'English' : '日本語'; document.title = t('app')
}
$('lang').onclick = () => { lang = lang === 'ja' ? 'en' : 'ja'; localStorage.setItem('p2t-lang', lang); applyLang(); card.refresh() }
const big = $('big')
if (localStorage.getItem('p2t-big') === '1') { document.documentElement.classList.add('big'); big.setAttribute('aria-pressed', 'true') }
big.onclick = () => { const on = document.documentElement.classList.toggle('big'); big.setAttribute('aria-pressed', String(on)); localStorage.setItem('p2t-big', on ? '1' : '0') }
applyLang()

let mode = localStorage.getItem('p2t-mode') || 'ocr'
const setMode = () => document.querySelectorAll<HTMLElement>('.m').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === mode)))
document.querySelectorAll<HTMLElement>('.m').forEach((b) => (b.onclick = () => { mode = b.dataset.m!; localStorage.setItem('p2t-mode', mode); setMode() }))
setMode()

// ---- image, rotate, crop ----
const cv = $<HTMLCanvasElement>('cv'), box = $('box')
let img: HTMLImageElement | null = null, rot = 0
let crop: { x: number; y: number; w: number; h: number } | null = null
function draw() {
  if (!img) return
  const max = 1600, s = Math.min(1, max / Math.max(img.width, img.height))
  const w = img.width * s, h = img.height * s, side = rot % 180 !== 0
  cv.width = side ? h : w; cv.height = side ? w : h
  const c = cv.getContext('2d')!
  c.save(); c.translate(cv.width / 2, cv.height / 2); c.rotate((rot * Math.PI) / 180); c.drawImage(img, -w / 2, -h / 2, w, h); c.restore()
  crop = null; box.hidden = true
}
function load(f?: File) {
  if (!f) return
  const i = new Image(); i.onload = () => { img = i; rot = 0; draw(); $('edit').hidden = false; $('status').textContent = '' }
  i.src = URL.createObjectURL(f)
}
$<HTMLInputElement>('cam').onchange = (e) => load((e.target as HTMLInputElement).files?.[0])
$<HTMLInputElement>('pick').onchange = (e) => load((e.target as HTMLInputElement).files?.[0])
$('rotL').onclick = () => { rot = (rot + 270) % 360; draw() }
$('rotR').onclick = () => { rot = (rot + 90) % 360; draw() }
$('reset').onclick = () => { rot = 0; draw() }
let start: { x: number; y: number } | null = null
const pos = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return { x: Math.max(0, Math.min(r.width, e.clientX - r.left)), y: Math.max(0, Math.min(r.height, e.clientY - r.top)), r } }
cv.onpointerdown = (e) => { start = pos(e); cv.setPointerCapture(e.pointerId) }
cv.onpointermove = (e) => {
  if (!start) return
  const p = pos(e), x = Math.min(start.x, p.x), y = Math.min(start.y, p.y), w = Math.abs(p.x - start.x), h = Math.abs(p.y - start.y)
  if (w < 10 || h < 10) return
  Object.assign(box.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); box.hidden = false
  const k = cv.width / p.r.width; crop = { x: x * k, y: y * k, w: w * k, h: h * k }
}
cv.onpointerup = () => (start = null)
function output(): HTMLCanvasElement {
  if (!crop) return cv
  const o = document.createElement('canvas'); o.width = crop.w; o.height = crop.h
  o.getContext('2d')!.drawImage(cv, crop.x, crop.y, crop.w, crop.h, 0, 0, crop.w, crop.h); return o
}

// ---- readers ----
type Prov = 'gemini' | 'pollinations'
const PROMPT = 'Transcribe all the text in this image exactly as written. It may be handwritten or printed, in Japanese or English (or both), e.g. sticky notes or a list. Keep the original line breaks and reading order; put a blank line between separate notes. Do not translate, correct, summarise or add anything. Output only the transcribed text.'
const GEM = 'gemini-3.8-flash', GEM_OLD = 'gemini-2.5-flash', POL = 'google/gemini-3.8-flash'
const G = 'https://generativelanguage.googleapis.com/v1beta'
const getProv = () => (localStorage.getItem('p2t-prov') as Prov) || 'gemini'
const getKey = () => localStorage.getItem('p2t-key-' + getProv()) || ''
async function err(r: Response) { let m = ''; try { const j = await r.json(); m = j?.error?.message || j?.message || '' } catch {} ; return new Error(`${r.status} ${m}`.trim()) }
async function gemini(key: string, b64: string): Promise<string> {
  const h = { 'Content-Type': 'application/json', 'x-goog-api-key': key }
  // Interactions API (current docs, Oct 2026)
  let r = await fetch(`${G}/interactions`, { method: 'POST', headers: h, body: JSON.stringify({ model: GEM,
    input: [{ type: 'text', text: PROMPT }, { type: 'image', data: b64, mime_type: 'image/jpeg' }] }) })
  if (r.ok) { const j = await r.json(); const s = j.output_text || (j.steps || []).filter((x: any) => x.type === 'model_output').flatMap((x: any) => x.content || []).filter((c: any) => c.type === 'text').map((c: any) => c.text).join('')
    if (s) return s }
  else if (r.status === 400 || r.status === 401 || r.status === 403 || r.status === 429) throw await err(r)
  // fallback: classic generateContent
  for (const m of [GEM, GEM_OLD]) {
    r = await fetch(`${G}/models/${m}:generateContent`, { method: 'POST', headers: h, body: JSON.stringify({
      contents: [{ parts: [{ text: PROMPT }, { inline_data: { mime_type: 'image/jpeg', data: b64 } }] }] }) })
    if (r.ok) { const j = await r.json(); const s = (j?.candidates?.[0]?.content?.parts || []).map((p: any) => p.text || '').join(''); if (s) return s }
    else if (r.status !== 404) throw await err(r)
  }
  throw new Error('empty')
}
async function pollinations(key: string, b64: string): Promise<string> {
  const r = await fetch('https://gen.pollinations.ai/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
    body: JSON.stringify({ model: POL, messages: [{ role: 'user', content: [{ type: 'text', text: PROMPT }, { type: 'image_url', image_url: { url: 'data:image/jpeg;base64,' + b64 } }] }] }) })
  if (!r.ok) throw await err(r)
  const s = (await r.json())?.choices?.[0]?.message?.content
  if (!s || typeof s !== 'string') throw new Error('empty'); return s
}
async function readAi(c: HTMLCanvasElement): Promise<string> {
  const b64 = c.toDataURL('image/jpeg', 0.85).split(',')[1], key = getKey()
  return (getProv() === 'gemini' ? await gemini(key, b64) : await pollinations(key, b64)).trim()
}
async function testKey(p: Prov, key: string) {
  const r = p === 'gemini' ? await fetch(`${G}/models/${GEM}`, { headers: { 'x-goog-api-key': key } })
    : await fetch('https://gen.pollinations.ai/account/balance', { headers: { Authorization: 'Bearer ' + key } })
  if (!r.ok) throw await err(r)
}
// ---- settings ----
const dlg = $<HTMLDialogElement>('settings'), sel = $<HTMLSelectElement>('prov'), kin = $<HTMLInputElement>('key'), kst = $('kst')
const fill = () => { sel.value = getProv(); kin.value = getKey(); kst.textContent = getKey() ? '' : t('none') }
$('openSet').onclick = () => { fill(); dlg.showModal() }
$('closeSet').onclick = () => dlg.close()
sel.onchange = () => { localStorage.setItem('p2t-prov', sel.value); fill() }
$('saveK').onclick = () => { const k = kin.value.trim(); if (k) { localStorage.setItem('p2t-key-' + sel.value, k); kst.textContent = t('saved'); mode = 'ai'; localStorage.setItem('p2t-mode', mode); setMode() } }
$('rmK').onclick = () => { localStorage.removeItem('p2t-key-' + sel.value); kin.value = ''; kst.textContent = t('removed') }
$('testK').onclick = async () => { const k = kin.value.trim(); if (!k) { kst.textContent = t('none'); return }
  kst.textContent = t('testing'); try { await testKey(sel.value as Prov, k); kst.textContent = t('ok') } catch (e) { kst.textContent = t('bad') + (e as Error).message } }
async function readOcr(c: HTMLCanvasElement): Promise<string> {
  const { createWorker } = await import('tesseract.js')
  if (!(await card.ready()) && !navigator.onLine) throw new Error(t('needDl'))
  const base = new URL('./tess/', location.href).href
  const w = await createWorker(['jpn', 'eng'], 1, { workerPath: base + 'worker.min.js', corePath: base + 'core/', langPath: MODELS_BASE + 'tess', gzip: location.hostname !== 'appassets.androidplatform.net', cacheMethod: 'none', workerBlobURL: false, logger: (m: { status: string; progress: number }) => { $('status').textContent = `${t('loading')} ${Math.round(m.progress * 100)}%` } })
  const { data } = await w.recognize(c); await w.terminate()
  return data.text.split('\n').map((l) => l.replace(/(?<=[\u3000-\u9fff\uff00-\uffef])\s+(?=[\u3000-\u9fff\uff00-\uffef])/g, '').trimEnd()).join('\n').trim()
}
// ---- offline handwriting: line detection + TrOCR-small ----
function findLines(c: HTMLCanvasElement): HTMLCanvasElement[] {
  const W = c.width, H = c.height, d = c.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, W, H).data
  const g = new Uint8Array(W * H); let sum = 0
  for (let i = 0; i < W * H; i++) { const v = (d[i * 4] * 299 + d[i * 4 + 1] * 587 + d[i * 4 + 2] * 114) / 1000; g[i] = v; sum += v }
  const thr = sum / (W * H) - 50
  const ink = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) ink[i] = g[i] < thr ? 1 : 0
  const rows = new Array(H).fill(0); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) rows[y] += ink[y * W + x]
  const minInk = Math.max(2, W * 0.004); const runs: [number, number][] = []; let s = -1
  for (let y = 0; y <= H; y++) { const on = y < H && rows[y] >= minInk; if (on && s < 0) s = y; if (!on && s >= 0) { runs.push([s, y]); s = -1 } }
  const merged: [number, number][] = []
  for (const r of runs) { const l = merged[merged.length - 1]; if (l && r[0] - l[1] < Math.max(4, (l[1] - l[0]) * 0.35)) l[1] = r[1]; else merged.push([...r]) }
  const tall = merged.filter((r) => r[1] - r[0] >= Math.max(6, H * 0.012))
  if (!tall.length) return [c]
  return tall.map(([a, b]) => {
    let x0 = W, x1 = 0; for (let y = a; y < b; y++) for (let x = 0; x < W; x++) if (ink[y * W + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x }
    const pad = Math.round((b - a) * 0.25), X = Math.max(0, x0 - pad), Y = Math.max(0, a - pad), w = Math.min(W, x1 + pad) - X, h = Math.min(H, b + pad) - Y
    const o = document.createElement('canvas'); o.width = w; o.height = h; const oc = o.getContext('2d')!
    const im = oc.createImageData(w, h) // grey, stretched so paper becomes white and ink dark
    let lo = 255, hi = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = g[(Y + y) * W + X + x]; if (v < lo) lo = v; if (v > hi) hi = v }
    const k = 255 / Math.max(1, hi - lo)
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = Math.min(255, Math.max(0, (g[(Y + y) * W + X + x] - lo) * k * 1.15)), i = (y * w + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255 }
    oc.putImageData(im, 0, 0); return o
  })
}
let hw: any = null
async function readHand(c: HTMLCanvasElement): Promise<{ text: string; n: number }> {
  const st = $('status')
  if (!hw) {
    if (!(await card.ready())) await card.get()
    st.textContent = t('prep')
    const tr = await import('@huggingface/transformers')
    tr.env.allowRemoteModels = false; tr.env.allowLocalModels = true; tr.env.localModelPath = MODELS_BASE
    tr.env.useBrowserCache = false; tr.env.useCustomCache = true; tr.env.customCache = transformersCache() as never
    ;(tr.env.backends.onnx as any).wasm.wasmPaths = new URL('./ort/', location.href).href
    hw = await tr.pipeline('image-to-text', 'Xenova/trocr-small-handwritten', { dtype: 'q8', device: 'wasm',
      progress_callback: (p: any) => { if (p.status === 'progress') st.textContent = `${t('prep')} ${Math.round(p.progress)}%` } })
  }
  const lines = findLines(c), out: string[] = []
  for (let i = 0; i < lines.length; i++) {
    st.textContent = t('lineN').replace('{i}', String(i + 1)).replace('{n}', String(lines.length))
    const r = await hw(lines[i].toDataURL('image/png'), { max_new_tokens: 48, no_repeat_ngram_size: 3, num_beams: 1 })
    out.push((r?.[0]?.generated_text || '').trim())
  }
  return { text: out.filter(Boolean).join('\n'), n: lines.length }
}
;(window as any).__p2t = { findLines, readHand, readOcr }
$('read').onclick = async () => {
  const c = output(), st = $('status'), btn = $<HTMLButtonElement>('read')
  btn.disabled = true; st.textContent = t('loading')
  let text = '', note = t('usedOcr')
  try {
    if (mode === 'ai' && getKey()) { try { text = await readAi(c); note = t('usedAi').replace('{p}', getProv() === 'gemini' ? 'Google Gemini' : 'Pollinations') }
      catch (e) { text = await readOcr(c); note = t('aiFail') + ' (' + (e as Error).message + ')' } }
    else if (mode === 'hand') { const r = await readHand(c); text = r.text; note = t('usedHand').replace('{n}', String(r.n)) }
    else { text = await readOcr(c); if (mode === 'ai') note = t('noKey') }
  } catch (e) { note = String(e) }
  st.textContent = note; btn.disabled = false
  $<HTMLTextAreaElement>('txt').value = text; $('out').hidden = false; $('out').scrollIntoView({ behavior: 'smooth' })
}
const val = () => $<HTMLTextAreaElement>('txt').value
$('copy').onclick = async () => { await navigator.clipboard.writeText(val()); $('status').textContent = t('copied') }
$('share').onclick = () => { if (navigator.share) navigator.share({ text: val() }).catch(() => {}); else navigator.clipboard.writeText(val()) }
$('save').onclick = () => {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([val()], { type: 'text/plain' }))
  a.download = `memo-${new Date().toISOString().slice(0, 10)}.txt`; a.click()
}
