import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Bản Yên Hòa - Viên Ngọc Thô Biên Giới | Du Lịch Cộng Đồng Nghệ An",
  description: "Khám phá Bản Yên Hòa - làng biên giới thanh bình với văn hóa người Thái độc đáo, Tháp Cổ Xốp Lợt 400 năm tuổi, sông Nậm Nơn và nghề dệt thổ cẩm truyền thống tại Kỳ Sơn, Nghệ An.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
