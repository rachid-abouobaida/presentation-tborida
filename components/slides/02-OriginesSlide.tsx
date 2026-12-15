import Image from "next/image";

import GoldDivider from "@/components/ui/GoldDivider";
import MoroccanStar from "@/components/ui/MoroccanStar";
import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import caidsFantasiaImg from "@/public/images/Groupe_de_caïds_prêts_pour_la_fantasia_-_Casablanca_-_Médiathèque_de_l'architecture_et_du_patrimoine_-_AP62T051123.jpg";
import delacroixImg from "@/public/images/musee_farbe.jpg";
import delacroixPortraitImg from "@/public/images/eugene-delacroix.jpeg";
import tbouridaUnescoImg from "@/public/images/qarssa.jpg";

import styles from "./OriginesSlide.module.css";

function UnescoTempleIcon() {
  return (
    <svg
      viewBox="0 0 28 22"
      fill="none"
      className={styles.unescoIcon}
      aria-hidden="true"
    >
      <polygon points="14,1.5 26,6.5 2,6.5" fill="currentColor" />
      <rect x="4" y="8" width="2.2" height="9" fill="currentColor" />
      <rect x="8.8" y="8" width="2.2" height="9" fill="currentColor" />
      <rect x="13" y="8" width="2.2" height="9" fill="currentColor" />
      <rect x="17.2" y="8" width="2.2" height="9" fill="currentColor" />
      <rect x="21.8" y="8" width="2.2" height="9" fill="currentColor" />
      <rect x="2" y="18" width="24" height="2.4" fill="currentColor" />
    </svg>
  );
}

export default function OriginesSlide() {
  return (
    <Slide
      id="origines"
      notes="Frise chronologique en trois temps. Clic 1 (XVIe–début XVIIe) : apparition de la Tbourida issue des traditions et exercices de cavalerie. Clic 2 (1832) : Eugène Delacroix observe et représente les jeux de poudre lors de son voyage au Maroc (toile du Musée Fabre, 1832). Clic 3 (2017 → 2021) : inscription à l'inventaire national marocain puis sur la Liste représentative du patrimoine culturel immatériel de l'humanité de l'UNESCO (décision 16.COM 8.B.26). Clic 4 : phrase de synthèse."
    >
      <div className={styles.slide}>
        <div className={styles.bgAtmosphere} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />
        <SlideFrame />

        <div className={styles.stageRoot}>
          <header className={styles.header}>
            <p className={styles.eyebrow}>I · Origines historiques</p>
            <h1 className={styles.title}>
              D’un exercice de cavalerie à un patrimoine vivant
            </h1>
            <GoldDivider className="mt-3" width={340} />
          </header>

          <div className={styles.timelineWrap}>
            <div className={styles.columns}>
              {/* Rail horizontal chronologique aligné au centre exact des 3 jalons */}
              <div className={styles.railTrack} aria-hidden="true">
                <div className={styles.railFill} />
              </div>

              {/* ÉTAPE 01 — XVIe – début XVIIe siècle */}
              <article
                className={`fragment custom ${styles.eraCol} ${styles.eraCol1}`}
                data-fragment-index="0"
              >
                <div className={styles.eraDateHeader}>
                  <p className={styles.eraDate}>XVIe – début XVIIe siècle</p>
                  <div className={styles.milestoneWrap}>
                    <span className={styles.milestoneDot}>01</span>
                  </div>
                </div>

                <div className={styles.eraCard}>
                  <div className={styles.eraPhotoWrap}>
                    <Image
                      src={caidsFantasiaImg}
                      alt="Groupe de caïds prêts pour la fantasia - Casablanca - Médiathèque de l'architecture et du patrimoine"
                      fill
                      sizes="560px"
                      quality={80}
                      className={`${styles.eraImg} ${styles.imgCaids}`}
                    />
                  </div>
                  <p className={styles.paintingCaption}>
                    Groupe de caïds prêts pour la fantasia - Casablanca -
                    Médiathèque de l&apos;architecture et du patrimoine
                  </p>

                  <div className={styles.eraBody}>
                    <h2 className={styles.eraTitle}>Les origines</h2>
                    <div className={styles.eraRule} aria-hidden="true" />
                    <p className={styles.eraDesc}>
                      Apparition de la Tbourida sous la forme de parades
                      équestres inspirées des exercices militaires.
                    </p>
                  </div>
                </div>
              </article>

              {/* ÉTAPE 02 — 1832 : Le témoignage de Delacroix */}
              <article
                className={`fragment custom ${styles.eraCol} ${styles.eraCol2}`}
                data-fragment-index="1"
              >
                <div className={styles.eraDateHeader}>
                  <p className={styles.eraDate}>1832</p>
                  <div className={styles.milestoneWrap}>
                    <span className={styles.milestoneDot}>02</span>
                  </div>
                </div>

                <div className={styles.eraCard}>
                  <div className={styles.eraPhotoWrap}>
                    <Image
                      src={delacroixImg}
                      alt="Eugène Delacroix, Exercices militaires des Marocains, 1832, Musée Fabre"
                      fill
                      sizes="560px"
                      quality={80}
                      className={`${styles.eraImg} ${styles.imgDelacroix}`}
                    />
                  </div>
                  <p className={styles.paintingCaption}>
                    Eugène Delacroix, Exercices militaires des Marocains, 1832 –
                    Musée Fabre.
                  </p>

                  <div className={styles.eraBody}>
                    <div className={styles.artistHeadRow}>
                      <h2 className={styles.eraTitle}>
                        Le témoignage de Delacroix
                      </h2>
                      <div className={styles.artistMedallion}>
                        <Image
                          src={delacroixPortraitImg}
                          alt="Portrait photographique d’Eugène Delacroix"
                          fill
                          sizes="80px"
                          quality={80}
                          className={styles.artistMedallionImg}
                        />
                      </div>
                    </div>
                    <div className={styles.eraRule} aria-hidden="true" />
                    <p className={styles.eraDesc}>
                      Lors de son voyage au Maroc, Delacroix assiste aux courses
                      de poudre et les immortalise dans ses œuvres.
                    </p>
                  </div>
                </div>
              </article>

              {/* ÉTAPE 03 — 2017 → 2021 : La reconnaissance patrimoniale */}
              <article
                className={`fragment custom ${styles.eraCol} ${styles.eraCol3}`}
                data-fragment-index="2"
              >
                <div className={styles.eraDateHeader}>
                  <p className={styles.eraDate}>2017 → 2021</p>
                  <div className={styles.milestoneWrap}>
                    <span className={styles.milestoneDot}>03</span>
                  </div>
                </div>

                <div className={styles.eraCard}>
                  <div className={styles.eraPhotoWrap}>
                    <Image
                      src={tbouridaUnescoImg}
                      alt="Prestation contemporaine de Tbourida marocaine lors d’un moussem"
                      fill
                      sizes="560px"
                      quality={80}
                      className={`${styles.eraImg} ${styles.imgUnesco}`}
                    />
                    <span className={styles.unescoBadge}>
                      <UnescoTempleIcon />
                      UNESCO
                    </span>
                    <div className={styles.photoScrim} aria-hidden="true" />
                    <div className={styles.photoCaption}>
                      <span>Patrimoine culturel immatériel</span>
                    </div>
                  </div>

                  <div className={styles.eraBody}>
                    <h2 className={styles.eraTitle}>
                      La reconnaissance patrimoniale
                    </h2>
                    <div className={styles.eraRule} aria-hidden="true" />
                    <ul className={styles.unescoList}>
                      <li className={styles.unescoListItem}>
                        <span className={styles.unescoYear}>2017 ·</span>
                        <span>
                          Inclusion dans l&apos;inventaire national du
                          patrimoine culturel marocain.
                        </span>
                      </li>
                      <li className={styles.unescoListItem}>
                        <span className={styles.unescoYear}>2021 ·</span>
                        <span>
                          Inscription sur la Liste représentative du patrimoine
                          culturel immatériel de l&apos;humanité.
                        </span>
                      </li>
                    </ul>
                    <a
                      href="https://ich.unesco.org/fr/D%C3%A9cisions/16.COM/8.b.26"
                      target="_blank"
                      rel="noreferrer"
                      className={styles.unescoLink}
                    >
                      Décision UNESCO 16.COM 8.B.26 ↗
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* Phrase de synthèse discrète en bas du slide (fragment 3) */}
          <footer
            className={`fragment custom ${styles.synthesisRibbon}`}
            data-fragment-index="3"
          >
            <MoroccanStar className={styles.synthesisStar} strokeWidth={4} />
            <p className={styles.synthesisText}>
              «&nbsp;Une tradition équestre devenue un patrimoine vivant,
              transmis de génération en génération.&nbsp;»
            </p>
            <MoroccanStar className={styles.synthesisStar} strokeWidth={4} />
          </footer>
        </div>
      </div>
    </Slide>
  );
}
