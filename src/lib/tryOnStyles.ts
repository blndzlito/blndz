/**
 * The cuts offered in the AI try-on.
 *
 * Shared by the page (the style cards) and the Worker (the image prompt), so
 * the two can never drift apart. `image` is the thumbnail on the card (a 4:5
 * picture in public/cuts). `look` is what the image model is told to draw:
 * plain, physical description works best.
 */
export const tryOnStyles = [
  {
    name: "Low Fade",
    image: "/cuts/low-fade.webp",
    look: "a low fade: the sides and back faded down to skin just above the ears and along the neckline, blended smoothly into medium-short textured hair on top",
  },
  {
    name: "Mid Fade",
    image: "/cuts/mid-fade.webp",
    look: "a mid fade: the sides and back faded to skin up to temple height, blended smoothly into short textured hair on top",
  },
  {
    name: "High Skin Fade",
    image: "/cuts/high-skin-fade.webp",
    look: "a high skin fade: the sides and back shaved to bare skin high up to the upper temples, a sharp blend into short hair on top and a crisp line-up along the hairline",
  },
  {
    name: "Taper",
    image: "/cuts/taper.webp",
    look: "a classic taper: hair gradually shorter toward the sideburns and the neckline with natural edges, medium length and neatly styled on top",
  },
  {
    name: "Textured Crop",
    image: "/cuts/textured-crop.webp",
    look: "a textured crop: short, choppy, matte textured hair on top pushed forward into a short blunt fringe, with a mid fade on the sides",
  },
  {
    name: "Buzz Cut",
    image: "/cuts/buzz-cut.webp",
    look: "a buzz cut: hair clipped to one very short even length all over the head, with a sharp line-up along the hairline",
  },
  {
    name: "Curly Top",
    image: "/cuts/curly-top.webp",
    look: "a curly top: defined natural curls left longer on top, with the sides and back faded short",
  },
  {
    name: "Slick Back",
    image: "/cuts/slick-back.webp",
    look: "a slick back: medium-length hair on top combed straight back with a slight shine, the sides tapered short",
  },
] as const;

export type TryOnStyle = (typeof tryOnStyles)[number]["name"];

/** Size of the photo sent to the model. Both sides must stay under 512px. */
export const TRY_ON_UPLOAD = { width: 400, height: 500 } as const;
