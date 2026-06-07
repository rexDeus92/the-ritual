/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { POPULAR_PICKS } from '../data';
import { PopularPick } from '../types';

interface PopularPicksProps {
  onAddToCart: (item: {
    itemId: string;
    name: string;
    price: number;
    grindSize: string;
    bagSize: string;
    type: 'popular';
    imageUrl: string;
  }) => void;
}

export default function PopularPicks({ onAddToCart }: PopularPicksProps) {
  const [successId, setSuccessId] = useState<string | null>(null);

  const handleQuickAdd = (pick: PopularPick) => {
    onAddToCart({
      itemId: pick.id,
      name: pick.name,
      price: pick.price,
      grindSize: 'Barista Brewed Ready',
      bagSize: 'Serving Cup',
      type: 'popular',
      imageUrl: pick.imageUrl,
    });

    setSuccessId(pick.id);
    setTimeout(() => {
      setSuccessId(null);
    }, 1800);
  };

  return (
    <section className="py-24 px-6 md:px-16 bg-[#0B0604]">
      <div className="max-w-[1280px] mx-auto">
        
        {/* Header from image */}
        <div className="text-center mb-16 space-y-2">
          <p className="font-sans font-bold text-xs text-primary uppercase tracking-[0.25em]">Our Signature</p>
          <h2 className="font-display text-3xl md:text-5xl text-[#FAF4EE] tracking-tight">Popular Picks</h2>
        </div>

        {/* 4-column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {POPULAR_PICKS.map((pick) => (
            <div
              key={pick.id}
              className="group relative flex flex-col p-6 rounded-sm border border-white/5 bg-[#150D0A] hover:bg-[#2c2a26]/30 transition-all duration-500 hover:-translate-y-2.5"
            >
              {/* Product Image Stage */}
              <div className="h-64 mb-6 overflow-hidden rounded-sm bg-[#0B0604]/50 flex items-center justify-center relative">
                <img
                  src={pick.imageUrl}
                  alt={pick.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 select-none"
                />
                
                {/* Temporary Success Overlay */}
                <AnimatePresence>
                  {successId === pick.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-x-0 bottom-0 bg-primary/95 text-[#4a2701] font-sans font-extrabold text-[10px] tracking-widest text-center py-2 uppercase py-2 ml-0"
                    >
                      Added to Barista Order
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Title & Price info */}
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-display text-xl text-[#FAF4EE] tracking-wide">{pick.name}</h3>
                <span className="font-mono text-primary font-bold text-sm bg-primary/5 px-2 py-0.5 border border-primary/10 rounded-sm">
                  ${pick.price.toFixed(2)}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-[#A89F94] leading-relaxed mb-12 flex-grow">
                {pick.description}
              </p>

              {/* Shopping Quick-Add Button (Absolute positioned like in mock but safer overlay) */}
              <button
                onClick={() => handleQuickAdd(pick)}
                className="absolute bottom-6 right-6 w-11 h-11 flex items-center justify-center bg-primary hover:bg-[#c18c5d] text-[#4b2802] hover:text-white rounded-full transition-transform hover:scale-110 active:scale-95 shadow-[0_4px_20px_rgba(193,140,93,0.3)] cursor-pointer"
                aria-label={`Add ${pick.name} to cart`}
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        {/* Promo value prop bar mirroring mockup bottom but enriched! */}
        <div className="mt-16 py-12">
          <div className="px-8 md:px-12 py-8 rounded-sm border border-white/5 bg-[#151310] flex flex-wrap justify-between items-center gap-8 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-container/5 via-transparent to-primary/5 opacity-50 pointer-events-none" />
            
            <div className="flex items-center gap-4 group z-10">
              <div className="w-12 h-12 flex items-center justify-center border border-primary/20 rounded-full group-hover:bg-primary-container/15 transition-colors">
                <span className="font-mono text-primary text-2xl">⚡</span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold text-sm text-[#FAF4EE]">Free Delivery</span>
                <span className="text-[10px] text-[#A89F94] uppercase tracking-widest leading-none mt-1">On orders over $50</span>
              </div>
            </div>

            <div className="flex items-center gap-4 group z-10">
              <div className="w-12 h-12 flex items-center justify-center border border-primary/20 rounded-full group-hover:bg-primary-container/15 transition-colors">
                <span className="font-mono text-primary text-2xl">🔥</span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold text-sm text-[#FAF4EE]">Fresh &amp; Fast</span>
                <span className="text-[10px] text-[#A89F94] uppercase tracking-widest leading-none mt-1">Roasted daily, sent fast</span>
              </div>
            </div>

            <div className="flex items-center gap-4 group z-10">
              <div className="w-12 h-12 flex items-center justify-center border border-primary/20 rounded-full group-hover:bg-primary-container/15 transition-colors">
                <span className="font-mono text-primary text-2xl">🔒</span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold text-sm text-[#FAF4EE]">Secure Payment</span>
                <span className="text-[10px] text-[#A89F94] uppercase tracking-widest leading-none mt-1">Encrypted transactions</span>
              </div>
            </div>

            <div className="flex items-center gap-4 group z-10">
              <div className="w-12 h-12 flex items-center justify-center border border-primary/20 rounded-full group-hover:bg-primary-container/15 transition-colors">
                <span className="font-mono text-primary text-2xl">☕</span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold text-sm text-[#FAF4EE]">Loyalty Rewards</span>
                <span className="text-[10px] text-[#A89F94] uppercase tracking-widest leading-none mt-1">Points on every sip</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
