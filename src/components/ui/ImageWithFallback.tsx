"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Coffee } from "lucide-react";

type ImageWithFallbackProps = ImageProps & {
  /** คลาสของกล่อง fallback — ใช้ปรับโทนให้เข้ากับพื้นหลัง section */
  fallbackClassName?: string;
};

/**
 * Next Image ที่แสดงกล่อง placeholder เรียบ ๆ แทนเมื่อโหลดรูปไม่สำเร็จ
 * เพื่อให้ layout ไม่แตกระหว่างที่ asset จริงยังไม่ถูกวางลง /public
 */
export default function ImageWithFallback({
  fallbackClassName = "bg-cream-200 text-wood-400",
  alt,
  ...props
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-center justify-center ${fallbackClassName}`}
      >
        <Coffee size={30} strokeWidth={1.5} />
      </div>
    );
  }

  return <Image alt={alt} {...props} onError={() => setFailed(true)} />;
}
