import { useId } from "react";
import { cn } from "@/lib/utils";
import type { BottleShape, PublicProduct } from "./types";

const bodyPaths: Record<BottleShape, string> = {
  square:
    "M49 88 H151 Q165 88 165 102 V246 Q165 260 151 260 H49 Q35 260 35 246 V102 Q35 88 49 88 Z",
  tall: "M64 88 H136 Q148 88 148 100 V250 Q148 260 138 260 H62 Q52 260 52 250 V100 Q52 88 64 88 Z",
  round:
    "M74 88 C24 100 8 146 14 184 C20 230 50 260 78 260 H122 C150 260 180 230 186 184 C192 146 176 100 126 88 Z",
};

interface BottleProps {
  product: Pick<PublicProduct, "name" | "placeholder">;
  /** Take the cap off to show the spray nozzle */
  open?: boolean;
  className?: string;
}

/** A drawn perfume bottle that stands in for a product photo. */
export function Bottle({ product, open = false, className }: BottleProps) {
  // Each bottle needs its own ids, or every SVG on the page would share one gradient.
  const id = useId();
  const { shape, light, deep } = product.placeholder;
  const body = bodyPaths[shape];
  const stop = "transition-[stop-color] duration-700";

  return (
    <svg viewBox="0 0 200 280" aria-hidden="true" className={cn("block", className)}>
      <defs>
        <linearGradient id={`${id}-liquid`} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" className={stop} style={{ stopColor: light }} />
          <stop offset="1" className={stop} style={{ stopColor: deep }} />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a5f22" />
          <stop offset="0.3" stopColor="#f6d894" />
          <stop offset="0.55" stopColor="#c48f3c" />
          <stop offset="1" stopColor="#6d4716" />
        </linearGradient>
        <clipPath id={`${id}-fill`}>
          <rect x="0" y="116" width="200" height="164" />
        </clipPath>
        <clipPath id={`${id}-body`}>
          <path d={body} />
        </clipPath>
      </defs>

      {/* Neck, then cap or spray nozzle */}
      <rect x="84" y="72" width="32" height="18" fill={`url(#${id}-metal)`} />
      {open ? (
        <>
          <rect x="87" y="46" width="26" height="28" rx="3" fill={`url(#${id}-metal)`} />
          <circle cx="90" cy="55" r="2" fill="#2a1a08" />
        </>
      ) : (
        <rect x="72" y="20" width="56" height="54" rx="4" fill={`url(#${id}-metal)`} />
      )}

      {/* Glass, with slightly smaller liquid inside it */}
      <path d={body} fill="#fff" fillOpacity="0.1" />
      <g clipPath={`url(#${id}-fill)`}>
        <path
          d={body}
          transform="translate(8 15) scale(0.92)"
          fill={`url(#${id}-liquid)`}
        />
      </g>

      {/* Light catching the glass */}
      <g clipPath={`url(#${id}-body)`}>
        <path d="M60 80 L84 80 L52 270 L28 270 Z" fill="#fff" fillOpacity="0.16" />
        <path d="M150 80 L156 80 L140 270 L134 270 Z" fill="#fff" fillOpacity="0.12" />
      </g>
      <path d={body} fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.5" />

      <text
        x="100"
        y="196"
        textAnchor="middle"
        className="font-heading"
        fontSize="17"
        fill="#fff6e4"
      >
        {product.name}
      </text>
    </svg>
  );
}
