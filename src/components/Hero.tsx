/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Flame, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onExploreClick: () => void;
  onStoryClick: () => void;
}

export default function Hero({ onExploreClick, onStoryClick }: HeroProps) {
  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#0B0604]">
      {/* Background Graphic Grid / Cover */}
      <div className="absolute inset-0 z-0 flex flex-col md:flex-row">
        {/* Left deep space side of background */}
        <div className="w-full md:w-1/2 h-full bg-[#0B0604]" />
        
        {/* Right cinematic side of background */}
        <div className="w-full md:w-1/2 h-full relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0604] via-[#0B0604]/40 to-transparent z-10" />
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLCw5azfeTzBj1DokK5MrScBTZtzcgBbCH-5OxepZG6CRuaur8airfqGwrOn5h3HUEM1sgrI3oI1diMLpwTPREdhkZKpQ44xnHzFIb1MPUxoNCGgnit34p6-cn4jndyF4SPUzkk2Hi2xykkuEerRvLlYpFl-sRAavNTSihpbsN8lDibcGmig-w6iyBX6uvxIMmuBqfeaPxCeIt5XUaLHfUOJjUz7qErB1UAK0b8ncOWCN3sA63A--nqz1XEfx8Vb235rXu8WViQaVV"
            alt="Cinematic latte art on wooden desk"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover grayscale-[15%] brightness-[65%] scale-105 select-none pointer-events-none"
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 w-full max-w-[1280px] mx-auto px-6 md:px-16 pt-24 md:pt-16">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 lg:col-span-6 flex flex-col gap-6">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-display text-primary text-xl md:text-2xl italic tracking-wide"
            >
              Rich. Smooth. Perfect.
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6px text-[#FAF4EE] leading-[1.1] tracking-tight"
            >
              Experience Coffee Like Never Before
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-[#A89F94] font-sans text-base md:text-lg max-w-md leading-relaxed"
            >
              Sustainably cultivated microlots roasted in small, meticulous batches to unleash the soulful profiles hidden in every single bean.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-4 mt-4"
            >
              <button
                onClick={onExploreClick}
                className="bg-primary-container hover:bg-primary-container/90 text-[#4a2701] font-sans font-bold text-xs uppercase tracking-widest px-8 py-4 px-10 cursor-pointer border-none rounded-none shadow-[0_0_30px_rgba(193,140,93,0.15)] hover:shadow-[0_0_35px_rgba(193,140,93,0.25)] transition-all duration-300"
              >
                Explore Blends
              </button>
              
              <button
                onClick={onStoryClick}
                className="bg-transparent hover:bg-white/5 text-[#FAF4EE] border border-outline/30 hover:border-primary/50 font-sans font-semibold text-xs uppercase tracking-widest px-8 py-4 transition-all duration-300"
              >
                Our Story
              </button>
            </motion.div>

            {/* Brand Core Strengths */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-[#51443b]/40 max-w-lg"
            >
              <div className="flex flex-col gap-3 group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-container/10 border border-primary/20 group-hover:border-primary/60 transition-colors">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-bold text-xs text-[#FAF4EE] tracking-wider uppercase">Quality</span>
                  <span className="text-[10px] text-[#A89F94] uppercase tracking-widest">Hand-picked</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-container/10 border border-primary/20 group-hover:border-primary/60 transition-colors">
                  <Flame className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-bold text-xs text-[#FAF4EE] tracking-wider uppercase">Roasted</span>
                  <span className="text-[10px] text-[#A89F94] uppercase tracking-widest">Small Batch</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-container/10 border border-primary/20 group-hover:border-primary/60 transition-colors">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-bold text-xs text-[#FAF4EE] tracking-wider uppercase">Love</span>
                  <span className="text-[10px] text-[#A89F94] uppercase tracking-widest">Ethical Trade</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
