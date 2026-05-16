import type { Metadata } from "next";
import { Heebo, Inter, Noto_Sans_Arabic } from "next/font/google";
import { I18nProvider } from "./components/clinic/I18nProvider";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "קליניקה לטיפול במוזיקה — חוויית ריפוי אמנותית ופרימיום",
  description:
    "טיפול במוזיקה במרחב כהה ורך: גרדיאנטים, זכוכית, אור — וליווי מקצועי שמרגיש כמו מותג וולנס יוקרתי. קביעת פגישה ומידע בעמוד.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      data-locale="he"
      className={`${heebo.variable} ${inter.variable} ${notoArabic.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-midnight text-mist">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
