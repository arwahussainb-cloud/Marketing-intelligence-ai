import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import AppShell from "@/components/AppShell";
import { getUser } from "@/lib/supabase/server";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Marketing Intelligence AI",
  description: "Turn business information into actionable marketing intelligence.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

async function Shell({ children }: { children: React.ReactNode }) {
  const user = await getUser();
  return <AppShell userEmail={user?.email ?? null}>{children}</AppShell>;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>
        <Suspense fallback={<div className="grid min-h-dvh place-items-center text-sm text-zinc-400">Loading…</div>}>
          <Shell>{children}</Shell>
        </Suspense>
      </body>
    </html>
  );
}
