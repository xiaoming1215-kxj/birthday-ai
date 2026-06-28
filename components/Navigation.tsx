"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/chapter1", label: "初遇" },
  { href: "/memories", label: "回忆" },
  { href: "/future", label: "未来" },
  { href: "/letter", label: "信件" },
  { href: "/ending", label: "结尾" },
];

export default function Navigation() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-deep-blue/80 to-transparent backdrop-blur-sm"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo / Home link */}
        <Link
          href="/"
          className="text-gold text-sm font-serif tracking-wider hover:text-gold-light transition-colors"
        >
          ✦ 关于 熊羽女孩 的一切
        </Link>

        {/* Page indicator */}
        <div className="flex items-center gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-xs font-serif transition-colors hidden sm:block ${
                pathname === item.href
                  ? "text-gold"
                  : "text-soft-cream/40 hover:text-soft-cream/70"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Mobile: show current page */}
          <span className="text-xs text-soft-cream/60 font-serif sm:hidden">
            {navItems.find((n) => n.href === pathname)?.label ?? ""}
          </span>
        </div>
      </div>
    </motion.nav>
  );
}
