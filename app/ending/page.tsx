"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Fireworks from "@/components/Fireworks";
import AnimatedText from "@/components/AnimatedText";

export default function EndingPage() {
  const router = useRouter();
  const [showText, setShowText] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [hasVideo, setHasVideo] = useState(false);

  useEffect(() => {
    // Check if video exists
    fetch("/videos/final.mp4")
      .then((res) => {
        if (res.ok) setHasVideo(true);
      })
      .catch(() => {});

    // Show text after a brief moment
    const textTimer = setTimeout(() => setShowText(true), 500);

    // Show button after text animation completes
    const buttonTimer = setTimeout(() => setShowButton(true), 6000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(buttonTimer);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Fireworks Background */}
      <Fireworks />

      {/* Video (if exists) */}
      {hasVideo && (
        <div className="fixed inset-0 z-0 pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-20"
          >
            <source src="/videos/final.mp4" type="video/mp4" />
          </video>
        </div>
      )}

      {/* Overlay gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep-blue/60 via-transparent to-deep-blue/60 z-0 pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 text-center max-w-lg">
        {showText && (
          <AnimatedText
            texts={[
              "Happy Birthday",
              "熊羽",
              "谢谢你来到我的世界。",
              "未来的故事，还想继续和你一起写。",
            ]}
            className="text-soft-cream font-serif leading-relaxed"
            delay={0.5}
            charDelay={0.04}
          />
        )}

        {/* Decorative line after text */}
        {showButton && (
          <motion.div
            className="w-16 h-px bg-gold/30 mx-auto mt-10"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6 }}
          />
        )}

        {/* Replay Button */}
        {showButton && (
          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <button
              onClick={() => router.push("/")}
              className="px-8 py-3 border border-gold/30 rounded-sm text-gold text-sm tracking-[0.2em] font-serif
                         hover:bg-gold/10 transition-all duration-500"
            >
              再看一次
            </button>
          </motion.div>
        )}
      </div>

      {/* Bottom credit */}
      {showButton && (
        <motion.div
          className="absolute bottom-8 text-soft-cream/20 text-xs font-serif tracking-wider z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          ✦  with love ✦
        </motion.div>
      )}
    </div>
  );
}
