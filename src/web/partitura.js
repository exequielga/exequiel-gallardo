// Cuatro compases originales en 4/4 a 72 bpm. La cola de cada voz
// vuelve al inicio del búfer, incluidos los ecos del último compás.
export function partitura(ctx) {
  const rate = 24000,
    beat = 60 / 72;
  const loop = ctx.createBuffer(2, Math.round(rate * beat * 16), rate);
  const l = loop.getChannelData(0),
    r = loop.getChannelData(1);
  function note(start, midi, duration, volume, attack, pan) {
    const f = 2 * Math.PI * 440 * 2 ** ((midi - 69) / 12),
      length = Math.round(duration * beat * rate);
    const offset = Math.round(start * beat * rate);
    for (let j = 0; j < length; j++) {
      const t = j / rate,
        i = (offset + j) % l.length;
      const env = Math.min(1, t / attack) * (1 - j / length) ** 2;
      const v =
        volume *
        env *
        (Math.sin(f * t) +
          0.22 * Math.sin(2.003 * f * t) +
          0.07 * Math.sin(3 * f * t));
      l[i] += v * (1 - pan);
      r[i] += v * (1 + pan);
    }
  }
  const harmony = [
    [38, 57, 60, 65, 69],
    [34, 53, 57, 62, 65],
    [41, 55, 60, 64, 69],
    [36, 55, 58, 62, 67],
  ];
  const motif = [
    [76, 72, 69, 65],
    [69, 72, 74, 77],
    [79, 76, 72, 69],
    [74, 72, 67, 69],
  ];
  harmony.forEach((chord, bar) => {
    chord.forEach((midi, k) =>
      note(4 * bar + 0.06 * k, midi, 6, k ? 0.079 : 0.14, 0.66, (k - 2) * 0.13),
    );
    motif[bar].forEach((midi, k) => {
      const at = 4 * bar + [0.5, 1.25, 2, 3.5][k];
      note(at, midi, 2, 0.066, 0.021, 0.24);
      note(at + 0.75, midi, 2, 0.022, 0.04, -0.37);
    });
  });
  return loop;
}
