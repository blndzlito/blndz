// Photos are resized ahead of time by scripts/images.mjs, because a static
// site has no server to resize them on request. This points next/image at the
// copy closest to the size the browser asked for.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const match = /^\/(img|work|clients)\/(.+)\.(?:webp|jpe?g|png)$/i.exec(src);
  if (!match) return src;
  return `/r/${match[1]}/${match[2]}-${width}.webp`;
}
