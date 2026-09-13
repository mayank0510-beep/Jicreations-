'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight, Palette, Scissors, Gift } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    tag: 'HANDCRAFTED LUXURY & DIY ESSENTIALS',
    title: 'Transform Raw Craft Into Pure Happiness',
    subtitle: 'Explore precision laser-cut MDF bases, artisan resin homeware, pure soy candles & all-in-one DIY craft kits.',
    ctaText: 'Explore Collections',
    ctaLink: '/category/mdf-paper-cutouts',
    secondaryCtaText: 'Live Customizer',
    secondaryCtaLink: '/customizer',
    badgeText: '✨ Over 15,000+ Happy Crafters Across India',
    bgGradient: 'from-[#FAF4EC] via-[#FDFBF7] to-[#F7EFE4]',
    accentColor: '#9D1B28',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1200&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    tag: 'INTERACTIVE LIVE MASTERCLASSES',
    title: 'Learn Sacred Mandalas & Ocean Resin Art',
    subtitle: 'Join live instructor-led workshops with complete curated DIY kits delivered straight to your doorstep via Shiprocket.',
    ctaText: 'Book Workshop Seat',
    ctaLink: '/workshops',
    secondaryCtaText: 'View DIY Kits',
    secondaryCtaLink: '/category/diy-kits',
    badgeText: '🎨 Complete Material Kit Delivered to Your Home',
    bgGradient: 'from-[#F3F9F7] via-[#FAF7F2] to-[#E8F4F1]',
    accentColor: '#3FA796',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1200&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    tag: 'BESPOKE ART & PERSONALISED GIFTS',
    title: 'Custom Nameplates, Labels & Festive Decor',
    subtitle: 'Personalise 3D gold mirror acrylic nameplates and handcrafted shlokas with instant real-time live preview.',
    ctaText: 'Personalise Now',
    ctaLink: '/customizer',
    secondaryCtaText: 'Festive Collection',
    secondaryCtaLink: '/category/festive-collections',
    badgeText: '💫 Instant Real-Time 2D Preview Before Order',
    bgGradient: 'from-[#FEF2F0] via-[#FAF7F2] to-[#FDE8E5]',
    accentColor: '#F47B6E',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=1200&auto=format&fit=crop&q=80',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] py-8 md:py-16 border-b border-[#EDE8DF]">
      {/* Decorative Floral background swirls */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#F47B6E]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-[#3FA796]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EDE8DF] shadow-xs text-xs font-semibold text-[#9D1B28]">
              <Sparkles className="w-3.5 h-3.5 text-[#F6AE2D]" />
              <span>{slide.badgeText}</span>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest text-[#F47B6E] uppercase block">
                {slide.tag}
              </span>
              <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-[#1E1E24] leading-[1.12]">
                {slide.title}
              </h1>
              <p className="text-[#5A5A66] text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {slide.subtitle}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href={slide.ctaLink}
                className="inline-flex items-center gap-2 bg-[#9D1B28] hover:bg-[#7F1520] text-white px-6 py-3 rounded-full font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                <span>{slide.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={slide.secondaryCtaLink}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF7F2] text-[#1E1E24] border border-[#EDE8DF] px-5 py-3 rounded-full font-semibold text-sm hover:border-[#9D1B28] transition-all"
              >
                <span>{slide.secondaryCtaText}</span>
              </Link>
            </div>

            {/* Slide Indicators & Quick Features */}
            <div className="pt-6 flex items-center justify-center lg:justify-start gap-4">
              <div className="flex space-x-2">
                {SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrent(idx)}
                    className={`h-2 rounded-full transition-all ${
                      current === idx ? 'w-8 bg-[#9D1B28]' : 'w-2 bg-[#D4C9B8]'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
              <span className="text-xs text-[#8E8E9A]">0{current + 1} / 0{SLIDES.length}</span>
            </div>
          </div>

          {/* Right Hero Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative layered frame */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#9D1B28]/20 via-[#F47B6E]/20 to-[#3FA796]/20 blur-lg" />
              
              <div className="relative rounded-2xl overflow-hidden bg-white shadow-xl border-4 border-white aspect-4/3 sm:aspect-square">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Floating Craft Feature Pill */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-[#EDE8DF] shadow-md flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-rose-50 text-[#9D1B28] flex items-center justify-center font-bold text-sm">
                      ✨
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#1E1E24]">Premium Laser Finish</p>
                      <p className="text-[10px] text-[#8E8E9A]">0% Burn Marks • Warp-Resistant</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#9D1B28]">Top Rated ★ 4.9</span>
                </div>
              </div>

              {/* Slider Arrows */}
              <button
                onClick={() => setCurrent((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1))}
                className="absolute -left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md border border-[#EDE8DF] flex items-center justify-center text-[#1E1E24] hover:text-[#9D1B28] transition-colors"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
                className="absolute -right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md border border-[#EDE8DF] flex items-center justify-center text-[#1E1E24] hover:text-[#9D1B28] transition-colors"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
