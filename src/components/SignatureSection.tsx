import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { IMAGES } from "@/lib/images";

type SignatureItem = {
  image: { src: string; alt: string };
  number: string;
  name: string;
  nameEn: string;
  description: string;
  detail: string;
  note: string;
};

const SIGNATURE_ITEMS: SignatureItem[] = [
  {
    image: IMAGES.signature[0],
    number: "01",
    name: "คลาวด์ลาเต้",
    nameEn: "Cloud Latte",
    description:
      "ก้อนเมฆลอยอยู่บนกาแฟ — แก้วใสทรงเตี้ยกับกาแฟเข้ม ๆ ด้านล่าง ปิดทับด้วยฟองนมหนานุ่มจนล้นขอบแก้วนิด ๆ",
    detail:
      "โรยผงนมบาง ๆ แต้มมาร์ชเมลโลว์ก้อนเล็ก จิบแรกคือความนุ่มก่อนเจอกาแฟ",
    note: "ฟองนมตีสดใหม่ทีละแก้ว",
  },
  {
    image: IMAGES.signature[1],
    number: "02",
    name: "สโลว์ซันไรส์",
    nameEn: "Slow Sunrise",
    description:
      "พระอาทิตย์ขึ้นในแก้วเดียว — น้ำส้มคั้นสดเป็นชั้นล่าง เอสเพรสโซค่อย ๆ ไล่ลงมาจากด้านบน เกิดเป็นสีไล่ระดับเหมือนฟ้ายามเช้า",
    detail: "เสิร์ฟกับน้ำแข็งทรงกลมและส้มสไลซ์เต็มวง",
    note: "คนก่อนดื่ม ให้เช้าของคุณค่อย ๆ สว่าง",
  },
  {
    image: IMAGES.signature[2],
    number: "03",
    name: "มัทฉะการ์เดน",
    nameEn: "Matcha Garden",
    description:
      "สวนมัทฉะในแก้วใส — มัทฉะเข้มสองชั้นซ้อนกัน ปิดหน้าด้วยวิปครีมสีเขียวอ่อนนุ่มเบา",
    detail:
      "โรยมัทฉะครัมเบิลกรุบ ๆ และแต่งใบไม้เล็ก ๆ เหมือนยกสวนญี่ปุ่นมาไว้ตรงหน้า",
    note: "มัทฉะเกรดพิธีการจากเกียวโต",
  },
  {
    image: IMAGES.signature[3],
    number: "04",
    name: "เวิร์กรูมโฟลต",
    nameEn: "Workroom Float",
    description:
      "เมนูประจำร้านที่ตั้งชื่อตามบ้านของมันเอง — โคลด์บรูว์สกัดเย็น 18 ชั่วโมง ลอยด้วยไอศกรีมวานิลลาเนื้อแน่น",
    detail:
      "เสียบคุกกี้โฮมเมดไว้ด้านบน พร้อมไม้คนกาแฟให้ค่อย ๆ คนละลายไปด้วยกัน",
    note: "หวานมันกำลังดี คู่บ่ายวันทำงานยาว ๆ",
  },
];

export default function SignatureSection() {
  return (
    <section id="signature" className="bg-wood-900 py-24 text-cream-100 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-olive-300">
            House Signature
          </p>
          <h2 className="text-3xl font-semibold leading-snug text-cream-50 sm:text-4xl">
            ซิกเนเจอร์ที่มีแค่ที่นี่
          </h2>
          <p className="mt-4 text-base leading-relaxed text-wood-200 sm:text-lg">
            สี่เมนูที่เราภูมิใจที่สุด คิดค้นและปรับสูตรกันในร้านนี้เอง —
            ถ้ามาครั้งแรก เริ่มจากหนึ่งในสี่ตัวนี้ไม่มีพลาด
          </p>
        </FadeIn>

        <div className="mt-20 space-y-20 lg:space-y-24">
          {SIGNATURE_ITEMS.map((item, index) => {
            const isReversed = index % 2 === 1;
            return (
              <FadeIn key={item.nameEn}>
                <article
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    isReversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* รูปอยู่ก่อนข้อความใน DOM — mobile จึงเห็นรูปก่อนเสมอ */}
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div>
                    <p className="text-6xl font-light text-wood-700/80 sm:text-7xl">
                      {item.number}
                    </p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-olive-300">
                      {item.nameEn}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-cream-50 sm:text-3xl">
                      {item.name}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-wood-200">
                      {item.description}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-wood-300">
                      {item.detail}
                    </p>
                    <p className="mt-6 inline-block rounded-full border border-wood-700 px-4 py-2 text-sm text-olive-200">
                      {item.note}
                    </p>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
