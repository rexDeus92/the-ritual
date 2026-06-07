/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Globe, Share2, ArrowRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [emailValue, setEmailValue] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailValue.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmailValue('');
      }, 3000);
    }
  };

  return (
    <footer className="bg-[#0f0e0b] relative overflow-hidden border-t border-white/5">
      {/* Footer Main Rows */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 px-6 md:px-16 py-20 max-w-[1280px] mx-auto relative z-10 text-left">
        
        {/* Columb 1: branding */}
        <div className="lg:col-span-5 space-y-6">
          <button
            onClick={() => onNavigate('hero')}
            className="font-display text-4xl text-primary tracking-tighter hover:opacity-95 transition-opacity cursor-pointer bg-transparent border-none outline-none focus:outline-none"
          >
            The Ritual
          </button>
          
          <p className="text-xs md:text-sm text-[#A89F94] max-w-sm leading-relaxed">
            Crafting experiences, one pour at a time. Sourced with absolute ethical accountability, roasted for pristine clarity, and delivered to the slow-living elite.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-white/5 hover:border-primary/50 text-[#A89F94] hover:text-primary transition-all duration-300 rounded-none bg-[#0B0604]"
              aria-label="Public Sourcing Grid"
            >
              <Globe className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-white/5 hover:border-primary/50 text-[#A89F94] hover:text-primary transition-all duration-300 rounded-none bg-[#0B0604]"
              aria-label="Share Ritual"
            >
              <Share2 className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="lg:col-span-2.5 flex flex-col gap-4">
          <h4 className="font-sans font-bold text-xs text-[#FAF4EE] uppercase tracking-[0.2em] mb-2">Quick Links</h4>
          <button
            onClick={() => onNavigate('collections')}
            className="font-sans text-xs text-[#A89F94] hover:text-primary text-left bg-transparent border-none cursor-pointer transition-colors"
          >
            Shop All Collections
          </button>
          <button
            onClick={() => onNavigate('about')}
            className="font-sans text-xs text-[#A89F94] hover:text-primary text-left bg-transparent border-none cursor-pointer transition-colors"
          >
            Our Roastery Sourcing
          </button>
          <button
            onClick={() => onNavigate('brewing')}
            className="font-sans text-xs text-[#A89F94] hover:text-primary text-left bg-transparent border-none cursor-pointer transition-colors"
          >
            Active Brewing Guides
          </button>
          <button
            onClick={() => onNavigate('locations')}
            className="font-sans text-xs text-[#A89F94] hover:text-primary text-left bg-transparent border-none cursor-pointer transition-colors"
          >
            Boutique Locations
          </button>
        </div>

        {/* Column 3: Customer Care */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h4 className="font-sans font-bold text-xs text-[#FAF4EE] uppercase tracking-[0.2em] mb-2">Care &amp; Values</h4>
          <span className="font-sans text-xs text-[#A89F94] hover:text-primary cursor-pointer transition-colors">
            Shipping &amp; Delivery
          </span>
          <span className="font-sans text-xs text-[#A89F94] hover:text-primary cursor-pointer transition-colors">
            Privacy Charter
          </span>
          <span className="font-sans text-xs text-[#A89F94] hover:text-primary cursor-pointer transition-colors">
            Terms of Ritual
          </span>
          <span className="font-sans text-xs text-[#A89F94] hover:text-primary cursor-pointer transition-colors">
            Sustainability Account
          </span>
        </div>

        {/* Column 4: Newsletter */}
        <div className="lg:col-span-2.5 flex flex-col gap-4">
          <h4 className="font-sans font-bold text-xs text-[#FAF4EE] uppercase tracking-[0.2em] mb-2">Special Sips Loop</h4>
          <p className="text-xs text-[#A89F94] leading-relaxed">
            Subscribe to acquire notice of single-origin microlot offerings and custom sensory roasting formulas.
          </p>

          <form onSubmit={handleSubmit} className="relative mt-2">
            <input
              type="email"
              placeholder="Email Address"
              value={emailValue}
              onChange={(e) => setEmailValue(e.target.value)}
              disabled={subscribed}
              className="w-full bg-transparent border-b border-white/20 py-2.5 pr-10 focus:outline-none focus:border-primary text-xs text-[#FAF4EE] transition-all font-mono"
              required
            />
            {subscribed ? (
              <span className="absolute right-0 top-1/2 -translate-y-1/2 text-primary">
                <Check className="w-4 h-4 animate-bounce" />
              </span>
            ) : (
              <button
                type="submit"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-primary hover:text-[#FAF4EE] bg-transparent border-none cursor-pointer hover:scale-110 transition-transform"
                title="Subscribe Email"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </form>

          {/* Subscribed Success Animation */}
          <AnimatePresence>
            {subscribed && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-[10px] text-primary italic leading-relaxed pt-1"
              >
                Subscribed - Welcome to the Inner Sips Circle.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Sub-Footer details */}
      <div className="px-6 md:px-16 py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center max-w-[1280px] mx-auto text-xs text-[#A89F94] relative z-10 gap-4">
        <p>© 2026 The Ritual Coffee Roasters. All rights reserved.</p>
        <div className="flex gap-8">
          <span className="italic">Designed for the modern slow-living ritual.</span>
        </div>
      </div>

      {/* Scattered background bean silhouette */}
      <div className="absolute bottom-0 right-0 w-96 h-96 opacity-3 pointer-events-none translate-x-1/4 translate-y-1/4 filter grayscale select-none">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOI2aqDtHvBXfna_ZcS7TXAK658scVIg2SD9XyVLdRZShn_zSnnP-Iew9sJnm4oQRDSNT0BbZfq0Q7grMneXr1ZuHBLZuA5iEAmckxMBWUfGhRR574d52pe7NIvk0PudtQWytZ3bXkfY7Jw-abBArWM1qaqV5pihIsSdO9Dj_jcm4PQDx0sK9NlAcdsVBEJ80XhnNJMITsbQE353f385u7T4t_OKbW-YDErBeR0XVbokKk6oe__TT_UYoW2fyUZVVOmkHTzhOLVDJm"
          alt="Coffee Beans Silhouette background"
          className="w-full h-full object-contain"
        />
      </div>
    </footer>
  );
}
