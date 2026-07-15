"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { IMAGES } from "@/lib/images";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.22, delayChildren: 0.25 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export default function HeroSection() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center">
      {/* Background image + warm cream gradient (ซ้าย → ขวา) */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={IMAGES.hero.background.src}
          alt={IMAGES.hero.background.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream-50/95 via-cream-50/75 to-cream-50/25" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream-50 to-transparent" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto w-full max-w-6xl px-5 pb-24 pt-32 sm:px-8"
      >
        <motion.p
          variants={itemVariants}
          className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-olive-600"
        >
          Cozy Café · Quiet Workroom
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="max-w-2xl text-4xl font-semibold leading-[1.25] text-wood-900 sm:text-5xl sm:leading-[1.2] lg:text-6xl"
        >
          พื้นที่สำหรับงาน กาแฟ
          <br />
          และ<span className="text-olive-600">จังหวะที่ไม่ต้องรีบ</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-6 max-w-xl text-base leading-relaxed text-wood-600 sm:text-lg"
        >
          คาเฟ่เงียบ ๆ ที่มีโต๊ะทำงานสบาย กาแฟดริป และขนมโฮมเมด
          สำหรับวันที่คุณอยากมีสมาธิ โดยไม่ต้องนั่งอยู่ในออฟฟิศ
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="#menu"
            className="inline-flex items-center justify-center rounded-full bg-wood-800 px-8 py-4 text-base font-medium text-cream-50 transition-colors duration-300 hover:bg-olive-600"
          >
            ดูเมนูของเรา
          </Link>
          <Link
            href="#gallery"
            className="inline-flex items-center justify-center rounded-full border border-wood-300 bg-cream-50/60 px-8 py-4 text-base font-medium text-wood-700 transition-colors duration-300 hover:border-olive-500 hover:text-olive-600"
          >
            ดูบรรยากาศร้าน
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll cue — เรียบและช้า */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-wood-400"
        >
          <ChevronDown size={24} strokeWidth={1.2} />
        </motion.div>
      </motion.div>
    </section>
  );
}
