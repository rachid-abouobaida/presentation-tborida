import type { Config } from "tailwindcss";

/**
 * Charte graphique — Moussem de Tbourida & Artisanat marocain.
 *
 * Tailwind v4 lit ce fichier via la directive `@config` déclarée dans
 * `app/globals.css`. Toutes les couleurs et polices de la présentation
 * doivent être référencées ici afin de garantir une cohérence stricte.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /** Fond principal des diapositives (crème très doux). */
        cream: "#FAF8F5",
        /** Rouge carmin marocain — accents principaux, titres majeurs. */
        carmine: {
          DEFAULT: "#B81D24",
          dark: "#8E151B",
          light: "#D9474D",
        },
        /** Vert émeraude profond — accents secondaires, badges, sous-titres. */
        emerald: {
          DEFAULT: "#0E5A36",
          dark: "#093F26",
          light: "#1F7A50",
        },
        /** Or / laiton antique — filets décoratifs, séparateurs. */
        gold: {
          DEFAULT: "#C59B27",
          dark: "#9C7A1C",
          light: "#E2C46A",
        },
        /** Texte principal — gris anthracite très foncé. */
        ink: {
          DEFAULT: "#1F1D1A",
          soft: "#4A463F",
        },
      },
      fontFamily: {
        /** Typographie stricte : Times New Roman partout. */
        serif: ['"Times New Roman"', "Times", "serif"],
        sans: ['"Times New Roman"', "Times", "serif"],
      },
      letterSpacing: {
        institutional: "0.22em",
      },
    },
  },
};

export default config;
