// Converte os prints/clipes de capture/out para o formato do site e copia para public/media.
import ffmpegPath from 'ffmpeg-static';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, 'out');
const DEST = join(HERE, '..', 'public', 'media');
rmSync(DEST, { recursive: true, force: true });
mkdirSync(DEST, { recursive: true });

const webp = (src, dst, width, q = 80) =>
  execFileSync(ffmpegPath, ['-y', '-loglevel', 'error', '-i', src, '-vf', `scale=${width}:-1:flags=lanczos`,
    '-c:v', 'libwebp', '-quality', String(q), '-compression_level', '6', dst]);

for (const f of readdirSync(join(OUT, 'shots'))) {
  const name = f.replace('.png', '');
  webp(join(OUT, 'shots', f), join(DEST, `${name}.webp`), name.startsWith('mob-') || name.startsWith('aluno-') ? 640 : 1600);
}
for (const f of readdirSync(join(OUT, 'clips'))) {
  const src = join(OUT, 'clips', f);
  if (f.endsWith('.mp4')) copyFileSync(src, join(DEST, f));
  else webp(src, join(DEST, f.replace('.jpg', '.webp')), 1280, 75);
}
for (const f of readdirSync(DEST)) console.log(f.padEnd(24), Math.round(statSync(join(DEST, f)).size / 1024), 'KB');
