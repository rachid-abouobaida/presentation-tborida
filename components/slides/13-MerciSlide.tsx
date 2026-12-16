"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import GoldDivider from "@/components/ui/GoldDivider";
import Slide from "@/components/ui/Slide";
import fallbackTbouridaImg from "@/public/images/tbnourida.jpg";

import styles from "./ConclusionSlide.module.css";

const UNESCO_VIDEO_ID = "GPdUgdgIAv4";
const START_SECONDS = 15;

function buildUnescoEmbedUrl(origin: string): string {
  const params = new URLSearchParams({
    start: String(START_SECONDS),
    autoplay: "1",
    mute: "1",
    loop: "1",
    playlist: UNESCO_VIDEO_ID,
    controls: "0",
    disablekb: "1",
    fs: "0",
    iv_load_policy: "3",
    modestbranding: "1",
    playsinline: "1",
    rel: "0",
    enablejsapi: "1",
  });
  if (origin) {
    params.set("origin", origin);
  }
  return `https://www.youtube.com/embed/${UNESCO_VIDEO_ID}?${params.toString()}`;
}

function postYT(
  iframe: HTMLIFrameElement | null,
  payload: Record<string, unknown>
) {
  if (!iframe?.contentWindow) return;
  try {
    iframe.contentWindow.postMessage(JSON.stringify(payload), "*");
  } catch {
    /* Ignorer si l'iframe n'est pas encore chargée. */
  }
}

export default function MerciSlide() {
  const rootRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const iframe = iframeRef.current;
    if (!root || !iframe) return;
    const section = root.closest("section");
    if (!section) return;

    let active = false;
    let ytConnected = false;
    let handshakeTimer: number | null = null;

    const clearHandshake = () => {
      if (handshakeTimer !== null) {
        window.clearInterval(handshakeTimer);
        handshakeTimer = null;
      }
    };

    const sendHandshake = () => {
      if (!active) return;
      postYT(iframe, {
        event: "listening",
        id: "merci-unesco-bg",
        channel: "widget",
      });
      postYT(iframe, {
        event: "command",
        func: "addEventListener",
        args: ["onReady"],
      });
      postYT(iframe, {
        event: "command",
        func: "addEventListener",
        args: ["onStateChange"],
      });
      postYT(iframe, {
        event: "command",
        func: "addEventListener",
        args: ["onError"],
      });
    };

    const forceMutedPlayFromStart = () => {
      if (!active) return;
      postYT(iframe, { event: "command", func: "mute", args: [] });
      postYT(iframe, {
        event: "command",
        func: "seekTo",
        args: [START_SECONDS, true],
      });
      postYT(iframe, { event: "command", func: "playVideo", args: [] });
    };

    const handleYouTubeMessage = (event: MessageEvent) => {
      if (!active) return;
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

      const data = payload as {
        event?: string;
        info?: number | { playerState?: number };
      };

      if (!ytConnected) {
        ytConnected = true;
        clearHandshake();
      }

      if (data.event === "onError") {
        setIsVideoPlaying(false);
        return;
      }

      if (data.event === "onReady") {
        forceMutedPlayFromStart();
        return;
      }

      if (data.event === "onStateChange") {
        if (data.info === 1) {
          setIsVideoPlaying(true);
        } else if (data.info === 0) {
          forceMutedPlayFromStart();
        }
        return;
      }

      if (
        data.event === "infoDelivery" &&
        data.info &&
        typeof data.info === "object"
      ) {
        if (data.info.playerState === 1) {
          setIsVideoPlaying(true);
        } else if (data.info.playerState === 0) {
          forceMutedPlayFromStart();
        }
      }
    };

    const handleIframeLoad = () => {
      if (!active) return;
      sendHandshake();
    };

    const syncSlideState = () => {
      const isPresent = section.classList.contains("present");

      if (isPresent && !active) {
        active = true;
        ytConnected = false;
        setIsVideoPlaying(false);

        if (typeof window !== "undefined" && !window.navigator.onLine) {
          return;
        }

        iframe.src = buildUnescoEmbedUrl(window.location.origin);
        clearHandshake();
        let attempts = 0;
        handshakeTimer = window.setInterval(() => {
          attempts += 1;
          if (!active || ytConnected || attempts > 28) {
            clearHandshake();
            return;
          }
          sendHandshake();
        }, 280);
      } else if (!isPresent && active) {
        active = false;
        ytConnected = false;
        clearHandshake();
        setIsVideoPlaying(false);
        postYT(iframe, { event: "command", func: "pauseVideo", args: [] });
        iframe.setAttribute("src", "about:blank");
        iframe.removeAttribute("src");
      }
    };

    window.addEventListener("message", handleYouTubeMessage);
    iframe.addEventListener("load", handleIframeLoad);

    const observer = new MutationObserver(syncSlideState);
    observer.observe(section, { attributes: true, attributeFilter: ["class"] });
    syncSlideState();

    return () => {
      clearHandshake();
      window.removeEventListener("message", handleYouTubeMessage);
      iframe.removeEventListener("load", handleIframeLoad);
      observer.disconnect();
      if (active) {
        iframe.setAttribute("src", "about:blank");
        iframe.removeAttribute("src");
      }
    };
  }, []);

  return (
    <Slide
      id="merci"
      notes="Clôture de la présentation : remercier le jury et l'auditoire pour leur attention et ouvrir la séance de questions."
    >
      <div
        ref={rootRef}
        className={styles.slide}
        data-video-playing={isVideoPlaying ? "true" : "false"}
      >
        {/* Solution de repli animée en douceur si YouTube ou l'autoplay est bloqué */}
        <div className={styles.fallbackBackdrop} aria-hidden="true">
          <Image
            src={fallbackTbouridaImg}
            alt=""
            fill
            sizes="1920px"
            quality={80}
            className={styles.fallbackImg}
          />
        </div>

        {/* Vidéo UNESCO en arrière-plan (démarrage à 15 s, muet, boucle, sans contrôles) */}
        <div className={styles.videoLayer} aria-hidden="true">
          <iframe
            ref={iframeRef}
            className={styles.videoIframe}
            title="Arrière-plan vidéo UNESCO — La Tbourida"
            tabIndex={-1}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            onError={() => setIsVideoPlaying(false)}
          />
        </div>

        {/* Voile semi-transparent flouté harmonisé avec la charte */}
        <div className={styles.veil} aria-hidden="true" />

        {/* Message central et signature académique */}
        <div className={`${styles.centerStage} ${styles.centerStageMerci}`}>
          <h1 className={`${styles.title} ${styles.titleMerci}`}>
            Merci pour votre attention
          </h1>

          <div className={styles.merciDivider} aria-hidden="true">
            <GoldDivider width={260} />
          </div>

          <div className={styles.merciThemeBlock}>
            <p className={styles.merciSubject}>La Tbourida marocaine</p>
            <p className={styles.merciTagline}>
              Art équestre · Patrimoine vivant · Identité culturelle
            </p>
          </div>

          <p className={styles.merciAuthor}>
            Rachid ABOUOBAIDA · Master SDSI · ENSIAS
          </p>
        </div>
      </div>
    </Slide>
  );
}
