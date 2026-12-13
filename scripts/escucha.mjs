import { writeFile } from "node:fs/promises";
import { partitura } from "../src/web/partitura.js";
// Exportación PCM de la composición antes del filtro y del control de volumen.
let channels, rate;
partitura({
  createBuffer: (count, samples, hz) => {
    rate = hz;
    channels = Array.from({ length: count }, () => new Float32Array(samples));
    return { getChannelData: (i) => channels[i] };
  },
});
const size = channels[0].length * 4,
  wav = Buffer.alloc(44 + size);
wav.write("RIFF", 0);
wav.writeUInt32LE(size + 36, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(rate, 24);
wav.writeUInt32LE(4 * rate, 28);
wav.writeUInt16LE(4, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(size, 40);
channels.forEach((channel, side) =>
  channel.forEach((x, i) =>
    wav.writeInt16LE(Math.round(x * 32767), 44 + 4 * i + side * 2),
  ),
);
await writeFile("docs/calidad/escucha.wav", wav);
