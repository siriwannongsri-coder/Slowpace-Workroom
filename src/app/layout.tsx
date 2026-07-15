import type { Metadata } from "next";
import { Anuphan } from "next/font/google";
import "./globals.css";

const anuphan = Anuphan({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-anuphan",
  display: "swap",
});

/**
 * URL ของเว็บสำหรับ resolve ลิงก์ OG/canonical
 * - prod (Vercel): ใช้ค่า default ด้านล่าง หรือ override ด้วย env NEXT_PUBLIC_SITE_URL
 * - local dev: ไม่ต้องตั้งอะไร — OG ชี้ไป prod URL ซึ่งเป็นพฤติกรรมที่ถูกต้อง
 */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://slowpace-workroom.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Slowpace Workroom | คาเฟ่นั่งทำงาน สไตล์มินิมอลญี่ปุ่น อบอุ่นเหมือนนั่งอยู่บ้าน",
    template: "%s | Slowpace Workroom",
  },
  description:
    "Slowpace Workroom — Cozy Cafe คาเฟ่มินิมอลสไตล์ญี่ปุ่น สำหรับคนที่อยากนั่งทำงานสบาย ๆ ได้ทั้งวัน บรรยากาศเงียบสงบเหมือนอยู่บ้าน กาแฟ Slow Bar ดริปสดทุกแก้ว Wi-Fi เร็ว ปลั๊กครบทุกที่นั่ง ไม่มีกลิ่นอายออฟฟิศแม้แต่นิดเดียว",
  keywords: [
    "คาเฟ่นั่งทำงาน",
    "Cozy Cafe",
    "คาเฟ่มินิมอล",
    "Slowpace Workroom",
    "คาเฟ่สไตล์ญี่ปุ่น",
    "คาเฟ่นั่งชิลล์",
    "ร้านกาแฟนั่งทำงานได้",
    "Slow Bar กาแฟดริป",
    "คาเฟ่บรรยากาศดี กรุงเทพ",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Slowpace Workroom",
    locale: "th_TH",
    title: "Slowpace Workroom | คาเฟ่นั่งทำงาน สไตล์มินิมอลญี่ปุ่น",
    description:
      "คาเฟ่ Cozy สไตล์ญี่ปุ่นมินิมอล ที่ออกแบบมาให้คุณนั่งทำงานได้ทั้งวันอย่างสบายใจ — กาแฟดริปสด แสงธรรมชาติ และความเงียบสงบเหมือนนั่งอยู่บ้าน",
    images: [
      {
        url: "/images/hero/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "มุมกว้างของบาร์กาแฟและโซนที่นั่งภายใน Slowpace Workroom คาเฟ่นั่งทำงานสไตล์ญี่ปุ่นมินิมอล",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Slowpace Workroom | คาเฟ่นั่งทำงาน สไตล์มินิมอลญี่ปุ่น",
    description:
      "Cozy Cafe ที่อยากให้ทุกชั่วโมงทำงานของคุณ ช้าลงอย่างมีคุณภาพ พร้อมกาแฟแก้วโปรดข้างกาย",
    images: ["/images/hero/hero-bg.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={anuphan.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
