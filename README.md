# Slowpace Workroom ☕

**Landing Page คาเฟ่นั่งทำงานสไตล์ Japanese Minimalist — Warm & Cozy**

> คาเฟ่เงียบ ๆ ที่มีโต๊ะทำงานสบาย กาแฟดริป และขนมโฮมเมด
> สำหรับวันที่คุณอยากมีสมาธิ โดยไม่ต้องนั่งอยู่ในออฟฟิศ

🔗 **Live Demo:** [slowpace-workroom.vercel.app](https://slowpace-workroom.vercel.app/)

![Hero — พื้นที่สำหรับงาน กาแฟ และจังหวะที่ไม่ต้องรีบ](docs/screenshots/hero.png)

## แนวคิดการออกแบบ

**Japanese Slow Living × Quiet Work Café × Thoughtful Coffee**

เว็บไซต์ถูกออกแบบให้เป็น Lifestyle Editorial Website — เน้นรูปภาพ, whitespace,
และโทนภาษาที่นุ่ม ชวนคุย ผูกกับแนวคิดเรื่อง *จังหวะ เวลา และความไม่เร่งรีบ*
ตลอดทั้งหน้า หลีกเลี่ยงกลิ่นอายของ SaaS landing page และ coworking corporate

### ระบบสี

| กลุ่ม | โทน | บทบาท |
|---|---|---|
| `cream` | ครีมอบอุ่น `#fbf9f4` – `#e2d4bd` | พื้นหลังหลัก สลับ 2 ระดับระหว่าง section |
| `wood` | น้ำตาลไม้ `#dccdb6` – `#2e241c` | ตัวหนังสือ, ปุ่มหลัก, section เข้ม (Signature / Footer) |
| `olive` | เขียวมะกอก `#eef0e1` – `#4d5530` | Accent เฉพาะจุด — eyebrow, ไอคอน, hover |

ฟอนต์: [Anuphan](https://fonts.google.com/specimen/Anuphan) (รองรับภาษาไทย) ผ่าน `next/font`

## Sections

| Section | รายละเอียด |
|---|---|
| **Navbar** | โปร่งใสบน Hero → frosted glass เมื่อเลื่อน, hamburger menu บนมือถือ |
| **Hero** | ภาพเต็มจอ + gradient ครีม, ข้อความ fade-in แบบ stagger |
| **Our Spaces** | 3 มุมของร้าน — Window Work Desk / Living Room Meeting / Slow Bar |
| **Menu** | การ์ดเมนู 6 รายการ พร้อมราคาและ badge เมนูแนะนำ |
| **House Signature** | 4 เมนูซิกเนเจอร์ สไตล์ editorial บนพื้นไม้เข้ม รูปสลับซ้าย–ขวา |
| **Amenities** | 4 ความสบายพื้นฐาน — ไอคอนมินิมอลบนการ์ดเรียบ |
| **Pricing** | Day Pass / Monthly Member / Meeting & Workshop Zone |
| **Gallery** | Bento grid 6 รูป + lightbox กดดูภาพเต็ม (คีย์บอร์ด + swipe-friendly) |
| **Footer** | เวลาทำการตัวอย่าง, ลิงก์สำรวจเว็บ, โซเชียล, concept disclosure |

![House Signature — คู่เมนูที่นิยามความเป็น Slowpace](docs/screenshots/signature.png)

![Gallery — Bento grid บรรยากาศร้าน](docs/screenshots/gallery.png)

## Tech Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS v4** — design tokens ทั้งหมดอยู่ใน `@theme` ที่ `src/app/globals.css`
- **Framer Motion** — scroll-triggered reveal, stagger, lightbox transition (รองรับ `prefers-reduced-motion`)
- **Lucide React** — ไอคอนเส้นมินิมอล
- **next/image** — optimize รูปอัตโนมัติ พร้อม alt ภาษาไทยแบบ SEO ทุกรูป
- **Metadata API** — SEO + Open Graph + Twitter Card ครบ

## เริ่มต้นใช้งาน

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## โครงสร้างโปรเจกต์

```
src/
├── app/
│   ├── globals.css        # Tailwind v4 @theme — ระบบสี cream/wood/olive
│   ├── layout.tsx         # ฟอนต์ Anuphan + SEO/OG Metadata
│   ├── icon.svg           # favicon แก้วกาแฟ (ตามโลโก้)
│   └── page.tsx           # ประกอบทุก section
├── components/
│   ├── Navbar.tsx … FooterSection.tsx   # section ละไฟล์
│   └── ui/
│       ├── FadeIn.tsx             # scroll-reveal wrapper
│       ├── SectionHeading.tsx     # eyebrow + heading + คำโปรย
│       └── ImageWithFallback.tsx  # กัน layout แตกเมื่อรูปหาย
└── lib/
    ├── images.ts          # ทะเบียนรูปทั้งหมด (path + alt) ที่เดียว
    └── site.ts            # ลิงก์ภายนอก (โซเชียล)
```

รูปภาพทั้งหมดอยู่ใน `public/images/` แยกโฟลเดอร์ตาม section
(`hero/`, `services/`, `menu/`, `signature/`, `gallery/`)

---

> **หมายเหตุ:** Slowpace Workroom เป็นโปรเจกต์เว็บไซต์คอนเซปต์เพื่อการนำเสนอผลงานออกแบบ
> ไม่มีสถานที่ให้บริการจริง
