import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { organizationSchema } from "@/lib/schema";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_HOME_TITLE || "Dental Prime - Clínica Odontológica em São Leopoldo/RS",
  description: process.env.NEXT_PUBLIC_HOME_DESCRIPTION || "Clínica odontológica especializada em implantes, Invisalign, endodontia e periodontia. Agende sua consulta em São Leopoldo/RS.",
  keywords: process.env.NEXT_PUBLIC_HOME_KEYWORDS || "dentista são leopoldo, clínica odontológica são leopoldo, implante dentário, invisalign, tratamento de canal, periodontia",
  authors: [{ name: 'Dental Prime' }],
  openGraph: {
    title: process.env.NEXT_PUBLIC_HOME_TITLE || "Dental Prime - Clínica Odontológica em São Leopoldo/RS",
    description: process.env.NEXT_PUBLIC_HOME_DESCRIPTION || "Clínica odontológica especializada em implantes, Invisalign, endodontia e periodontia",
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dentalprime.com.br',
    siteName: process.env.NEXT_PUBLIC_SITE_NAME || 'Dental Prime',
    locale: 'pt_BR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dentalprime.com.br',
  },
  icons: {
    icon: "/logo-implante.png",
    shortcut: "/logo-implante.png",
    apple: "/logo-implante.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="overflow-x-hidden">
      <head>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={`${inter.variable} antialiased overflow-x-hidden`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
