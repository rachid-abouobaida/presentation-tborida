import type { ComponentType } from "react";

import TitleSlide from "./00-TitleSlide";
import ProgrammeSlide from "./01-ProgrammeSlide";

/**
 * Registre ordonné des diapositives.
 *
 * Pour ajouter une diapositive :
 *   1. Créer `components/slides/NN-NomSlide.tsx` (en s'appuyant sur <Slide>,
 *      <SlideFrame>, <GoldDivider>…).
 *   2. L'importer ici et l'ajouter au tableau, à la position souhaitée.
 */
export type SlideDefinition = {
  id: string;
  title: string;
  Component: ComponentType;
};

export const slides: SlideDefinition[] = [
  { id: "garde", title: "Page de garde", Component: TitleSlide },
  { id: "programme", title: "Programme", Component: ProgrammeSlide },
  // { id: "introduction", title: "Introduction", Component: IntroSlide },
];
