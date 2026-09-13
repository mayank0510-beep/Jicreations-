'use client';

import Link from 'next/link';
import { WORKSHOPS } from '@/data/products';
import { Calendar, Clock, MapPin, Sparkles, ArrowRight, CheckCircle2, Users } from 'lucide-react';
import { formatINR } from '@/lib/utils';
import { useStore } from '@/lib/store';

export default function WorkshopsShowcase() {
  const { setBookingWorkshop } = useStore();

  return (
    <section className="py-12 md:py-20 bg-white border-b border-[#EDE8DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#3FA796] text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Live & Interactive Masterclasses</span>
            </div>
            <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#1E1E24]">
              Learn Art from Master Crafters
            </h2>
            <p className="text-xs sm:text-sm text-[#5A5A66] mt-1 max-w-xl">
              Live hands-on Zoom workshops where we deliver the complete curated DIY craft kit to your doorstep before the session begins!
            </p>
          </div>

          <Link
            href="/workshops"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#9D1B28] hover:text-[#7F1520] transition-colors"
          >
            <span>View All Schedules</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Workshop Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORKSHOPS.map((ws) => {
            const seatsRemaining = ws.seatsTotal - ws.seatsBooked;
            const isAlmostFull = seatsRemaining <= 10;

            return (
              <div
                key={ws.id}
                className="bg-[#FAF7F2] rounded-3xl border border-[#EDE8DF] overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-[#3FA796]/40 transition-all duration-300 group"
              >
                {/* Image & Date Badge */}
                <div className="relative aspect-16/9 w-full overflow-hidden bg-gray-100">
                  <img
                    src={ws.images[0]}
                    alt={ws.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                  {/* Mode Tag */}
                  <span className="absolute top-3 left-3 bg-[#3FA796] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                    {ws.mode}
                  </span>

                  {/* Seats Status */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-[#1E1E24] text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
                    <Users className="w-3 h-3 text-[#9D1B28]" />
                    <span className={isAlmostFull ? 'text-[#9D1B28]' : ''}>
                      {seatsRemaining} Seats Left!
                    </span>
                  </div>

                  {/* Date & Time Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="flex items-center gap-3 text-xs font-semibold text-amber-200">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {ws.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {ws.time}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif-title text-base sm:text-lg font-bold text-[#1E1E24] group-hover:text-[#9D1B28] transition-colors leading-snug">
                      {ws.title}
                    </h3>

                    <p className="text-xs text-[#5A5A66] mt-2 line-clamp-2 leading-relaxed">
                      {ws.tagline}
                    </p>

                    {/* Kit included highlights */}
                    <div className="mt-3 bg-white p-3 rounded-xl border border-[#EDE8DF] space-y-1.5">
                      <span className="text-[11px] font-bold text-[#3FA796] flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Complete Craft Kit Delivered Ahead
                      </span>
                      <p className="text-[10px] text-gray-500 line-clamp-1">
                        Includes: {ws.kitIncludes.slice(0, 3).join(', ')}
                      </p>
                    </div>
                  </div>

                  {/* Pricing & Booking CTA */}
                  <div className="pt-3 border-t border-gray-200/60 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] text-[#8E8E9A] block">From</span>
                      <span className="text-base font-extrabold text-[#9D1B28]">
                        {formatINR(ws.priceWorkshopOnly)}
                      </span>
                      <span className="text-[10px] text-gray-500 ml-1">(or {formatINR(ws.priceWithKit)} w/ Kit)</span>
                    </div>

                    <button
                      onClick={() => setBookingWorkshop(ws)}
                      className="bg-[#3FA796] hover:bg-[#2F8577] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm active:scale-95 transition-all flex items-center gap-1.5"
                    >
                      <span>Book Seat</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
