import { Star } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { IMAGES } from "@/lib/images";

type MenuItem = {
  image: { src: string; alt: string };
  name: string;
  nameEn: string;
  description: string;
  price: string;
  recommended?: boolean;
};

const MENU_ITEMS: MenuItem[] = [
  {
    image: IMAGES.menu.icedAmericano,
    name: "อเมริกาโน่เย็น",
    nameEn: "Iced Americano",
    description:
      "กาแฟดำเย็นรสสะอาด ขมกำลังดี สำหรับบ่ายที่อยากค่อย ๆ กลับมามีสมาธิ",
    price: "110",
  },
  {
    image: IMAGES.menu.hotLatte,
    name: "ลาเต้ร้อน",
    nameEn: "Hot Latte",
    description:
      "นมสดตีฟองนุ่มกับลาเต้อาร์ตทีละแก้ว อุ่น ๆ เหมือนได้เริ่มเช้าใหม่ช้า ๆ อีกครั้ง",
    price: "120",
  },
  {
    image: IMAGES.menu.matchaLatte,
    name: "มัทฉะลาเต้",
    nameEn: "Matcha Latte",
    description:
      "มัทฉะโทนเข้มแบบเกียวโต ตีมือทีละถ้วย เสิร์ฟกับนมสดในแก้วเซรามิกอุ่น ๆ",
    price: "130",
    recommended: true,
  },
  {
    image: IMAGES.menu.butterCroissant,
    name: "ครัวซองต์เนยสด",
    nameEn: "Butter Croissant",
    description:
      "อบใหม่ทุกเช้าด้วยเนยสดแท้ กรอบนอกนุ่มใน เพื่อนที่เข้ากันดีกับกาแฟทุกแก้ว",
    price: "95",
  },
  {
    image: IMAGES.menu.signatureDrip,
    name: "Slowpace Signature Drip",
    nameEn: "House Signature",
    description:
      "เบลนด์เฉพาะของร้าน ดริปสดทีละแก้ว เสิร์ฟทั้งถาดให้คุณค่อย ๆ รินและค่อย ๆ ดื่ม",
    price: "195",
    recommended: true,
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="bg-cream-100 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Today's Menu"
          title="เมนูที่ตั้งใจชง อบ และเสิร์ฟทุกวัน"
          description="เมนูเรียบง่ายที่เราเลือกวัตถุดิบและวิธีเสิร์ฟให้เข้ากับเวลาที่คุณอยากอยู่กับตัวเองให้นานขึ้น"
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {MENU_ITEMS.map((item, index) => (
            <FadeIn key={item.name} delay={(index % 3) * 0.12}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream-200 bg-cream-50 transition-shadow duration-500 hover:shadow-md hover:shadow-wood-200/30">
                <div className="relative aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {item.recommended && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-olive-500/95 px-3.5 py-1.5 text-xs font-semibold text-cream-50">
                      <Star size={13} fill="currentColor" />
                      เมนูแนะนำ
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-500">
                        {item.nameEn}
                      </p>
                      <h3 className="mt-1.5 text-lg font-semibold text-wood-900">
                        {item.name}
                      </h3>
                    </div>
                    <p className="shrink-0 text-lg font-semibold text-olive-600">
                      {item.price}
                      <span className="ml-1 text-xs font-normal text-wood-500">
                        บาท
                      </span>
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-wood-600">
                    {item.description}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-10 text-center text-sm text-wood-500">
          เมนูบางรายการหมุนเวียนตามฤดูกาล
          สามารถสอบถามเมนูพิเศษประจำวันได้ที่หน้าบาร์
        </FadeIn>
      </div>
    </section>
  );
}
