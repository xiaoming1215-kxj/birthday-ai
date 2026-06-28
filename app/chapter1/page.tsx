"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const options = [
  { id: "a", text: "迟到" },
  { id: "b", text: "不知道说什么" },
  { id: "c", text: "衣服穿错了" },
  { id: "d", text: "其实全都紧张" },
];

export default function Chapter1Page() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [showNarration, setShowNarration] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
    setTimeout(() => setShowNarration(true), 600);
    setTimeout(() => router.push("/memories"), 3000);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-16">
      <motion.div
        className="max-w-lg w-full text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Chapter Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <span className="text-gold/50 text-xs tracking-[0.5em] uppercase">
            Chapter 01
          </span>
          <div className="w-12 h-px bg-gold/20 mx-auto mt-3 mb-6" />
          <h1 className="text-2xl sm:text-3xl font-serif text-soft-cream leading-relaxed">
            你还记得我们第一次见面时，
            <br />
            我最紧张的是什么吗？
          </h1>
        </motion.div>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {options.map((option, idx) => (
            <motion.button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              className={`
                relative px-6 py-4 rounded-sm border text-sm font-serif tracking-wider
                transition-all duration-500
                ${
                  selected === option.id
                    ? "border-gold/60 bg-gold/10 text-gold"
                    : selected
                    ? "border-white/5 text-soft-cream/30 opacity-30 cursor-not-allowed"
                    : "border-white/10 text-soft-cream/60 hover:border-gold/30 hover:text-soft-cream/90 hover:bg-gold/5"
                }
              `}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + idx * 0.15, duration: 0.5 }}
              whileHover={selected ? {} : { scale: 1.02 }}
              whileTap={selected ? {} : { scale: 0.98 }}
              disabled={!!selected}
            >
              {option.text}

              {selected === option.id && (
                <motion.span
                  className="absolute -top-2 -right-2 text-gold text-xs"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  ✓
                </motion.span>
              )}
            </motion.button>
          ))}
        </div>

        {/* Narration */}
        <AnimatePresence>
          {showNarration && (
            <motion.div
              className="border-t border-gold/10 pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <p className="text-soft-cream/60 text-sm font-serif italic leading-relaxed max-w-md mx-auto">
                "那天的风很普通，
                <br />
                但后来想起来，
                <br />
                原来那是故事的开始。"
              </p>

              {/* Dot pulse */}
              <motion.div
                className="mt-6 flex justify-center gap-1.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1 h-1 rounded-full bg-gold/40"
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
