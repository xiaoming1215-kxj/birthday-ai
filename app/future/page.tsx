"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Wish {
  id: string;
  emoji: string;
  title: string;
  description: string;
}

const wishes: Wish[] = [
  {
    id: "travel",
    emoji: "🚄",
    title: "旅游",
    description:
      "从北到南，把整个中国走一遍。春天去江南看烟雨，夏天去大理吹风，秋天去喀纳斯看层林尽染，冬天去哈尔滨看冰灯。每个城市都留下我们的脚印，每张车票都是我们故事的一页。",
  },
  {
    id: "pets",
    emoji: "🐾",
    title: "一起养猫又养狗",
    description:
      "猫会有一个奇怪的名字，狗也是。下班回家，狗在门口摇着尾巴扑过来，猫远远地看一眼，假装不在乎，等我们坐下才慢慢走过来蹭蹭。周末早晨它们挤到床上抢位置，狗要摸摸头，猫要钻被窝。四个人吵吵闹闹地过日子。",
  },
  {
    id: "live_together",
    emoji: "🏠",
    title: "同居",
    description:
      "有一个不大但温馨的小窝，一起挑窗帘，一起逛宜家。周末的早上谁先起床谁做早餐，晚上窝在沙发上看电影看到睡着。吵架了也不会冷战太久，因为知道冰箱里还放着对方爱吃的水果。",
  },
  {
    id: "cook",
    emoji: "🍳",
    title: "学会做一道拿手菜",
    description:
      "厨房会乱成一团，面粉会沾到你的鼻尖。那道菜可能不够完美，但我们会笑着说「下次会更好」。后来每一次做这道菜，都会想起这个笨拙又温暖的晚上。",
  },
];

export default function FuturePage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleWish = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6">
      <motion.div
        className="max-w-xl mx-auto text-center mb-14"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-gold/50 text-xs tracking-[0.5em] uppercase">
          Future
        </span>
        <div className="w-12 h-px bg-gold/20 mx-auto mt-3 mb-4" />
        <h1 className="text-2xl sm:text-3xl font-serif text-soft-cream mb-3">
          未来愿望馆
        </h1>
        <p className="text-soft-cream/40 text-sm font-serif italic leading-relaxed max-w-sm mx-auto">
          还有一些路想和你一起走。
          <br />
          点开看看，未来的某个我们。
        </p>
      </motion.div>

      {/* Wishes */}
      <div className="max-w-lg mx-auto space-y-4">
        {wishes.map((wish, idx) => (
          <motion.div
            key={wish.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + idx * 0.12, duration: 0.5 }}
          >
            <button
              onClick={() => toggleWish(wish.id)}
              className="w-full text-left"
            >
              <motion.div
                className={`
                  border rounded-sm p-5 transition-colors duration-500
                  ${
                    expandedId === wish.id
                      ? "border-gold/40 bg-gold/5"
                      : "border-white/5 hover:border-white/10 bg-deep-navy/30"
                  }
                `}
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Header */}
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{wish.emoji}</span>
                  <span
                    className={`font-serif text-base transition-colors duration-500 ${
                      expandedId === wish.id
                        ? "text-gold"
                        : "text-soft-cream/80"
                    }`}
                  >
                    {wish.title}
                  </span>
                  <motion.span
                    className="ml-auto text-soft-cream/30 text-sm"
                    animate={{ rotate: expandedId === wish.id ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    +
                  </motion.span>
                </div>

                {/* Expanded Description */}
                <AnimatePresence>
                  {expandedId === wish.id && (
                    <motion.div
                      className="mt-5 pt-5 border-t border-gold/10"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <p className="text-soft-cream/60 text-sm font-serif leading-relaxed">
                        {wish.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <motion.p
        className="text-center text-soft-cream/20 text-xs font-serif mt-12 tracking-wider"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        "未来很长，我想慢慢来。"
      </motion.p>
    </div>
  );
}
