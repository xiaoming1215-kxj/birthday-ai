"use client";

import { createContext, useContext, useRef, useState, useCallback, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Howl } from "howler";

interface MusicContextType {
  hasStarted: boolean;
  musicOn: boolean;
  startMusic: () => void;
  toggleMusic: () => void;
}

const MusicContext = createContext<MusicContextType>({
  hasStarted: false, musicOn: false,
  startMusic: () => {}, toggleMusic: () => {},
});
export const useMusic = () => useContext(MusicContext);

const TRACK_MAP: Record<string, { src: string; name: string }> = {
  "/":          { src: "/music/river.mp3",        name: "River Flows in You" },
  "/memories":  { src: "/music/nuvole.mp3",       name: "Nuvole Bianche" },
};

const FADE_MS = 1500;
const TARGET_VOL = 0.5;

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const howlRef = useRef<Howl | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  const startMusic = useCallback(() => {
    setHasStarted(true);
  }, []);

  const toggleMusic = useCallback(() => {
    setMusicOn((prev) => {
      const next = !prev;
      const h = howlRef.current;
      if (h && h.playing()) {
        if (next) {
          h.fade(0, TARGET_VOL, FADE_MS);
        } else {
          h.fade(TARGET_VOL, 0, FADE_MS);
          setTimeout(() => h.pause(), FADE_MS);
        }
      }
      return next;
    });
  }, []);

  // Fade out and stop current
  const fadeOutCurrent = useCallback(() => {
    return new Promise<void>((resolve) => {
      const h = howlRef.current;
      if (h && h.playing()) {
        h.fade(TARGET_VOL, 0, FADE_MS);
        setTimeout(() => { h.stop(); resolve(); }, FADE_MS);
      } else {
        resolve();
      }
    });
  }, []);

  // Play a new track with fade in
  const playTrack = useCallback((src: string) => {
    const h = new Howl({
      src: [src],
      loop: true,
      volume: 0,
      preload: true,
    });
    h.play();
    h.fade(0, TARGET_VOL, FADE_MS);
    howlRef.current = h;
    setMusicOn(true);
  }, []);

  // Route change → switch music (only after user has started)
  useEffect(() => {
    if (!hasStarted) return;
    const track = TRACK_MAP[pathname];
    if (!track) return; // no mapped track → keep current music playing

    let cancelled = false;
    const doSwitch = async () => {
      await fadeOutCurrent();
      if (!cancelled) playTrack(track.src);
    };
    doSwitch();

    return () => { cancelled = true; };
  }, [pathname, hasStarted, fadeOutCurrent, playTrack]);

  // Start initial track when user clicks "开始冒险"
  useEffect(() => {
    if (!hasStarted) return;
    const track = TRACK_MAP[pathname] || TRACK_MAP["/"];
    if (track) playTrack(track.src);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasStarted]);

  return (
    <MusicContext.Provider value={{ hasStarted, musicOn, startMusic, toggleMusic }}>
      {children}
    </MusicContext.Provider>
  );
}
