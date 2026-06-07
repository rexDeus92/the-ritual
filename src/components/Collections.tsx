/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingCart, Leaf, Award, Compass, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { COFFEE_BLENDS } from '../data';
import { CoffeeBlend } from '../types';

interface CollectionsProps {
  onAddToCart: (item: {
    itemId: string;
    name: string;
    price: number;
    grindSize: string;
    bagSize: string;
    type: 'blend';
    imageUrl: string;
  }) => void;
  onOpenSommelier: () => void;
}

export default function Collections({ onAddToCart, onOpenSommelier }: CollectionsProps) {
  // Store customization state per blend ID
  const [grinds, setGrinds] = useState<Record<string, string>>({});
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [plans, setPlans] = useState<Record<string, string>>({}); // 'one-time' or 'weekly' or 'monthly'
  const [addedBlendId, setAddedBlendId] = useState<string | null>(null);

  const grindOptions = [
    { id: 'whole', label: 'Whole Bean' },
    { id: 'espresso', label: 'Espresso (Fine)' },
    { id: 'drip', label: 'Drip/Filter (Medium)' },
    { id: 'pourover', label: 'Pour Over' },
    { id: 'french', label: 'French Press (Coarse)' },
  ];

  const sizeOptions = [
    { id: '250g', label: '250g', multiplier: 1 },
    { id: '500g', label: '500g (Save 10%)', multiplier: 1.8 },
    { id: '1kg', label: '1kg (Save 20%)', multiplier: 3.2 },
  ];

  const getPrice = (blend: CoffeeBlend, sizeId: string, planId: string) => {
    const sizeObj = sizeOptions.find((s) => s.id === sizeId) || sizeOptions[0];
    let base = blend.price * sizeObj.multiplier;
    if (planId && planId !== 'one-time') {
      base *= 0.85; // 15% discount for subscriber
    }
    return parseFloat(base.toFixed(2));
  };

  const handleAdd = (blend: CoffeeBlend) => {
    const grind = grinds[blend.id] || 'Whole Bean';
    const size = sizes[blend.id] || '250g';
    const plan = plans[blend.id] || 'one-time';
    const finalPrice = getPrice(blend, size, plan);

    let displayGrind = grind;
    const grindObj = grindOptions.find((g) => g.id === grind);
    if (grindObj) displayGrind = grindObj.label;

    let displaySize = size;
    const sizeObj = sizeOptions.find((s) => s.id === size);
    if (sizeObj) displaySize = sizeObj.label.split(' ')[0];

    const finalName = `${blend.name} ${plan !== 'one-time' ? '(Monthly Subscription)' : ''}`;

    onAddToCart({
      itemId: blend.id,
      name: finalName,
      price: finalPrice,
      grindSize: displayGrind,
      bagSize: displaySize,
      type: 'blend',
      imageUrl: blend.imageUrl,
    });

    // Provide sensory success feedback
    setAddedBlendId(blend.id);
    setTimeout(() => {
      setAddedBlendId(null);
    }, 2000);
  };

  return (
    <section id="collections" className="py-24 px-6 md:px-16 bg-[#0B0604]">
      <div className="max-w-[1280px] mx-auto">
        
        {/* Section Title */}
        <div className="text-center mb-16 space-y-4">
          <span className="font-sans font-bold text-xs uppercase tracking-[0.25em] text-primary flex items-center justify-center gap-1.5">
            <Compass className="w-4 h-4 text-primary animate-spin" style={{ animationDuration: '4s' }} /> Our Microlot Sourced Blends
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-[#FAF4EE] tracking-tight">
            The Ritual Collections
          </h2>
          <p className="text-[#A89F94] text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
            Exquisite single-origin estate bags meticulously roasted and custom-packed. Complete with personalized grind options and fully automated recurring delivery discounts.
          </p>
        </div>

        {/* AI Assistant Callout banner */}
        <div className="mb-12 bg-gradient-to-r from-primary-container/10 via-[#151310] to-primary/10 border border-primary/20 p-6 md:p-8 rounded-sm flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-display text-lg text-primary flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" /> Unsure which profile fits your palate?
            </h4>
            <p className="text-xs text-[#A89F94] max-w-xl">
              Launch our server-side **AI Coffee Sommelier**. Speak about your flavor desires (acidity, milk additions, body, extraction gears) and get custom blend recommendations instantly.
            </p>
          </div>
          <button
            onClick={onOpenSommelier}
            className="flex-shrink-0 bg-primary-container hover:bg-primary-container/90 text-[#4a2701] font-sans font-bold text-xs uppercase tracking-widest px-6 py-3 cursor-pointer transition-all duration-300"
          >
            Consult AI Sommelier
          </button>
        </div>

        {/* Blends Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {COFFEE_BLENDS.map((blend) => {
            const selectedGrind = grinds[blend.id] || 'whole';
            const selectedSize = sizes[blend.id] || '250g';
            const selectedPlan = plans[blend.id] || 'one-time';
            const activePrice = getPrice(blend, selectedSize, selectedPlan);

            return (
              <div
                key={blend.id}
                className="group border border-white/5 bg-[#151310]/75 hover:bg-[#151310] p-6 lg:p-8 rounded-sm grid sm:grid-cols-12 gap-6 transition-all duration-500 hover:shadow-2xl hover:shadow-black/60 relative overflow-hidden"
              >
                {/* Image Section */}
                <div className="sm:col-span-4 h-full min-h-[180px] bg-[#0f0e0b] rounded-sm relative overflow-hidden group-hover:shadow-[0_0_20px_rgba(193,140,93,0.1)] transition-all">
                  <img
                    src={blend.imageUrl}
                    alt={blend.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-[10px] text-primary bg-[#0B0604]/80 px-2 py-0.5 rounded-sm font-mono tracking-widest">
                    {blend.roastLevel.toUpperCase()} ROAST
                  </div>
                </div>

                {/* Info and Option Customizations */}
                <div className="sm:col-span-8 flex flex-col justify-between gap-5 text-left">
                  {/* Title Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="font-display text-xl md:text-2xl text-[#FAF4EE] hover:text-primary transition-colors">
                        {blend.name}
                      </h3>
                      <span className="font-mono text-primary font-bold text-lg">
                        ${activePrice.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-primary italic font-display">{blend.tagline}</p>
                    <p className="text-xs text-[#A89F94] leading-relaxed line-clamp-2 mt-2">{blend.description}</p>
                  </div>

                  {/* Tiny metadata badges */}
                  <div className="flex flex-wrap gap-2 text-[10px] font-mono text-[#FAF4EE]">
                    <span className="bg-[#0B0604]/70 px-2 py-1 rounded-sm border border-white/5 flex items-center gap-1">
                      <Compass className="w-3 h-3 text-primary" /> {blend.origin}
                    </span>
                    <span className="bg-[#0B0604]/70 px-2 py-1 rounded-sm border border-white/5 flex items-center gap-1">
                      <Award className="w-3 h-3 text-primary" /> Elev. {blend.elevation}
                    </span>
                    <span className="bg-[#0B0604]/70 px-2 py-1 rounded-sm border border-white/5 flex items-center gap-1">
                      <Leaf className="w-3 h-3 text-primary" /> {blend.acidity.split(' ')[0]} Acid
                    </span>
                  </div>

                  {/* Configuration Controls */}
                  <div className="space-y-4 border-t border-white/5 pt-4">
                    {/* Size Selector */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase">Select Bag Weight:</span>
                      <div className="flex flex-wrap gap-2">
                        {sizeOptions.map((sz) => (
                          <button
                            key={sz.id}
                            onClick={() => setSizes({ ...sizes, [blend.id]: sz.id })}
                            className={`px-3 py-1 text-xs border cursor-pointer transition-all ${
                              selectedSize === sz.id
                                ? 'bg-primary-container text-[#4a2701] border-primary'
                                : 'bg-[#0B0604]/60 border-white/5 text-[#A89F94] hover:border-white/20'
                            } rounded-none`}
                          >
                            {sz.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Grind Selector */}
                    <div className="space-y-1.5 text-left">
                      <span className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase">Select Grind Size:</span>
                      <select
                        value={selectedGrind}
                        onChange={(e) => setGrinds({ ...grinds, [blend.id]: e.target.value })}
                        className="w-full bg-[#0B0604]/80 border border-white/5 text-xs text-[#e7e2dc] py-2 px-3 focus:outline-none focus:border-primary font-sans cursor-pointer"
                      >
                        {grindOptions.map((gr) => (
                          <option key={gr.id} value={gr.id}>
                            {gr.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Subscribe & Discount Toggle */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase">Purchase Option:</span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setPlans({ ...plans, [blend.id]: 'one-time' })}
                          className={`py-1.5 text-xs border cursor-pointer transition-all ${
                            selectedPlan === 'one-time'
                              ? 'bg-primary/20 text-[#FAF4EE] border-primary'
                              : 'bg-transparent border-white/5 text-[#A89F94]'
                          } rounded-none`}
                        >
                          One-Time Bag
                        </button>
                        <button
                          onClick={() => setPlans({ ...plans, [blend.id]: 'monthly' })}
                          className={`py-1.5 text-xs border cursor-pointer transition-all flex flex-col items-center justify-center gap-0.5 ${
                            selectedPlan === 'monthly'
                              ? 'bg-primary/25 text-[#FAF4EE] border-primary font-bold'
                              : 'bg-transparent border-white/5 text-[#A89F94]'
                          } rounded-none`}
                        >
                          <span>Auto-Refill</span>
                          <span className="text-[9px] text-primary uppercase tracking-widest font-mono">(Save 15%)</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Add action */}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAdd(blend)}
                    className={`w-full text-xs font-bold font-sans uppercase tracking-widest py-3 cursor-pointer flex items-center justify-center gap-2 border ${
                      addedBlendId === blend.id
                        ? 'bg-[#1e130c] text-primary border-primary'
                        : 'bg-transparent text-[#FAF4EE] border-outline/30 hover:border-primary hover:bg-[#1e130c]/10'
                    } transition-all duration-300`}
                  >
                    {addedBlendId === blend.id ? (
                      <span className="animate-pulse">✓ Dynamic Microfoam Wrapped!</span>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4 text-primary" />
                        <span>Configure & Scoop Bag</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
