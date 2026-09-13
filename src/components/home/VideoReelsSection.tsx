'use client';

import { Play, Sparkles, Video } from 'lucide-react';
import Link from 'next/link';

const REELS = [
  {
    id: 1,
    title: 'How to make 3D Ocean Waves with Crystal Resin 🌊',
    views: '48.2K',
    productName: 'Ocean Waves Resin Platter',
    productLink: '/product/emerald-ocean-waves-resin-serving-platter',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    title: 'Flawless Lippan Mud Dough Piping on MDF Base ✨',
    views: '84.5K',
    productName: 'Lippan Starter Kit',
    productLink: '/product/complete-lippan-art-starter-master-kit',
    image: 'https://images.unsplash.com/photo-1582561424760-0321d75e81fa?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    title: 'Unboxing the 10" Pre-Marked Sacred Mandala Base 🎨',
    views: '32.1K',
    productName: 'Mandala Round MDF Base',
    productLink: '/product/pre-marked-mandala-round-base-mdf',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    title: 'Hand-pouring Dessert Soy Candles with Wooden Wicks 🕯️',
    views: '56.9K',
    productName: 'Vanilla Bean Dessert Candle',
    productLink: '/product/vanilla-bean-roasted-hazelnut-dessert-candle',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&auto=format&fit=crop&q=80',
  },
];

export default function VideoReelsSection() {
  return (
    <section className="py-12 md:py-16 bg-[#FAF7F2] border-b border-[#EDE8DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#9D1B28] text-xs font-bold mb-2">
              <Video className="w-3.5 h-3.5" />
              <span>@JiCreationsCrafts</span>
            </div>
            <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#1E1E24]">
              Watch Us Craft &amp; Get Inspired
            </h2>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs sm:text-sm font-semibold text-[#9D1B28] hover:underline"
          >
            Follow on Instagram ↗
          </a>
        </div>

        {/* Reels Carousel Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {REELS.map((reel) => (
            <div
              key={reel.id}
              className="relative aspect-9/16 rounded-2xl overflow-hidden shadow-md group cursor-pointer border border-[#EDE8DF]"
            >
              <img
                src={reel.image}
                alt={reel.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 group-hover:from-black/90 transition-colors" />

              {/* Play Button Indicator */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-[#9D1B28] transition-all">
                <Play className="w-4 h-4 fill-white" />
              </div>

              {/* Views Tag */}
              <span className="absolute top-3 left-3 bg-black/50 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                👁 {reel.views}
              </span>

              {/* Reel Content */}
              <div className="absolute bottom-3 left-3 right-3 text-white space-y-2">
                <p className="text-xs font-bold line-clamp-2 leading-snug">
                  {reel.title}
                </p>

                <Link
                  href={reel.productLink}
                  className="block bg-white/95 text-[#1E1E24] text-[10px] font-bold py-1.5 px-2.5 rounded-lg text-center hover:bg-[#9D1B28] hover:text-white transition-colors truncate"
                >
                  Shop Featured Product ↗
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
