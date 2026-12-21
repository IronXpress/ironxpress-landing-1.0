import {
  IRON_BODY,
  IRON_BODY_TRANSFORM,
  IRON_SOLE,
  IRON_VIEWBOX,
  IRON_WEDGE,
  ORIG_BODY,
  ORIG_DIAL,
  ORIG_GRIP,
  ORIG_HANDLE,
  ORIG_SOLE,
  ORIG_VIEWBOX,
  ORIG_WEDGE,
  WORD_MAIN,
  WORD_VIEWBOX,
  WORD_X,
} from "@/lib/brand";

// Both irons are always rendered; CSS shows the one named by <html data-iron="new|original">.
// Colours go through style so CSS variables (the active palette) apply everywhere.

const cx = (...c: (string | undefined | false)[]) => c.filter(Boolean).join(" ");

type IronProps = {
  className?: string;
  body?: string;
  sole?: string;
  wedge?: string | null;
  title?: string;
  soleClassName?: string;
};

/** New iron: slim, facing right, on its hot sole. */
function NewIronShapes({ body, sole, wedge, soleClassName }: Required<Pick<IronProps, "body" | "sole">> & Pick<IronProps, "wedge" | "soleClassName">) {
  return (
    <>
      <path className={soleClassName} d={IRON_SOLE} style={{ fill: sole }} />
      <g transform={IRON_BODY_TRANSFORM}>
        {wedge ? <path d={IRON_WEDGE} style={{ fill: wedge }} fillOpacity={0.38} /> : null}
        <path d={IRON_BODY} style={{ fill: body }} fillRule="evenodd" />
      </g>
    </>
  );
}

/** Original iron: chunkier, with the round temperature dial. */
function OrigIronShapes({ body, sole, wedge, soleClassName }: Required<Pick<IronProps, "body" | "sole">> & Pick<IronProps, "wedge" | "soleClassName">) {
  return (
    <>
      {wedge ? <path d={ORIG_WEDGE} style={{ fill: wedge }} fillOpacity={0.2} /> : null}
      <path className={soleClassName} d={ORIG_SOLE} style={{ fill: sole }} />
      <path d={ORIG_GRIP} style={{ fill: body }} />
      <path d={ORIG_HANDLE} style={{ fill: body }} fillRule="evenodd" />
      <path d={ORIG_BODY} style={{ fill: body }} fillRule="evenodd" />
      <circle cx={ORIG_DIAL.cx} cy={ORIG_DIAL.cy} r={ORIG_DIAL.r} style={{ fill: sole }} />
    </>
  );
}

/** The IronXpress iron (new or original, following the page's iron setting). */
export function IronMark({
  className,
  body = "#fff",
  sole = "var(--orange)",
  wedge = "#fff",
  title,
  soleClassName,
}: IronProps) {
  const a11y = { role: title ? "img" : undefined, "aria-label": title, "aria-hidden": title ? undefined : true } as const;
  return (
    <>
      <svg className={cx(className, "iron-v iron-new")} viewBox={IRON_VIEWBOX} {...a11y}>
        <NewIronShapes body={body} sole={sole} wedge={wedge} soleClassName={soleClassName} />
      </svg>
      <svg className={cx(className, "iron-v iron-orig")} viewBox={ORIG_VIEWBOX} {...a11y}>
        <OrigIronShapes body={body} sole={sole} wedge={wedge} soleClassName={soleClassName} />
      </svg>
    </>
  );
}

/** Only the new iron or only the original, regardless of the page setting (used by the brand switcher). */
export function IronIcon({ variant, className, body = "currentColor", sole = "var(--orange)" }: { variant: "new" | "original"; className?: string; body?: string; sole?: string }) {
  return variant === "new" ? (
    <svg className={className} viewBox={IRON_VIEWBOX} aria-hidden="true">
      <NewIronShapes body={body} sole={sole} wedge={null} />
    </svg>
  ) : (
    <svg className={className} viewBox={ORIG_VIEWBOX} aria-hidden="true">
      <OrigIronShapes body={body} sole={sole} wedge={null} />
    </svg>
  );
}

/** "IronXpress" with the accent X. */
export function Wordmark({ className, color = "#fff", x = "var(--orange)" }: { className?: string; color?: string; x?: string }) {
  return (
    <svg className={className} viewBox={WORD_VIEWBOX} role="img" aria-label="IronXpress">
      <path d={WORD_MAIN} style={{ fill: color }} />
      <path d={WORD_X} style={{ fill: x }} />
    </svg>
  );
}

function WordInLockup({ color, accent }: { color: string; accent: string }) {
  return (
    <g transform="translate(322 80)">
      <path d={WORD_MAIN} style={{ fill: color }} />
      <path d={WORD_X} style={{ fill: accent }} />
    </g>
  );
}

/** Iron beside the name: the horizontal lockup from the brand kit. */
export function LogoHorizontal({ className, color = "#fff", accent = "var(--orange)" }: { className?: string; color?: string; accent?: string }) {
  return (
    <>
      <svg className={cx(className, "iron-v iron-new")} viewBox="-0.1 16.4 694.7 83.7" role="img" aria-label="IronXpress">
        <g transform="translate(99.972 -6.667) scale(0.8331)">
          <g transform="translate(24 124) scale(0.8766) translate(0 -128.7)">
            <NewIronShapes body={color} sole={accent} wedge={color} />
          </g>
        </g>
        <WordInLockup color={color} accent={accent} />
      </svg>
      <svg className={cx(className, "iron-v iron-orig")} viewBox="2.88 2.88 692.24 97.74" role="img" aria-label="IronXpress">
        <g transform="translate(99.972 -6.667) scale(0.8331)">
          <OrigIronShapes body={color} sole={accent} wedge={color} />
        </g>
        <WordInLockup color={color} accent={accent} />
      </svg>
    </>
  );
}
