import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grant Hunter",
  description: "Find tech grants, crypto grants, and hackathons",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
