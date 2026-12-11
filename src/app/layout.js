import { Fraunces, Manrope, Noto_Sans_Ethiopic } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  variable: "--font-ethiopic",
});

export const metadata = {
  title: "Abol Café & Kitchen — Coffee by morning, kitchen by night",
  description:
    "Specialty coffee, fresh bakery and a full Ethiopian kitchen under one roof.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${manrope.variable} ${ethiopic.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}