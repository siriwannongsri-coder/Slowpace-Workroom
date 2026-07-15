import Image from "next/image";
import { Check } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/images";

type Space = {
  image: { src: string; alt: string };
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
};

const SPACES: Space[] = [
  {
    image: IMAGES.services.hotdesk,
    title: "Window Work Desk",
    subtitle: "มุมทำงานริมหน้าต่าง",
    description:
      "โต๊ะไม้ แสงธรรมชาติ และพื้นที่ส่วนตัวพอดี ๆ สำหรับวันที่ต้องการโฟกัสกับงานให้นานขึ้น",
    highlights: [
      "โต๊ะกว้างสำหรับโน้ตบุ๊ก",
      "ปลั๊กไฟใกล้ทุกที่นั่ง",
      "แสงธรรมชาติตลอดวัน",
    ],
  },
  {
    image: IMAGES.services.meeting,
    title: "Living Room Meeting",
    subtitle: "มุมนั่งคุยงานแบบห้องนั่งเล่น",
    description:
      "พื้นที่สบาย ๆ สำหรับคุยงานกลุ่มเล็ก โดยไม่รู้สึกเหมือนกำลังนั่งอยู่ในห้องประชุม",
    highlights: [
      "เหมาะสำหรับ 2–6 คน",
      "เก้าอี้และโซฟานั่งสบาย",
      "บรรยากาศเป็นส่วนตัว",
    ],
  },
  {
    image: IMAGES.services.coffee,
    title: "Slow Bar",
    subtitle: "มุมกาแฟดริป",
    description:
      "กาแฟดริปสดทีละแก้ว พร้อมพื้นที่ให้คุณค่อย ๆ ดู ค่อย ๆ ดื่ม และไม่ต้องรีบไปไหน",
    highlights: [
      "House Blend ของร้าน",
      "ดริปสดตามออเดอร์",
      "พูดคุยกับบาริสต้าได้",
    ],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Spaces"
          title="สามมุมโปรด ในจังหวะที่เป็นของคุณ"
          description="จะตั้งใจทำงาน คุยงานเบา ๆ หรือแค่อยากนั่งกับกาแฟดี ๆ เราเตรียมพื้นที่ไว้ให้แต่ละวันของคุณไม่ต้องเหมือนกัน"
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {SPACES.map((space, index) => (
            <FadeIn key={space.title} delay={index * 0.12}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream-200 bg-white transition-shadow duration-500 hover:shadow-md hover:shadow-wood-200/30">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={space.image.src}
                    alt={space.image.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-500">
                    {space.title}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-wood-900">
                    {space.subtitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-wood-600">
                    {space.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-cream-200 pt-5">
                    {space.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-wood-700"
                      >
                        <Check
                          size={16}
                          className="mt-0.5 shrink-0 text-olive-500"
                          strokeWidth={2.5}
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
