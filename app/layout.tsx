import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local"
import ResponsiveNav from "@/components/Home/Navbar/ResponsiveNav";
import Footer from "@/components/Home/Footer/Footer";
import ScrollToTop from "@/components/Helper/ScrollToTop";

export const metadata: Metadata = {
  title: "Travel For You | Next Js 15",
  description: "Travel Landing Page Using Next Js 15",
};

const vazirFont = localFont({
  src: "../app/fonts/Vazir-Regular-FD-WOL.woff2",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="rtl">
      <body className={` ${vazirFont.className} antialiased`}>
        <ResponsiveNav />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
