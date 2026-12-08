import type { ReactNode } from "react";

type SlideProps = {
  /** Identifiant unique (sert aussi d'ancre URL : /#/<id>). */
  id: string;
  children: ReactNode;
  className?: string;
  /** Transition Reveal spécifique à cette diapositive. */
  transition?: "none" | "fade" | "slide" | "convex" | "concave" | "zoom";
  /** Notes orateur (touche « S » pour ouvrir la vue présentateur). */
  notes?: ReactNode;
};

/**
 * Brique de base de toute diapositive.
 * Rend une <section> Reveal contenant un canevas 1920 × 1080 positionné.
 */
export default function Slide({
  id,
  children,
  className = "",
  transition,
  notes,
}: SlideProps) {
  return (
    <section id={id} data-transition={transition}>
      <div
        className={`relative h-full w-full overflow-hidden bg-cream font-serif text-ink ${className}`}
      >
        {children}
      </div>
      {notes ? <aside className="notes">{notes}</aside> : null}
    </section>
  );
}
