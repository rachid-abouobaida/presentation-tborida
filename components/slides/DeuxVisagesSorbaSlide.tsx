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
  "Maîtrisent l'équitation et leur cheval.",
  "Font preuve de courage et de discipline.",
  "Respectent les consignes et contribuent à la réussite collective.",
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
            Moqaddem se dévoile progressivement avec le terme « المقدم ».
          </p>
          <p>
            <strong>Clic 2 — Le chef d’orchestre :</strong> Déploiement complet
            du Moqaddem et de ses trois responsabilités (dirige la troupe, donne
            les consignes, assure la coordination collective).
          </p>
          <p>
            <strong>Clic 3 — L’entrée des Allam :</strong> Arrivée des cavaliers
            (« العلام ») depuis la droite, en complémentarité avec le Moqaddem.
          </p>
          <p>
            <strong>Clic 4 — Synthèse finale :</strong> Mise en lumière des deux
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
          <h1 className={styles.title}>Les deux visages de la Sorba</h1>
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
                {/* SÉQUENCE 1 (fragment 0) — Révélation de المقدم */}
                <div
                  className={`fragment custom ${styles.moqaddemArabicWrap}`}
                  data-fragment-index="0"
                >
                  <h2 className={styles.arabicHeading} dir="rtl" lang="ar">
                    المقدم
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
                    alt="Le Moqaddem dirigeant la Sorba de Tbourida"
                    fill
                    sizes="500px"
                    quality={80}
                    className={styles.moqaddemImg}
                  />
                  <div className={styles.photoBottomScrim} aria-hidden="true" />
                  <span className={styles.photoTag}>
                    <span>Le Moqaddem</span>
                    <span dir="rtl" lang="ar">
                      المقدم
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Filet vertical doré au point de rencontre des deux photographies */}
            <div className={styles.seamCol} aria-hidden="true">
              <span className={styles.centerSeam} />
            </div>

            {/* ZONE DROITE — LES ALLAM (SÉQUENCE 3, fragment 2) */}
            <div
              className={`fragment custom ${styles.zoneAllam}`}
              data-fragment-index="2"
            >
              <div className={styles.allamPhotoShell}>
                <div className={styles.photoHalo} aria-hidden="true" />
                <div className={styles.allamPhotoFrame}>
                  <Image
                    src={allamImg}
                    alt="Les Allam, cavaliers de la Sorba de Tbourida"
                    fill
                    sizes="440px"
                    quality={80}
                    className={styles.allamImg}
                  />
                  <div className={styles.photoBottomScrim} aria-hidden="true" />
                  <span className={styles.photoTag}>
                    <span>Les Allam</span>
                    <span dir="rtl" lang="ar">
                      العلام
                    </span>
                  </span>
                </div>
              </div>

              <div className={styles.allamEditorial}>
                <h2 className={styles.arabicHeading} dir="rtl" lang="ar">
                  العلام
                </h2>
                <p className={styles.roleTitle}>Les cavaliers de la Sorba</p>
                <p className={styles.roleQuote}>
                  «&nbsp;Ceux qui donnent vie à la prestation collective&nbsp;»
                </p>
                <div
                  className={`${styles.roleRule} ${styles.allamRule}`}
                  aria-hidden="true"
                />
                <p className={styles.respLabel}>Leurs responsabilités&nbsp;:</p>
                <ul className={styles.respList}>
                  {ALLAM_RESPONSIBILITIES.map((item) => (
                    <li key={item} className={styles.respItem}>
                      <span
                        className={`${styles.respDiamond} ${styles.respDiamondEmerald}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* SÉQUENCE 4 (fragment 3) — Formule de synthèse au point de rencontre */}
          <div
            className={`fragment custom ${styles.stageSynthesis}`}
            data-fragment-index="3"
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
        </div>
      </div>
    </Slide>
  );
}
