import Image from "next/image";

import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import GoldDivider from "@/components/ui/GoldDivider";
import MoroccanStar from "@/components/ui/MoroccanStar";
import moqaddemImg from "@/public/images/tbourida-mqadem.jpg";
import allamImg from "@/public/images/cavalier-allam.jpeg";

import styles from "./DeuxVisagesSorbaSlide.module.css";

const MOQADDEM_RESPONSIBILITIES = [
  "Dirige et encadre la Sorba.",
  "Donne les consignes et assure la coordination.",
  "Veille à la discipline et à la cohésion de la troupe.",
] as const;

const ALLAM_RESPONSIBILITIES = [
  {
    key: "machiakha",
    content: (
      <>
        A reçu la{" "}
        <span className={styles.inlineArabic} dir="rtl" lang="ar">
          المشيخة
        </span>{" "}
        de son Moqaddem.
      </>
    ),
  },
  {
    key: "transmission-nouveaux",
    content:
      "Accompagne les nouveaux cavaliers et leur transmet le savoir-faire.",
  },
  {
    key: "transmission-traditions",
    content:
      "Contribue à la transmission des traditions et des pratiques de la Sorba.",
  },
] as const;

export default function DeuxVisagesSorbaSlide() {
  return (
    <Slide
      id="deux-visages-sorba"
      notes={
        <>
          <p>
            <strong>Ouverture :</strong> Poser la question au public : « Dans
            une troupe où plusieurs cavaliers doivent agir ensemble, qui assure
            la coordination ? »
          </p>
          <p>
            <strong>Clic 1 — Entrée en scène :</strong> La photographie du
            Moqaddem se dévoile progressivement avec le terme « المْقدم ».
          </p>
          <p>
            <strong>Clic 2 — Le chef d’orchestre :</strong> Déploiement complet
            du Moqaddem et de ses trois responsabilités (dirige et encadre la
            Sorba, donne les consignes et assure la coordination, veille à la
            discipline et à la cohésion).
          </p>
          <p>
            <strong>Clic 3 — L’entrée du العلَّام :</strong> Présentation du
            cavalier ayant reçu la المشيخة de son Moqaddem, chargé d’accompagner
            les nouveaux cavaliers et de transmettre le savoir-faire.
          </p>
          <p>
            <strong>Clic 4 — Le troisième grade, الركَّاب :</strong> Apparition
            sous العلَّام du grade الركَّاب, qui exécute les consignes du
            Moqaddem et participe à la prestation collective, complétant la
            hiérarchie المْقدم → العلَّام → الركَّاب.
          </p>
          <p>
            <strong>Clic 5 — Synthèse finale :</strong> Mise en lumière des deux
            photographies et apparition au point de rencontre de la formule :
            « La relation entre le Moqaddem et les cavaliers est essentielle à
            la réussite de la Sorba. »
          </p>
        </>
      }
    >
      {/* Voile d'ambiance discret fondu sur les 4 côtés (identique au slide Chamikh) */}
      <div className={styles.bgAtmosphere} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <SlideFrame />

      <div className={styles.stageRoot}>
        {/* En-tête aligné sur la hiérarchie globale de la présentation */}
        <header className={styles.header}>
          <p className={styles.eyebrow}>II · Les composantes · Les acteurs</p>
          <h1 className={styles.title}>Les trois visages de la Sorba</h1>
          <GoldDivider className="mt-4" width={340} />
        </header>

        <div className={styles.arena}>
          {/* ÉTAT INITIAL — Question orale posée au public */}
          <div className={styles.stageQuestion}>
            <div className={styles.questionCard}>
              <p className={styles.questionKicker}>
                <span className={styles.diamond} aria-hidden="true" />
                Direction &amp; action collective
                <span className={styles.diamond} aria-hidden="true" />
              </p>
              <p className={styles.questionText}>
                «&nbsp;Dans une troupe où plusieurs cavaliers doivent agir
                ensemble, qui assure la coordination&nbsp;?&nbsp;»
              </p>
            </div>
          </div>

          {/* COMPOSITION ASYMÉTRIQUE EN DEUX ZONES */}
          <div className={styles.splitGrid}>
            {/* ZONE GAUCHE — LE MOQADDEM (dominante) */}
            <div className={styles.zoneMoqaddem}>
              <div className={styles.moqaddemEditorial}>
                {/* SÉQUENCE 1 (fragment 0) — Révélation de المْقدم */}
                <div
                  className={`fragment custom ${styles.moqaddemArabicWrap}`}
                  data-fragment-index="0"
                >
                  <h2 className={styles.arabicHeading} dir="rtl" lang="ar">
                    المْقدم
                  </h2>
                </div>

                {/* SÉQUENCE 2 (fragment 1) — Le chef d'orchestre & responsabilités */}
                <div
                  className={`fragment custom ${styles.moqaddemDetails}`}
                  data-fragment-index="1"
                >
                  <p className={styles.roleTitle}>Le chef d&apos;orchestre</p>
                  <p className={styles.roleQuote}>
                    «&nbsp;Celui qui dirige la Sorba&nbsp;»
                  </p>
                  <div className={styles.roleRule} aria-hidden="true" />
                  <p className={styles.respLabel}>Ses responsabilités&nbsp;:</p>
                  <ul className={styles.respList}>
                    {MOQADDEM_RESPONSIBILITIES.map((item) => (
                      <li key={item} className={styles.respItem}>
                        <span
                          className={styles.respDiamond}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={styles.moqaddemPhotoShell}>
                <div
                  className={`${styles.photoHalo} ${styles.moqaddemHalo}`}
                  aria-hidden="true"
                />
                <div className={styles.moqaddemPhotoFrame}>
                  <Image
                    src={moqaddemImg}
                    alt="Le Moqaddem El Fatihi Jghou (الفاتحي جغو) dirigeant la Sorba de Tbourida"
                    fill
                    sizes="500px"
                    quality={80}
                    className={styles.moqaddemImg}
                  />
                  <div
                    className={`${styles.photoBottomScrim} ${styles.moqaddemScrim}`}
                    aria-hidden="true"
                  />
                  <div className={styles.moqaddemCaption}>
                    <div className={styles.moqaddemNameRow}>
                      <span className={styles.moqaddemPhotoNameFr}>
                        El Fatihi Jghou
                      </span>
                      <span
                        className={styles.moqaddemPhotoNameAr}
                        dir="rtl"
                        lang="ar"
                      >
                        الفاتحي جغو
                      </span>
                    </div>
                    <span className={styles.moqaddemPhotoTag}>
                      <span>Le Moqaddem</span>
                      <span
                        className={styles.inlineArabicTag}
                        dir="rtl"
                        lang="ar"
                      >
                        المْقدم
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Filet vertical doré au point de rencontre des deux photographies */}
            <div className={styles.seamCol} aria-hidden="true">
              <span className={styles.centerSeam} />
            </div>

            {/* ZONE DROITE — العلَّام & الركَّاب (SÉQUENCES 3 & 4, fragments 2 & 3) */}
            <div
              className={`fragment custom ${styles.zoneAllam}`}
              data-fragment-index="2"
            >
              <div className={styles.allamPhotoShell}>
                <div className={styles.photoHalo} aria-hidden="true" />
                <div className={styles.allamPhotoFrame}>
                  <Image
                    src={allamImg}
                    alt="Les cavaliers de la Sorba de Tbourida : العلَّام et الركَّاب"
                    fill
                    sizes="440px"
                    quality={80}
                    className={styles.allamImg}
                  />
                  <div className={styles.photoBottomScrim} aria-hidden="true" />
                  <span className={styles.photoTag}>
                    <span>Les cavaliers</span>
                    <span className={styles.inlineArabicTag} dir="rtl" lang="ar">
                      العلَّام · الركَّاب
                    </span>
                  </span>
                </div>
              </div>

              <div className={styles.allamEditorial}>
                <h2
                  className={`${styles.arabicHeading} ${styles.allamArabicHeading}`}
                  dir="rtl"
                  lang="ar"
                >
                  العلَّام
                </h2>
                <p className={styles.allamFunction}>
                  Le cavalier ayant reçu la reconnaissance traditionnelle (
                  <span className={styles.inlineArabic} dir="rtl" lang="ar">
                    المشيخة
                  </span>
                  ) de son Moqaddem.
                </p>
                <p className={`${styles.roleQuote} ${styles.allamQuote}`}>
                  «&nbsp;Celui qui accompagne et transmet le savoir-faire aux
                  autres cavaliers.&nbsp;»
                </p>
                <div
                  className={`${styles.roleRule} ${styles.allamRule}`}
                  aria-hidden="true"
                />
                <p className={`${styles.respLabel} ${styles.allamRespLabel}`}>
                  Ses responsabilités&nbsp;:
                </p>
                <ul className={`${styles.respList} ${styles.allamRespList}`}>
                  {ALLAM_RESPONSIBILITIES.map((item) => (
                    <li
                      key={item.key}
                      className={`${styles.respItem} ${styles.allamRespItem}`}
                    >
                      <span
                        className={`${styles.respDiamond} ${styles.respDiamondEmerald}`}
                        aria-hidden="true"
                      />
                      <span>{item.content}</span>
                    </li>
                  ))}
                </ul>

                {/* TROISIÈME GRADE (fragment 3) — الركَّاب, directement sous العلَّام */}
                <div
                  className={`fragment custom ${styles.rakkabStep}`}
                  data-fragment-index="3"
                >
                  <div className={styles.rakkabDivider} aria-hidden="true" />
                  <h3 className={styles.rakkabHeading} dir="rtl" lang="ar">
                    الركَّاب
                  </h3>
                  <p className={styles.rakkabRole}>
                    «&nbsp;Exécute les consignes du Moqaddem et participe à la
                    prestation collective.&nbsp;»
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SÉQUENCE 5 (fragment 4) — Formule de synthèse au point de rencontre */}
          <div
            className={`fragment custom ${styles.stageSynthesis}`}
            data-fragment-index="4"
          >
            <div className={styles.synthesisRibbon}>
              <MoroccanStar className={styles.synthesisStar} strokeWidth={4} />
              <p className={styles.synthesisText}>
                «&nbsp;La relation entre le Moqaddem et les cavaliers est
                essentielle à{" "}
                <span className={styles.synthesisAccent}>
                  la réussite de la Sorba
                </span>
                .&nbsp;»
              </p>
              <MoroccanStar className={styles.synthesisStar} strokeWidth={4} />
            </div>
          </div>
        </div>

        {/* Indicateur de progression discret */}
        <div className={styles.stepDots} aria-hidden="true">
          <span className={`${styles.dot} ${styles.dot0}`} />
          <span className={`${styles.dot} ${styles.dot1}`} />
          <span className={`${styles.dot} ${styles.dot2}`} />
          <span className={`${styles.dot} ${styles.dot3}`} />
          <span className={`${styles.dot} ${styles.dot4}`} />
          <span className={`${styles.dot} ${styles.dot5}`} />
        </div>
      </div>
    </Slide>
  );
}
