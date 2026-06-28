"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MemoryPhoto {
  image: string;
  title: string;
  caption: string;
}

interface PhotoModalProps {
  photo: MemoryPhoto;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", damping: 25, stiffness: 300 },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.2 },
  },
};

export default function PhotoModal({
  photo,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}: PhotoModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center"
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Content */}
        <motion.div
          className="relative z-10 mx-4 max-w-2xl w-full"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute -top-10 right-0 text-soft-cream/60 hover:text-soft-cream transition-colors text-2xl"
            aria-label="关闭"
          >
            ✕
          </button>

          {/* Image */}
          <div className="bg-deep-navy/80 rounded-lg overflow-hidden border border-gold/20 shadow-2xl">
            <div className="relative aspect-[4/3] bg-deep-blue">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/photos/${photo.image}`}
                alt={photo.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Caption */}
            <div className="p-6 text-center">
              <h3 className="text-gold text-lg font-serif mb-2">
                {photo.title}
              </h3>
              <p className="text-soft-cream/80 text-sm font-serif leading-relaxed">
                {photo.caption}
              </p>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between px-6 pb-6">
              <button
                onClick={onPrev}
                className="text-soft-cream/60 hover:text-gold transition-colors text-sm font-serif disabled:opacity-20 disabled:cursor-not-allowed"
                disabled={currentIndex === 0}
              >
                ← 上一张
              </button>

              <span className="text-soft-cream/40 text-xs font-serif">
                {currentIndex + 1} / {totalCount}
              </span>

              <button
                onClick={onNext}
                className="text-soft-cream/60 hover:text-gold transition-colors text-sm font-serif disabled:opacity-20 disabled:cursor-not-allowed"
                disabled={currentIndex === totalCount - 1}
              >
                下一张 →
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
