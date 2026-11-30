'use client';

import { useState } from 'react';
import { Product } from '@/types';
import ProductCard from '@/components/product/ProductCard';
import Link from 'next/link';
import { ArrowRight, Flame, Sparkles, Scissors, Gift } from 'lucide-react';

const TABS = [
  { id: 'bestsellers', label: 'Trending Bestsellers', icon: Flame },
  { id: 'mdf-paper-cutouts', label: 'MDF & Paper Cutouts', icon: Scissors },
  { id: 'handmade-art', label: 'Handmade Art', icon: Sparkles },
  { id: 'diy-kits', label: 'DIY Craft Kits', icon: Gift },
];

function matchesTab(p: Product, tabId: string): boolean {
  if (tabId === 'bestsellers') return Boolean(p.isBestseller || p.isFeatured);
  const wcSlugs = (p.wcCategories || []).map((c) => c.slug);
  if (tabId === 'mdf-paper-cutouts') {
    return (
      p.category === 'mdf-paper-cutouts' ||
      wcSlugs.some((s) =>
        ['mdf', 'mdf-boards-cutouts', 'platters', 'tea-light-holders', 'mandalas', 'dot-mandalas', 'lippan-art'].includes(s)
      )
    );
  }
  if (tabId === 'handmade-art') {
    return (
      p.category === 'handmade-art' ||
      wcSlugs.some((s) => ['handmade-art', 'wall-art', 'crochet', 'ecocast-coasters', 'candles'].includes(s))
    );
  }
  if (tabId === 'diy-kits') {
    return p.category === 'diy-kits' || wcSlugs.some((s) => ['diy-kits', 'mosaic-art-kits'].includes(s));
  }
  return p.category === tabId;
}

export default function FeaturedTabs({ products }: { products: Product[] }) {
  const [activeTab, setActiveTab] = useState('bestsellers');

  const matched = products.filter((p) => matchesTab(p, activeTab));
  const filteredProducts = (matched.length > 0 ? matched : products).slice(0, 8);

  return (
    <section className="py-12 md:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#9D1B28] block mb-2">
            Curated For Makers &amp; Art Collectors
          </span>
          <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#1E1E24]">
            Featured Creations &amp; Supplies
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5A66] mt-2">
            Discover precision laser cutouts, hand-painted Dot &amp; Lippan mandalas, beeswax candles, and complete DIY kits crafted with love.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 mb-8 gap-2 no-scrollbar">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#9D1B28] text-white shadow-md'
                    : 'bg-white text-[#5A5A66] hover:text-[#9D1B28] border border-[#EDE8DF] hover:border-[#9D1B28]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-[#8E8E9A]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-10 md:mt-14">
          <Link
            href={activeTab === 'bestsellers' ? '/category/all' : `/category/${activeTab}`}
            className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF7F2] text-[#9D1B28] border-2 border-[#9D1B28] px-8 py-3 rounded-full font-bold text-sm shadow-sm hover:shadow-md transition-all group"
          >
            <span>Explore All {TABS.find((t) => t.id === activeTab)?.label}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}
