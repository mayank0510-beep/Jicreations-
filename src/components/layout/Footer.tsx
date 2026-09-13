'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Mail,
  Phone,
  Send,
  Globe,
  Share2,
} from 'lucide-react';
import { CATEGORIES } from '@/data/products';

export default function Footer() {
  return (
    <footer className="bg-[#1E1E24] text-white pt-16 pb-12 border-t-4 border-[#9D1B28]">
      {/* Top Value Propositions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-gray-800">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-rose-950/80 border border-rose-800/40 flex items-center justify-center shrink-0 text-[#F47B6E]">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Pan-India Courier</h4>
              <p className="text-xs text-gray-400">Fast Shiprocket delivery</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-rose-950/80 border border-rose-800/40 flex items-center justify-center shrink-0 text-[#F6AE2D]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Razorpay Secure</h4>
              <p className="text-xs text-gray-400">100% Encrypted UPI &amp; Cards</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-rose-950/80 border border-rose-800/40 flex items-center justify-center shrink-0 text-[#3FA796]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Artisan Quality</h4>
              <p className="text-xs text-gray-400">Laser-cut &amp; Hand-poured</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-rose-950/80 border border-rose-800/40 flex items-center justify-center shrink-0 text-amber-300">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Easy Support</h4>
              <p className="text-xs text-gray-400">Instant WhatsApp assistance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-rose-400/30 bg-white">
                <Image
                  src="/logo.jpeg"
                  alt="JiCreations"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-serif-title text-2xl font-bold tracking-tight text-white block">
                  Ji Creations
                </span>
                <span className="text-xs font-script text-rose-300 tracking-wider">
                  Crafting Happiness
                </span>
              </div>
            </div>
            
            <p className="text-sm text-gray-300 max-w-sm leading-relaxed">
              India&apos;s premier destination for handcrafted art, precision laser-cut MDF bases, hand-poured soy candles, and interactive DIY craft workshops.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 hover:bg-[#9D1B28] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <span className="text-xs font-bold">IG</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 hover:bg-[#9D1B28] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <span className="text-xs font-bold">FB</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 hover:bg-[#9D1B28] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <span className="text-xs font-bold">YT</span>
              </a>
            </div>
          </div>

          {/* Catalog Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F47B6E]">
              Collections
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/workshops" className="hover:text-white hover:underline transition-colors">
                  Art Workshops
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F47B6E]">
              Customer Care
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/customizer" className="hover:text-white hover:underline transition-colors">
                  Live Customizer
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:underline transition-colors">
                  Our Story &amp; Founder
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white hover:underline transition-colors">
                  Bulk B2B &amp; Wholesale Inquiries
                </Link>
              </li>
              <li>
                <span className="text-gray-400">GST Compliant Invoices</span>
              </li>
              <li>
                <span className="text-gray-400">Track Order via Shiprocket</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Stay Connected */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F47B6E]">
              Craft Newsletter
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              Get weekly free Mandala stencils, early workshop registrations &amp; exclusive coupon codes.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 text-xs rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-[#9D1B28]"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bg-[#9D1B28] hover:bg-[#7F1520] p-1.5 rounded-md text-white transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-[10px] text-gray-400 block">
                No spam, unsubscribe anytime.
              </span>
            </form>
          </div>

        </div>
      </div>

      {/* Bottom Bar & Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
        <div>
          © {new Date().getFullYear()} Ji Creations (Crafting Happiness). All Rights Reserved.
        </div>

        {/* Payment and Logistics Badges */}
        <div className="flex items-center space-x-3 text-[11px] text-gray-300">
          <span className="bg-gray-800 px-2 py-1 rounded text-gray-300">⚡ Razorpay</span>
          <span className="bg-gray-800 px-2 py-1 rounded text-gray-300">🇮🇳 UPI / GPay / Paytm</span>
          <span className="bg-gray-800 px-2 py-1 rounded text-gray-300">📦 Shiprocket</span>
        </div>
      </div>
    </footer>
  );
}
