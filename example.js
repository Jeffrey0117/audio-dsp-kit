// 說明範例：node example.js
// Web Audio 只存在於瀏覽器（Node 沒有 AudioContext），所以這支不真的建 AudioContext，
// 只印出「API 介面 + 預設清單」，並把瀏覽器接法放在字串裡示範。node 跑不會 throw。
const createAudioDSP = require('./index');
const { EQ_BANDS, EQ_PRESETS } = createAudioDSP;

console.log('audio-dsp-kit — Web Audio EQ / 音效 / 音量增益（零依賴，注入 AudioContext）\n');

console.log('EQ 頻段：', EQ_BANDS.map(b => `${b.label}(${b.frequency}Hz)`).join(' → '));

console.log('\n可用預設（' + Object.keys(EQ_PRESETS).length + ' 組）：');
Object.values(EQ_PRESETS).forEach(p => {
  console.log(`  ${p.id.padEnd(16)} ${p.name.padEnd(16)} gains=[${p.gains.join(', ')}]`);
});

console.log('\nAPI 介面（controller 方法）：');
[
  'setEqualizer(gains[])  setBand(i, dB)  setPreset(id)  setEqualizerEnabled(on)',
  'resetEqualizer()  getEqualizerState()',
  'setStereoWidth(0..2)  setMono(on)  setReverb(0..1)  setReverbParams({roomSize, decay})',
  'getEffectsState()  setGain(x)  getGain()  connect(dest?)  disconnect()  destroy()'
].forEach(l => console.log('  ' + l));

console.log('\n瀏覽器接法（示意）：');
console.log(String.raw`
  const ctx = new AudioContext();
  const video = document.querySelector('video');
  const dsp = createAudioDSP({ audioContext: ctx, source: video }); // 注入 ctx + 來源
  dsp.setPreset('bass_boost');   // 套 EQ 預設
  dsp.setGain(1.8);              // 音量放大到 180%
  dsp.setStereoWidth(1.5);       // 立體聲加寬
  dsp.setReverb(0.3);            // 加一點混響
  dsp.connect(ctx.destination);  // 接到喇叭
`);
