<p align="center">
  <img src="logo.svg" width="96" height="96" alt="audio-dsp-kit logo">
</p>

# audio-dsp-kit 🎚️

**框架無關的 Web Audio DSP。** 5-band 等化器（22 組預設）+ 音效（立體聲寬度 / 單聲道 / 混響）+ 音量增益，一個檔搞定。
**零依賴**、純 JS、由你「注入」`AudioContext` 與來源節點——本 kit 不自建 AudioContext、不碰任何 store。

> 從 meetube 抽出去耦：拿掉 Vue/Vuex/logger，改成乾淨的 factory。套到任何 `<audio>` / `<video>`。

## 安裝

```bash
npm i github:Jeffrey0117/audio-dsp-kit    # 或直接複製 index.js（零依賴）
```

## 用法（瀏覽器）

```js
const createAudioDSP = require('audio-dsp-kit');

const ctx = new AudioContext();                       // 你自己建 AudioContext
const video = document.querySelector('video');
const source = ctx.createMediaElementSource(video);   // 也可直接把 video 傳進去，kit 會幫你建

const dsp = createAudioDSP({ audioContext: ctx, source }); // 注入 ctx + source
dsp.setPreset('bass_boost');   // 套 EQ 預設
dsp.setGain(1.8);              // 音量放大到 180%（比別人大聲）
dsp.setStereoWidth(1.5);       // 立體聲加寬
dsp.setReverb(0.3);            // 加一點混響
dsp.connect(ctx.destination);  // 接到喇叭

// 想直接丟媒體元素也行（kit 內部 createMediaElementSource）：
// const dsp = createAudioDSP({ audioContext: ctx, source: video });
```

> 注意：同一個 `<video>`/`<audio>` 在同一個 `AudioContext` 只能建立一次 `MediaElementSource`。若你要自己管理 source，就先建好再傳進來。

## API

`createAudioDSP({ audioContext, source, gain?, eqGains?, eqEnabled? })` → controller（`audioContext` 與 `source` 必填）

| 方法 | 說明 |
|---|---|
| `setEqualizer(gains[])` | 一次設 5 個頻段增益（各夾在 ±12 dB）。 |
| `setBand(i, dB)` | 設單一頻段（0–4，夾在 ±24 dB）。 |
| `setPreset(id)` | 套用預設（見下表），回傳 gains 陣列或 `null`。 |
| `setEqualizerEnabled(on)` | 停用時把增益歸零並記住原值，啟用時還原。 |
| `resetEqualizer()` | 全部歸零（Flat）。 |
| `getEqualizerState()` | `{ enabled, bands: number[] }`。 |
| `setStereoWidth(0..2)` | 立體聲寬度（1=正常、0=窄、2=加寬）。 |
| `setMono(on)` | 單聲道模式（L+R 混合）。 |
| `setReverb(0..1)` | 混響量（最大約 50% wet）。 |
| `setReverbParams({roomSize, decay})` | 調延遲時間（房間大小）與回授（衰減）。 |
| `getEffectsState()` | `{ isMono, stereoWidth, reverbAmount }`。 |
| `setGain(x)` / `getGain()` | 音量倍數（1.0=100%）。 |
| `connect(dest?)` | 把輸出接到 destination（預設 `ctx.destination`）。 |
| `disconnect()` | 斷開輸出。 |
| `destroy()` | 斷開所有節點、釋放資源。 |

也可取用底層節點：`dsp.audioContext` / `dsp.source` / `dsp.gainNode` / `dsp.eqFilters` / `dsp.effects`，以及常數 `dsp.bands`、`dsp.presets`。

## EQ 頻段

`Bass 60Hz → Low-Mid 250Hz → Mid 1kHz → High-Mid 4kHz → Treble 16kHz`

## EQ 預設（22 組）

`flat`、`acoustic`、`bass_boost`、`bass_reducer`、`classical`、`dance`、`deep`、`electronic`、`hip_hop`、`jazz`、`latin`、`loudness`、`lounge`、`piano`、`pop`、`rnb`、`rock`、`small_speakers`、`spoken_word`、`treble_boost`、`treble_reducer`、`vocal`

## 設計重點

- **注入式**：`AudioContext` 與 source 都由呼叫端提供，kit 不自建、不碰 store——好測、好接任何框架。
- **零依賴**：純 Web Audio API，沒有第三方套件。
- **一條鏈**：`source → EQ(5) → effects(stereo/mono/reverb) → gain → destination`。
- **狀態封裝**：每個 controller 自帶狀態，`destroy()` 一次清乾淨。

## License

MIT © Jeffrey0117
