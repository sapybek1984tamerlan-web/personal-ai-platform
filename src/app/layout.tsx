import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://personal-ai-platform.vercel.app"),
  title: "Personal AI Platform | Тамерлан Сапыбек",
  description:
    "Персональная AI-платформа IT-услуг: сайты, AI-боты, MVP, автоматизация, личный кабинет, AI-агент и геймификация.",
  keywords: [
    "AI платформа",
    "создание сайтов",
    "AI боты",
    "MVP разработка",
    "автоматизация бизнеса",
    "Тамерлан Сапыбек",
  ],
  authors: [{ name: "Тамерлан Сапыбек" }],
  openGraph: {
    title: "Personal AI Platform",
    description: "Современная платформа персональных IT-услуг с AI-агентом, профилями, заявками и геймификацией.",
    url: "https://personal-ai-platform.vercel.app",
    siteName: "Personal AI Platform",
    locale: "ru_KZ",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f0" },
    { media: "(prefers-color-scheme: dark)", color: "#151917" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
