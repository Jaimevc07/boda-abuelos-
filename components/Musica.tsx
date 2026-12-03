"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";

export type MusicaHandle = { play: () => void };

const Musica = forwardRef<MusicaHandle, { src: string; visible: boolean }>(function Musica({ src, visible }, ref) {
  const audio = useRef<HTMLAudioElement>(null);
  const [sonando, setSonando] = useState(false);

  useImperativeHandle(ref, () => ({
    play: () => {
      audio.current?.play().then(() => setSonando(true)).catch(() => {});
    },
  }));

  const alternar = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setSonando(true)).catch(() => {});
    else {
      a.pause();
      setSonando(false);
    }
  };

  return (
    <>
      <audio ref={audio} src={src} loop preload="auto" />
      <button className={`musica ${visible ? "is-visible" : ""} ${sonando ? "is-sonando" : ""}`} onClick={alternar} aria-label={sonando ? "Pausar música" : "Reproducir música"}>
        {sonando ? (
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        )}
      </button>
    </>
  );
});

export default Musica;
