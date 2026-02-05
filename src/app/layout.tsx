import type { Metadata } from 'next';
import { Pinyon_Script, Cormorant_Garamond } from 'next/font/google';
import './globals.scss';

const pinyonScript = Pinyon_Script({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-script',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Invitación Bridgerton | 15 Años',
  description: 'Una celebración al estilo Bridgerton.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${pinyonScript.variable} ${cormorantGaramond.variable}`}>
      <body>{children}</body>
    </html>
  );
}
