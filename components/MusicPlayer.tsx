"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useMusic } from "@/components/MusicContext";

const TRACK_LABELS: Record<string, string> = {
  "/": "River Flows in You",
  "/memories": "Nuvole Bianche",
};

export default function MusicPlayer() {
  const pathname = usePathname();
  const { hasStarted, musicOn, toggleMusic } = useMusic();
  const trackLabel = TRACK_LABELS[pathname];

  if (!trackLabel || !hasStarted) return null;

  return (
    <motion.button
      onClick={toggleMusic}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full border border-gold/30 
                 bg-deep-blue/60 backdrop-blur-md flex flex-col items-center justify-center
                 text-gold/60 hover:text-gold hover:border-gold/60
                 transition-all duration-300 shadow-lg group"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={musicOn ? "暂停音乐" : "播放音乐"}
    >
      {musicOn ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="1" y1="1" x2="23" y2="23" />
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      )}

      {/* Track label tooltip */}
      <span className="absolute -top-8 right-0 text-[10px] text-gold/40 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        {musicOn ? trackLabel : "已暂停"}
      </span>

      {/* Visual pulse when playing */}
      {musicOn && (
        <motion.span
          className="absolute inset-0 rounded-full border border-gold/20"
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </motion.button>
  );
}
