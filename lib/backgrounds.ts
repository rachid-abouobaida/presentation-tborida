import type { StaticImageData } from "next/image";

import bgCover from "@/public/images/bg-slide0.jpeg";
import bgContent from "@/public/images/background.png";

/**
 * Arrière-plans plein écran gérés par Reveal.js (`data-background-*`).
 * Ils couvrent toute la fenêtre — y compris hors du canevas 16:9 —
 * ce qui garantit un rendu « full screen » quel que soit le ratio d'écran.
 */
export type SlideBackgroundConfig = {
  image: StaticImageData;
  /** Couleur sous l'image (visible si l'opacité < 1). */
  color?: string;
  /** Opacité de l'image : < 1 = léger voile crème. */
  opacity?: number;
  size?: string;
  position?: string;
};

/** Arrière-plan standard des diapositives de contenu. */
export const contentBackground: SlideBackgroundConfig = {
  image: bgContent,
  color: "#FAF8F5",
  opacity: 1,
};

/** Fond spécial de la page de garde. */
export const coverBackground: SlideBackgroundConfig = {
  image: bgCover,
  color: "#FAF8F5",
  opacity: 1,
};
