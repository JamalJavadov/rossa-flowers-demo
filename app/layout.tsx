import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RÓSSA Flowers — Hissləri gülə çeviririk",
  description: "Bakıda zərif buketlər, gül kompozisiyaları və eyni gün çatdırılma.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="az"><body>{children}</body></html>;
}
