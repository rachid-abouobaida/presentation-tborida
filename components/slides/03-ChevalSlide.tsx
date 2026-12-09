import Image from "next/image";

import arabBarb from "@/public/images/cheval-arabe-barbe-noir.png";
import barb from "@/public/images/cheval-morrocan-barbe.png";
import arabian from "@/public/images/cheval-arabe.png";
import tbourida from "@/public/images/tbourida-mqadem.jpg";
import styles from "./ArabeBarbe.module.css";

const barbQualities = ["Rusticité", "Endurance", "Résistance"];
const arabianQualities = ["Finesse", "Élégance", "Vivacité"];
const morphology = ["Tête fine", "Encolure souple", "Poitrine développée", "Membres solides"];
const aptitudes = ["Robustesse", "Endurance", "Docilité", "Polyvalence"];

function SceneHeader({ step, label }: { step: string; label: string }) {
  return (
    <div className={styles.sceneHeader}>
      <span className={styles.step}>{step}</span>
      <span className={styles.headerRule} />
      <span className={styles.label}>{label}</span>
    </div>
  );
}

function Qualities({ values }: { values: string[] }) {
  return (
    <ul className={styles.qualities}>
      {values.map((value) => <li key={value}>{value}</li>)}
    </ul>
  );
}

function SourceNote() {
  return <p className={styles.sourceNote}>Sources · SOREC, « Races de chevaux au Maroc » · règlement officiel de Tbourida, 2025</p>;
}

function Portrait({
  src,
  alt,
  className,
}: {
  src: typeof barb;
  alt: string;
  className?: string;
}) {
  return <Image src={src} alt={alt} fill sizes="34vw" className={`${styles.portrait} ${className ?? ""}`} />;
}

export default function ChevalSlide() {
  return (
    <>
      <section id="cheval" className={styles.slide} data-background-image="/images/background.jpeg" data-background-color="#FAF8F5" data-background-size="cover" data-background-position="center">
        <div className={styles.grain} aria-hidden="true" />
        <div className={styles.sceneOne}>
          <SceneHeader step="01" label="Le cheval · révélation" />
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={styles.heroHorse}>
            <Image src={arabBarb} alt="Cheval Arabe-Barbe noir, vu de profil" fill priority sizes="58vw" className={styles.cutout} />
          </div>
          <div className={styles.heroTitle}>
            <p className={styles.kicker}>Une silhouette, deux héritages</p>
            <h1>L’Arabe-Barbe</h1>
            <p className={styles.subtitle}>Deux héritages, une race emblématique</p>
          </div>
          <SourceNote />
          <div className={styles.sceneIndex}>ÉLEVAGE ÉQUESTRE · MAROC</div>
        </div>
        <aside className="notes">
          Laisser quelques secondes au public pour observer la silhouette avant de poser la question de ses origines.
        </aside>
      </section>

      <section className={styles.slide} data-background-image="/images/background.jpeg" data-background-color="#FAF8F5" data-background-size="cover" data-background-position="center">
        <div className={styles.grain} aria-hidden="true" />
        <SceneHeader step="02" label="Remonter aux origines" />
        <div className={styles.originQuestion}>
          <span className={styles.questionMark}>?</span>
          <h2>Mais d’où vient<br />ce cheval&nbsp;?</h2>
        </div>
        <div className={styles.originHorse}>
          <Image src={arabBarb} alt="L’Arabe-Barbe, au centre du récit de ses origines" fill sizes="35vw" className={styles.cutout} />
        </div>
        <div className={`${styles.originCard} ${styles.barbCard}`}>
          <div className={styles.cardPhoto}><Portrait src={barb} alt="Cheval Barbe" /></div>
          <div className={styles.cardCopy}>
            <p className={styles.cardOverline}>Héritage 01</p>
            <h3>Le Barbe</h3>
            <Qualities values={barbQualities} />
          </div>
        </div>
        <div className={`${styles.originCard} ${styles.arabCard}`}>
          <div className={styles.cardPhoto}><Portrait src={arabian} alt="Cheval Pur-sang Arabe" /></div>
          <div className={styles.cardCopy}>
            <p className={styles.cardOverline}>Héritage 02</p>
            <h3>Le Pur-sang Arabe</h3>
            <Qualities values={arabianQualities} />
          </div>
        </div>
        <div className={styles.originThread} aria-hidden="true" />
        <SourceNote />
      </section>

      <section className={styles.slide} data-background-image="/images/background.jpeg" data-background-color="#FAF8F5" data-background-size="cover" data-background-position="center">
        <div className={styles.grain} aria-hidden="true" />
        <SceneHeader step="03" label="Le croisement" />
        <div className={`${styles.parent} ${styles.parentLeft}`}>
          <div className={styles.parentPhoto}><Portrait src={barb} alt="Cheval Barbe" /></div>
          <p>Le Barbe</p>
        </div>
        <div className={`${styles.parent} ${styles.parentRight}`}>
          <div className={styles.parentPhoto}><Portrait src={arabian} alt="Pur-sang Arabe" /></div>
          <p>Le Pur-sang Arabe</p>
        </div>
        <div className={`${styles.convergeLine} ${styles.lineLeft}`} aria-hidden="true" />
        <div className={`${styles.convergeLine} ${styles.lineRight}`} aria-hidden="true" />
        <div className={styles.crossCenter}>
          <div className={styles.centerHalo} aria-hidden="true" />
          <div className={styles.centerHorse}>
            <Image src={arabBarb} alt="Cheval Arabe-Barbe issu de ce croisement" fill sizes="28vw" className={styles.cutout} />
          </div>
          <span className={styles.centerName}>L’Arabe-Barbe</span>
        </div>
        <p className={styles.crossStatement}>
          L’Arabe-Barbe est issu du croisement entre le cheval Barbe et le Pur-sang Arabe.
        </p>
        <SourceNote />
      </section>

      <section className={styles.slide} data-background-image="/images/background.jpeg" data-background-color="#FAF8F5" data-background-size="cover" data-background-position="center">
        <div className={styles.grain} aria-hidden="true" />
        <SceneHeader step="04" label="Portrait d’une race" />
        <div className={styles.profileHorse}>
          <Image src={arabBarb} alt="Cheval Arabe-Barbe noir" fill sizes="45vw" className={styles.cutout} />
          <span className={styles.profileRing} aria-hidden="true" />
        </div>
        <div className={styles.profileTitle}>
          <p className={styles.kicker}>L’Arabe-Barbe</p>
          <h2>Force tranquille,<br />allure vive.</h2>
        </div>
        <div className={`${styles.featureGroup} ${styles.morphology}`}>
          <p className={styles.groupLabel}>Morphologie</p>
          <ul>{morphology.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ul>
        </div>
        <div className={`${styles.featureGroup} ${styles.aptitudes}`}>
          <p className={styles.groupLabel}>Aptitudes</p>
          <ul>{aptitudes.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ul>
        </div>
        <p className={styles.profileFootnote}>Une race façonnée par des qualités complémentaires.</p>
        <SourceNote />
      </section>

      <section className={`${styles.slide} ${styles.finalSlide}`} data-background-image="/images/background.jpeg" data-background-color="#FAF8F5" data-background-size="cover" data-background-position="center">
        <div className={styles.tbouridaPanel}>
          <Image src={tbourida} alt="Cavalier et cheval en tenue de Tbourida" fill sizes="44vw" className={styles.tbouridaBg} />
        </div>
        <div className={styles.finalShade} />
        <SceneHeader step="05" label="Le lien avec la Tbourida" />
        <div className={styles.finalHorse}>
          <Image src={arabBarb} alt="L’Arabe-Barbe, partenaire du cavalier" fill sizes="47vw" className={styles.cutout} />
        </div>
        <div className={styles.finalCopy}>
          <p className={styles.kicker}>Au cœur de la Sorba</p>
          <h2>Robustesse, endurance et docilité&nbsp;:<br />des qualités essentielles pour accompagner la Sorba.</h2>
          <span className={styles.finalRule} />
          <p className={styles.finalSignature}>Plus qu’une monture, un partenaire du cavalier.</p>
        </div>
        <p className={styles.finalCredit}>TBOURIDA · PATRIMOINE VIVANT</p>
        <SourceNote />
      </section>
    </>
  );
}
