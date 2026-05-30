import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AuthProvider } from "@/components/AuthContext";
import { Toaster } from "react-hot-toast";
import NotificationBell from "@/components/NotificationBell";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SearchButton } from "@/components/SearchButton";
import CommandPalette from "@/components/CommandPalette";
import { ProfileDropdown } from "@/components/ProfileDropdown";
import Link from "next/link";
import AIAssistant from "@/components/AIAssistant";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import "./globals.css";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Community Platform",
  description: "A community platform for members to connect, learn, and build.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={font.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Toaster position="top-center" />
        <AuthProvider>
          <SearchButton />
          <div style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 1000, display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <ThemeToggle />
            <Link href="/messages" style={{ textDecoration: 'none', fontSize: '1.25rem' }} title="Messages">💬</Link>
            <NotificationBell />
            <ProfileDropdown />
          </div>
          <CommandPalette />
          <BackgroundOrbs />
          <div className="animate-fade-in" style={{ paddingTop: '6rem' }}>
            {children}
          </div>
          <AIAssistant />
        </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
