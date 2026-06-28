"use client";

import { motion } from "framer-motion";
import Envelope from "@/components/Envelope";

interface LetterClientProps {
  letterContent: string;
}

export default function LetterClient({ letterContent }: LetterClientProps) {
  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6">
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-gold/50 text-xs tracking-[0.5em] uppercase">
          Letter
        </span>
        <div className="w-12 h-px bg-gold/20 mx-auto mt-3" />
      </motion.div>

      <Envelope letterContent={letterContent} />
    </div>
  );
}
