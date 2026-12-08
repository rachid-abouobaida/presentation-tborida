/**
 * Métadonnées centrales de l'exposé.
 * Modifiez ce fichier pour mettre à jour le titre ou le cartouche académique
 * sans toucher au code des diapositives.
 */
export const presentationMeta = {
  title: "Le Moussem de Tbourida",
  titleAccent: "Art équestre & artisanat marocain",
  subtitle:
    "Patrimoine culturel immatériel de l'humanité (UNESCO, 2021) : la fantasia, ses rituels et les savoir-faire artisanaux qui la font vivre",
  kicker: "Exposé académique · Culture & Patrimoine du Maroc",
  institution: {
    university: "Université Mohammed V de Rabat",
    school: "École Nationale Supérieure d'Informatique et d'Analyse des Systèmes",
    shortName: "ENSIAS",
  },
  academic: [
    { label: "Étudiant", value: "Rachid ABOUOBAIDA" },
    {
      label: "Filière",
      value: "SDSI",
      detail: "Science des Données et Systèmes Intelligents",
    },
    { label: "Module", value: "Skills in Moroccan Culture and Art" },
    { label: "Encadré par", value: "Professeur I. AZZOUZI" },
    { label: "Année universitaire", value: "2026-2027" },
  ],
} as const;

export type AcademicEntry = {
  label: string;
  value: string;
  detail?: string;
};
