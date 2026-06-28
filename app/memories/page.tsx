"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PhotoModal from "@/components/PhotoModal";
import memoriesData from "@/generated/memories.json";

interface MemoryPhoto {
  image: string;
  title: string;
  caption: string;
}

const memories: MemoryPhoto[] = memoriesData as MemoryPhoto[];

export default function MemoriesPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + memories.length) % memories.length : 0
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % memories.length : 0
    );
  };

  const handleClose = () => setSelectedIndex(null);

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6">
      {/* Header */}
      <motion.div
        className="text-center mb-14"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-gold/50 text-xs tracking-[0.5em] uppercase">
          Memories
        </span>
        <div className="w-12 h-px bg-gold/20 mx-auto mt-3 mb-4" />
        <h1 className="text-2xl sm:text-3xl font-serif text-soft-cream mb-3">
          回忆馆
        </h1>
        <p className="text-soft-cream/40 text-sm font-serif italic">
          {memories.length} 个被珍藏的瞬间
        </p>
      </motion.div>

      {/* Photo Grid */}
      {memories.length === 0 ? (
        <div className="text-center text-soft-cream/30 font-serif py-20">
          还没有添加回忆照片。
          <br />
          请将照片放入 <span className="text-gold/50">memories/</span> 文件夹并执行{" "}
          <span className="text-gold/50">npm run generate</span>。
        </div>
      ) : (
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {memories.map((photo, index) => (
              <motion.button
                key={photo.image}
                onClick={() => setSelectedIndex(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-sm bg-deep-navy/50 border border-white/5 
                           hover:border-gold/30 transition-colors duration-500 cursor-pointer text-left"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
              >
                {/* Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/photos/${photo.image}`}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Overlay on hover */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-deep-blue/80 via-transparent to-transparent 
                              opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4"
                >
                  <h3 className="text-soft-cream text-sm font-serif mb-1">
                    {photo.title}
                  </h3>
                  <p className="text-soft-cream/60 text-xs font-serif line-clamp-2">
                    {photo.caption}
                  </p>
                </div>

                {/* Index badge */}
                <div className="absolute top-2 right-2 text-soft-cream/20 text-xs font-serif">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {selectedIndex !== null && memories[selectedIndex] && (
        <PhotoModal
          photo={memories[selectedIndex]}
          currentIndex={selectedIndex}
          totalCount={memories.length}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </div>
  );
}
