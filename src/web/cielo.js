// Perfiles de cúmulos, vuelo y reflejos compartidos por las dos páginas.
const wings = [
  [-3, -2, -1, 0],
  [-1, -1, 0, 0],
  [1, 1, 0, 0],
  [3, 2, 1, 0],
  [1, 1, 0, 0],
  [-1, -1, 0, 0],
];
export function birds(c, t, left, right, base, period, color, n = 3) {
  c.save();
  c.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const phase = (t / period + 0.36 + i * 0.036) % 1;
    const x = Math.round(left + phase * (right - left)),
      y = Math.round(base + 5 * Math.sin(phase * 13 + i) + 7 * i);
    const pose = wings[Math.floor(t * (i ? 6 : 7) + i * 2) % 6];
    c.globalAlpha = Math.min(0.84, phase * 12, (1 - phase) * 12);
    for (let j = i ? 1 : 0; j < 4; j++)
      for (const dir of [-1, 1])
        c.fillRect(x + dir * (4 - j), y + pose[j], 1, i ? 1 : 2);
    c.fillRect(x - 1, y, 3, 2);
  }
  c.restore();
}
export function clouds(c, t, left, right, y, tint) {
  c.save();
  c.fillStyle = tint;
  for (let i = 0; i < 4; i++) {
    const w = right - left + 130,
      x = Math.round(left - 115 + (((i * w) / 4 + t * (1.9 + i * 0.35)) % w));
    for (let j = 0; j < 27; j++) {
      const h =
        2 +
        Math.round(
          (Math.sin(j * 0.49 + 3 * i) + 1) * 3 +
            Math.sin((Math.PI * j) / 27) * 6,
        );
      c.globalAlpha = 0.05 + 0.2 * Math.sin((Math.PI * j) / 27);
      c.fillRect(x + j * 4, y + (i % 3) * 11 - h, 4, h);
      c.globalAlpha *= 1.45;
      c.fillRect(x + j * 4, y + (i % 3) * 11 - h, 4, 2);
    }
  }
  c.restore();
}
export function officeSky(c, art, t) {
  const home = art === "inicio";
  if (!home && art !== "mop") return;
  c.save();
  c.beginPath();
  const panes = home
    ? [
        [384, 506],
        [514, 645],
        [678, 720],
        [729, 808],
      ]
    : [
        [420, 480],
        [487, 554],
        [562, 632],
        [638, 713],
      ];
  for (const [left, right] of panes) {
    if (home) c.rect(left, 82, right - left, 57);
    else {
      c.rect(left, 60, right - left, 36);
      c.rect(left, 109, right - left, 18);
    }
  }
  c.clip();
  clouds(c, t, 385, 815, 101, home ? "#ff9b77" : "#fff7db");
  birds(c, t, 366, 812, home ? 108 : 75, 43, home ? "#2b294c" : "#443e4c", 2);
  c.restore();
}
