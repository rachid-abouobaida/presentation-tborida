import MoroccanStar from "@/components/ui/MoroccanStar";

import styles from "./ChamikhSlide.module.css";

const SHORTS_ID = "xrqlxiM88y8";
const SHORTS_EMBED_URL = `https://www.youtube.com/embed/${SHORTS_ID}?autoplay=1&mute=1&loop=1&playlist=${SHORTS_ID}&playsinline=1&rel=0&modestbranding=1&enablejsapi=1`;
const SHORTS_WATCH_URL = `https://www.youtube.com/shorts/${SHORTS_ID}`;

const STORY_FACTS = [
  {
    label: "Origine",
    value: "Lignée des Oulad Youssef, région de Béni Mellal.",
  },
  {
    label: "Élevage",
    value: "Associé au Haras Touissi, à Béni Mellal.",
  },
  {
    label: "Renommée",
    value:
      "Étalon connu dans les milieux des passionnés de chevaux et de Tbourida.",
  },
  {
    label: "Utilisation rapportée",
    value: "Reproduction et amélioration de la descendance.",
  },
] as const;

export default function ChamikhSlide() {
  return (
    <section id="chamikh" className={styles.slide}>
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
          <span className={styles.slideTag}>04</span>
          <span className={styles.topRule} aria-hidden="true" />
          <span className={styles.eyebrow}>
            Chamikh · Un cheval d’exception
          </span>
        </div>
        <span className={styles.topRight}>Tbourida · Patrimoine vivant</span>
      </header>

      {/* Lecteur YouTube Shorts 9:16 persistant (lecture auto en boucle tant que le slide est affiché) */}
      <div className={styles.videoAnchor}>
        <div className={styles.videoAura} aria-hidden="true" />
        <div className={styles.videoFrame}>
          <iframe
            className={styles.videoIframe}
            data-src={SHORTS_EMBED_URL}
            data-autoplay=""
            title="Chamikh — Un étalon qui ne passe pas inaperçu"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className={styles.videoMeta}>
          <span>Extrait vidéo · Lecture en boucle</span>
          <a
            className={styles.videoLink}
            href={SHORTS_WATCH_URL}
            target="_blank"
            rel="noreferrer"
          >
            Ouvrir sur YouTube ↗
          </a>
        </div>
      </div>

      {/* SÉQUENCE 1 — Découverte de Chamikh (état initial) */}
      <div className={styles.stageDiscovery}>
        <p className={styles.discoveryKicker}>
          <span className={styles.diamond} aria-hidden="true" />
          Portrait d’un étalon célèbre
        </p>
        <h1 className={styles.chamikhHeroName}>CHAMIKH</h1>
        <div className={styles.discoveryRule} aria-hidden="true" />
        <p className={styles.discoverySubtitle}>
          Un étalon qui ne passe pas inaperçu
        </p>
        <p className={styles.discoveryHint}>
          Observez son allure avant d’en découvrir l’histoire
        </p>
      </div>

      {/* SÉQUENCE 2 (fragment 0) — Son histoire (éléments rapportés) */}
      <div
        className={`fragment custom ${styles.stageStory}`}
        data-fragment-index="0"
      >
        <div className={styles.storyHeader}>
          <p className={styles.storyKicker}>Ce que l’on rapporte de lui</p>
          <h2 className={styles.storyTitle}>CHAMIKH</h2>
        </div>

        <dl className={styles.storyList}>
          {STORY_FACTS.map((fact) => (
            <div key={fact.label} className={styles.storyItem}>
              <dt className={styles.storyLabel}>
                <span className={styles.storyBullet} aria-hidden="true" />
                {fact.label}
              </dt>
              <dd className={styles.storyValue}>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <p className={styles.storyDisclaimer}>
          Éléments rapportés dans les milieux des passionnés de chevaux et de
          Tbourida.
        </p>
      </div>

      {/* SÉQUENCE 3 (fragment 1) — Le moment interactif : devinez son prix ! */}
      <div
        className={`fragment custom ${styles.stageGuess}`}
        data-fragment-index="1"
      >
        <p className={styles.guessEyebrow}>
          <span className={styles.diamond} aria-hidden="true" />
          À vous d’estimer
        </p>

        <h2 className={styles.guessQuestion}>
          À votre avis, combien peut valoir un étalon comme Chamikh&nbsp;?
        </h2>

        <p className={styles.guessInvitation}>
          «&nbsp;Prenez quelques secondes… Donnez votre estimation&nbsp;!&nbsp;»
        </p>

        <div className={styles.priceVault} aria-label="Zone de prix masquée">
          <div className={styles.vaultProgressTrack} aria-hidden="true">
            <div className={styles.vaultProgressBar} />
          </div>
          <div className={styles.vaultDigitsRow}>
            <span className={styles.vaultMaskedDigits}>&nbsp; ? &nbsp;? &nbsp;?</span>
            <span className={styles.vaultCurrency}>MAD</span>
          </div>
          <div className={styles.vaultFooter}>
            <span>Valeur annoncée masquée</span>
            <div className={styles.vaultPulseDots} aria-hidden="true">
              <span className={styles.vaultPulseDot} />
              <span className={styles.vaultPulseDot} />
              <span className={styles.vaultPulseDot} />
            </div>
          </div>
        </div>
      </div>

      {/* SÉQUENCE 4 (fragment 2) — La révélation du prix : 750 000 MAD */}
      <div
        className={`fragment custom ${styles.stageReveal}`}
        data-fragment-index="2"
      >
        <div className={styles.revealHalo} aria-hidden="true" />
        <div className={styles.revealGoldBloom} aria-hidden="true" />

        <p className={styles.revealEyebrow}>
          <span className={styles.diamond} aria-hidden="true" />
          Valeur annoncée pour Chamikh
          <span className={styles.diamond} aria-hidden="true" />
        </p>

        <div className={styles.revealPriceWrap}>
          <span className={styles.revealAmount}>750&nbsp;000</span>
          <span className={styles.revealCurrency}>MAD</span>
        </div>

        <div className={styles.revealDivider} aria-hidden="true">
          <span className={styles.dividerLine} />
          <MoroccanStar className={styles.dividerStar} strokeWidth={4} />
          <span className={`${styles.dividerLine} ${styles.dividerLineRight}`} />
        </div>

        <p className={styles.revealAttribution}>
          Montant annoncé pour Chamikh dans les informations communiquées.
        </p>
      </div>

      {/* SÉQUENCE 5 (fragment 3) — Question d'ouverture vers la suite */}
      <div
        className={`fragment custom ${styles.stageOpening}`}
        data-fragment-index="3"
      >
        <div className={styles.openingOrnament} aria-hidden="true">
          <span className={styles.openingLine} />
          <span className={styles.diamond} />
          <span
            className={`${styles.openingLine} ${styles.openingLineRight}`}
          />
        </div>

        <p className={styles.openingEyebrow}>Pour ouvrir la suite</p>

        <h2 className={styles.openingQuestion}>
          «&nbsp;Mais qu&apos;est-ce qui fait qu&apos;un cheval peut atteindre
          une telle valeur&nbsp;?&nbsp;»
        </h2>

        <div className={styles.openingDivider} aria-hidden="true">
          <span className={styles.dividerLine} />
          <MoroccanStar className={styles.dividerStar} strokeWidth={4} />
          <span className={`${styles.dividerLine} ${styles.dividerLineRight}`} />
        </div>
      </div>

      {/* Indicateur de progression discret synchronisé avec Reveal.js */}
      <div className={styles.stepDots} aria-hidden="true">
        <span className={`${styles.dot} ${styles.dot0}`} />
        <span className={`${styles.dot} ${styles.dot1}`} />
        <span className={`${styles.dot} ${styles.dot2}`} />
        <span className={`${styles.dot} ${styles.dot3}`} />
        <span className={`${styles.dot} ${styles.dot4}`} />
      </div>

      <aside className="notes">
        <p>
          <strong>Séquence 1 (entrée) :</strong> La vidéo YouTube Shorts démarre
          automatiquement en boucle dès l’affichage du slide (et s’arrête en le
          quittant). Laisser le public observer l’allure de Chamikh.
        </p>
        <p>
          <strong>Clic 1 — Son histoire :</strong> Rappeler les repères
          rapportés : lignée des Oulad Youssef (Béni Mellal), association au
          Haras Touissi, renommée dans les milieux équestres et utilisation
          rapportée pour la reproduction.
        </p>
        <p>
          <strong>Clic 2 — Moment interactif :</strong> Poser la question au
          public : « À votre avis, combien peut valoir un étalon comme Chamikh ?
          Prenez quelques secondes… Donnez votre estimation ! » Marquer une
          vraie pause et recueillir plusieurs propositions orales.
        </p>
        <p>
          <strong>Clic 3 — Révélation :</strong> Dévoiler les 750 000 MAD comme
          valeur annoncée dans les informations communiquées, puis laisser
          réagir la salle quelques secondes.
        </p>
        <p>
          <strong>Clic 4 — Transition :</strong> Lire la question d’ouverture
          sans y répondre : « Mais qu&apos;est-ce qui fait qu&apos;un cheval
          peut atteindre une telle valeur ? » puis passer au slide suivant.
        </p>
      </aside>
    </section>
  );
}
