import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";

import MoroccanStar from "@/components/ui/MoroccanStar";
import dhamMeghlouqImg from "@/public/images/cheval-dham-meghlouq.png";
import zragMechqouqImg from "@/public/images/cheval-zrag-mechqouq.jpeg";
import berguiMahrouqImg from "@/public/images/cheval-bergui-mahrouq.jpg";

import styles from "./RobesChevalSlide.module.css";

type CoatEntry = {
  id: string;
  fragmentIndex: number;
  number: string;
  roman: string;
  arabicName: string;
  frenchName: string;
  description?: ReactNode;
  alt: string;
  image: StaticImageData;
  viewportClass: string;
  photoClass: string;
  auraClass: string;
  swatchClass: string;
};

const COATS: readonly CoatEntry[] = [
  {
    id: "dham-meghlouq",
    fragmentIndex: 1,
    number: "01",
    roman: "I",
    arabicName: "دهم مغلوق",
    frenchName: "Noir profond",
    description:
      "Une robe très foncée, dense et homogène, qui conserve son noir profond même sous les rayons du soleil, avec peu ou pas de marques blanches visibles.",
    alt: "Cheval de Tbourida à la robe دهم مغلوق (Noir profond)",
    image: dhamMeghlouqImg,
    viewportClass: styles.photoPortrait,
    photoClass: styles.photoDham,
    auraClass: styles.auraDham,
    swatchClass: styles.swatchDham,
  },
  {
    id: "zrag-mechqouq",
    fragmentIndex: 2,
    number: "02",
    roman: "II",
    arabicName: "زرڨ مشقوق",
    frenchName: "Gris pommelé",
    description: (
      <>
        Une robe grise aux reflets bleutés, appelée dans certaines régions
        «&nbsp;
        <span className={styles.inlineArabic} dir="rtl" lang="ar">
          حجر الواد
        </span>
        &nbsp;». Avec l&apos;âge, elle peut progressivement s&apos;éclaircir
        jusqu&apos;à devenir blanc grisâtre.
      </>
    ),
    alt: "Cheval de Tbourida à la robe زرڨ مشقوق (Gris pommelé)",
    image: zragMechqouqImg,
    viewportClass: styles.photoSquare,
    photoClass: styles.photoZrag,
    auraClass: styles.auraZrag,
    swatchClass: styles.swatchZrag,
  },
  {
    id: "bergui-mahrouq",
    fragmentIndex: 3,
    number: "03",
    roman: "III",
    arabicName: "برڭي محروق",
    frenchName: "Bai brûlé",
    description:
      "Une robe brun foncé aux reflets chauds, presque brûlés, contrastant avec une crinière, une queue et des extrémités d’un noir profond.",
    alt: "Cheval de Tbourida à la robe برڭي محروق (Bai brûlé)",
    image: berguiMahrouqImg,
    viewportClass: styles.photoPortrait,
    photoClass: styles.photoBergui,
    auraClass: styles.auraBergui,
    swatchClass: styles.swatchBergui,
  },
] as const;

export default function RobesChevalSlide() {
  return (
    <section id="cheval-tbourida" className={styles.slide}>
      {/* Ambiance patrimoniale : voile fondu sur les 4 côtés, grain sable, lumière chaude */}
      <div className={styles.bgAtmosphere} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.sunGlow} aria-hidden="true" />
      <div className={styles.archWatermark} aria-hidden="true">
        <svg viewBox="0 0 600 760" fill="none">
          <path
            d="M80 760V340C80 185 182 78 300 42C418 78 520 185 520 340V760"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M112 760V348C112 212 198 118 300 84C402 118 488 212 488 348V760"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
        </svg>
      </div>

      {/* En-tête éditorial sobre */}
      <header className={styles.topBar}>
        <div className={styles.topLeft}>
          <span className={styles.slideTag}>05</span>
          <span className={styles.topRule} aria-hidden="true" />
          <span className={styles.eyebrow}>
            Les robes recherchées · Un dicton de connaisseurs
          </span>
        </div>
        <span className={styles.topRight}>Tbourida · Patrimoine vivant</span>
      </header>

      {/* Ruban RTL persistant pendant la découverte individuelle des trois robes */}
      <div className={styles.proverbRibbon} aria-hidden="true">
        <p className={styles.ribbonText} dir="rtl" lang="ar">
          <span className={`${styles.ribbonClause} ${styles.ribbonClause1}`}>
            دهم مغلوق
          </span>{" "}
          <span className={styles.ribbonConj}>أولا</span>{" "}
          <span className={`${styles.ribbonClause} ${styles.ribbonClause2}`}>
            زرڨ مشقوق
          </span>{" "}
          <span className={styles.ribbonConj}>أولا</span>{" "}
          <span className={`${styles.ribbonClause} ${styles.ribbonClause3}`}>
            برڭي محروق
          </span>{" "}
          <span className={styles.ribbonConj}>أولا</span>{" "}
          <span className={styles.ribbonDots}>………</span>
        </p>
      </div>

      {/* ACTE 0 — L'accroche : le marché des chevaux */}
      <div className={`${styles.stage} ${styles.stageIntro}`}>
        <div className={styles.introOrnament} aria-hidden="true">
          <span className={styles.introLine} />
          <span className={styles.diamond} />
          <span className={`${styles.introLine} ${styles.introLineRight}`} />
        </div>
        <p className={styles.introKicker}>Un dicton de connaisseurs</p>
        <h1 className={styles.introQuestion}>
          «&nbsp;Au marché des chevaux, que recherchent les connaisseurs&nbsp;?&nbsp;»
        </h1>
        <div className={styles.introFlourish} aria-hidden="true" />
      </div>

      {/* ACTE 1 (fragment 0) — Révélation du proverbe en arabe marocain */}
      <div
        className={`fragment custom ${styles.stage} ${styles.stageProverb}`}
        data-fragment-index="0"
      >
        <p className={styles.proverbKicker}>Dicton traditionnel marocain</p>
        <div className={styles.proverbBand}>
          <p className={styles.proverbHero} dir="rtl" lang="ar">
            <span className={`${styles.pClause} ${styles.pClause1}`}>
              دهم مغلوق
            </span>{" "}
            <span className={styles.pConj}>أولا</span>{" "}
            <span className={`${styles.pClause} ${styles.pClause2}`}>
              زرڨ مشقوق
            </span>{" "}
            <span className={styles.pConj}>أولا</span>{" "}
            <span className={`${styles.pClause} ${styles.pClause3}`}>
              برڭي محروق
            </span>{" "}
            <span className={styles.pConj}>أولا</span>{" "}
            <span
              className={`${styles.pClause} ${styles.pClause4} ${styles.pEllipsis}`}
              aria-label="suite du dicton à compléter par le public"
            >
              ………
            </span>
          </p>
        </div>
        <p className={styles.proverbSubtitle}>
          Trois robes d’exception — et une règle sans compromis.
        </p>
      </div>

      {/* ACTE 2 (fragments 1, 2, 3) — Découverte individuelle des trois robes */}
      {COATS.map((coat) => (
        <div
          key={coat.id}
          className={`fragment custom ${styles.stage} ${styles.stageHorse}`}
          data-fragment-index={coat.fragmentIndex}
        >
          <div className={styles.horseLayout}>
            <div className={styles.horseMediaCol}>
              <div
                className={`${styles.horseAura} ${coat.auraClass}`}
                aria-hidden="true"
              />
              <div className={`${styles.photoViewport} ${coat.viewportClass}`}>
                <Image
                  src={coat.image}
                  alt={coat.alt}
                  fill
                  sizes="720px"
                  quality={80}
                  className={`${styles.photoImg} ${coat.photoClass}`}
                />
              </div>
            </div>

            <div className={styles.horseCopyCol}>
              <div className={styles.horseIndexRow}>
                <span className={styles.horseNumber}>{coat.number} / 03</span>
                <span className={styles.horseIndexLine} aria-hidden="true" />
                <span className={styles.horseLabel}>Robe {coat.roman}</span>
              </div>

              <div className={styles.horseTitleRow}>
                <span className={styles.horseFrenchName}>
                  {coat.frenchName}
                </span>
                <span className={styles.horseTitleSep} aria-hidden="true" />
                <h2 className={styles.horseArabicName} dir="rtl" lang="ar">
                  {coat.arabicName}
                </h2>
              </div>

              <div className={styles.horseRule} aria-hidden="true" />

              {coat.description ? (
                <p className={styles.horseDescription}>{coat.description}</p>
              ) : null}

              <div className={styles.coatSwatchRow} aria-hidden="true">
                <span className={styles.coatSwatchDot} />
                <span
                  className={`${styles.coatSwatchBar} ${coat.swatchClass}`}
                />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* ACTE 3 (fragment 4) — Triptyque des 3 robes + proverbe, puis glissement vers le haut pour la chute (fragment 5) */}
      <div
        className={`fragment custom ${styles.stage} ${styles.stageFinale}`}
        data-fragment-index="4"
      >
        <div className={styles.triptychGroup}>
          <div className={styles.triptychGrid}>
            {COATS.map((coat) => (
              <figure key={coat.id} className={styles.triptychCard}>
                <div className={styles.triptychPhoto}>
                  <Image
                    src={coat.image}
                    alt={coat.alt}
                    fill
                    sizes="540px"
                    quality={80}
                    className={`${styles.triptychImg} ${coat.photoClass}`}
                  />
                </div>
                <figcaption className={styles.triptychCaption}>
                  <span className={styles.triptychFrench}>
                    {coat.frenchName}
                  </span>
                  <span className={styles.triptychDot} aria-hidden="true" />
                  <span className={styles.triptychName} dir="rtl" lang="ar">
                    {coat.arabicName}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className={styles.signatureBlock}>
            <div className={styles.signatureRuleRow} aria-hidden="true">
              <span className={styles.signatureRule} />
              <MoroccanStar className={styles.signatureStar} strokeWidth={4} />
              <span
                className={`${styles.signatureRule} ${styles.signatureRuleRight}`}
              />
            </div>
            <p className={styles.signatureProverb} dir="rtl" lang="ar">
              <span>دهم مغلوق أولا زرڨ مشقوق أولا برڭي محروق أولا</span>{" "}
              <span className={styles.signatureMask}>………</span>
              <span className={styles.signatureChuteHighlight}>
                خوي السوق
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* ACTE 4 (fragment 5) — La chute glisse en bas pendant que le triptyque monte */}
      <div
        className={`fragment custom ${styles.chuteDock}`}
        data-fragment-index="5"
      >
        <div className={styles.chutePanel}>
          <div className={styles.chuteCopyCol}>
            <p className={styles.chuteEyebrow}>
              <span className={styles.diamond} aria-hidden="true" />
              La chute du proverbe · L’exigence des connaisseurs
            </p>
            <p className={styles.chuteExplanation}>
              «&nbsp;Si l&apos;on ne trouve pas le cheval recherché, mieux vaut
              quitter le marché que choisir par défaut.&nbsp;»
            </p>
          </div>

          <span className={styles.chuteSep} aria-hidden="true" />

          <p className={styles.chuteArabic} dir="rtl" lang="ar">
            أولا خوي السوق
          </p>
        </div>
      </div>

      {/* Précision permanente et discrète en bas du slide */}
      <p className={styles.precisionNote} role="note">
        <span className={styles.precisionDot} aria-hidden="true" />
        <span>
          <em>À noter :</em> la robe (
          <span className={styles.precisionArabic} dir="rtl" lang="ar">
            الجلابة
          </span>
          ) n’est que la cerise sur le gâteau — le cheval doit déjà réunir les
          cinq autres critères précités.
        </span>
        <span className={styles.precisionDot} aria-hidden="true" />
      </p>

      {/* Indicateur de progression discret synchronisé avec Reveal.js */}
      <div className={styles.stepDots} aria-hidden="true">
        <span className={`${styles.dot} ${styles.dot0}`} />
        <span className={`${styles.dot} ${styles.dot1}`} />
        <span className={`${styles.dot} ${styles.dot2}`} />
        <span className={`${styles.dot} ${styles.dot3}`} />
        <span className={`${styles.dot} ${styles.dot4}`} />
        <span className={`${styles.dot} ${styles.dot5}`} />
        <span className={`${styles.dot} ${styles.dot6}`} />
      </div>

      <aside className="notes">
        <p>
          <strong>Ouverture :</strong> Poser la question au public : « Au marché
          des chevaux, que recherchent les connaisseurs ? »
        </p>
        <p>
          <strong>Clic 1 :</strong> Révéler le début du dicton en arabe
          marocain : « دهم مغلوق أولا زرڨ مشقوق أولا برڭي محروق أولا ……… » et
          laisser le public compléter la fin avant de poursuivre.
        </p>
        <p>
          <strong>Clics 2 → 4 :</strong> Faire découvrir chaque robe une à une
          en laissant l’image parler : دهم مغلوق, puis زرڨ مشقوق, puis برڭي
          محروق.
        </p>
        <p>
          <strong>Clic 5 :</strong> Réunir d’abord les trois chevaux en
          triptyque avec le proverbe complet.
        </p>
        <p>
          <strong>Clic 6 (chute) :</strong> Les trois photos glissent doucement
          vers le haut en se réduisant légèrement pour laisser apparaître en bas
          « أولا خوي السوق » et sa signification : si l&apos;on ne trouve pas le
          cheval recherché, mieux vaut quitter le marché que choisir par défaut.
          Rappeler aussitôt pour éviter toute confusion que la robe (الجلابة)
          n’est que la cerise sur le gâteau : le cheval doit déjà réunir les
          cinq autres critères précités.
        </p>
      </aside>
    </section>
  );
}
