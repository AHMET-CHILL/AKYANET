import type { Metadata } from "next";
import { Geologica } from "next/font/google";
import "./globals.css";

const geologica = Geologica({
  variable: "--font-geologica",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "AKYA Group | Kritik tesis altyapıları",
  description:
    "Veri merkezi, zayıf akım, DCIM yazılımları, termal ve basınç testleri: kritik tesislerin altyapısını tek ekiple tasarlıyor, kuruyor ve izliyoruz.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={geologica.variable}>
      <body>{children}</body>
    </html>
  );
}
