import "./globals.css";
import LayoutShell from "./components/LayoutShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kampus App",
  description: "Frontend untuk UTS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LayoutShell>
          {children}
        </LayoutShell>
      </body>
    </html>
  );
}
