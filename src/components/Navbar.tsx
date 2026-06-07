/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingBag, Sparkles, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenCart: () => void;
  cartCount: number;
  onOpenSommelier: () => void;
}

export default function Navbar({
  activeSection,
  onNavigate,
  onOpenCart,
  cartCount,
  onOpenSommelier
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'collections', label: 'Collections' },
    { id: 'about', label: 'Our Story' },
    { id: 'brewing', label: 'Brewing Guides' },
    { id: 'locations', label: 'Locations' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 w-full ${
        isScrolled
          ? 'bg-[#0B0604]/90 backdrop-blur-md py-4 border-b border-white/5 shadow-lg shadow-black/30'
          : 'bg-gradient-to-b from-[#0B0604]/70 to-transparent py-6'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 flex justify-between items-center">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('hero')}
          className="font-display text-2xl md:text-3xl text-primary tracking-tighter hover:opacity-95 transition-opacity cursor-pointer bg-transparent border-none outline-none focus:outline-none"
        >
          The Ritual
        </button>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-sans font-medium text-sm uppercase tracking-widest transition-all duration-300 relative py-1 cursor-pointer bg-transparent border-none outline-none ${
                activeSection === item.id
                  ? 'text-primary'
                  : 'text-[#e7e2dc]/80 hover:text-primary'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-primary"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* AI Sommelier Button */}
          <button
            onClick={onOpenSommelier}
            className="flex items-center gap-2 bg-gradient-to-r from-primary-container/20 to-primary/10 border border-primary/20 text-[#FAF4EE] hover:border-primary/50 px-3.5 py-1.5 rounded-sm font-sans text-xs uppercase tracking-wider transition-all duration-300"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span className="hidden sm:inline">AI Sommelier</span>
          </button>

          {/* Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="relative p-2 text-[#e7e2dc] hover:text-primary transition-colors cursor-pointer bg-transparent border-none outline-none"
            aria-label="Open Shopping Bag"
          >
            <ShoppingBag className="w-5.5 h-5.5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-primary text-[#4b2802] font-semibold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#e7e2dc] hover:text-[#f6bb88] transition-colors cursor-pointer bg-transparent border-none outline-none"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden absolute top-full left-0 right-0 bg-[#16110F] border-b border-white/5 shadow-2xl py-6 px-10 flex flex-col gap-5 z-40"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-left font-sans text-xs uppercase tracking-widest font-semibold py-2 border-b border-white/5 ${
                activeSection === item.id ? 'text-primary pl-2' : 'text-[#e7e2dc]/70'
              } transition-all`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSommelier();
            }}
            className="flex items-center gap-2 bg-primary text-[#2e1500] justify-center py-2.5 font-sans font-bold text-xs uppercase tracking-widest mt-2"
          >
            <Sparkles className="w-4 h-4" />
            AI Sommelier Guide
          </button>
        </motion.div>
      )}
    </nav>
  );
}
