"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

import GoldDivider from "@/components/ui/GoldDivider";
import MoroccanStar from "@/components/ui/MoroccanStar";
import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import tbouridaFallbackImg from "@/public/images/tbnourida.jpg";

import styles from "./VideoSlide.module.css";

const VIDEO_ID = "OOOY5vlFi0E";
const START_SECONDS = 105; // 01:45
const END_SECONDS = 125; // 02:05
const WATCH_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}&t=${START_SECONDS}s`;
const THUMB_MAXRES = `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`;
const THUMB_HQ = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`;

function buildEmbedUrl(origin: string): string {
  const params = new URLSearchParams({
    start: String(START_SECONDS),
    end: String(END_SECONDS),
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    enablejsapi: "1",
    fs: "1",
  });
  if (origin) {
    params.set("origin", origin);
  }
  return `https://www.youtube.com/embed/${VIDEO_ID}?${params.toString()}`;
}

export default function VideoSlide() {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerMarkerRef = useRef<HTMLSpanElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [embedOrigin, setEmbedOrigin] = useState("");
  const [thumbSrc, setThumbSrc] = useState<string>(THUMB_MAXRES);
  const [isImmersive, setIsImmersive] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [embedBlocked, setEmbedBlocked] = useState(false);
  const [playNonce, setPlayNonce] = useState(0);

  const wasPresentRef = useRef(false);
  const prevFragmentVisibleRef = useRef(false);
  const enteredNativeFsRef = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setEmbedOrigin(window.location.origin);
      if (!window.navigator.onLine) {
        setThumbSrc(tbouridaFallbackImg.src);
      }
    }
  }, []);

  const requestNativeFullscreen = useCallback(() => {
    const docEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };
    if (!docEl || document.fullscreenElement) return;
    try {
      const req = docEl.requestFullscreen
        ? docEl.requestFullscreen()
        : docEl.webkitRequestFullscreen?.();
      enteredNativeFsRef.current = true;
      if (req && typeof (req as Promise<void>).catch === "function") {
        (req as Promise<void>).catch(() => {
          enteredNativeFsRef.current = false;
        });
      }
    } catch {
      enteredNativeFsRef.current = false;
    }
  }, []);

  const exitNativeFullscreen = useCallback(() => {
    if (!enteredNativeFsRef.current) return;
    enteredNativeFsRef.current = false;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {
        /* Ignorer si le plein écran a déjà été quitté */
      });
    }
  }, []);

  const returnToSlide = useCallback(
    (markAsEnded: boolean) => {
      const iframe = iframeRef.current;
      if (iframe) {
        try {
          iframe.contentWindow?.postMessage(
            JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
            "*"
          );
        } catch {
          /* Ignorer */
        }
        if (document.activeElement === iframe) {
          iframe.blur();
        }
      }
      setIsVideoReady(false);
      setIsImmersive(false);
      if (markAsEnded) {
        setHasEnded(true);
      }
      // Sortie douce du plein écran natif après le repli de la miniature
      window.setTimeout(() => {
        exitNativeFullscreen();
      }, 320);
    },
    [exitNativeFullscreen]
  );

  const startImmersivePlayback = useCallback(() => {
    if (typeof window !== "undefined" && !window.navigator.onLine) {
      setEmbedBlocked(true);
      setIsVideoReady(false);
      setIsImmersive(true);
      return;
    }
    setEmbedBlocked(false);
    setHasEnded(false);
    setIsVideoReady(false);
    setPlayNonce((n) => n + 1);
    setIsImmersive(true);
    requestNativeFullscreen();
  }, [requestNativeFullscreen]);

  // Demande le plein écran de façon synchrone sur le geste clavier Suivant (avant la mutation Reveal.js)
  useEffect(() => {
    const root = rootRef.current;
    const marker = triggerMarkerRef.current;
    if (!root || !marker) return;
    const section = root.closest("section");
    if (!section) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!section.classList.contains("present")) return;
      if (marker.classList.contains("visible")) return;
      if (
        event.key === "ArrowRight" ||
        event.key === " " ||
        event.key === "PageDown" ||
        event.key === "Enter"
      ) {
        requestNativeFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [requestNativeFullscreen]);

  // Synchronise les 5 étapes avec Reveal.js (fragment 0 = expansion plein écran + lecture auto, clic suivant = slide 19)
  useEffect(() => {
    const root = rootRef.current;
    const marker = triggerMarkerRef.current;
    if (!root || !marker) return;
    const section = root.closest("section");
    if (!section) return;

    const syncFromReveal = () => {
      const isPresent = section.classList.contains("present");
      const fragVisible = marker.classList.contains("visible");
      const wasPresent = wasPresentRef.current;
      const prevFrag = prevFragmentVisibleRef.current;

      wasPresentRef.current = isPresent;
      prevFragmentVisibleRef.current = fragVisible;

      if (!isPresent) {
        if (wasPresent) {
          exitNativeFullscreen();
          setIsImmersive(false);
          setIsVideoReady(false);
          setHasEnded(false);
          setEmbedBlocked(false);
        }
        return;
      }

      // Arrivée directe par retour arrière depuis le slide 19 : rester calmement sur la miniature
      if (!wasPresent && fragVisible) {
        setIsImmersive(false);
        setIsVideoReady(false);
        setHasEnded(true);
        return;
      }

      // Arrivée normale sur le slide 18 : titre, introduction et miniature vidéo
      if (!fragVisible) {
        exitNativeFullscreen();
        setIsImmersive(false);
        setIsVideoReady(false);
        setHasEnded(false);
        setEmbedBlocked(false);
        return;
      }

      // Clic sur Suivant : passage progressif de la miniature en plein écran + lecture auto à 01:45
      if (fragVisible && !prevFrag) {
        startImmersivePlayback();
      }
    };

    const observer = new MutationObserver(syncFromReveal);
    observer.observe(section, { attributes: true, attributeFilter: ["class"] });
    observer.observe(marker, { attributes: true, attributeFilter: ["class"] });

    syncFromReveal();

    return () => observer.disconnect();
  }, [exitNativeFullscreen, startImmersivePlayback]);

  // Détecte le démarrage, la fin à 02:05 (125 s) ou un blocage YouTube pour revenir au slide 18
  useEffect(() => {
    if (!isImmersive || embedBlocked) return;
    const iframe = iframeRef.current;
    if (!iframe) return;

    let hasStartedPlaying = false;
    let ytConnected = false;
    let handshakeInterval: number | null = null;

    const clearHandshake = () => {
      if (handshakeInterval !== null) {
        window.clearInterval(handshakeInterval);
        handshakeInterval = null;
      }
    };

    const sendHandshake = () => {
      if (!iframe.contentWindow) return;
      try {
        iframe.contentWindow.postMessage(
          JSON.stringify({
            event: "listening",
            id: "tbourida-passe-fullscreen",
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
        iframe.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func: "addEventListener",
            args: ["onError"],
          }),
          "*"
        );
      } catch {
        /* Ignorer si l'iframe n'est pas encore prête. */
      }
    };

    const handleMessage = (event: MessageEvent) => {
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

      if (data.event === "onError") {
        setEmbedBlocked(true);
        return;
      }

      if (data.event === "onStateChange") {
        if (data.info === 1) {
          hasStartedPlaying = true;
          setIsVideoReady(true);
        } else if (data.info === 0) {
          returnToSlide(true);
        }
        return;
      }

      if (
        data.event === "infoDelivery" &&
        data.info &&
        typeof data.info === "object"
      ) {
        const { playerState, currentTime } = data.info;
        if (playerState === 1) {
          hasStartedPlaying = true;
          setIsVideoReady(true);
        }
        if (
          playerState === 0 ||
          (hasStartedPlaying &&
            typeof currentTime === "number" &&
            currentTime >= END_SECONDS - 0.15)
        ) {
          returnToSlide(true);
        }
      }
    };

    const onIframeLoad = () => {
      sendHandshake();
      clearHandshake();
      handshakeInterval = window.setInterval(() => {
        if (ytConnected) {
          clearHandshake();
          return;
        }
        sendHandshake();
      }, 350);
    };

    window.addEventListener("message", handleMessage);
    iframe.addEventListener("load", onIframeLoad);
    onIframeLoad();

    return () => {
      clearHandshake();
      window.removeEventListener("message", handleMessage);
      iframe.removeEventListener("load", onIframeLoad);
    };
  }, [isImmersive, embedBlocked, playNonce, returnToSlide]);

  // Si l'utilisateur quitte manuellement le plein écran natif (Échap), revenir proprement au slide 18
  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement && enteredNativeFsRef.current) {
        enteredNativeFsRef.current = false;
        if (isImmersive && !embedBlocked) {
          returnToSlide(true);
        }
      }
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, [isImmersive, embedBlocked, returnToSlide]);

  const handleThumbnailError = useCallback(() => {
    setThumbSrc((current) => {
      if (current === THUMB_MAXRES) return THUMB_HQ;
      return tbouridaFallbackImg.src;
    });
  }, []);

  const handleThumbnailLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      // YouTube renvoie une miniature grise 120×90 si maxresdefault n'existe pas
      if (
        thumbSrc === THUMB_MAXRES &&
        e.currentTarget.naturalWidth > 0 &&
        e.currentTarget.naturalWidth <= 120
      ) {
        setThumbSrc(THUMB_HQ);
      }
    },
    [thumbSrc]
  );

  const embedUrl = buildEmbedUrl(embedOrigin);

  return (
    <Slide
      id="video"
      notes={
        <>
          <p>
            <strong>1. Arrivée :</strong> Titre « Une passe de Tbourida »,
            courte introduction et miniature 16:9 de la vidéo.
          </p>
          <p>
            <strong>2–3. Clic Suivant :</strong> La miniature passe en plein
            écran avec une transition douce légèrement ralentie (1,3 s) et lance
            automatiquement l’extrait YouTube de 01:45 à 02:05.
          </p>
          <p>
            <strong>4. Fin de la vidéo (02:05) :</strong> Retour automatique à
            la miniature et à l’habillage du slide 18.
          </p>
          <p>
            <strong>5. Clic suivant :</strong> Navigation normale de Reveal.js
            vers le slide 19.
          </p>
        </>
      }
    >
      <div
        ref={rootRef}
        className={styles.slide}
        data-immersive={isImmersive ? "true" : "false"}
        data-video-ready={isVideoReady ? "true" : "false"}
      >
        {/* Fragment unique : déclenche l'expansion plein écran + lecture auto (le clic suivant passe au slide 19) */}
        <span
          ref={triggerMarkerRef}
          className={`fragment custom ${styles.simMarker}`}
          data-fragment-index="0"
          aria-hidden="true"
        />

        <div className={styles.bgAtmosphere} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />
        <div className={styles.warmGlow} aria-hidden="true" />
        <SlideFrame />

        {/* En-tête : titre, sous-titre et courte introduction */}
        <header className={styles.introHeader}>
          <p className={styles.eyebrow}>
            <span className={styles.diamond} aria-hidden="true" />
            III · La Tbourida en pratique
            <span className={styles.diamond} aria-hidden="true" />
          </p>
          <h1 className={styles.title}>Une passe de Tbourida</h1>
          <p className={styles.subtitle}>
            De la maîtrise des cavaliers à la synchronisation de la Talqa.
          </p>
          <GoldDivider className={styles.headerDivider} width={340} />
          <p className={styles.introText}>
            Après les repères et les simulations, observons une prestation
            réelle sur le Mehrek : la tenue de la ligne, l’élan collectif et
            l’instant précis de la détonation.
          </p>
        </header>

        {/* Conteneur unique : miniature 16:9 centrée → expansion ralentie plein écran + lecteur YouTube */}
        <div className={styles.cinemaMorph}>
          {/* Miniature visible à l'arrivée (cliquable aussi pour lancer/revoir) */}
          <div
            className={styles.thumbnailLayer}
            onClick={() => {
              if (!isImmersive) {
                startImmersivePlayback();
              }
            }}
            role="button"
            tabIndex={isImmersive ? -1 : 0}
            aria-label="Lancer l’extrait vidéo Une passe de Tbourida en plein écran"
            onKeyDown={(e) => {
              if (!isImmersive && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                startImmersivePlayback();
              }
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbSrc}
              alt="Miniature de la vidéo Une passe de Tbourida"
              className={styles.thumbnailImg}
              onLoad={handleThumbnailLoad}
              onError={handleThumbnailError}
            />
            <div className={styles.thumbnailScrim} aria-hidden="true" />
            <div className={styles.playEmblem} aria-hidden="true">
              <span className={styles.playTriangle} />
            </div>
            <div className={styles.thumbCaptionBar}>
              <span className={styles.thumbBadge}>
                <MoroccanStar
                  className={styles.thumbBadgeStar}
                  strokeWidth={4}
                />
                01:45 → 02:05 · 20 s
              </span>
              <span className={styles.thumbLabel}>Extrait réel · Mehrek</span>
            </div>
          </div>

          {/* Lecteur YouTube monté automatiquement au passage en plein écran */}
          {isImmersive && !embedBlocked ? (
            <>
              <iframe
                key={`yt-immersive-${playNonce}`}
                ref={iframeRef}
                className={styles.videoIframe}
                src={embedUrl}
                title="Une passe de Tbourida — extrait vidéo (01:45 à 02:05)"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                onError={() => setEmbedBlocked(true)}
              />

              <div className={styles.immersiveToolbar}>
                <span className={styles.toolbarChip}>01:45 → 02:05</span>
                <button
                  type="button"
                  className={styles.toolbarBtn}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    setEmbedBlocked(true);
                  }}
                >
                  Lecteur bloqué ?
                </button>
                <button
                  type="button"
                  className={styles.toolbarBtn}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    returnToSlide(true);
                  }}
                >
                  Retour au slide
                </button>
              </div>
            </>
          ) : null}

          {/* Affichage de remplacement propre si YouTube bloque la lecture intégrée */}
          {isImmersive && embedBlocked ? (
            <div className={styles.fallbackBox}>
              <Image
                src={tbouridaFallbackImg}
                alt="Sorba de Tbourida lors d’une passe"
                fill
                sizes="1920px"
                quality={80}
                className={styles.fallbackImg}
              />
              <div className={styles.fallbackScrim} aria-hidden="true" />
              <div className={styles.fallbackContent}>
                <p className={styles.fallbackKicker}>
                  Extrait vidéo · 01:45 → 02:05 (20 s)
                </p>
                <p className={styles.fallbackTitle}>
                  Lecture intégrée indisponible
                </p>
                <p className={styles.fallbackText}>
                  YouTube bloque la lecture intégrée dans cet environnement ou
                  la connexion est indisponible. Vous pouvez ouvrir directement
                  l’extrait calé à 01:45 sur YouTube.
                </p>
                <div className={styles.fallbackActions}>
                  <a
                    className={styles.primaryBtn}
                    href={WATCH_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ouvrir sur YouTube (01:45) ↗
                  </a>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      startImmersivePlayback();
                    }}
                  >
                    Réessayer
                  </button>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      returnToSlide(true);
                    }}
                  >
                    Retour au slide 18
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Barre inférieure discrète après le visionnage (sans texte d'instruction avant lecture) */}
        {hasEnded ? (
          <div className={styles.bottomStrip}>
            <span className={styles.completedBadge}>
              Extrait visionné · 01:45 → 02:05
            </span>
            <button
              type="button"
              className={styles.replayBtn}
              onClick={(e) => {
                e.currentTarget.blur();
                startImmersivePlayback();
              }}
            >
              ↺ Revoir l’extrait
            </button>
            <a
              className={styles.externalLink}
              href={WATCH_URL}
              target="_blank"
              rel="noreferrer"
            >
              YouTube ↗
            </a>
          </div>
        ) : null}
      </div>
    </Slide>
  );
}
