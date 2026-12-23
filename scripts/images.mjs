// Makes the smaller copies of every photo that the site serves to phones and
// laptops. Run `npm run images` after adding or replacing a file in
// public/img, public/work or public/clients, then commit what it writes to public/r.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Keep in step with `deviceSizes` in next.config.ts.
const WIDTHS = [480, 768, 1200, 1920];
const FOLDERS = ["img", "work", "clients"];
const root = path.resolve(import.meta.dirname, "../public");

let written = 0;
for (const folder of FOLDERS) {
  const dir = path.join(root, folder);
  const out = path.join(root, "r", folder);
  await mkdir(out, { recursive: true });
  for (const file of await readdir(dir)) {
    if (!/\.(webp|jpe?g|png)$/i.test(file)) continue;
    const source = path.join(dir, file);
    const changed = (await stat(source)).mtimeMs;
    for (const width of WIDTHS) {
      const target = path.join(out, `${path.parse(file).name}-${width}.webp`);
      const fresh = await stat(target).then((s) => s.mtimeMs > changed, () => false);
      if (fresh) continue;
      // A photo narrower than the target is copied at its own size, never enlarged.
      await sharp(source)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 76 })
        .toFile(target);
      written++;
    }
  }
}
console.log(`${written} image${written === 1 ? "" : "s"} written to public/r`);
