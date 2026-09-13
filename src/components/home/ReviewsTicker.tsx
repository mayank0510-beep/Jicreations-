'use client';

import { REVIEWS } from '@/data/products';
import { Star, CheckCircle, Quote } from 'lucide-react';

export default function ReviewsTicker() {
  return (
    <section className="py-12 md:py-16 bg-white border-b border-[#EDE8DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#9D1B28] block mb-1">
            Real Stories From Real Makers
          </span>
          <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#1E1E24]">
            Loved by 15,000+ Happy Customers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#EDE8DF] flex flex-col justify-between hover:shadow-md transition-shadow relative"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-rose-200" />
                </div>

                <p className="text-xs text-[#5A5A66] italic leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 mt-3 border-t border-gray-200/60 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#1E1E24]">{rev.author}</h4>
                  <span className="text-[10px] text-[#8E8E9A]">{rev.city}</span>
                </div>

                {rev.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#3FA796] bg-teal-50 px-2 py-0.5 rounded-full">
                    <CheckCircle className="w-3 h-3" />
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
