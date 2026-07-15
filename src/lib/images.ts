/**
 * Central registry of all local image assets.
 * Physical files live in /public — paths below match the actual .png files.
 * Every entry carries a Thai, SEO-optimized alt text used by <Image />.
 */
export const IMAGES = {
  hero: {
    /** Wide view of the cafe bar & seating — recommended ≥ 2000×1300px */
    background: {
      src: "/images/hero/hero-bg.png",
      alt: "มุมกว้างของบาร์กาแฟและโซนที่นั่งภายใน Slowpace Workroom คาเฟ่นั่งทำงานสไตล์ญี่ปุ่นมินิมอล โทนไม้อบอุ่น",
    },
  },
  services: {
    /** Window Work Desk — มุมทำงานริมหน้าต่าง */
    hotdesk: {
      src: "/images/services/hotdesk.png",
      alt: "มุมทำงานริมหน้าต่าง โต๊ะไม้รับแสงธรรมชาติ ใน Slowpace Workroom คาเฟ่นั่งทำงาน",
    },
    /** Living Room Meeting — มุมนั่งคุยงานแบบห้องนั่งเล่น */
    meeting: {
      src: "/images/services/meeting.png",
      alt: "มุมนั่งคุยงานแบบห้องนั่งเล่น โซฟาและเก้าอี้นั่งสบายในบรรยากาศอบอุ่นเป็นส่วนตัว",
    },
    /** Slow Bar — มุมกาแฟดริป */
    coffee: {
      src: "/images/services/coffee.png",
      alt: "มุมสโลว์บาร์ บาริสต้ากำลังดริปกาแฟสดทีละแก้วตามออเดอร์",
    },
  },
  menu: {
    icedAmericano: {
      src: "/images/menu/menu-1-Iced-Americano.png",
      alt: "อเมริกาโน่เย็น กาแฟดำหอมเข้มในแก้วใส เมนูประจำของ Slowpace Workroom",
    },
    hotLatte: {
      src: "/images/menu/menu-2-hot-latte.png",
      alt: "ลาเต้ร้อนลาเต้อาร์ตนุ่มละมุน ในแก้วเซรามิกโทนอบอุ่น",
    },
    matchaLatte: {
      src: "/images/menu/menu-3-Matcha-Latte.png",
      alt: "มัทฉะลาเต้เข้มข้นโทนเกียวโต เสิร์ฟในบรรยากาศคาเฟ่มินิมอล",
    },
    butterCroissant: {
      src: "/images/menu/menu-4-Croissant-Set.png",
      alt: "ครัวซองต์เนยสดอบใหม่ บนจานเซรามิกสไตล์ญี่ปุ่น",
    },
    signatureDrip: {
      src: "/images/menu/menu-5-Signature-Table-Shot.png",
      alt: "Slowpace Signature Drip กาแฟดริปเบลนด์เฉพาะของร้าน เสิร์ฟพร้อมเหยือกแก้วบนถาดไม้",
    },
  },
  signature: [
    {
      src: "/images/signature/Signature-01-Cloud-Latte.png",
      alt: "Cloud Latte ลาเต้ก้อนเมฆ ฟองนมหนานุ่มล้นขอบแก้วใสทรงเตี้ย โรยผงนมและมาร์ชเมลโลว์ก้อนเล็ก",
    },
    {
      src: "/images/signature/Signature-02-Slow-Sunrise.png",
      alt: "Slow Sunrise กาแฟส้มไล่สีเหมือนพระอาทิตย์ขึ้น ชั้นส้มด้านล่าง เอสเพรสโซด้านบน พร้อมส้มสไลซ์และน้ำแข็งทรงกลม",
    },
    {
      src: "/images/signature/Signature-03-Matcha-Garden.png",
      alt: "Matcha Garden มัทฉะสองชั้นกับวิปครีมสีเขียวอ่อน โรยมัทฉะครัมเบิลและใบไม้เล็ก ๆ เหมือนสวนญี่ปุ่นในแก้ว",
    },
    {
      src: "/images/signature/Signature-05-Workroom-Float.png",
      alt: "Workroom Float โคลด์บรูว์ลอยไอศกรีมวานิลลา เสียบคุกกี้ด้านบน พร้อมไม้คนกาแฟ เมนูประจำร้าน Slowpace Workroom",
    },
  ],
  gallery: [
    {
      src: "/images/gallery/vibe-1.png",
      alt: "ภายในร้าน Slowpace Workroom มุมรับแสงแดดอ่อน ๆ พร้อมต้นไม้สีเขียว บรรยากาศคาเฟ่มินิมอลสไตล์ญี่ปุ่น",
    },
    {
      src: "/images/gallery/vibe-2.png",
      alt: "มุมอ่านหนังสือริมหน้าต่าง เงียบสงบ เหมาะกับการนั่งทำงานนาน ๆ",
    },
    {
      src: "/images/gallery/vibe-3.png",
      alt: "รายละเอียดของแก้วกาแฟและงานคราฟต์บนโต๊ะไม้ สไตล์ Slow Living",
    },
    {
      src: "/images/gallery/vibe-4.png",
      alt: "โซนโซฟานั่งสบายท่ามกลางเฟอร์นิเจอร์ไม้โทนอบอุ่น ใน Slowpace Workroom",
    },
    {
      src: "/images/gallery/vibe-5.png",
      alt: "มุมทำงานและขนมอบโฮมเมดคู่กาแฟบนโต๊ะไม้ บรรยากาศ Cozy Cafe",
    },
    {
      /** TODO: เมื่อได้รูป vibe-6.png แล้ว เปลี่ยน src เป็น /images/gallery/vibe-6.png */
      src: "/images/menu/menu-6-Barista-Corner.png",
      alt: "รายละเอียดมุมสโลว์บาร์ บาริสต้ากำลังชงกาแฟ ภายใน Slowpace Workroom",
    },
  ],
} as const;
