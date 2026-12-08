import HorseModelExperience from "./HorseModelExperience";
import { ContentSlide } from "./shared";

export default function ChevalSlide() {
  return (
    <ContentSlide
      id="cheval"
      eyebrow="II · Les composantes"
      title="Le cheval, partenaire de la Sorba"
      source="Sources : SOREC, « Races de chevaux au Maroc » ; règlement Tbourida 2025."
      notes="En concours officiels, le règlement retient les chevaux Barbe et Arabe-Barbe. Le Barbe est décrit par la SOREC comme polyvalent, énergique et à l’aise sur les terrains difficiles; l’Arabe-Barbe associe robustesse, endurance et docilité. La monture est partenaire de l’effort et porte aussi un harnachement d’apparat. Durée : 1 min 30."
    >
      <div className="h-full pt-3">
        <HorseModelExperience />
      </div>
    </ContentSlide>
  );
}
