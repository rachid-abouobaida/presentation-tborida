import type { CSSProperties } from "react";
import Image from "next/image";

import GoldDivider from "@/components/ui/GoldDivider";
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

const delay = (ms: number) => ({ "--tb-delay": `${ms}ms` }) as CSSProperties;

export function HorseRevealSlide() {
  return (
    <section id="cheval" className={styles.slide}>
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.sceneOne}>
        <SceneHeader step="01" label="Le cheval · premier acteur" />
        <div
          className={styles.heroGlow}
          style={{ left: "44%" }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex h-full w-full items-center justify-evenly px-6">
          <div className="flex w-[780px] shrink-0 flex-col justify-center font-serif">
            <header>
              <p
                className="tb-rise text-[18px] font-bold uppercase tracking-[0.24em] text-emerald"
                style={delay(180)}
              >
                Premier acteur de la Tbourida
              </p>
              <h1
                className="tb-rise mt-2 text-[56px] font-bold leading-[1.06] text-carmine"
                style={delay(320)}
              >
                Le cheval, bien plus qu&apos;une monture
              </h1>
              <GoldDivider className="mt-4" width={320} delay={460} />
              <p
                className="tb-rise mt-5 text-[30px] font-bold leading-snug text-emerald"
                style={delay(600)}
              >
                Peut-on imaginer la Tbourida sans le cheval&nbsp;?
              </p>
            </header>

            <blockquote className="fragment fade-up mt-5 border-l-[5px] border-carmine bg-white/85 px-6 py-4 text-[24px] font-bold leading-snug text-carmine shadow-sm">
              «&nbsp;Le cheval n&apos;est pas simplement au service de la
              Tbourida&nbsp;: il en est l&apos;un des symboles vivants.&nbsp;»
            </blockquote>

            <p className="fragment fade-up mt-5 text-[23px] leading-snug text-ink-soft">
              Mais tous les chevaux ne possèdent pas les qualités nécessaires à
              cette pratique.
            </p>

            <div className="fragment fade-up mt-4 border-l-[5px] border-emerald bg-white/90 px-6 py-5 shadow-sm">
              <p className="text-[27px] font-bold leading-snug text-ink">
                <span className="text-carmine">L&apos;Arabe-Barbe</span>&nbsp;:
                la race de référence de la Tbourida.
              </p>
              <p className="mt-2 text-[22px] leading-snug text-ink-soft">
                Robustesse, endurance, élégance et tempérament&nbsp;: des
                qualités qui expliquent sa place privilégiée dans cet art
                équestre.
              </p>
            </div>

            <p className="fragment fade-up mt-5 flex items-center gap-3 border-t border-gold/60 pt-4 text-[27px] font-bold italic leading-snug text-emerald">
              <span
                className="h-2 w-2 shrink-0 rotate-45 bg-gold"
                aria-hidden="true"
              />
              <span>Mais d&apos;où vient cette race emblématique&nbsp;?</span>
            </p>
          </div>

          <div
            className={`${styles.heroHorse} shrink-0`}
            style={{ position: "relative", top: "auto", right: "auto" }}
          >
            <Image
              src={arabBarb}
              alt="Cheval Arabe-Barbe noir, vu de profil"
              fill
              priority
              sizes="58vw"
              className={styles.cutout}
            />
          </div>
        </div>

        <SourceNote />
        <div className={styles.sceneIndex}>ÉLEVAGE ÉQUESTRE · MAROC</div>
      </div>
      <aside className="notes">
        <p>
          <strong>Entrée :</strong> Afficher le titre et poser la question
          d&apos;accroche : « Peut-on imaginer la Tbourida sans le cheval ? »
        </p>
        <p>
          <strong>Clic 1 :</strong> Révéler la phrase centrale sur le cheval
          comme symbole vivant de la Tbourida.
        </p>
        <p>
          <strong>Clic 2 :</strong> Introduire la transition sur l&apos;exigence
          du choix de la race.
        </p>
        <p>
          <strong>Clic 3 :</strong> Mettre en valeur l&apos;Arabe-Barbe et ses
          qualités (robustesse, endurance, élégance, tempérament).
        </p>
        <p>
          <strong>Clic 4 :</strong> Poser la question d&apos;ouverture : « Mais
          d&apos;où vient cette race emblématique ? » pour enchaîner sur le
          slide suivant.
        </p>
      </aside>
    </section>
  );
}

export function HorseOriginsSlide() {
  return (
      <section id="cheval-origines" className={styles.slide}>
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
  );
}

const barbStrengths = [
  "Robustesse et rusticité.",
  "Endurance et résistance.",
  "Adaptation aux conditions difficiles.",
];

const barbLimits = [
  "Moins de finesse morphologique que le Pur-Sang Arabe.",
  "Moins orienté vers la légèreté et l’élégance recherchées chez le Pur-Sang Arabe.",
];

const arabStrengths = [
  "Élégance et finesse morphologique.",
  "Légèreté et vivacité.",
  "Grande aptitude à l’effort et à l’endurance.",
];

const arabLimits = [
  "Constitution généralement plus fine que celle du Barbe.",
  "Moins rustique face à certaines conditions difficiles.",
];

const crossResultPoints = [
  "La robustesse et la rusticité du Barbe.",
  "La finesse et l’élégance du Pur-Sang Arabe.",
  "Un équilibre recherché entre résistance, endurance et qualités équestres.",
];

function BreedNotes({
  strengths,
  limits,
  fragmentIndex,
}: {
  strengths: readonly string[];
  limits: readonly string[];
  fragmentIndex: number;
}) {
  return (
    <div
      className="fragment fade-up mt-3 w-full border-t border-gold/45 bg-white/75 px-4 py-3 text-left font-serif shadow-sm"
      data-fragment-index={fragmentIndex}
    >
      <div className="text-[14px] font-bold uppercase tracking-[0.16em] text-emerald">
        Atouts
      </div>
      <ul className="mt-1.5 space-y-1 text-[16.5px] leading-[1.3] text-ink">
        {strengths.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-emerald"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 text-[14px] font-bold uppercase tracking-[0.16em] text-carmine">
        Limites relatives
      </div>
      <ul className="mt-1.5 space-y-1 text-[16px] leading-[1.3] text-ink-soft">
        {limits.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HorseCrossSlide() {
  return (
    <section id="cheval-croisement" className={styles.slide}>
      <div className={styles.grain} aria-hidden="true" />
      <SceneHeader step="02" label="Le croisement" />
      <header className="pointer-events-none absolute inset-x-[260px] top-[56px] z-10 text-center font-serif">
        <h1 className="text-[48px] font-bold leading-tight text-carmine">
          Aux origines de l&apos;Arabe-Barbe
        </h1>
        <p className="mt-1 text-[24px] italic leading-snug text-ink-soft">
          Deux héritages, des qualités complémentaires.
        </p>
      </header>
      <div className={`${styles.parent} ${styles.parentLeft}`}>
        <div className={styles.parentPhoto}>
          <Portrait src={barb} alt="Cheval Barbe" />
        </div>
        <p>Le Barbe</p>
        <BreedNotes
          strengths={barbStrengths}
          limits={barbLimits}
          fragmentIndex={0}
        />
      </div>
      <div className={`${styles.parent} ${styles.parentRight}`}>
        <div className={styles.parentPhoto}>
          <Portrait src={arabian} alt="Pur-Sang Arabe" />
        </div>
        <p>Le Pur-Sang Arabe</p>
        <BreedNotes
          strengths={arabStrengths}
          limits={arabLimits}
          fragmentIndex={1}
        />
      </div>
      <div className={`${styles.convergeLine} ${styles.lineLeft}`} aria-hidden="true" />
      <div className={`${styles.convergeLine} ${styles.lineRight}`} aria-hidden="true" />
      <div className={styles.crossCenter}>
        <div className={styles.centerHalo} aria-hidden="true" />
        <div className={styles.centerHorse}>
          <Image
            src={arabBarb}
            alt="Cheval Arabe-Barbe issu de ce croisement"
            fill
            sizes="28vw"
            className={styles.cutout}
          />
        </div>
        <span className={styles.centerName}>L’Arabe-Barbe</span>
      </div>
      <div className={styles.crossStatement}>
        <div className="mx-auto max-w-[760px] translate-y-[52px]">
          <div
            className="fragment fade-up border-t-2 border-gold/60 bg-white/85 px-6 py-4 text-left font-serif shadow-sm"
            data-fragment-index="2"
          >
            <h2 className="text-center text-[24px] font-bold leading-snug text-carmine">
              L&apos;Arabe-Barbe&nbsp;: la complémentarité des deux héritages
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-[19px] leading-snug text-ink">
              {crossResultPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <SourceNote />
    </section>
  );
}

export function HorseCharacteristicsSlide() {
  return (
      <section id="cheval-caracteristiques" className={styles.slide}>
        <div className={styles.grain} aria-hidden="true" />
        <SceneHeader step="03" label="Portrait d’une race" />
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
  );
}

export function HorseTbouridaSlide() {
  return (
      <section id="cheval-tbourida" className={`${styles.slide} ${styles.finalSlide}`}>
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
  );
}
