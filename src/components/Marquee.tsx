/** Endless ticker. The track holds two identical halves and slides one half-width. */
export default function Marquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const half = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <li key={i} className="flex items-center">
          <span className="px-6 font-display text-[clamp(1.5rem,3.2vw,2.75rem)] leading-none md:px-10">
            {item}
          </span>
          <span aria-hidden="true" className="size-2 rotate-45 bg-current opacity-60" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`overflow-hidden py-5 ${className}`}>
      <div className="flex w-max animate-marquee">
        {half(false)}
        {half(true)}
      </div>
    </div>
  );
}
