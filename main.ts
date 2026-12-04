// Cerita Pendek Terbaik untuk Animasi AI — "Jam 3.47"
// A complete short story (995 chars) written to be turned into an AI animation.
// Pure Node, no dependencies, no network. Writes /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const STORY = `Di kaki lima Pasar Gede, Pak Tua, 72 tahun, memperbaiki jam di bangku kayunya. Seorang wanita muda menyerahkan jam Seiko 5 yang rusak. "Kakek, ini warisan Ayah. Jarumnya diam di jam 3.47."

Itu jam ayahnya sendiri. Pak Tua membuka tutupnya. Klik. Jarum detik bergerak — mundur.

Di balik tik-tok terdengar bisik: "Nak, jangan lupa beli gula pasir pulang."

Suara ayahnya, terakhir terdengar tiga puluh tahun lalu, saat ia menutup kuburnya. Jarum berputar mundur lebih cepat, dan suara itu berulang: "Nak, hujan turun... bawa payung... jangan lupa makan..."

Air mata jatuh ke dial jam. Tangannya gemetar saat ia menarik crown — klik. Jarum melompat ke depan. Tik. Tik. Tik.

"Sudah, Nak. Beres. Tepat waktunya," katanya sambil menyerahkan jam itu.

Wanita itu pergi. Di meja, koran terbuka di halaman duka. Nama di pojok: Bapak Tua, 72 tahun, meninggal dunia jam 03.47 pagi tadi.

Di pergelangan tangannya, jam Seiko miliknya sendiri — yang tak pernah berjalan tiga puluh tahun — tiba-tiba tik.`;

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });

// Guard: never write a BOM; the gate counts raw UTF-8 characters.
const text = STORY.replace(/^\uFEFF/, "");
const expectedBytes = Buffer.from(text, "utf8");
writeFileSync(out, expectedBytes);

// Guards: byte-identical round-trip — the bytes on disk must equal the
// expected story bytes exactly (no BOM, no trailing newline added, no
// encoding drift). Fails loudly instead of silently shipping a changed story.
const writtenBytes = readFileSync(out);
if (!writtenBytes.equals(expectedBytes)) {
  throw new Error(
    `byte mismatch: wrote ${writtenBytes.length} bytes, expected ${expectedBytes.length}`,
  );
}
if (writtenBytes.length >= 3 && writtenBytes[0] === 0xef && writtenBytes[1] === 0xbb && writtenBytes[2] === 0xbf) {
  throw new Error("output starts with a UTF-8 BOM");
}
const back = writtenBytes.toString("utf8");
if (back !== text) throw new Error("round-trip mismatch");
const chars = [...text].length;
if (chars < 1 || chars > 1000) throw new Error(`char count ${chars} outside 1-1000`);
if (text.trim().length === 0) throw new Error("story is whitespace only");
console.log(`wrote ${out}: ${chars} chars, ${expectedBytes.length} bytes`);
