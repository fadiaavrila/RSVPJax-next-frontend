import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RSVP JaxLab — Daftarkan Kehadiranmu",
  description:
    "Daftarkan kehadiran Anda di acara JaxLab. Pilih kategori VIP atau Reguler dan isi form RSVP untuk mengamankan tempat Anda.",
  keywords: ["RSVP", "JaxLab", "event", "pendaftaran", "daftar hadir"],
  openGraph: {
    title: "RSVP JaxLab",
    description: "Daftarkan kehadiran Anda di acara JaxLab",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="icon" href="/favicon.jpg" type="image/jpeg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&family=Dancing+Script:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
