import { ContentSlide } from "./shared";

const webSources = [
  [
    {
      organization: "UNESCO · Patrimoine culturel immatériel",
      title: "La tbourida — dossier 01483, inscription 2021",
      url: "https://ich.unesco.org/fr/listes?RL=01483",
    },
    {
      organization: "UNESCO · Comité intergouvernemental",
      title: "Décision 16.COM 8.B.26",
      url: "https://ich.unesco.org/fr/decisions/16.COM/8.B.26",
    },
    {
      organization: "Ministère de la Culture du Maroc / UNESCO",
      title: "Tbourida — fiche d’inventaire (PDF), 2017",
      url: "https://ich.unesco.org/doc/src/42475-FR.pdf",
    },
    {
      organization: "UNESCO · Archives multimédia",
      title: "La Tbourida — film (SNRT, TéléMaroc, SOREC)",
      url: "https://www.youtube.com/watch?v=GPdUgdgIAv4",
    },
    {
      organization: "Musée Fabre de Montpellier",
      title: "Eugène Delacroix, Exercices militaires des Marocains (1832)",
      url: "https://www.museefabre.fr/recherche/musee%3AMUS_BIEN%3A3670",
    },
  ],
  [
    {
      organization: "FRMSE",
      title: "Présentation de la Fédération et de ses missions",
      url: "https://www.frmse.ma/fr/section/presentation",
    },
    {
      organization: "FRMSE",
      title: "Tbourida — présentation et règlements des concours",
      url: "https://www.frmse.ma/fr/section/tbourida",
    },
    {
      organization: "SOREC · Haras nationaux",
      title: "Les races de chevaux au Maroc",
      url: "https://sorec.ma/races-chevaux-maroc/",
    },
    {
      organization: "SOREC · Haras nationaux",
      title: "Procédures administratives — concours Tbourida",
      url: "https://haras.sorec.ma/univers-des-haras-nationaux/procedures-administratives/concours-tbourida",
    },
    {
      organization: "Gwyneth Talley · Hespéris-Tamuda",
      title: "Human-Horse Relationships in Morocco (article PDF)",
      url: "https://www.hesperis-tamuda.com/Downloads/2020/fascicule-4/15.pdf",
    },
  ],
];

function WebographyPage({ page }: { page: 0 | 1 }) {
  return (
    <ContentSlide
      id={page === 0 ? "webographie-unesco" : "webographie-institutions"}
      eyebrow={`Références · ${page + 2}/3`}
      title={page === 0 ? "Webographie · Patrimoine & histoire" : "Webographie · Institutions & recherche"}
      notes="Toutes les sources ont été consultées le 08 décembre 2026. La vidéo de la séquence pratique est diffusée par l’UNESCO; les crédits affichés sur sa page sont SNRT, TéléMaroc et SOREC."
    >
      <div className="flex h-full flex-col justify-center gap-3 pt-4">
        {webSources[page].map((source) => (
          <div className="border-l-4 border-emerald bg-white/90 px-5 py-3 shadow-sm" key={source.url}>
            <div className="flex items-baseline gap-4">
              <p className="shrink-0 text-[17px] font-bold text-carmine">{source.organization}</p>
              <p className="text-[19px] font-bold text-ink">{source.title}</p>
            </div>
            <p className="mt-1 break-all text-[17px] leading-tight text-emerald">{source.url}</p>
            <p className="mt-1 text-[16px] text-ink-soft">Consulté le : 08/12/2026</p>
          </div>
        ))}
      </div>
    </ContentSlide>
  );
}

export function WebographieUNESCO() {
  return <WebographyPage page={0} />;
}

export function WebographieInstitutions() {
  return <WebographyPage page={1} />;
}
