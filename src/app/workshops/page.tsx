'use client';

import { WORKSHOPS } from '@/data/products';
import { useStore } from '@/lib/store';
import { formatINR } from '@/lib/utils';
import { WorkshopJsonLd } from '@/components/seo/JsonLdSchema';
import { Calendar, Clock, MapPin, Sparkles, ArrowRight, CheckCircle2, Users, Video, Gift } from 'lucide-react';
import Link from 'next/link';

export default function WorkshopsPage() {
  const { setBookingWorkshop } = useStore();

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-8 md:py-14">
      {WORKSHOPS.map((ws) => (
        <WorkshopJsonLd key={ws.id} workshop={ws} />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Hero */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#EDE8DF] shadow-xs text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#3FA796] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Live Masterclasses with Kits Delivered</span>
          </div>

          <h1 className="font-serif-title text-3xl sm:text-5xl font-extrabold text-[#1E1E24]">
            Art &amp; Craft Masterclasses
          </h1>

          <p className="text-sm sm:text-base text-[#5A5A66] max-w-2xl mx-auto leading-relaxed">
            Experience the joy of learning Sacred Mandalas, Fluid Ocean Resin, and Traditional Kutch Lippan Mud Art directly from certified master instructors.
          </p>

          {/* Value props */}
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-left">
            <div className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-[#EDE8DF] flex items-center gap-3">
              <span className="text-2xl">📦</span>
              <div>
                <strong className="block text-[#1E1E24]">DIY Kit Delivered</strong>
                <span className="text-gray-500">Shipped before the session</span>
              </div>
            </div>

            <div className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-[#EDE8DF] flex items-center gap-3">
              <span className="text-2xl">🎥</span>
              <div>
                <strong className="block text-[#1E1E24]">Live Interactive Zoom</strong>
                <span className="text-gray-500">Real-time guidance &amp; Q&amp;A</span>
              </div>
            </div>

            <div className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-[#EDE8DF] flex items-center gap-3">
              <span className="text-2xl">📜</span>
              <div>
                <strong className="block text-[#1E1E24]">Lifetime Recording</strong>
                <span className="text-gray-500">+ Completion Certificate</span>
              </div>
            </div>
          </div>
        </div>

        {/* Workshop Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {WORKSHOPS.map((ws) => {
            const seatsRemaining = ws.seatsTotal - ws.seatsBooked;

            return (
              <div
                key={ws.id}
                className="bg-white rounded-3xl border border-[#EDE8DF] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#3FA796]/50 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Section */}
                <div className="relative aspect-16/10 w-full overflow-hidden bg-gray-100">
                  <img
                    src={ws.images[0]}
                    alt={ws.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

                  <span className="absolute top-3 left-3 bg-[#3FA796] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                    {ws.mode}
                  </span>

                  <span className="absolute top-3 right-3 bg-white/95 text-[#9D1B28] text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-xs">
                    {seatsRemaining} Seats Remaining
                  </span>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-200">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{ws.date}</span>
                      <span>•</span>
                      <Clock className="w-3.5 h-3.5" />
                      <span>{ws.time}</span>
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h2 className="font-serif-title text-xl font-bold text-[#1E1E24] leading-snug">
                      {ws.title}
                    </h2>

                    <p className="text-xs text-[#5A5A66] leading-relaxed">
                      {ws.tagline}
                    </p>

                    {/* Instructor Mini Box */}
                    <div className="flex items-center gap-3 bg-[#FAF7F2] p-2.5 rounded-xl border border-[#EDE8DF]">
                      <img
                        src={ws.instructor.avatar}
                        alt={ws.instructor.name}
                        className="w-9 h-9 rounded-full object-cover border border-[#EDE8DF]"
                      />
                      <div className="text-xs">
                        <span className="font-bold text-[#1E1E24] block">{ws.instructor.name}</span>
                        <span className="text-[10px] text-gray-500">Lead Master Instructor</span>
                      </div>
                    </div>

                    {/* Kit included highlights */}
                    <div className="bg-teal-50/60 p-3 rounded-xl border border-teal-200/60 space-y-1.5 text-xs">
                      <span className="font-bold text-[#3FA796] flex items-center gap-1 text-[11px]">
                        <Gift className="w-3.5 h-3.5" />
                        Full DIY Material Kit Delivered Home:
                      </span>
                      <ul className="text-[11px] text-gray-600 list-disc pl-4 space-y-0.5">
                        {ws.kitIncludes.slice(0, 3).map((k, i) => (
                          <li key={i}>{k}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Pricing Box & Action */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] text-gray-400 block">Registration Fee</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-extrabold text-[#9D1B28]">
                          {formatINR(ws.priceWithKit)}
                        </span>
                        <span className="text-[10px] text-gray-500">(w/ Kit)</span>
                      </div>
                      <span className="text-[10px] text-gray-400">or {formatINR(ws.priceWorkshopOnly)} Workshop Only</span>
                    </div>

                    <button
                      onClick={() => setBookingWorkshop(ws)}
                      className="bg-[#3FA796] hover:bg-[#2F8577] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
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
    </div>
  );
}
