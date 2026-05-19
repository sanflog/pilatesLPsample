import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { STUDIO_NAME } from "@/lib/constants";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${STUDIO_NAME} | マシンピラティス体験レッスン`,
  description:
    "姿勢の崩れ・肩こり・運動不足が気になる方へ。都内マシンピラティススタジオの体験レッスン。初めての方もLINEで簡単予約。",
  openGraph: {
    title: `${STUDIO_NAME} | マシンピラティス体験レッスン`,
    description:
      "姿勢の崩れ・肩こり・運動不足が気になる方へ。都内マシンピラティススタジオの体験レッスン。初めての方もLINEで簡単予約。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={notoSansJP.className}>{children}</body>
    </html>
  );
}
