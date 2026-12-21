import type { Metadata } from "next";
import { posix } from "node:path";
import { preinit, preload } from "react-dom";
import { basePath, photos } from "@/photos";
import "./globals.css";

const title = "???invite";

export const metadata: Metadata = {
  title,
  openGraph: { title, siteName: title },
  twitter: { title },
  keywords: [
    "Valentine's card game",
    "romantic proposal game",
    "photo card challenge",
    "Valentine's Day surprise",
    "couples game",
    "valentine's day game",
    "proposal game",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const assets = posix.join(basePath, "../../assets");
  if (basePath) preinit(`${assets}/css/common.css`, { as: "style" });
  photos.forEach((src) => preload(src, { as: "image" }));

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
