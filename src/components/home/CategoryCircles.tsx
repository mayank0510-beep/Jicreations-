'use client';

import Link from 'next/link';
import { CATEGORIES } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export default function CategoryCircles() {
  return (
    <section className="py-12 md:py-16 bg-white border-b border-[#EDE8DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 md:mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#9D1B28] block mb-1">
              Popular Collections
            </span>
            <h2 className="font-serif-title text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E1E24]">
              Shop By Craft Category
            </h2>
          </div>
          <Link
            href="/category/mdf-paper-cutouts"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#9D1B28] hover:text-[#7F1520] transition-colors group"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Circular Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 md:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.slug === 'workshops' ? '/workshops' : `/category/${cat.slug}`}
              className="group flex flex-col items-center text-center p-3 rounded-2xl hover:bg-[#FAF7F2] transition-all duration-300"
            >
              {/* Circular Avatar / Image with decorative border */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#EDE8DF] group-hover:border-[#9D1B28] p-1 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-md bg-white">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-full"
                />
                <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-white shadow flex items-center justify-center text-xs">
                  {cat.icon}
                </span>
              </div>

              {/* Title & Count */}
              <h3 className="mt-3 text-xs sm:text-sm font-bold text-[#1E1E24] group-hover:text-[#9D1B28] transition-colors truncate w-full px-1" title={cat.name}>
                {cat.name}
              </h3>
              <span className="text-[11px] text-[#8E8E9A] mt-0.5">
                {cat.itemCount}+ Items
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
