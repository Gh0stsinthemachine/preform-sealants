import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Preform Sealants | Precision Fabricated Components",
  description:
    "Custom fabrication and converting since 1972. State-of-the-art equipment, industry-best pricing, and uncompromising quality. Based in Twinsburg, Ohio.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${workSans.variable} h-full antialiased`}>
      <body
        className="min-h-full flex flex-col font-[family-name:var(--font-work-sans)]"
        style={{ backgroundColor: "#1c2426", color: "#E8DCC8" }}
      >
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
