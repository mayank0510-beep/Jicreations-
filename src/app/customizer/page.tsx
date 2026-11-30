'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { formatINR } from '@/lib/utils';
import { Wand2, Sparkles, Check, ArrowRight, Eye, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import Link from 'next/link';

const PRODUCTS_TO_CUSTOMIZE = [
  {
    id: 'pers-01',
    name: '3D Acrylic & Hardwood Family Nameplate',
    basePrice: 1499,
    originalPrice: 2199,
    dimensions: '14" x 7" Walnut Board',
    bgTexture: 'bg-[#2E1A11] border-[#3A2419]',
  },
  {
    id: 'pers-02',
    name: 'Custom Circular Mandala Desk Monogram Plaque',
    basePrice: 999,
    originalPrice: 1499,
    dimensions: '8" Round Teak Base',
    bgTexture: 'bg-[#3D2619] border-[#4E3222]',
  },
  {
    id: 'pers-03',
    name: 'Metallic Gold Foiled Family Return Gift Stickers (50 Pcs)',
    basePrice: 499,
    originalPrice: 699,
    dimensions: '2" Waterproof Vinyl (Pack of 50)',
    bgTexture: 'bg-[#FAF7F2] border-[#EDE8DF]',
  },
];

const FONTS = [
  { id: 'script', name: 'Calligraphy Script (Great Vibes)', class: 'font-serif italic tracking-wide' },
  { id: 'serif', name: 'Royal Classic Serif (Playfair Display)', class: 'font-serif font-bold tracking-tight' },
  { id: 'modern', name: 'Bold Modern Architecture (Outfit)', class: 'font-sans font-extrabold tracking-widest uppercase' },
  { id: 'devanagari', name: 'Traditional Sanskrit Calligraphy (Yatra One)', class: 'font-serif font-bold tracking-wider' },
];

const FINISHES = [
  { id: 'gold-mirror', name: '3D Gold Mirror Acrylic', color: '#D4AF37', border: '#B38F26' },
  { id: 'rose-gold', name: 'Rose Gold Metallic Mirror', color: '#B76E79', border: '#9E5B65' },
  { id: 'silver-mirror', name: 'Silver Chrome Mirror', color: '#E0E0E0', border: '#BDBDBD' },
  { id: 'matte-black', name: 'Matte Charcoal Black', color: '#222222', border: '#444444' },
];

export default function CustomizerPage() {
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS_TO_CUSTOMIZE[0]);
  const [line1, setLine1] = useState('Singhal Family');
  const [line2, setLine2] = useState('B-402, Sunshine Villa');
  const [selectedFont, setSelectedFont] = useState(FONTS[0]);
  const [selectedFinish, setSelectedFinish] = useState(FINISHES[0]);
  const [addedNotice, setAddedNotice] = useState(false);

  const { addToCart, openCart } = useStore();

  const handleAddToCart = () => {
    addToCart({
      productId: selectedProduct.id,
      name: `${selectedProduct.name} ("${line1}")`,
      slug: 'custom-family-nameplate-acrylic-wood',
      image: 'https://jicreations.srv1566293.hstgr.cloud/wp-content/uploads/2026/11/IMG-20240725-WA0009.jpg',
      price: selectedProduct.basePrice,
      originalPrice: selectedProduct.originalPrice,
      quantity: 1,
      category: 'personalised-stationery',
      customization: {
        text: `${line1} | ${line2}`,
        fontFamily: selectedFont.name,
        color: selectedFinish.name,
        finish: selectedFinish.id,
      },
    });

    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
      openCart();
    }, 600);
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#9D1B28] text-xs font-bold">
            <Wand2 className="w-3.5 h-3.5" />
            <span>Real-Time Laser Studio</span>
          </div>
          <h1 className="font-serif-title text-3xl sm:text-4xl font-extrabold text-[#1E1E24]">
            Custom Live Preview Studio
          </h1>
          <p className="text-xs sm:text-sm text-[#5A5A66]">
            Configure your custom letters, typography, and mirror materials with our instant 2D preview canvas.
          </p>
        </div>

        {/* Studio Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Editor */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#EDE8DF] shadow-xs space-y-6">
            
            {/* 1. Item Switcher */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1E24] mb-2">
                1. Select Custom Product Template
              </label>
              <div className="space-y-2">
                {PRODUCTS_TO_CUSTOMIZE.map((prod) => (
                  <button
                    key={prod.id}
                    onClick={() => setSelectedProduct(prod)}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      selectedProduct.id === prod.id
                        ? 'border-[#9D1B28] bg-rose-50/50 shadow-xs'
                        : 'border-[#EDE8DF] hover:border-gray-300'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-bold text-[#1E1E24] block">{prod.name}</span>
                      <span className="text-[11px] text-[#8E8E9A]">{prod.dimensions}</span>
                    </div>
                    <span className="text-xs font-extrabold text-[#9D1B28]">{formatINR(prod.basePrice)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Text Input */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1E24]">
                2. Enter Personalized Text
              </label>
              <div>
                <span className="text-[11px] font-semibold text-gray-700 block mb-1">
                  Primary Name / Heading
                </span>
                <input
                  type="text"
                  maxLength={25}
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  placeholder="e.g. Singhal Family"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] text-sm text-[#1E1E24] font-semibold focus:border-[#9D1B28] focus:bg-white outline-none"
                />
              </div>

              <div>
                <span className="text-[11px] font-semibold text-gray-700 block mb-1">
                  Secondary Tagline / House Number (Optional)
                </span>
                <input
                  type="text"
                  maxLength={35}
                  value={line2}
                  onChange={(e) => setLine2(e.target.value)}
                  placeholder="e.g. B-402, Sunshine Villa"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] text-xs text-[#1E1E24] focus:border-[#9D1B28] focus:bg-white outline-none"
                />
              </div>
            </div>

            {/* 3. Font Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1E24] mb-2">
                3. Choose Typography Style
              </label>
              <div className="grid grid-cols-2 gap-2">
                {FONTS.map((font) => (
                  <button
                    key={font.id}
                    onClick={() => setSelectedFont(font)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedFont.id === font.id
                        ? 'border-[#9D1B28] bg-rose-50/50 shadow-xs'
                        : 'border-[#EDE8DF] hover:border-gray-300'
                    }`}
                  >
                    <span className="text-xs font-bold text-[#1E1E24] block truncate">{font.name.split(' ')[0]}</span>
                    <span className={`text-xs text-gray-500 block truncate mt-0.5 ${font.class}`}>
                      {line1 || 'Preview'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Finish Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1E24] mb-2">
                4. Select 3D Acrylic Mirror Finish
              </label>
              <div className="grid grid-cols-2 gap-2">
                {FINISHES.map((finish) => (
                  <button
                    key={finish.id}
                    onClick={() => setSelectedFinish(finish)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border transition-all cursor-pointer ${
                      selectedFinish.id === finish.id
                        ? 'border-[#9D1B28] bg-rose-50/50 shadow-xs font-bold'
                        : 'border-[#EDE8DF] hover:border-gray-300 text-gray-600'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full shadow-xs shrink-0"
                      style={{ backgroundColor: finish.color }}
                    />
                    <span className="text-xs truncate">{finish.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Summary & Add to Cart */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] text-gray-400 block">Total Configured Price</span>
                <span className="text-2xl font-extrabold text-[#9D1B28]">
                  {formatINR(selectedProduct.basePrice)}
                </span>
              </div>

              <button
                onClick={handleAddToCart}
                className="bg-[#9D1B28] hover:bg-[#7F1520] text-white px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Add Customized To Cart</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Real-time Visual Canvas */}
          <div className="lg:col-span-6 sticky top-24 space-y-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EDE8DF] shadow-xs flex flex-col items-center">
              <span className="text-xs font-bold text-gray-500 mb-4 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#3FA796]" />
                <span>Live Rendering Preview (Scale 1:1)</span>
              </span>

              {/* Mock Plaque Board */}
              <div
                className={`w-full max-w-md aspect-16/10 rounded-2xl overflow-hidden shadow-2xl border-4 ${selectedProduct.bgTexture} p-8 text-center flex flex-col items-center justify-center relative transition-all duration-300`}
              >
                {/* Background wood texture */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
                
                {/* Corner floral laser engraving accents */}
                <div className="absolute top-3 left-3 text-amber-200/50 text-base">🌿</div>
                <div className="absolute bottom-3 right-3 text-amber-200/50 text-base">🌸</div>

                <div className="relative z-10 space-y-2 max-w-full">
                  <h3
                    className={`text-2xl sm:text-3xl md:text-4xl drop-shadow-lg transition-all duration-300 truncate px-2 ${selectedFont.class}`}
                    style={{
                      color: selectedFinish.color,
                      textShadow: `0 2px 8px rgba(0,0,0,0.8), 0 0 2px ${selectedFinish.border}`,
                    }}
                  >
                    {line1 || 'Your Name Here'}
                  </h3>

                  {line2 && (
                    <p className="text-xs sm:text-sm tracking-widest text-amber-100/90 font-mono uppercase border-t border-amber-900/60 pt-2 px-4 inline-block truncate max-w-full">
                      {line2}
                    </p>
                  )}
                </div>
              </div>

              {/* Guarantees */}
              <div className="mt-6 grid grid-cols-3 gap-2 w-full text-center text-[10px] text-gray-500">
                <div className="bg-[#FAF7F2] p-2 rounded-xl border border-[#EDE8DF]">
                  <span className="font-bold text-[#1E1E24] block">📐 {selectedProduct.dimensions}</span>
                  <span>Laser Cut</span>
                </div>
                <div className="bg-[#FAF7F2] p-2 rounded-xl border border-[#EDE8DF]">
                  <span className="font-bold text-[#1E1E24] block">✨ {selectedFinish.name.split(' ')[0]}</span>
                  <span>3mm Acrylic</span>
                </div>
                <div className="bg-[#FAF7F2] p-2 rounded-xl border border-[#EDE8DF]">
                  <span className="font-bold text-[#1E1E24] block">🛡️ Waterproof</span>
                  <span>UV Protected</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
