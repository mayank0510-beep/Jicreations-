'use client';

import { useState, useEffect } from 'react';
import { Sparkles, Truck, Gift, Calendar, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const ANNOUNCEMENTS = [
  {
    icon: Truck,
    text: 'FREE Express Shipping across India on all orders above ₹999',
    cta: 'Shop Now',
    href: '/category/mdf-paper-cutouts',
  },
  {
    icon: Sparkles,
    text: 'Use Code CRAFTHAPPY10 for Extra 10% OFF on your 1st DIY Kit',
    cta: 'Explore Kits',
    href: '/category/diy-kits',
  },
  {
    icon: Calendar,
    text: '🎨 Upcoming Live Mandala Masterclass with Kit Delivered — Limited Seats!',
    cta: 'Book Seat',
    href: '/workshops',
  },
  {
    icon: Gift,
    text: '✨ New Festive 2026 Collection Live: Handcrafted Diya Sets & Shloka Planks',
    cta: 'View Festive',
    href: '/category/festive-collections',
  },
];

export default function TopTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = ANNOUNCEMENTS[currentIndex];
  const Icon = current.icon;

  return (
    <div className="bg-[#9D1B28] text-white py-2 px-4 text-xs md:text-sm font-medium transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden lg:flex items-center space-x-2 text-rose-100/80 text-xs">
          <span>🇮🇳 Pan-India Shipping</span>
          <span>•</span>
          <span>100% Handcrafted Quality</span>
        </div>

        <div className="flex-1 flex items-center justify-center space-x-2 text-center overflow-hidden">
          <Icon className="w-4 h-4 text-amber-300 animate-pulse shrink-0" />
          <span className="truncate">{current.text}</span>
          <Link
            href={current.href}
            className="underline underline-offset-2 font-semibold hover:text-amber-200 transition-colors hidden sm:inline-flex items-center ml-1 text-xs"
          >
            {current.cta}
            <ChevronRight className="w-3 h-3 ml-0.5" />
          </Link>
        </div>

        <div className="hidden lg:flex items-center space-x-4 text-xs text-rose-100/90">
          <Link href="/workshops" className="hover:text-amber-200 transition">
            Workshops
          </Link>
          <span>|</span>
          <Link href="/contact" className="hover:text-amber-200 transition">
            WhatsApp Support
          </Link>
        </div>
      </div>
    </div>
  );
}
