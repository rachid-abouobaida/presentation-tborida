import Image from "next/image";

import horse from "@/public/images/cheval-arabe-barbe-noir.png";
import styles from "./HorseFeatures.module.css";

const leftLabels = [
  {
    number: "01",
    title: "Tête",
    description: "Assez forte, au profil subconvexe à rectiligne.",
  },
  {
    number: "02",
    title: "Encolure",
    description: "Légèrement arquée.",
  },
];

const rightLabels = [
  {
    number: "03",
    title: "Taille",
    description: "En moyenne 1,45 à 1,60 m au garrot.",
  },
  {
    number: "04",
    title: "Silhouette",
    description: "Corps inscrit dans un carré; croupe légèrement oblique.",
  },
  {
    number: "05",
    title: "Membres",
    description: "Fins et solides; petits pieds au talon élevé.",
  },
];

function FeatureTag({
  number,
  title,
  description,
  side,
  index,
}: {
  number: string;
  title: string;
  description: string;
  side: "left" | "right";
  index: number;
}) {
  return (
    <div
      className={`${styles.tag} ${side === "left" ? styles.tagLeft : styles.tagRight}`}
      style={{ animationDelay: `${index * 140}ms` }}
    >
      <span className={styles.number}>{number}</span>
      <div>
        <h2 className={styles.tagTitle}>{title}</h2>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}

export default function HorseFeatures() {
  return (
    <div className={styles.layout}>
      <div className={styles.sideColumn}>
        {leftLabels.map((label, index) => (
          <FeatureTag {...label} index={index} side="left" key={label.number} />
        ))}
      </div>

      <figure className={styles.figure}>
        <div className={styles.horseFrame}>
          <Image
            src={horse}
            alt="Cheval noir illustrant les repères morphologiques du Barbe"
            fill
            priority
            sizes="36vw"
            className={styles.horseImage}
          />
        </div>
        <figcaption className={styles.caption}>
          La robe noire est celle de la photo; le Barbe est souvent décrit avec une robe grise.
        </figcaption>
      </figure>

      <div className={styles.sideColumn}>
        {rightLabels.map((label, index) => (
          <FeatureTag {...label} index={index + 2} side="right" key={label.number} />
        ))}
      </div>

      <p className={styles.breedNote}>
        Arabe-Barbe : croisement entre le Barbe et le Pur-sang Arabe.
      </p>
    </div>
  );
}
