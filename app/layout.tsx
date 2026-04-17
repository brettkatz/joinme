import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { ToastProvider } from "@/components/ui/Toast";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "JoinMe — Spontaneous plans with real friends",
  description: "Post spontaneous plans. Your friends see them. One tap to join.",
};

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="bg-bg text-ink antialiased">
        <StoreProvider>
          <ToastProvider>
            <div className="mx-auto max-w-app min-h-screen">{children}</div>
          </ToastProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
