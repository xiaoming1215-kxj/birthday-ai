"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface EnvelopeProps {
  letterContent: string;
  herName?: string;
}

export default function Envelope({ letterContent, herName }: EnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => setShowLetter(true), 800);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[60vh]">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="envelope"
            className="relative cursor-pointer group"
            onClick={handleOpen}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6 }}
          >
            {/* Envelope Body */}
            <div className="w-72 h-48 bg-deep-navy/80 border border-gold/30 rounded-sm relative shadow-2xl">
              {/* Flap */}
              <div className="absolute top-0 left-0 right-0 h-0">
                <div
                  className="w-0 h-0 mx-auto"
                  style={{
                    borderLeft: "144px solid transparent",
                    borderRight: "144px solid transparent",
                    borderBottom: "80px solid rgba(22, 33, 62, 0.9)",
                    transform: "translateY(-1px)",
                  }}
                />
              </div>

              {/* Seal */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-12 h-12 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
                  <span className="text-gold text-lg">♥</span>
                </div>
              </div>
            </div>

            {/* Hint text */}
            <motion.p
              className="text-soft-cream/50 text-sm mt-6 font-serif text-center"
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              点击打开信封 ✦
            </motion.p>
          </motion.div>
        ) : showLetter ? (
          <motion.div
            key="letter"
            className="w-full max-w-lg mx-auto"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="bg-soft-cream/5 backdrop-blur-sm border border-gold/20 rounded-lg p-8 shadow-2xl">
              {/* Letter Header */}
              <div className="text-center mb-8">
                <div className="text-gold text-3xl mb-2">✧</div>
                <h2 className="text-gold text-xl font-serif tracking-wider">
                  {new Date().getFullYear()} 年 · 生日
                </h2>
              </div>

              {/* Letter Body */}
              <div className="space-y-4">
                {letterContent.split("\n\n").map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    className="text-soft-cream/90 leading-relaxed font-handwriting text-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + idx * 0.2, duration: 0.6 }}
                  >
                    {paragraph.startsWith("亲爱的") ||
                    paragraph.startsWith("致") ||
                    paragraph.startsWith("To") ? (
                      <span className="text-gold">{paragraph}</span>
                    ) : (
                      paragraph
                    )}
                  </motion.p>
                ))}
              </div>

              {/* Letter Footer */}
              <motion.div
                className="mt-8 text-right text-soft-cream/60 font-handwriting text-base"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                <p>—</p>
              </motion.div>
            </div>

            {/* Decorative divider */}
            <div className="text-center mt-8 text-gold/30 text-2xl tracking-[0.5em]">
              ~ ~ ~
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
