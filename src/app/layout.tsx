import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GoogleDevLogo } from "@/components/GoogleDevLogo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI DRS - Cricket Decision Review System",
  description: "Upload a cricket clip and let AI review the decision. A cinematic IPL-style decision review system MVP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark antialiased`} suppressHydrationWarning>
      <body className="bg-slate-950 text-slate-50 min-h-screen" suppressHydrationWarning>
        <div className="relative flex flex-col min-h-screen pt-16">
          <div className="fixed inset-0 z-[-1] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>
          
          {/* Global Header */}
          <header className="fixed top-0 left-0 right-0 h-16 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800 z-50 flex items-center px-4 sm:px-6">
            <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-black text-xs text-white">DRS</div>
                <span className="font-bold text-slate-200 hidden sm:block">Third Umpire AI</span>
              </div>
              <div className="scale-[0.65] sm:scale-75 origin-right">
                <GoogleDevLogo />
              </div>
            </div>
          </header>

          {children}
        </div>
      </body>
    </html>
  );
}
