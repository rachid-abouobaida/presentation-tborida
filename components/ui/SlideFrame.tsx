import type { CSSProperties } from "react";
import MoroccanStar from "./MoroccanStar";

type SlideFrameProps = {
  /** Distance (px) entre le bord du conteneur et le filet doré. */
  inset?: number;
};

/**
 * Double encadrement fin (or + carmin) avec étoiles d'angle.
 * Donne une identité « manuscrit enluminé » sans alourdir le fond clair.
 */
export default function SlideFrame({ inset = 30 }: SlideFrameProps) {
  const star = 24;
  const offset = inset - star / 2;
  const corners: CSSProperties[] = [
    { left: offset, top: offset },
    { right: offset, top: offset },
    { left: offset, bottom: offset },
    { right: offset, bottom: offset },
  ];

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute border border-gold/70" style={{ inset }} />
      <div className="absolute border border-carmine/25" style={{ inset: inset + 8 }} />
      {corners.map((position, index) => (
        <div
          key={index}
          className="absolute flex h-6 w-6 items-center justify-center"
          style={position}
        >
          <MoroccanStar className="h-6 w-6 text-gold" filled />
        </div>
      ))}
    </div>
  );
}
