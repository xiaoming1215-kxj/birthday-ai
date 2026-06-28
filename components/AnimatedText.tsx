"use client";

import { motion } from "framer-motion";

interface AnimatedTextProps {
  texts: string[];
  className?: string;
  delay?: number;
  charDelay?: number;
}

export default function AnimatedText({
  texts,
  className = "",
  delay = 0,
  charDelay = 0.03,
}: AnimatedTextProps) {
  return (
    <div className={className}>
      {texts.map((line, lineIdx) => (
        <p key={lineIdx} className="mb-2">
          {line.split("").map((char, charIdx) => (
            <motion.span
              key={charIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: delay + (lineIdx * line.length + charIdx) * charDelay,
                duration: 0.05,
                ease: "easeOut",
              }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </p>
      ))}
    </div>
  );
}
