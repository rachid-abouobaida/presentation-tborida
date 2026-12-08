import { ContentSlide } from "./shared";

const entries = [
  {
    type: "Publication scientifique",
    text: "Talley, Gwyneth. « Human-Horse Relationships in Morocco: What Equids Can Tell Us about Society ». Hespéris-Tamuda, 55(4), 2020, p. 319–337.",
  },
  {
    type: "Publication scientifique",
    text: "Talley, Gwyneth. « Tbourida: Performing Traditional Equestrianism as Heritage Tourism in Morocco ». In Equestrian Cultures in Global & Local Contexts, dir. Miriam Adelman et Kirrilly Thompson, Springer, 2017, p. 219–240.",
  },
  {
    type: "Document patrimonial",
    text: "Royaume du Maroc, Ministère de la Culture et de la Communication. Tbourida — fiche d’inventaire du patrimoine culturel immatériel, 2017, idpcm:1C03.",
  },
  {
    type: "Document réglementaire",
    text: "FRMSE et SOREC. Règlement des concours officiels de Tbourida, édition 2025.",
  },
];

export default function BibliographieSlide() {
  return (
    <ContentSlide
      id="bibliographie"
      eyebrow="Références · 1/3"
      title="Bibliographie & documents"
      notes="Diapositive de références à laisser à l’écran pour les questions. Les adresses web et la date de consultation sont sur les deux diapositives suivantes."
    >
      <div className="grid h-full grid-cols-2 content-center gap-6 pt-6">
        {entries.map((entry, index) => (
          <div className="min-h-[240px] bg-white/90 px-7 py-6 shadow-sm" key={entry.text}>
            <p className="text-[18px] font-bold uppercase tracking-[0.14em] text-carmine">{entry.type} · 0{index + 1}</p>
            <p className="mt-4 text-[24px] leading-snug text-ink">{entry.text}</p>
          </div>
        ))}
      </div>
    </ContentSlide>
  );
}
