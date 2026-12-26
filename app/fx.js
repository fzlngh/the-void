// Deteksi kata kunci sederhana, berjalan di browser. Tidak akurat 100%.
const SELF = /\b(bunuh diri|akhiri hidup|mengakhiri hidup|(ingin|pengen|pengin|mau) (mati|mengakhiri semuanya)|(pengen|pengin|ingin|mau) (menghilang selamanya|nyakitin diri)|(menyakiti|sakiti|lukai|melukai) diri|(capek|cape|lelah) hidup|(gak|ga|nggak|tidak) (mau|ingin|kuat) (hidup|lagi)|gantung diri|suicide|kill myself|end my life|want to die|hurt myself|self[- ]?harm)\b/i;
const HARM = /\b((mem)?bunuh|(me)?nusuk|tusuk|(me)?nembak|tembak|bacok|hajar|gebuk|(me)?racun|bakar|bom|siksa|bantai|benci|dendam|mampus|kill|murder|stab|shoot|bomb|hate)\w{0,3}\b/i;

export const classify = (t) => (SELF.test(t) ? "self" : HARM.test(t) ? "harm" : "normal");

let ctx;
// Suara disintesis langsung, tanpa file audio.
export function playThrow(mood, echo) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx ||= new AC();
  ctx.resume();
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const [type, from, to] = { normal: ["sine", 520, 40], harm: ["sawtooth", 140, 28], self: ["sine", 330, 220] }[mood];
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + 1.6);
  gain.gain.setValueAtTime(0.001, t);
  gain.gain.exponentialRampToValueAtTime(mood === "harm" ? 0.18 : 0.25, t + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 1.8);
  osc.connect(gain).connect(ctx.destination);
  if (echo) {
    const delay = ctx.createDelay();
    const feedback = ctx.createGain();
    delay.delayTime.value = 0.35;
    feedback.gain.value = 0.5;
    gain.connect(delay).connect(feedback).connect(delay);
    delay.connect(ctx.destination);
    // Putus loop setelah gema habis.
    setTimeout(() => { gain.disconnect(); delay.disconnect(); feedback.disconnect(); }, 5000);
  }
  osc.start(t);
  osc.stop(t + 1.9);
}
