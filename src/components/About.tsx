/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Leaf, Flame, Globe2, Sparkles, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function About() {
  const [roastPercent, setRoastPercent] = useState(55); // 20% (Light) to 90% (Dark)

  const getRoastDetails = (pct: number) => {
    if (pct < 35) {
      return {
        name: 'Light (Cinnamon/New England)',
        color: '#b08b5e',
        acidity: 'Vibrant, sharp, and juicy like sweet lime.',
        body: 'Tea-like and crisp.',
        notes: 'Jasmine, lemongrass, fresh berries, floral honey.',
        desc: 'Sells high on sweetness and clean origin characteristics. The bean displays no oil on the surface.',
        temp: '196°C - 205°C'
      };
    } else if (pct < 65) {
      return {
        name: 'Medium (City/American Roast)',
        color: '#70483c',
        acidity: 'Balanced, round, and gentle fruitiness.',
        body: 'Silky, medium mouthfeel.',
        notes: 'Milk chocolate, brown sugar, roasted almond, apricot.',
        desc: 'Highly balanced. A sweet spot for everyday brewers, preserving bean origin flavor whilst adding rich caramels.',
        temp: '210°C - 219°C'
      };
    } else {
      return {
        name: 'Dark (French/Italian Espresso)',
        color: '#341d1a',
        acidity: 'Very low, almost imperceptible.',
        body: 'Syrupy, heavy, and extremely viscous.',
        notes: 'Dark chocolate, toasted cedarwood, smoky spice, cacao nibs.',
        desc: 'Roast flavor dominates. Strong bittersweet notes, deep roasted undertones, and a gorgeous sheen of natural oils.',
        temp: '225°C - 240°C'
      };
    }
  };

  const roast = getRoastDetails(roastPercent);

  const keyPoints = [
    {
      icon: <Leaf className="w-5 h-5 text-primary" />,
      title: 'Sustainably Sourced Microlots',
      desc: 'Sourced from organic, bio-diverse family estates working in complete balance with local mountain forests.'
    },
    {
      icon: <Flame className="w-5 h-5 text-primary" />,
      title: 'Artisanal Small-Batch Roasting',
      desc: 'Roasted in drum roasters using complex thermodynamic heat profiles custom-mapped to each harvest.'
    },
    {
      icon: <Globe2 className="w-5 h-5 text-primary" />,
      title: 'Direct Trade Partnerships',
      desc: 'Providing over 135% of local fair trade minimums straight to native growers to foster generational wellness.'
    },
    {
      icon: <Sparkles className="w-5 h-5 text-primary" />,
      title: 'Masterfully Crafted Profiles',
      desc: 'Designed by certified sensory experts to capture the delicate, unrepeatable nuances of weather, soil, and altitude.'
    }
  ];

  const [activePoint, setActivePoint] = useState<number | null>(null);

  return (
    <section id="about" className="py-24 px-6 md:px-16 bg-[#0f0e0b]">
      <div className="max-w-[1280px] mx-auto">
        
        {/* Main Split Info Layout */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Brand Image Mock with Golden Aura */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-4 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="border border-white/5 bg-[#151310] p-4 rounded-sm">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0M0BV-pwtcboD0GoPIRxd-uk9p3iRUEkucOsmZwhr13MXGf9J0Y68LlWQvGTis24P8hpRnqpV6AJpLRLQdsx_15fVIQS6hrF8fiRfUUMDAXdsGn89bsLdQSuRHwRq8KhnTlteNfHQiGie1n4PBfc5vvTD2-rKYYuUBZWjEt4F1PSSiDOStWi29DZzTJnLE_Hjg7ggFHn6uMbTcUK9aCCclS14JUe6ickGVM-5kajRYeqVNATaKkda1r1n6ITN2YJ9NufuShVzG72G"
                alt="The Ritual Package Sack"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] md:h-[550px] object-cover rounded-sm grayscale-[10%] brightness-[85%] group-hover:brightness-95 group-hover:grayscale-0 transition-all duration-700 select-none"
              />
              <div className="mt-4 flex justify-between items-center text-xs tracking-widest text-[#A89F94] font-mono">
                <span>ESTABLISHED 2024</span>
                <span>ORIGIN INDEPENDENT</span>
              </div>
            </div>
          </div>

          {/* Right Side: Editorial Sourcing Info */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="space-y-4">
              <p className="font-display text-primary text-lg md:text-xl italic">About Us</p>
              <h2 className="font-display text-3xl md:text-5xl text-[#FAF4EE] tracking-tight">
                More Than Just a Coffee
              </h2>
              <p className="text-[#A89F94] font-sans text-base md:text-lg max-w-xl leading-relaxed">
                We believe the morning ritual is sacred. Each cup is a slow, quiet devotion to craft, Sourced sustainably, Roasted with pristine temperature metrics, Slipped directly to those who honor perfect extractions.
              </p>
            </div>

            {/* Interactive Points List */}
            <div className="grid sm:grid-cols-2 gap-6">
              {keyPoints.map((point, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setActivePoint(index)}
                  onMouseLeave={() => setActivePoint(null)}
                  className={`p-5 border transition-all duration-300 ${
                    activePoint === index
                      ? 'border-primary bg-[#151310] scale-[1.02]'
                      : 'border-white/5 bg-[#0B0604]/50'
                  } rounded-sm`}
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="p-2 bg-primary-container/10 border border-primary/20 rounded-full">
                      {point.icon}
                    </div>
                    <h3 className="font-sans font-bold text-sm text-[#FAF4EE] tracking-wide">
                      {point.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#A89F94] leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Dynamic & Tactile Interactive Roasting Simulator */}
        <div className="mt-16 pt-16 border-t border-white/5">
          <div className="bg-[#151310] border border-white/5 p-8 md:p-12 rounded-sm grid md:grid-cols-12 gap-8 items-center">
            
            {/* Simulator Control */}
            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="space-y-2">
                <span className="font-sans font-bold text-xs uppercase tracking-widest text-primary flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> Interactive Roastery
                </span>
                <h3 className="font-display text-2xl text-[#FAF4EE]">The Alchemy of Heat</h3>
                <p className="text-xs text-[#A89F94] leading-relaxed">
                  Drag the thermal slider below to simulate our roasting curves and check the sensory profiles unlocked inside the beans at differing heat levels.
                </p>
              </div>

              {/* Slider Controller */}
              <div className="space-y-4">
                <div className="flex justify-between text-xs tracking-widest font-mono text-[#A89F94]">
                  <span>20% (LIGHT)</span>
                  <span>55% (MEDIUM)</span>
                  <span>90% (DARK)</span>
                </div>
                
                <input
                  type="range"
                  min="20"
                  max="90"
                  value={roastPercent}
                  onChange={(e) => setRoastPercent(parseInt(e.target.value))}
                  className="w-full accent-primary h-1.5 bg-[#0B0604] rounded-lg appearance-none cursor-pointer border border-white/5 focus:outline-none"
                />

                <div className="flex items-center gap-3 p-3 bg-[#0B0604] border border-white/5">
                  {/* Micro Visualizer of Coffee Bean Color */}
                  <motion.div
                    animate={{ backgroundColor: roast.color }}
                    className="w-8 h-10 rounded-full filter blur-[1px] shadow-inner flex-shrink-0"
                    style={{ transform: 'rotate(25deg)' }}
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-[#FAF4EE]">Current Roast Stage:</span>
                    <span className="text-xs text-primary font-mono font-bold tracking-wide">{roast.name}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulator Output Indicators */}
            <div className="md:col-span-7 bg-[#0B0604] border border-white/5 p-6 md:p-8 rounded-sm grid sm:grid-cols-2 gap-6 relative overflow-hidden">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-[#A89F94] tracking-widest font-mono uppercase">Acidity Profile</span>
                  <p className="text-sm font-semibold text-[#FAF4EE]">{roast.acidity}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-[#A89F94] tracking-widest font-mono uppercase">Body & Mouthfeel</span>
                  <p className="text-sm font-semibold text-[#FAF4EE]">{roast.body}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-[#A89F94] tracking-widest font-mono uppercase">Target Roast Heat</span>
                  <p className="text-sm font-mono text-primary font-bold">{roast.temp}</p>
                </div>
              </div>

              <div className="space-y-4 border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-6">
                <div className="space-y-1">
                  <span className="text-[10px] text-[#A89F94] tracking-widest font-mono uppercase">Aromatic & Flavor Notes</span>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {roast.notes.split(', ').map((n, i) => (
                      <span key={i} className="text-xs bg-primary-container/10 border border-primary/20 text-[#FAF4EE] px-2.5 py-1 rounded-sm">
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-[#A89F94] tracking-widest font-mono uppercase">Sartorial Review</span>
                  <p className="text-xs text-[#A89F94] leading-relaxed italic">
                    "{roast.desc}"
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
