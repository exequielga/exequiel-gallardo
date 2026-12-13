let enabled = false,
  audio;
export function tone(freq = 420) {
  if (!enabled) return;
  const osc = audio.createOscillator(),
    gain = audio.createGain(),
    now = audio.currentTime;
  osc.type = "triangle";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.04, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start();
  osc.stop(now + 0.18);
}
const sound = document.getElementById("sound");
sound.onclick = async () => {
  try {
    audio ??= new AudioContext();
    await audio.resume();
    enabled = !enabled;
    sound.setAttribute("aria-pressed", enabled);
    sound.title = enabled ? "Silenciar" : "Activar sonido";
    tone();
  } catch {
    sound.title = "Audio no disponible";
    sound.disabled = true;
  }
};
