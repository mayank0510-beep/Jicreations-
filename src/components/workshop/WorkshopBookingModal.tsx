'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { X, Calendar, Clock, Sparkles, CheckCircle2, PackageCheck, Video, ArrowRight } from 'lucide-react';
import { formatINR } from '@/lib/utils';

export default function WorkshopBookingModal() {
  const { bookingWorkshop, setBookingWorkshop, addToCart } = useStore();
  const [includeKit, setIncludeKit] = useState(true);

  if (!bookingWorkshop) return null;

  const ws = bookingWorkshop;
  const currentPrice = includeKit ? ws.priceWithKit : ws.priceWorkshopOnly;

  const handleConfirmBooking = () => {
    addToCart({
      productId: ws.id,
      name: `Workshop: ${ws.title}`,
      slug: `workshops/${ws.slug}`,
      image: ws.images[0],
      price: currentPrice,
      quantity: 1,
      category: 'workshops',
      isWorkshop: true,
      workshopDetails: {
        workshopId: ws.id,
        date: ws.date,
        time: ws.time,
        mode: ws.mode,
        includesKit: includeKit,
      },
    });
    setBookingWorkshop(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-[#EDE8DF] overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#EDE8DF] flex items-center justify-between bg-teal-50/60">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#3FA796] text-white flex items-center justify-center font-bold text-xs">
              🎨
            </span>
            <div>
              <h3 className="font-serif-title text-base font-bold text-[#1E1E24]">
                Book Workshop Registration
              </h3>
              <p className="text-[11px] text-[#3FA796] font-semibold">{ws.mode}</p>
            </div>
          </div>

          <button
            onClick={() => setBookingWorkshop(null)}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">
          <div>
            <h4 className="font-serif-title text-lg font-bold text-[#1E1E24] leading-snug">
              {ws.title}
            </h4>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A5A66] mt-2 font-medium">
              <span className="flex items-center gap-1 text-[#9D1B28]">
                <Calendar className="w-3.5 h-3.5" />
                {ws.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {ws.time}
              </span>
              <span>•</span>
              <span>Instructor: <strong>{ws.instructor.name}</strong></span>
            </div>
          </div>

          {/* Dual Ticketing Model */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-[#1E1E24] block">
              Choose Your Registration Option:
            </label>

            {/* Option 1: With Kit (Recommended) */}
            <div
              onClick={() => setIncludeKit(true)}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                includeKit
                  ? 'border-[#3FA796] bg-teal-50/40 shadow-xs'
                  : 'border-[#EDE8DF] hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${includeKit ? 'border-[#3FA796] bg-[#3FA796]' : 'border-gray-300'}`}>
                    {includeKit && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#1E1E24] flex items-center gap-2">
                      <span>Workshop + Full DIY Craft Kit Delivered</span>
                      <span className="bg-[#3FA796] text-white text-[9px] px-2 py-0.5 rounded-full font-bold">
                        RECOMMENDED
                      </span>
                    </span>
                    <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">
                      We dispatch all raw materials, MDF bases, pigments, and tools directly to your home before the live session!
                    </p>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-[#9D1B28] shrink-0">
                  {formatINR(ws.priceWithKit)}
                </span>
              </div>

              {includeKit && (
                <div className="mt-3 pt-3 border-t border-teal-200/60 pl-8 space-y-1 text-[11px] text-gray-600">
                  <p className="font-bold text-[#3FA796]">📦 Included in your home delivery box:</p>
                  <ul className="list-disc pl-4 space-y-0.5">
                    {ws.kitIncludes.map((kit, i) => (
                      <li key={i}>{kit}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Option 2: Workshop Only */}
            <div
              onClick={() => setIncludeKit(false)}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                !includeKit
                  ? 'border-[#3FA796] bg-teal-50/40 shadow-xs'
                  : 'border-[#EDE8DF] hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${!includeKit ? 'border-[#3FA796] bg-[#3FA796]' : 'border-gray-300'}`}>
                    {!includeKit && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#1E1E24]">
                      Workshop Only (I Have My Own Materials)
                    </span>
                    <p className="text-[11px] text-gray-500 mt-1">
                      Includes 1x Live Zoom Access Link, Q&amp;A participation &amp; session recording access.
                    </p>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-[#9D1B28] shrink-0">
                  {formatINR(ws.priceWorkshopOnly)}
                </span>
              </div>
            </div>
          </div>

          {/* Summary & Booking CTA */}
          <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-gray-500 block">Total Ticket Fee</span>
              <span className="text-xl font-extrabold text-[#9D1B28]">
                {formatINR(currentPrice)}
              </span>
            </div>

            <button
              onClick={handleConfirmBooking}
              className="bg-[#3FA796] hover:bg-[#2F8577] text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-all flex items-center gap-2"
            >
              <span>Confirm &amp; Add To Cart</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
