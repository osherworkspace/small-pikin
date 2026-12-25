import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Small Pikin — Every memory deserves its own world",
  description:
    "Create immersive, personalized 3D experiences for birthdays, anniversaries, love stories and life's special moments.",
  applicationName: "Small Pikin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}