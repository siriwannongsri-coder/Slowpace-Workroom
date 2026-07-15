import Link from "next/link";
import {
  Clock,
  Coffee,
  Facebook,
  Instagram,
  MessageCircle,
} from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { SITE } from "@/lib/site";

/** เวลาทำการตัวอย่างเพื่อประกอบงานออกแบบเท่านั้น */
const SAMPLE_OPENING_HOURS = [
  { days: "จันทร์ – ศุกร์", hours: "08:00 – 20:00 น." },
  { days: "เสาร์ – อาทิตย์", hours: "09:00 – 18:00 น." },
  { days: "วันหยุดนักขัตฤกษ์", hours: "10:00 – 17:00 น." },
] as const;

const EXPLORE_LINKS = [
  { label: "พื้นที่ของเรา", href: "#services" },
  { label: "เมนูของเรา", href: "#menu" },
  { label: "แพ็กเกจ", href: "#pricing" },
  { label: "บรรยากาศร้าน", href: "#gallery" },
] as const;

const SOCIAL_LINKS = [
  {
    label: "Instagram ของ Slowpace Workroom",
    href: SITE.social.instagram,
    icon: Instagram,
  },
  {
    label: "Facebook ของ Slowpace Workroom",
    href: SITE.social.facebook,
    icon: Facebook,
  },
  {
    label: "LINE Official ของ Slowpace Workroom",
    href: SITE.social.line,
    icon: MessageCircle,
  },
] as const;

export default function FooterSection() {
  return (
    <footer id="contact" className="bg-wood-900 text-cream-100">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <FadeIn>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-olive-500 text-cream-50">
                  <Coffee size={18} strokeWidth={1.8} />
                </span>
                <span className="text-lg font-semibold">
                  Slowpace{" "}
                  <span className="font-light text-wood-300">Workroom</span>
                </span>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-wood-200">
                คาเฟ่เงียบ ๆ ย่านใกล้บ้าน ที่มีโต๊ะทำงานสบาย กาแฟดริป
                และขนมโฮมเมดที่ตั้งใจทำ สำหรับวันที่อยากช้าลงสักหน่อย
              </p>
              <div className="mt-6 flex gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <Link
                    key={social.href}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-wood-700 text-wood-300 transition-colors duration-300 hover:border-olive-500 hover:text-olive-500"
                  >
                    <social.icon size={18} />
                  </Link>
                ))}
              </div>
            </div>

            {/* Sample opening hours */}
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-olive-300">
                <Clock size={16} />
                Sample Opening Hours
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {SAMPLE_OPENING_HOURS.map((slot) => (
                  <li key={slot.days} className="flex flex-col">
                    <span className="text-wood-300">{slot.days}</span>
                    <span className="font-medium text-cream-100">
                      {slot.hours}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-wood-400">
                เวลาทำการตัวอย่างเพื่อประกอบงานออกแบบ
              </p>
            </div>

            {/* Explore */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-olive-300">
                Explore Slowpace
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-wood-300 transition-colors duration-300 hover:text-olive-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>

        <div className="mt-16 border-t border-wood-700 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-xs text-wood-400 sm:flex-row">
            <p>© 2026 Slowpace Workroom สงวนลิขสิทธิ์</p>
            <p>ทำงานอย่างมีคุณภาพ ในจังหวะที่เป็นของคุณ</p>
          </div>
          <p className="mt-4 text-center text-xs leading-relaxed text-wood-400 sm:text-left">
            Slowpace Workroom
            เป็นโปรเจกต์เว็บไซต์คอนเซปต์เพื่อการนำเสนอผลงานออกแบบ
            ไม่มีสถานที่ให้บริการจริง
          </p>
        </div>
      </div>
    </footer>
  );
}
