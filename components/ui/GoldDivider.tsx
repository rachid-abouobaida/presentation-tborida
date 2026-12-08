import type { CSSProperties } from "react";
import MoroccanStar from "./MoroccanStar";

type GoldDividerProps = {
  className?: string;
  /** Largeur totale du filet, en px (canevas 1920 × 1080). */
  width?: number;
  /** Délai de l'animation de tracé (ms). */
  delay?: number;
};

/**
 * Filet doré symétrique avec étoile centrale — séparateur décoratif.
 */
export default function GoldDivider({
  className = "",
  width = 520,
  delay = 0,
}: GoldDividerProps) {
  const style = { width, "--tb-delay": `${delay}ms` } as CSSProperties;
  return (
    <div
      className={`tb-draw flex items-center justify-center gap-4 ${className}`}
      style={style}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/70 to-gold" />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <MoroccanStar className="h-7 w-7 text-gold" strokeWidth={4} />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/70 to-gold" />
    </div>
  );
}
