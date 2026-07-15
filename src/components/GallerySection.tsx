"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/images";

/**
 * Bento layout for 6 photos on a 3-column grid:
 * ┌───────────┬─────┐
 * │           │  2  │
 * │     1     ├─────┤
 * │           │  3  │
 * ├─────┬─────┬─────┤
 * │  4  │  5  │  6  │
 * └─────┴─────┴─────┘
 * `stretch` items drop their aspect ratio on desktop and fill the row height.
 */
const BENTO_LAYOUT = [
  { span: "lg:col-span-2 lg:row-span-2", stretch: true },
  { span: "", stretch: false },
  { span: "", stretch: false },
  { span: "", stretch: false },
  { span: "", stretch: false },
  { span: "", stretch: false },
] as const;

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photoCount = IMAGES.gallery.length;

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? null : (index - 1 + photoCount) % photoCount,
    );
  }, [photoCount]);

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index === null ? null : (index + 1) % photoCount));
  }, [photoCount]);

  // Keyboard controls + scroll lock while the lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex === null ? null : IMAGES.gallery[activeIndex];

  return (
    <section id="gallery" className="bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Inside Slowpace"
          title="บรรยากาศที่ต้องมาสัมผัสเอง"
          description="มุมโปรดมุมใหม่ของคุณอาจกำลังรออยู่ที่นี่"
        />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
          {IMAGES.gallery.map((photo, index) => {
            const layout = BENTO_LAYOUT[index] ?? BENTO_LAYOUT[3];
            return (
              <FadeIn
                key={photo.src}
                delay={(index % 3) * 0.12}
                className={layout.span}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`ดูภาพขนาดเต็ม: ${photo.alt}`}
                  className={`group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-500 ${
                    layout.stretch ? "lg:aspect-auto lg:h-full" : ""
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={
                      layout.span
                        ? "(min-width: 1024px) 66vw, 100vw"
                        : "(min-width: 1024px) 33vw, 100vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-wood-900/0 transition-colors duration-500 group-hover:bg-wood-900/10" />
                </button>
              </FadeIn>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-wood-900/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="ภาพบรรยากาศขนาดเต็ม"
          >
            {/* Close */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="ปิดหน้าต่างภาพ"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors duration-300 hover:bg-cream-50/25"
            >
              <X size={22} />
            </button>

            {/* Prev / Next */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrev();
              }}
              aria-label="ภาพก่อนหน้า"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors duration-300 hover:bg-cream-50/25 sm:left-6"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="ภาพถัดไป"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors duration-300 hover:bg-cream-50/25 sm:right-6"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image */}
            <motion.figure
              key={activePhoto.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="flex max-h-full w-full max-w-5xl flex-col items-center"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative h-[70vh] w-full overflow-hidden rounded-2xl bg-wood-800/40 sm:h-[78vh]">
                {/* unoptimized: เสิร์ฟไฟล์ต้นฉบับจาก /public ตรง ๆ — แสดงทันทีแม้ใน dev mode
                    (ถ้าใช้ optimizer รูป PNG ใหญ่จะถูกบีบอัดสดตอนเปิด ทำให้จอว่างหลายวินาที) */}
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="100vw"
                  priority
                  unoptimized
                  className="object-contain"
                />
              </div>
              <figcaption className="mt-4 flex items-center gap-3 text-sm text-cream-100/90">
                <span>{activePhoto.alt}</span>
                <span className="rounded-full bg-cream-50/10 px-3 py-1 text-xs tabular-nums">
                  {(activeIndex ?? 0) + 1} / {photoCount}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
