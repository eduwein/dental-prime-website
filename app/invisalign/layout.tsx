import { Metadata } from 'next';

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_INVISALIGN_TITLE || 'Invisalign – Dr. Eduardo Weingaertner – Dentista em São Leopoldo – Ortodontista – Aparelhos Dentários',
  description: process.env.NEXT_PUBLIC_INVISALIGN_DESCRIPTION || 'Ortodontia com Invisalign em São Leopoldo. Dr. Eduardo Weingaertner, ortodontista especializado em aparelhos invisíveis.',
  keywords: process.env.NEXT_PUBLIC_INVISALIGN_KEYWORDS || 'invisalign são leopoldo, ortodontista são leopoldo, aparelho invisível, dr eduardo weingaertner',
  authors: [{ name: 'Dr. Eduardo Weingaertner' }],
  openGraph: {
    title: process.env.NEXT_PUBLIC_INVISALIGN_TITLE || 'Invisalign – Dr. Eduardo Weingaertner – Dentista em São Leopoldo',
    description: process.env.NEXT_PUBLIC_INVISALIGN_DESCRIPTION || 'Ortodontia com Invisalign em São Leopoldo',
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/invisalign`,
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
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/invisalign`,
  },
};

export default function InvisalignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
