import type { ComponentType } from "react";

import { planSteps } from "@/lib/presentation";

import TitleSlide from "./00-TitleSlide";
import ProgrammeSlide from "./01-ProgrammeSlide";
import OriginesSlide from "./02-OriginesSlide";
import {
  HorseCharacteristicsSlide,
  HorseCrossSlide,
  HorseRevealSlide,
} from "./03-ChevalSlide";
import ChamikhSlide from "./ChamikhSlide";
import CriteresValeurSlide from "./CriteresValeurSlide";
import RobesChevalSlide from "./RobesChevalSlide";
import DeuxVisagesSorbaSlide from "./DeuxVisagesSorbaSlide";
import {
  EquipementArtisanatSlide,
  EquipementCavalierSlide,
  EquipementChevalSlide,
  EquipementIntroSlide,
} from "./EquipementSlides";
import SorbaSlide from "./04-SorbaSlide";
import MoussemSlide from "./05-MoussemSlide";
import ArtisanatSlide from "./06-ArtisanatSlide";
import PratiqueSlide from "./07-PratiqueSlide";
import VideoSlide from "./08-VideoSlide";
import PreservationSlide from "./09-PreservationSlide";
import ConclusionSlide from "./10-ConclusionSlide";
import BibliographieSlide from "./11-BibliographieSlide";
import {
  WebographieInstitutions,
  WebographieUNESCO,
} from "./12-WebographieSlides";
import {
  ActeursSorbaDividerSlide,
  CavalierDividerSlide,
  createSectionDividerSlide,
} from "./SectionDividerSlide";

const [stepOrigines, stepActeurs, stepPratique, stepPreservation] = planSteps;

const OriginesDividerSlide = createSectionDividerSlide(stepOrigines);
const ActeursDividerSlide = createSectionDividerSlide(stepActeurs);
const PratiqueDividerSlide = createSectionDividerSlide(stepPratique);
const PreservationDividerSlide = createSectionDividerSlide(stepPreservation);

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
  { id: "plan", title: "Plan", Component: ProgrammeSlide },
  {
    id: stepOrigines.id,
    title: `${stepOrigines.roman} · ${stepOrigines.title}`,
    Component: OriginesDividerSlide,
  },
  { id: "origines", title: "Origines historiques", Component: OriginesSlide },
  {
    id: stepActeurs.id,
    title: `${stepActeurs.roman} · ${stepActeurs.title}`,
    Component: ActeursDividerSlide,
  },
  { id: "cheval", title: "L’Arabe-Barbe · révélation", Component: HorseRevealSlide },
  { id: "cheval-croisement", title: "Le croisement Barbe et Arabe", Component: HorseCrossSlide },
  { id: "cheval-caracteristiques", title: "Les caractéristiques de l’Arabe-Barbe", Component: HorseCharacteristicsSlide },
  { id: "chamikh", title: "Chamikh · Un cheval d’exception", Component: ChamikhSlide },
  { id: "criteres-valeur", title: "Les critères de valeur du cheval", Component: CriteresValeurSlide },
  { id: "cheval-tbourida", title: "Les robes recherchées", Component: RobesChevalSlide },
  { id: "acteur-cavalier", title: "Deuxième acteur · Le cavalier (العلام)", Component: CavalierDividerSlide },
  { id: "deux-visages-sorba", title: "Les trois visages de la Sorba", Component: DeuxVisagesSorbaSlide },
  { id: "composant-equipement", title: "Troisième composante · L’équipement traditionnel (العتاد)", Component: ActeursSorbaDividerSlide },
  { id: "equipement-intro", title: "العتاد التقليدي · Introduction", Component: EquipementIntroSlide },
  { id: "equipement-cheval", title: "عتاد الفرس · L’équipement du cheval", Component: EquipementChevalSlide },
  { id: "equipement-cavalier", title: "عتاد الفارس · L’équipement du cavalier", Component: EquipementCavalierSlide },
  { id: "equipement-artisanat", title: "Le savoir-faire artisanal", Component: EquipementArtisanatSlide },
  { id: "cavaliers", title: "La sorba et les cavaliers", Component: SorbaSlide },
  { id: "moussem", title: "Le moussem", Component: MoussemSlide },
  { id: "artisanat", title: "Objets et savoir-faire", Component: ArtisanatSlide },
  {
    id: stepPratique.id,
    title: `${stepPratique.roman} · ${stepPratique.title}`,
    Component: PratiqueDividerSlide,
  },
  { id: "pratique", title: "La Tbourida en pratique", Component: PratiqueSlide },
  { id: "video", title: "Séquence vidéo", Component: VideoSlide },
  {
    id: stepPreservation.id,
    title: `${stepPreservation.roman} · ${stepPreservation.title}`,
    Component: PreservationDividerSlide,
  },
  { id: "preservation", title: "Préservation et valorisation", Component: PreservationSlide },
  { id: "conclusion", title: "Conclusion", Component: ConclusionSlide },
  { id: "bibliographie", title: "Bibliographie", Component: BibliographieSlide },
  { id: "webographie-unesco", title: "Webographie · Patrimoine", Component: WebographieUNESCO },
  { id: "webographie-institutions", title: "Webographie · Institutions", Component: WebographieInstitutions },
];
