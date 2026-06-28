"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useMusic } from "@/components/MusicContext";

export default function LandingPage() {
  const { startMusic } = useMusic();

  const handleStart = () => {
    startMusic();
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6">
      {/* Decorative top gradient */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-gold/5 to-transparent pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />

      {/* Main Content */}
      <motion.div
        className="text-center max-w-xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {/* Decorative */}
        <motion.div
          className="text-gold/40 text-sm tracking-[0.8em] mb-8"
          initial={{ opacity: 0, letterSpacing: "-0.1em" }}
          animate={{ opacity: 0.6, letterSpacing: "0.8em" }}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          ✦ HAPPY BIRTHDAY ✦
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-serif text-soft-cream mb-6 tracking-wide leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          关于{" "}
          <span className="text-gold">熊羽</span>{" "}
          的一切
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-soft-cream/50 text-base sm:text-lg font-serif italic leading-relaxed mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          "有些故事值得被重新讲一遍。"
        </motion.p>

        {/* Divider */}
        <motion.div
          className="w-16 h-px bg-gold/40 mx-auto mb-10"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        />

        {/* Start Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <Link href="/chapter1" onClick={handleStart}>
            <motion.button
              className="relative px-10 py-4 border border-gold/40 rounded-sm text-gold text-sm tracking-[0.3em] font-serif 
                         overflow-hidden group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 group-hover:text-deep-blue transition-colors duration-500">
                开始冒险
              </span>
              <motion.div
                className="absolute inset-0 bg-gold"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Bottom decorative */}
      <motion.div
        className="absolute bottom-8 text-soft-cream/20 text-xs tracking-[0.5em] font-serif"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1, delay: 2.5 }}
      >
        ✦  scroll  ✦
      </motion.div>
    </div>
  );
}
