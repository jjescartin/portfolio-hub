import { CATEGORY_DOT, CATEGORY_HEX } from "../data/categories";
import type { Category } from "../data/experience";
import { lookup } from "../data/tech";
import { markColor } from "../lib/color";

// Pill background the logo colors are checked against (white)
const PILL_BG = "#ffffff";
const NEUTRAL = "#9ca3af"; // gray-400: dot (and glow) for names the registry doesn't know

// Sizes: "md" for Experience skills (the tech stack showcase, one step larger), "sm" for
// Projects stacks. Every size keeps the mark in a fixed slot, so a logo and a dot take the
// same space. Short desktops keep the smaller Experience size so the panel still fits.
const SIZES = {
  md: {
    pill: "gap-2 px-3.5 py-1.5 text-[15px] md:px-4 md:py-2 md:text-base shorter-desktop:gap-1.5 shorter-desktop:px-3 shorter-desktop:py-1 shorter-desktop:text-sm",
    slot: "size-4 md:size-[18px] shorter-desktop:size-3.5",
  },
  sm: {
    pill: "gap-1.5 px-3 py-1 text-xs md:text-sm shorter-desktop:py-0.5 shorter-desktop:text-xs",
    slot: "size-3 md:size-3.5 shorter-desktop:size-3",
  },
};

// Logo colors adjusted to stay legible on the white pill, computed once per brand color
const colorCache = new Map<string, string>();
const logoColor = (hex: string) => {
  let c = colorCache.get(hex);
  if (!c) colorCache.set(hex, (c = markColor(hex, PILL_BG)));
  return c;
};

type Props = {
  name: string;
  /** Relevant to the visitor's role (Experience): glow + border in the pill's own color */
  highlight?: boolean;
  /** Dot color for pills without a logo; defaults to the tech's registry category */
  category?: Category;
  size?: keyof typeof SIZES;
};

/**
 * A tech stack pill: the brand logo (or a category dot) followed by the name.
 * Static on purpose: no hover or click, since pills lead nowhere. The role highlight is a
 * glow in the pill's own color, plus semibold text so color isn't the only cue.
 */
export default function TechPill({ name, highlight = false, category, size = "md" }: Props) {
  const { icon, category: fallback } = lookup(name);
  const dotCategory = category ?? fallback;
  const s = SIZES[size];

  // The pill's own color: its (legible) logo color, or its dot color
  const own = icon ? logoColor(icon.hex) : dotCategory ? CATEGORY_HEX[dotCategory] : NEUTRAL;

  return (
    <li
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border bg-white ${s.pill} ${
        highlight ? "font-semibold text-gray-900" : "border-gray-300 text-gray-800"
      }`}
      // Glow: soft shadow in the pill's own color (~40% opacity), border in the same color
      style={highlight ? { borderColor: own, boxShadow: `0 0 10px 0 ${own}66` } : undefined}
    >
      {/* Decorative: the text already names the tech */}
      <span aria-hidden="true" className={`flex shrink-0 items-center justify-center ${s.slot}`}>
        {icon ? (
          <svg viewBox="0 0 24 24" className="size-full" fill={own}>
            <path d={icon.path} />
          </svg>
        ) : (
          <span className={`size-2 rounded-full ${dotCategory ? CATEGORY_DOT[dotCategory] : "bg-gray-400"}`} />
        )}
      </span>
      {name}
    </li>
  );
}
