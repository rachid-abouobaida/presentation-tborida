import HorseFeatures from "./HorseFeatures";
import { ContentSlide } from "./shared";

export default function ChevalSlide() {
  return (
    <ContentSlide
      id="cheval"
      eyebrow="II · Les composantes"
      title="Le cheval, partenaire de la Sorba"
      source="Sources : SOREC, « Races de chevaux au Maroc » ; règlement Tbourida 2025."
      notes="Le Barbe est un cheval de taille moyenne, généralement entre 1,45 et 1,60 m au garrot. Faire suivre les étiquettes : tête, encolure, taille, silhouette, membres. Préciser que la robe noire appartient à la photo; la SOREC indique que la robe du Barbe est souvent grise. L’Arabe-Barbe est une race issue du croisement avec le Pur-sang Arabe et a des repères morphologiques distincts. Durée : 1 min 30."
    >
      <div className="h-full pt-3">
        <HorseFeatures />
      </div>
    </ContentSlide>
  );
}
