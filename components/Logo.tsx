import {
  IRON_BODY,
  IRON_BODY_TRANSFORM,
  IRON_SOLE,
  IRON_VIEWBOX,
  IRON_WEDGE,
  WORD_MAIN,
  WORD_VIEWBOX,
  WORD_X,
} from "@/lib/brand";

type IronProps = {
  className?: string;
  body?: string;
  sole?: string;
  wedge?: string | null;
  title?: string;
  soleClassName?: string;
};

/** The new IronXpress iron, facing right, on its hot sole. */
export function IronMark({
  className,
  body = "#fff",
  sole = "var(--orange)",
  wedge = "#fff",
  title,
  soleClassName,
}: IronProps) {
  return (
    <svg
      className={className}
      viewBox={IRON_VIEWBOX}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path className={soleClassName} d={IRON_SOLE} fill={sole} />
      <g transform={IRON_BODY_TRANSFORM}>
        {wedge ? <path d={IRON_WEDGE} fill={wedge} fillOpacity={0.38} /> : null}
        <path d={IRON_BODY} fill={body} fillRule="evenodd" />
      </g>
    </svg>
  );
}

/** "IronXpress" with the accent X. */
export function Wordmark({ className, color = "#fff", x = "var(--orange)" }: { className?: string; color?: string; x?: string }) {
  return (
    <svg className={className} viewBox={WORD_VIEWBOX} role="img" aria-label="IronXpress">
      <path d={WORD_MAIN} fill={color} />
      <path d={WORD_X} fill={x} />
    </svg>
  );
}

/** Iron beside the name: the horizontal lockup from the brand kit. */
export function LogoHorizontal({ className, color = "#fff", accent = "var(--orange)" }: { className?: string; color?: string; accent?: string }) {
  return (
    <svg className={className} viewBox="-0.1 16.4 694.7 83.7" role="img" aria-label="IronXpress">
      <g transform="translate(99.972 -6.667) scale(0.8331)">
        <g transform="translate(24 124) scale(0.8766) translate(0 -128.7)">
          <g transform={IRON_BODY_TRANSFORM}>
            <path d={IRON_WEDGE} fill={color} fillOpacity={0.38} />
            <path d={IRON_BODY} fill={color} fillRule="evenodd" />
          </g>
          <path d={IRON_SOLE} fill={accent} />
        </g>
      </g>
      <g transform="translate(322 80)">
        <path d={WORD_MAIN} fill={color} />
        <path d={WORD_X} fill={accent} />
      </g>
    </svg>
  );
}
