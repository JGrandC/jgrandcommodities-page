import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Copy from "./components/Copy";
import { BlogProvider } from "@/context/blogContext";
import Head from "next/head";

const nunito = localFont({
  src: "./fonts/Nunito-VariableFont_wght.ttf",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Jgrand Commodities",
  description: "JGrand Commodities Ltd is a Ghanaian youth-led agribusiness committed to building a sustainable future through cashew value addition. Established in 2020, the company was created to ensure Ghana captures more value from its cashew industry, rather than exporting raw cashews abroad. Our work is guided by the principles of climate resilience, women empowerment, and the circular economy. With a 0% waste model, we ensure that every part of the cashew is used — from roasted kernels (Juki Nuts) to innovative by-products like cashew butter, cashew milk, and upcycled ingredients for bakeries and granola producers.",
  metadataBase: new URL("https://jgrandcommodities.com"),
  openGraph: {
    title: "Jgrand Commodities",
    description: "JGrand Commodities Ltd is a Ghanaian youth-led agribusiness committed to building a sustainable future through cashew value addition. Established in 2020, the company was created to ensure Ghana captures more value from its cashew industry, rather than exporting raw cashews abroad. Our work is guided by the principles of climate resilience, women empowerment, and the circular economy. With a 0% waste model, we ensure that every part of the cashew is used — from roasted kernels (Juki Nuts) to innovative by-products like cashew butter, cashew milk, and upcycled ingredients for bakeries and granola producers.",
    url: "https://jgrandcommodities.com",
    siteName: "Jgrand Commodities",
    images: [
      {
        url: "/opengraph-image.png",
        width: 800,
        height: 600,
        alt: "Jgrand Commodities",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jgrand Commodities",
    description: "JGrand Commodities Ltd is a Ghanaian youth-led agribusiness committed to building a sustainable future through cashew value addition. Established in 2020, the company was created to ensure Ghana captures more value from its cashew industry, rather than exporting raw cashews abroad. Our work is guided by the principles of climate resilience, women empowerment, and the circular economy. With a 0% waste model, we ensure that every part of the cashew is used — from roasted kernels (Juki Nuts) to innovative by-products like cashew butter, cashew milk, and upcycled ingredients for bakeries and granola producers.",
    images: [{
        url: "/twitter-image.png",
        width: 800,
        height: 600,
        alt: "Jgrand Commodities",
        type: "image/jpeg",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"/>
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"/>
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"/>
        <link rel="manifest" href="/site.webmanifest"/>
      </Head>
      <BlogProvider>
          <body
            className={nunito.className}
          >
              <Header/>
              {children}
              <Footer/>
              <Copy/>
          </body>
      </BlogProvider>
    </html>
  );
}
