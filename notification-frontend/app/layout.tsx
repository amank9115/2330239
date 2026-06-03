import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Campus Notifications",
  description: "Campus notification and priority inbox",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="appHeader">
          <div>
            <p className="eyebrow">Campus Notification System</p>
            <h1>Notifications</h1>
          </div>
          <nav aria-label="Main navigation">
            <Link href="/">All</Link>
            <Link href="/priority">Priority</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
