"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/analytics";

interface Props {
  showreel: { src: string; poster: string; captions?: string } | null;
  demo: boolean;
}

/** Showreel module: native <dialog>, never autoplays with sound. */
export function Showreel({ showreel, demo }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => video.current?.pause();
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  if (!showreel && !demo) return null;

  return (
    <>
      <button
        type="button"
        className="showreel-btn"
        onClick={() => {
          dialog.current?.showModal();
          track("showreel_open");
        }}
      >
        <span className="showreel-btn__icon">
          <Icon name="play" />
        </span>
        <span>
          Showreel
          {!showreel ? <small> · démo</small> : null}
        </span>
      </button>
      <dialog
        ref={dialog}
        className="showreel-dialog"
        aria-label="Showreel JadLabs"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="showreel-dialog__inner">
          <form method="dialog" className="showreel-dialog__close">
            <button type="submit" className="round-btn round-btn--light">
              <Icon name="close" />
              <span className="sr-only">Fermer le showreel</span>
            </button>
          </form>
          {showreel ? (
            <video ref={video} controls playsInline preload="metadata" poster={showreel.poster}>
              <source src={showreel.src} type="video/mp4" />
              {showreel.captions ? <track kind="captions" src={showreel.captions} srcLang="fr" label="Français" default /> : null}
            </video>
          ) : (
            <div className="showreel-dialog__empty">
              <p className="display">Showreel à intégrer</p>
              <p>
                Emplacement prévu pour le showreel officiel (MP4 H.264, 16:9, 30–45 s, poster et sous-titres). Ce module est masqué en
                production tant que la vidéo n’est pas fournie.
              </p>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
