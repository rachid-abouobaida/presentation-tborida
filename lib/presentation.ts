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

export type PlanStep = {
  /** Identifiant de la diapositive de séparation (ancre URL : /#/<id>). */
  id: string;
  /** Numéro à deux chiffres affiché sur le plan et le séparateur. */
  number: string;
  /** Numéro romain correspondant aux rubriques des diapositives. */
  roman: string;
  /** Titre officiel de l'étape du plan. */
  title: string;
};

/** Les quatre étapes structurant le plan de la présentation. */
export const planSteps: readonly PlanStep[] = [
  {
    id: "etape-1",
    number: "01",
    roman: "I",
    title: "Origines historiques",
  },
  {
    id: "etape-2",
    number: "02",
    roman: "II",
    title: "Acteurs & composantes du patrimoine",
  },
  {
    id: "etape-3",
    number: "03",
    roman: "III",
    title: "La Tbourida en pratique",
  },
  {
    id: "etape-4",
    number: "04",
    roman: "IV",
    title: "Préservation & valorisation",
  },
] as const;
