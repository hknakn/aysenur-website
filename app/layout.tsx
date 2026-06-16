import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Ayşenur Akın | Halkla İlişkiler & Pazarlama",
  description:
    "Müşteri ilişkileri, marka iletişimi ve pazarlama alanında kendini geliştiren bir halkla ilişkiler profesyoneli.",
  openGraph: {
    title: "Ayşenur Akın | Halkla İlişkiler & Pazarlama",
    description:
      "Müşteri ilişkileri, marka iletişimi ve pazarlama alanında kendini geliştiren bir halkla ilişkiler profesyoneli.",
    siteName: "Ayşenur Akın",
    locale: "tr_TR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${plusJakartaSans.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
