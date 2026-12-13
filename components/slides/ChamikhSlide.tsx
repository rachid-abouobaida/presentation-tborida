"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";

import MoroccanStar from "@/components/ui/MoroccanStar";
import moqaddemNaciriImg from "@/public/images/mkadem-taoufik-naciri.png";

import styles from "./ChamikhSlide.module.css";

const SHORTS_ID = "xrqlxiM88y8";
const SHORTS_EMBED_URL = `https://www.youtube.com/embed/${SHORTS_ID}?autoplay=1&mute=1&loop=1&playlist=${SHORTS_ID}&playsinline=1&rel=0&modestbranding=1&enablejsapi=1`;
const SHORTS_WATCH_URL = `https://www.youtube.com/shorts/${SHORTS_ID}`;

const PROOF_ID = "bApI7HLABGU";
const PROOF_START_SECONDS = 82; // 01:22
const PROOF_END_SECONDS = 112; // 01:52
const PROOF_EMBED_URL = `https://www.youtube.com/embed/${PROOF_ID}?start=${PROOF_START_SECONDS}&end=${PROOF_END_SECONDS}&autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1`;
const PROOF_WATCH_URL = `https://www.youtube.com/watch?v=${PROOF_ID}&t=${PROOF_START_SECONDS}s`;

type StoryFact = {
  label: string;
  value: ReactNode;
};

const STORY_FACTS: readonly StoryFact[] = [
  {
    label: "Origine",
    value: "Lignée des Oulad Youssef, région de Béni Mellal.",
  },
  {
    label: "Parcours et élevage",
    value: (
      <div className={styles.storyValueWithPortrait}>
        <p className={styles.storyValueText}>
          Étalon agréé par la SOREC sous l&apos;impulsion du{" "}
          <strong className={styles.personName}>
            Moqaddem Taoufik Naciri
          </strong>
          , qui a révélé son potentiel et bâti toute sa légende.
        </p>
        <div className={styles.personMedallion}>
          <Image
            src={moqaddemNaciriImg}
            alt="Moqaddem Taoufik Naciri"
            fill
            sizes="160px"
            className={styles.personAvatarImg}
          />
        </div>
      </div>
    ),
  },
  {
    label: "Réputation",
    value:
      "Étalon connu dans les milieux des passionnés de chevaux et de Tbourida.",
  },
  {
    label: "Utilisation rapportée",
    value: "Reproduction et amélioration de la descendance.",
  },
];

export default function ChamikhSlide() {
  const sectionRef = useRef<HTMLElement>(null);
  const proofStageRef = useRef<HTMLDivElement>(null);
  const proofIframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const proofStage = proofStageRef.current;
    const iframe = proofIframeRef.current;
    if (!section || !proofStage || !iframe) return;

    let playing = false;
    let hasStartedPlaying = false;
    let hasAdvanced = false;
    let handshakeTimer: number | null = null;
    let ytConnected = false;

    const clearHandshake = () => {
      if (handshakeTimer !== null) {
        window.clearInterval(handshakeTimer);
        handshakeTimer = null;
      }
    };

    const sendListeningHandshake = () => {
      if (!playing || !iframe.contentWindow) return;
      try {
        iframe.contentWindow.postMessage(
          JSON.stringify({
            event: "listening",
            id: "chamikh-proof",
            channel: "widget",
          }),
          "*"
        );
        iframe.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func: "addEventListener",
            args: ["onStateChange"],
          }),
          "*"
        );
      } catch {
        /* Ignore cross-origin postMessage errors if iframe is unloaded. */
      }
    };

    const advanceAfterVideoEnd = () => {
      if (hasAdvanced) return;
      if (
        !section.classList.contains("present") ||
        !proofStage.classList.contains("current-fragment")
      ) {
        return;
      }
      hasAdvanced = true;
      clearHandshake();
      if (document.activeElement === iframe) {
        iframe.blur();
      }
      window.dispatchEvent(new CustomEvent("tb:reveal-next"));
    };

    const handleYouTubeMessage = (event: MessageEvent) => {
      if (!playing) return;
      if (
        event.origin !== "https://www.youtube.com" &&
        event.origin !== "https://www.youtube-nocookie.com"
      ) {
        return;
      }
      if (iframe.contentWindow && event.source !== iframe.contentWindow) {
        return;
      }

      let payload: unknown = event.data;
      if (typeof payload === "string") {
        try {
          payload = JSON.parse(payload);
        } catch {
          return;
        }
      }
      if (!payload || typeof payload !== "object") return;

      ytConnected = true;
      clearHandshake();

      const data = payload as {
        event?: string;
        info?: number | { playerState?: number; currentTime?: number };
      };

      // État YouTube 1 = PLAYING, 0 = ENDED (fin de l'extrait à 01:52)
      if (data.event === "onStateChange") {
        if (data.info === 1) {
          hasStartedPlaying = true;
        } else if (data.info === 0) {
          advanceAfterVideoEnd();
        }
        return;
      }

      if (data.event === "infoDelivery" && data.info && typeof data.info === "object") {
        const { playerState, currentTime } = data.info;
        if (playerState === 1) {
          hasStartedPlaying = true;
        }
        if (
          playerState === 0 ||
          (hasStartedPlaying &&
            typeof currentTime === "number" &&
            currentTime >= PROOF_END_SECONDS - 0.15)
        ) {
          advanceAfterVideoEnd();
        }
      }
    };

    const handleIframeLoad = () => {
      if (!playing) return;
      sendListeningHandshake();
    };

    const syncProofVideo = () => {
      const shouldPlay =
        section.classList.contains("present") &&
        proofStage.classList.contains("current-fragment");

      if (shouldPlay && !playing) {
        playing = true;
        hasStartedPlaying = false;
        hasAdvanced = false;
        ytConnected = false;
        const originParam = `&origin=${encodeURIComponent(window.location.origin)}`;
        iframe.src = `${PROOF_EMBED_URL}${originParam}`;
        clearHandshake();
        let attempts = 0;
        handshakeTimer = window.setInterval(() => {
          attempts += 1;
          if (!playing || ytConnected || attempts > 24) {
            clearHandshake();
            return;
          }
          sendListeningHandshake();
        }, 300);
      } else if (!shouldPlay && playing) {
        playing = false;
        clearHandshake();
        try {
          iframe.contentWindow?.postMessage(
            '{"event":"command","func":"pauseVideo","args":""}',
            "*"
          );
        } catch {
          /* Ignore cross-origin postMessage errors if iframe is unloaded. */
        }
        iframe.setAttribute("src", "about:blank");
        iframe.removeAttribute("src");
      }
    };

    window.addEventListener("message", handleYouTubeMessage);
    iframe.addEventListener("load", handleIframeLoad);

    const observer = new MutationObserver(syncProofVideo);
    observer.observe(section, { attributes: true, attributeFilter: ["class"] });
    observer.observe(proofStage, {
      attributes: true,
      attributeFilter: ["class"],
    });
    syncProofVideo();

    return () => {
      clearHandshake();
      window.removeEventListener("message", handleYouTubeMessage);
      iframe.removeEventListener("load", handleIframeLoad);
      observer.disconnect();
      if (playing) {
        iframe.setAttribute("src", "about:blank");
        iframe.removeAttribute("src");
      }
    };
  }, []);

  return (
    <section id="chamikh" ref={sectionRef} className={styles.slide}>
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
          <span className={styles.slideTag}>03</span>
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
          <span>Extrait vidéo de Chamikh · </span>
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

      {/* SÉQUENCE 4 (fragment 2) — La révélation du prix : 750 000 MAD, puis glisse en haut au clic suivant */}
      <div
        className={`fragment custom ${styles.stageReveal}`}
        data-fragment-index="2"
      >
        <div className={styles.revealHalo} aria-hidden="true" />
        <div className={styles.revealGoldBloom} aria-hidden="true" />

        <div className={styles.revealHeaderGroup}>
          <p className={styles.revealEyebrow}>
            <span className={styles.diamond} aria-hidden="true" />
            Valeur annoncée pour Chamikh
            <span className={styles.diamond} aria-hidden="true" />
          </p>

          <div className={styles.revealPriceWrap}>
            <span className={styles.revealAmount}>750&nbsp;000</span>
            <span className={styles.revealCurrency}>MAD</span>
          </div>
        </div>

        <div className={styles.revealFooterGroup}>
          <div className={styles.revealDivider} aria-hidden="true">
            <span className={styles.dividerLine} />
            <MoroccanStar className={styles.dividerStar} strokeWidth={4} />
            <span
              className={`${styles.dividerLine} ${styles.dividerLineRight}`}
            />
          </div>

          <p className={styles.revealAttribution}>
            Montant rapporté par l’acheteur de Chamikh et confirmé par des connaisseurs du domaine.
          </p>
        </div>
      </div>

      {/* SÉQUENCE 4b (fragment 3) — Témoignage vidéo (01:22 → 01:52) sous le prix */}
      <div
        ref={proofStageRef}
        className={`fragment custom ${styles.stageProof}`}
        data-fragment-index="3"
      >
        <div className={styles.proofFrame}>
          <iframe
            ref={proofIframeRef}
            className={styles.proofIframe}
            title="Témoignage sur la valeur de Chamikh (01:22 à 01:52)"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className={styles.proofMeta}>
          <span>Témoignage · Extrait 01:22 – 01:52</span>
          <a
            className={styles.videoLink}
            href={PROOF_WATCH_URL}
            target="_blank"
            rel="noreferrer"
          >
            Ouvrir sur YouTube ↗
          </a>
        </div>
      </div>

      {/* SÉQUENCE 5 (fragment 4) — Question d'ouverture vers la suite */}
      <div
        className={`fragment custom ${styles.stageOpening}`}
        data-fragment-index="4"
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
        <span className={`${styles.dot} ${styles.dot5}`} />
      </div>

      <aside className="notes">
        <p>
          <strong>Séquence 1 (entrée) :</strong> La vidéo YouTube Shorts démarre
          automatiquement en boucle dès l’affichage du slide (et s’arrête en le
          quittant). Laisser le public observer l’allure de Chamikh.
        </p>
        <p>
          <strong>Clic 1 — Son histoire :</strong> Rappeler les repères
          rapportés : lignée des Oulad Youssef (Béni Mellal), étalon agréé par
          la SOREC sous l&apos;impulsion du Moqaddem Taoufik Naciri, réputation
          dans les milieux équestres et utilisation rapportée pour la
          reproduction.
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
          <strong>Clic 4 — Témoignage vidéo (01:22 → 01:52) :</strong> Le prix
          glisse vers le haut et la séquence YouTube d’un témoin du domaine
          démarre automatiquement de 1:22 à 1:52 pour appuyer la crédibilité du
          montant annoncé.
        </p>
        <p>
          <strong>Clic 5 — Transition :</strong> Lire la question d’ouverture
          sans y répondre : « Mais qu&apos;est-ce qui fait qu&apos;un cheval
          peut atteindre une telle valeur ? » puis passer au slide suivant.
        </p>
      </aside>
    </section>
  );
}
