import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BOI Compliance Dashboard",
  description:
    "Never miss a FinCEN Beneficial Ownership Information filing deadline. Track all your entities in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
