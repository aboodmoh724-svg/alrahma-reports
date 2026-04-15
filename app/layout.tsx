import "./globals.css";

export const metadata = {
  title: "Alrahma Reports",
  description: "Alrahma Reports System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}