import Image from 'next/image';
import Link from 'next/link';
import { Heart, Sparkles, Scissors, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen py-10 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Hero */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg bg-white">
            <Image src="/logo.jpeg" alt="JiCreations" fill className="object-cover" />
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-[#9D1B28] block">
            Our Story &amp; Passion
          </span>
          <h1 className="font-serif-title text-3xl sm:text-5xl font-extrabold text-[#1E1E24]">
            Crafting Happiness, One Creation at a Time
          </h1>
          <p className="text-sm sm:text-base text-[#5A5A66] leading-relaxed">
            Welcome to JiCreations! What began as a heartfelt passion for geometry, resin fluidity, and Indian folk art has grown into a vibrant creative hub serving over 15,000+ makers and art lovers across India.
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#EDE8DF] shadow-xs space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 text-sm text-[#5A5A66] leading-relaxed">
              <h2 className="font-serif-title text-2xl font-bold text-[#1E1E24]">
                Why We Started JiCreations
              </h2>
              <p>
                We believe that making art with your own hands is one of the purest forms of therapy, mindfulness, and self-expression. Yet, crafters in India frequently struggled with warped MDF wood, uneven laser cuts, dull pigments, and complicated instructions.
              </p>
              <p>
                JiCreations was founded to solve this — bringing industrial precision laser-cutting to artisanal home crafts, offering all-in-one DIY kits with every tiny accessory included, and hosting live masterclasses to empower creators of all skill levels.
              </p>
            </div>

            <div className="relative rounded-2xl overflow-hidden aspect-4/3 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80"
                alt="Crafting in studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Pillars */}
          <div className="pt-8 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-rose-50 text-[#9D1B28] flex items-center justify-center mx-auto">
                <Scissors className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-sm text-[#1E1E24]">Flawless Laser Precision</h3>
              <p className="text-xs text-gray-500">
                0% burn marks, warp-resistant high density MDF, and ultra-smooth pre-marked guide lines.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-teal-50 text-[#3FA796] flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-sm text-[#1E1E24]">Complete DIY Kits</h3>
              <p className="text-xs text-gray-500">
                No running around for missing glues or mirrors. Everything needed is curated inside the box.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-amber-50 text-[#F6AE2D] flex items-center justify-center mx-auto">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-sm text-[#1E1E24]">Community &amp; Learning</h3>
              <p className="text-xs text-gray-500">
                Interactive live workshops, WhatsApp craft support groups, and lifetime tutorial recordings.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/category/mdf-paper-cutouts"
            className="inline-flex items-center gap-2 bg-[#9D1B28] hover:bg-[#7F1520] text-white px-8 py-3.5 rounded-full font-bold text-sm shadow-md transition-all"
          >
            <span>Explore Our Craft Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
