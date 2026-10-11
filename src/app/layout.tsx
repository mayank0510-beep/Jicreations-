import type { Metadata } from 'next';
import { Jost, Playfair_Display, Outfit, Caveat } from 'next/font/google';
import './globals.css';
import TopTicker from '@/components/layout/TopTicker';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileNav from '@/components/layout/MobileNav';
import CartDrawer from '@/components/cart/CartDrawer';
import CheckoutModal from '@/components/cart/CheckoutModal';
import WorkshopBookingModal from '@/components/workshop/WorkshopBookingModal';
import { OrganizationJsonLd } from '@/components/seo/JsonLdSchema';
import { Analytics } from '@vercel/analytics/next';

const jost = Jost({
  subsets: ['latin'],
  variable: '--font-jost',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://jicreations.com'),
  title: 'JiCreations | Handcrafted Art, Laser Cut MDF Bases & DIY Craft Kits',
  description:
    'Shop India\'s premier artisan craft store: Pre-marked MDF bases, handmade ocean resin platters, pure soy candles, custom nameplates & live interactive workshops with kits delivered.',
  keywords: [
    'MDF cutouts',
    'Pre-marked mandala bases',
    'Resin art',
    'Lippan art kit',
    'Soy candles',
    'DIY craft kits India',
    'Personalised nameplate',
    'Art workshops online',
    'JiCreations',
  ],
  openGraph: {
    title: 'JiCreations — Crafting Happiness',
    description: 'Artisan craft supplies, handmade resin decor & live interactive workshops.',
    url: 'https://jicreations.com',
    siteName: 'JiCreations',
    images: [
      {
        url: '/logo.jpeg',
        width: 800,
        height: 800,
        alt: 'JiCreations - Crafting Happiness',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${playfair.variable} ${outfit.variable} ${caveat.variable}`}
    >
      <head>
        <OrganizationJsonLd />
      </head>
      <body className="min-h-screen flex flex-col justify-between">
        <div>
          <TopTicker />
          <Navbar />
          <main className="pb-16 lg:pb-0">{children}</main>
        </div>

        <Footer />
        <MobileNav />

        {/* Global Modals & Drawers */}
        <CartDrawer />
        <CheckoutModal />
        <WorkshopBookingModal />
        <Analytics />
      </body>
    </html>
  );
}
