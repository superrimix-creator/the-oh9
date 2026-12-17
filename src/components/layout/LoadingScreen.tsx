"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import styles from "./LoadingScreen.module.css";

declare global {
  interface Window {
    __THEOH9_INTRO_START__?: number;
  }
}

type LoadingScreenProps = {
  enabled?: boolean;
  storageKey?: string;
  minimumVisibleDuration?: number;
  enterDuration?: number;
  exitDuration?: number;
};

const DEFAULT_STORAGE_KEY = "theoh9:intro-crest-v1";

export function LoadingScreen({
  enabled = true,
  storageKey = DEFAULT_STORAGE_KEY,
  minimumVisibleDuration = 700,
  enterDuration = 420,
  exitDuration = 300,
}: LoadingScreenProps) {
  const [phase, setPhase] = useState<"visible" | "exiting" | "hidden">(
    "visible",
  );

  useEffect(() => {
    if (!enabled) return;

    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    const startedAt = window.__THEOH9_INTRO_START__ ?? performance.now();

    try {
      if (sessionStorage.getItem(storageKey)) {
        hideTimer = setTimeout(() => setPhase("hidden"), 0);
        return;
      }

      sessionStorage.setItem(storageKey, "true");
    } catch {
      // The intro still works when storage is unavailable.
    }

    const beginExit = () => {
      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, minimumVisibleDuration - elapsed);

      exitTimer = setTimeout(() => {
        setPhase("exiting");
        hideTimer = setTimeout(() => setPhase("hidden"), exitDuration);
      }, remaining);
    };

    if (document.readyState === "complete") {
      beginExit();
    } else {
      window.addEventListener("load", beginExit, { once: true });
    }

    return () => {
      window.removeEventListener("load", beginExit);
      if (exitTimer) clearTimeout(exitTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [enabled, exitDuration, minimumVisibleDuration, storageKey]);

  if (!enabled || phase === "hidden") return null;

  const timing = {
    "--loading-enter-duration": `${enterDuration}ms`,
    "--loading-exit-duration": `${exitDuration}ms`,
  } as CSSProperties;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem(${JSON.stringify(
            storageKey,
          )})){document.documentElement.dataset.oh9Intro="seen"}else{window.__THEOH9_INTRO_START__=performance.now()}}catch(e){window.__THEOH9_INTRO_START__=performance.now()}`,
        }}
      />
      <div
        className={`${styles.screen} ${
          phase === "exiting" ? styles.exiting : ""
        }`}
        style={timing}
        aria-hidden="true"
      >
        <div className={styles.logo}>
          <Image src="/pt-logo.webp" alt="THE OH9" width={240} height={240} priority unoptimized style={{display:"block",filter:"invert(1)",width:"min(58vw,240px)",height:"auto"}} />
        </div>
      </div>
    </>
  );
}
