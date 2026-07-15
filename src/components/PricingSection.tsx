import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

type Plan = {
  name: string;
  nameEn: string;
  price: string;
  unit: string;
  description: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "รายวัน · กาแฟ + ที่นั่ง",
    nameEn: "Day Pass",
    price: "350",
    unit: "บาท / วัน",
    description:
      "สำหรับวันที่อยากเปลี่ยนบรรยากาศ จ่ายครั้งเดียว นั่งได้ทั้งวัน พร้อมกาแฟแก้วโปรด",
    features: [
      "นั่งได้ทั้งวันตลอดเวลาทำการ",
      "กาแฟหรือเครื่องดื่มจากสโลว์บาร์ 1 แก้ว",
      "Wi-Fi ความเร็วสูงไม่จำกัด",
      "ส่วนลดเครื่องดื่มแก้วถัดไป 10%",
    ],
    ctaLabel: "ซื้อ Day Pass",
  },
  {
    name: "สมาชิกรายเดือน",
    nameEn: "Monthly Member",
    price: "4,900",
    unit: "บาท / เดือน",
    description:
      "สำหรับคนที่อยากมีมุมโปรดประจำ — มาเมื่อไหร่ก็มีที่นั่งอุ่น ๆ รออยู่",
    features: [
      "แวะมาได้ทุกวันตลอดเวลาทำการ",
      "ชาและกาแฟดำ รีฟิลฟรีทุกวัน",
      "ส่วนลดมุมนั่งคุยงาน 20%",
      "สิทธิ์จองมุมโปรดล่วงหน้า",
      "ขนมอบโฮมเมดต้อนรับทุกสัปดาห์",
    ],
    ctaLabel: "สมัครสมาชิก",
    featured: true,
  },
  {
    name: "มุมนั่งคุยงาน & เวิร์กช็อป",
    nameEn: "Meeting & Workshop Zone",
    price: "450",
    unit: "บาท / ชั่วโมง",
    description:
      "เหมามุมห้องนั่งเล่นไว้สำหรับกลุ่มของคุณ นั่งคุยงานหรือจัดเวิร์กช็อปเล็ก ๆ แบบสบาย ๆ",
    features: [
      "รองรับกลุ่ม 2–6 คน",
      "ไวท์บอร์ดและอุปกรณ์พื้นฐาน",
      "บริการเสิร์ฟเครื่องดื่มถึงโซน",
      "จองขั้นต่ำ 1 ชั่วโมง ยกเลิกฟรีล่วงหน้า 24 ชม.",
    ],
    ctaLabel: "จองมุมล่วงหน้า",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-cream-100 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Stay Your Way"
          title="แพ็กเกจที่เรียบง่าย ตรงไปตรงมา"
          description="ไม่มีค่าธรรมเนียมแอบแฝง เลือกแบบที่เข้ากับจังหวะชีวิตของคุณได้เลย"
        />

        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
          {PLANS.map((plan, index) => (
            <FadeIn key={plan.nameEn} delay={index * 0.12} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-2xl p-8 ${
                  plan.featured
                    ? "border-2 border-olive-500 bg-cream-50 shadow-lg shadow-olive-200/30"
                    : "border border-cream-200 bg-cream-50 shadow-sm shadow-wood-200/15"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-olive-500 px-4 py-1.5 text-xs font-semibold text-cream-50">
                    <Sparkles size={14} />
                    คุ้มค่าที่สุด
                  </span>
                )}

                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-500">
                  {plan.nameEn}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-wood-900">
                  {plan.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-wood-600">
                  {plan.description}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-5xl font-semibold tracking-tight text-wood-900">
                    {plan.price}
                  </span>
                  <span className="text-sm text-wood-500">{plan.unit}</span>
                </div>

                <ul className="mt-7 flex-1 space-y-3 border-t border-cream-200 pt-7">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-wood-700"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-olive-500"
                        strokeWidth={2.5}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="#contact"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-wood-800 px-6 py-3.5 text-sm font-medium text-cream-50 transition-colors duration-300 hover:bg-olive-600"
                >
                  {plan.ctaLabel}
                </Link>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-10 text-center text-sm text-wood-500">
          ราคารวม VAT แล้ว · นักเรียนและนักศึกษารับส่วนลด 15%
        </FadeIn>
      </div>
    </section>
  );
}
