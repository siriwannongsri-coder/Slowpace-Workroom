"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "พื้นที่ของเรา", href: "#services" },
  { label: "เมนู", href: "#menu" },
  { label: "แพ็กเกจ", href: "#pricing" },
  { label: "บรรยากาศ", href: "#gallery" },
  { label: "ติดต่อ", href: "#contact" },
] as const;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "border-b border-cream-200 bg-cream-50/80 shadow-sm shadow-wood-200/20 backdrop-blur-lg"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8">
        {/* Brand */}
        <Link
          href="#hero"
          className="flex items-center gap-2.5 text-wood-900"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-olive-500 text-cream-50">
            <Coffee size={18} strokeWidth={1.8} />
          </span>
          <span className="text-lg font-semibold tracking-tight">
            Slowpace <span className="font-light text-wood-500">Workroom</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-wood-600 transition-colors duration-300 hover:text-olive-600"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#gallery"
          className="hidden rounded-full bg-wood-800 px-6 py-2.5 text-sm font-medium text-cream-50 transition-colors duration-300 hover:bg-olive-600 lg:inline-block"
        >
          ดูบรรยากาศร้าน
        </Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={isMenuOpen ? "ปิดเมนู" : "เปิดเมนู"}
          className="text-wood-800 lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden border-b border-cream-200 bg-cream-50/95 backdrop-blur-lg lg:hidden"
          >
            <ul className="space-y-1 px-5 pb-6 pt-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-wood-700 transition-colors hover:bg-cream-100 hover:text-olive-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="#gallery"
                  className="block rounded-full bg-wood-800 px-6 py-3 text-center text-base font-medium text-cream-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  ดูบรรยากาศร้าน
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
