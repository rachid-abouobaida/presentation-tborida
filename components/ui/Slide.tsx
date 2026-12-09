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
 *
 * - L'arrière-plan commun est appliqué au viewport Reveal pour rester
 *   plein écran derrière toutes les diapositives.
 * - Le contenu est dessiné dans un canevas logique 1920 × 1080 (16:9),
 *   mis à l'échelle automatiquement par Reveal.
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
      <div className={`relative h-full w-full font-serif text-ink ${className}`}>
        {children}
      </div>
      {notes ? <aside className="notes">{notes}</aside> : null}
    </section>
  );
}
