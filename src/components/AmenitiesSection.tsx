import {
  Armchair,
  Leaf,
  PlugZap,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

type Amenity = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const AMENITIES: Amenity[] = [
  {
    icon: Wifi,
    title: "Wi-Fi ความเร็วสูง",
    description:
      "อินเทอร์เน็ตเสถียรทุกที่นั่ง วิดีโอคอลลื่นไหล แม้ในวันที่ร้านเต็ม",
  },
  {
    icon: Armchair,
    title: "เก้าอี้นั่งสบาย",
    description:
      "เก้าอี้และเบาะที่เลือกมาเพื่อการนั่งนาน ๆ นั่งทั้งวันก็ยังรู้สึกเหมือนอยู่บ้าน",
  },
  {
    icon: PlugZap,
    title: "ปลั๊กไฟทุกที่นั่ง",
    description:
      "ปลั๊กไฟและพอร์ต USB-C ประจำทุกโต๊ะ ไม่ต้องลุกเดินหามุมชาร์จ",
  },
  {
    icon: Leaf,
    title: "บรรยากาศสงบ",
    description:
      "เสียงเพลงเบา ๆ ต้นไม้สีเขียว และกติกาง่าย ๆ ของร้าน: ที่นี่ไม่มีใครต้องรีบ",
  },
];

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Small Comforts"
          title="ความสบายเล็ก ๆ ที่คิดมาให้ครบ"
          description="เราตั้งใจให้ที่นี่ตรงข้ามกับออฟฟิศทุกอย่าง ยกเว้นอุปกรณ์ที่จำเป็น ซึ่งเราเตรียมไว้ให้พร้อม"
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AMENITIES.map((amenity, index) => (
            <FadeIn key={amenity.title} delay={index * 0.1}>
              <div className="h-full rounded-2xl border border-cream-200 bg-cream-50 p-7 transition-colors duration-500 hover:border-olive-300">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-olive-100 text-olive-600">
                  <amenity.icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-base font-semibold text-wood-900">
                  {amenity.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-wood-600">
                  {amenity.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
