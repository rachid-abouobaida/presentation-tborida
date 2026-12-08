import type { ReactNode } from "react";

import { contentBackground, type SlideBackgroundConfig } from "@/lib/backgrounds";

type SlideProps = {
  /** Identifiant unique (sert aussi d'ancre URL : /#/<id>). */
  id: string;
  children: ReactNode;
  className?: string;
  /** Arrière-plan plein écran (par défaut : background.jpeg). */
  background?: SlideBackgroundConfig;
  /** Transition Reveal spécifique à cette diapositive. */
  transition?: "none" | "fade" | "slide" | "convex" | "concave" | "zoom";
  /** Notes orateur (touche « S » pour ouvrir la vue présentateur). */
  notes?: ReactNode;
};

/**
 * Brique de base de toute diapositive.
 *
 * - L'arrière-plan est confié à Reveal (`data-background-*`) : il occupe
 *   tout l'écran, hors du canevas, sans bandes vides.
 * - Le contenu est dessiné dans un canevas logique 1920 × 1080 (16:9),
 *   mis à l'échelle automatiquement par Reveal.
 */
export default function Slide({
  id,
  children,
  className = "",
  background = contentBackground,
  transition,
  notes,
}: SlideProps) {
  return (
    <section
      id={id}
      data-transition={transition}
      data-background-image={background.image.src}
      data-background-color={background.color}
      data-background-opacity={background.opacity}
      data-background-size={background.size ?? "cover"}
      data-background-position={background.position ?? "center"}
    >
      <div className={`relative h-full w-full font-serif text-ink ${className}`}>
        {children}
      </div>
      {notes ? <aside className="notes">{notes}</aside> : null}
    </section>
  );
}
