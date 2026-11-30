'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Wand2, Sparkles, ArrowRight, Check, Eye } from 'lucide-react';
import { formatINR } from '@/lib/utils';
import { useStore } from '@/lib/store';

const FONTS = [
  { name: 'Great Vibes (Script)', value: 'font-serif italic tracking-wide', label: 'Calligraphy Script' },
  { name: 'Playfair Display', value: 'font-serif font-bold tracking-tight', label: 'Royal Serif' },
  { name: 'Outfit (Modern)', value: 'font-sans font-extrabold tracking-widest uppercase', label: 'Bold Modern' },
];

const FINISHES = [
  { id: 'gold-mirror', name: '3D Gold Mirror Acrylic', color: '#D4AF37', border: '#B38F26' },
  { id: 'rose-gold', name: 'Rose Gold Metallic', color: '#B76E79', border: '#9E5B65' },
  { id: 'matte-black', name: 'Matte Charcoal Black', color: '#222222', border: '#444444' },
];

export default function CustomizerBanner() {
  const [customText, setCustomText] = useState('Singhal Family');
  const [subText, setSubText] = useState('B-402, Happiness Villa');
  const [selectedFont, setSelectedFont] = useState(FONTS[0]);
  const [selectedFinish, setSelectedFinish] = useState(FINISHES[0]);
  const { addToCart } = useStore();

  const handleAddCustomizedToCart = () => {
    addToCart({
      productId: 'pers-01',
      name: `Custom 3D Nameplate ("${customText}")`,
      slug: 'custom-family-nameplate-acrylic-wood',
      image: 'https://jicreations.srv1566293.hstgr.cloud/wp-content/uploads/2026/11/IMG-20240725-WA0009.jpg',
      price: 1499,
      originalPrice: 2199,
      quantity: 1,
      category: 'personalised-stationery',
      customization: {
        text: `${customText} | ${subText}`,
        fontFamily: selectedFont.name,
        color: selectedFinish.name,
        finish: selectedFinish.id,
      },
    });
  };

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-white to-[#FAF7F2] border-b border-[#EDE8DF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#9D1B28] text-xs font-bold mb-3">
            <Wand2 className="w-3.5 h-3.5" />
            <span>Interactive Live 2D Previewer</span>
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#1E1E24]">
            Design Your Bespoke Nameplate in Real Time
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5A66] mt-2">
            Type your family name, select laser-cut font typography, choose your luxury acrylic mirror finish, and see it instantly before ordering!
          </p>
        </div>

        {/* Interactive Customizer Box */}
        <div className="bg-white rounded-3xl border border-[#EDE8DF] shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Controls Column */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 space-y-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#EDE8DF]">
            <div className="space-y-5">
              
              {/* Text Input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1E24] mb-2">
                  1. Enter Your Primary Name / Surname
                </label>
                <input
                  type="text"
                  value={customText}
                  maxLength={25}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="e.g. The Sharma House"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] text-sm text-[#1E1E24] font-semibold focus:outline-none focus:border-[#9D1B28] focus:bg-white transition-all"
                />
                <span className="text-[11px] text-[#8E8E9A] mt-1 block">
                  Max 25 characters • Letters laser cut in 3D raised acrylic
                </span>
              </div>

              {/* Subtitle / House Number */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1E24] mb-2">
                  2. Subtitle / Flat / House Number (Optional)
                </label>
                <input
                  type="text"
                  value={subText}
                  maxLength={35}
                  onChange={(e) => setSubText(e.target.value)}
                  placeholder="e.g. Flat 301, Sunshine Heights"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] text-xs text-[#1E1E24] focus:outline-none focus:border-[#9D1B28] focus:bg-white transition-all"
                />
              </div>

              {/* Font Picker */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1E24] mb-2">
                  3. Select Typography Style
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {FONTS.map((font) => (
                    <button
                      key={font.name}
                      onClick={() => setSelectedFont(font)}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        selectedFont.name === font.name
                          ? 'border-[#9D1B28] bg-rose-50/50 shadow-xs'
                          : 'border-[#EDE8DF] hover:border-gray-300'
                      }`}
                    >
                      <span className="text-xs font-bold block text-[#1E1E24]">
                        {font.label}
                      </span>
                      <span className={`text-xs text-gray-500 block truncate mt-1 ${font.value}`}>
                        Sample
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Finish Picker */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1E24] mb-2">
                  4. Select Acrylic Finish
                </label>
                <div className="flex items-center gap-3">
                  {FINISHES.map((finish) => (
                    <button
                      key={finish.id}
                      onClick={() => setSelectedFinish(finish)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${
                        selectedFinish.id === finish.id
                          ? 'border-[#9D1B28] bg-rose-50/50 shadow-xs font-bold'
                          : 'border-[#EDE8DF] hover:border-gray-300 text-gray-600'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full shadow-xs shrink-0"
                        style={{ backgroundColor: finish.color }}
                      />
                      <span className="text-xs">{finish.name.split(' ')[1]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Price & CTA */}
            <div className="pt-6 border-t border-gray-100 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] text-gray-500 block">Total Price (Includes Custom Crafting)</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-[#9D1B28]">{formatINR(1499)}</span>
                  <span className="text-xs text-gray-400 line-through">{formatINR(2199)}</span>
                </div>
              </div>

              <button
                onClick={handleAddCustomizedToCart}
                className="bg-[#9D1B28] hover:bg-[#7F1520] text-white px-6 py-3 rounded-full font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-all flex items-center gap-2"
              >
                <span>Add Customized To Cart</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Live Preview Canvas Column */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 bg-[#FAF7F2] flex flex-col items-center justify-center relative">
            <div className="w-full max-w-md">
              <div className="text-xs font-semibold text-[#8E8E9A] text-center mb-3 flex items-center justify-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#3FA796]" />
                <span>Live Rendering On Dark Walnut Wood Base</span>
              </div>

              {/* Wooden Plaque Mockup */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#3A2419] bg-[#2E1A11] p-8 text-center aspect-16/9 flex flex-col items-center justify-center shadow-amber-950/20">
                {/* Wood Texture simulation */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#4a2b1d_1px,transparent_1px)] [background-size:16px_16px]" />
                
                {/* 3D Acrylic Lettering with dynamic finish styling */}
                <div className="relative z-10 space-y-2">
                  <div
                    className={`text-2xl sm:text-3xl md:text-4xl drop-shadow-md transition-all duration-300 ${selectedFont.value}`}
                    style={{
                      color: selectedFinish.color,
                      textShadow: `0 2px 8px rgba(0,0,0,0.6), 0 0 2px ${selectedFinish.border}`,
                    }}
                  >
                    {customText || 'Your Name Here'}
                  </div>

                  {subText && (
                    <div className="text-xs sm:text-sm tracking-widest text-amber-100/90 font-mono uppercase border-t border-amber-900/60 pt-2 px-4 inline-block">
                      {subText}
                    </div>
                  )}
                </div>

                {/* Decorative Floral Branch Cutout simulation */}
                <div className="absolute top-2 left-2 text-[#D4AF37] opacity-60 text-xs">
                  🌿
                </div>
                <div className="absolute bottom-2 right-2 text-[#D4AF37] opacity-60 text-xs">
                  🌸
                </div>
              </div>

              {/* Specs pill */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] text-gray-500">
                <span className="bg-white p-1.5 rounded-lg border border-[#EDE8DF]">📐 14&quot; x 7&quot; Walnut Board</span>
                <span className="bg-white p-1.5 rounded-lg border border-[#EDE8DF]">✨ 3mm Raised Mirror</span>
                <span className="bg-white p-1.5 rounded-lg border border-[#EDE8DF]">🛡️ Weatherproof Sealer</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
