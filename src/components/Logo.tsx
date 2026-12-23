// The BLNDZ wordmark: one clipper pass through the letters.
// Source artwork lives in public/brand; this inline copy takes its colour from `currentColor`.

const LETTERS =
  "M205.8 624V400.6H266.4Q290.8 400.6 301.9 412.4Q313 424.3 313 451.6V461.4Q313 477.1 307.3 486.9Q301.7 496.7 290.1 499.7Q305.3 503.5 310.4 517.5Q315.5 531.6 315.5 551.8Q315.5 573.5 311.5 589.7Q307.4 606 296.7 615Q286.1 624 266.4 624ZM249.5 484.7H258.7Q264.9 484.7 266.7 479.9Q268.4 475.1 268.4 468.4V445.9Q268.4 435.1 258.9 435.1H249.5ZM254 584.6Q271.4 584.6 271.4 568.1V540.2Q271.4 530.7 268.5 525.2Q265.6 519.6 257.8 519.6H249.5V584.4Q252.3 584.6 254 584.6ZM336.3 624V400.6H380.9V585.9H426.9V624ZM445.6 624V400.6H491.6L512.1 507.6V400.6H555.3V624H511.6L489.3 512.3V624ZM581.1 624V400.6H642.5Q666.7 400.6 678.8 414Q691 427.3 691 453.1V557.7Q691 589.5 679.9 606.7Q668.8 624 641 624ZM626 584.5H633.8Q646.1 584.5 646.1 572.6V457.3Q646.1 446.1 643.1 442.9Q640.1 439.7 631 439.7H626ZM709.5 624V583.4L760.6 441.7H714.4V400.6H807.7V439.7L755.7 582.9H805.6V624Z";

// Artwork box, and the height where the cut runs through it.
const X = 176;
const Y = 400.6;
const W = 672;
const H = 223.4;
const CUT = 550;
const SHIFT = 10;

export default function Logo({
  className,
  /** Thickness of the red cut line in artwork units. Raise it at small sizes so it stays visible. */
  cutWeight = 4,
  title = "BLNDZ",
}: {
  className?: string;
  cutWeight?: number;
  title?: string;
}) {
  return (
    <svg
      viewBox={`${X} ${Y} ${W} ${H}`}
      className={className}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      {/* Above the cut. Nested viewports do the clipping, so no ids are needed. */}
      <svg x={X} y={Y} width={W} height={CUT - Y} viewBox={`${X} ${Y} ${W} ${CUT - Y}`}>
        <path d={LETTERS} fill="currentColor" />
      </svg>
      {/* Below the cut, nudged sideways. */}
      <svg
        x={X}
        y={CUT}
        width={W}
        height={Y + H - CUT}
        viewBox={`${X - SHIFT} ${CUT} ${W} ${Y + H - CUT}`}
      >
        <path d={LETTERS} fill="currentColor" />
      </svg>
      <rect x={X} y={CUT - cutWeight / 2} width={W} height={cutWeight} className="fill-blood" />
    </svg>
  );
}
