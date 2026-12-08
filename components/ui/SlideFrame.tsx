import MoroccanStar from "./MoroccanStar";

/**
 * Double encadrement fin (or + carmin) avec étoiles d'angle.
 * Donne une identité « manuscrit enluminé » à chaque diapositive,
 * sans alourdir le fond clair.
 */
export default function SlideFrame() {
  const corners = [
    "left-[22px] top-[22px]",
    "right-[22px] top-[22px]",
    "left-[22px] bottom-[22px]",
    "right-[22px] bottom-[22px]",
  ];

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute inset-[30px] border border-gold/70" />
      <div className="absolute inset-[38px] border border-carmine/25" />
      {corners.map((position) => (
        <div
          key={position}
          className={`absolute ${position} flex h-6 w-6 items-center justify-center bg-cream`}
        >
          <MoroccanStar className="h-6 w-6 text-gold" filled />
        </div>
      ))}
    </div>
  );
}
