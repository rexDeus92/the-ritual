/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import About from './components/About';
import PopularPicks from './components/PopularPicks';
import BrewingGuides from './components/BrewingGuides';
import Locations from './components/Locations';
import Footer from './components/Footer';
import Sommelier from './components/Sommelier';
import CartDrawer from './components/CartDrawer';
import { CartItem } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSommelierOpen, setIsSommelierOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Smooth scroll to element and set active state
  const handleNavigateToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Setup scroll tracking to highlight exact navbar element based on viewport position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for trigger accuracy

      const sections = ['hero', 'collections', 'about', 'brewing', 'locations'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAddToCart = (newItem: {
    itemId: string;
    name: string;
    price: number;
    grindSize: string;
    bagSize: string;
    type: 'blend' | 'popular';
    imageUrl: string;
  }) => {
    const uniqueCartId = `${newItem.itemId}-${newItem.grindSize}-${newItem.bagSize}`;

    setCartItems((prev) => {
      // Check if exact same custom item configuration already exists
      const existingIdx = prev.findIndex((item) => item.id === uniqueCartId);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + 1,
        };
        return updated;
      } else {
        // Create brand new cart item entry
        return [
          ...prev,
          {
            id: uniqueCartId,
            itemId: newItem.itemId,
            name: newItem.name,
            pricePerUnit: newItem.price,
            quantity: 1,
            grindSize: newItem.grindSize,
            bagSize: newItem.bagSize,
            type: newItem.type,
            imageUrl: newItem.imageUrl,
          },
        ];
      }
    });

    // Automatically slide open the Shopping Bag to reward the interaction!
    setIsCartOpen(true);
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === cartId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (cartId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartTotalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="bg-[#0B0604] min-h-screen text-[#e7e2dc] font-sans selection:bg-primary/25 relative scroll-smooth overflow-x-hidden">
      {/* Upper Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigateToSection}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={cartTotalItems}
        onOpenSommelier={() => setIsSommelierOpen(true)}
      />

      {/* Main Single-Page Scroller Structure */}
      <main className="w-full">
        <div id="hero">
          <Hero
            onExploreClick={() => handleNavigateToSection('collections')}
            onStoryClick={() => handleNavigateToSection('about')}
          />
        </div>

        <div id="collections">
          <Collections
            onAddToCart={handleAddToCart}
            onOpenSommelier={() => setIsSommelierOpen(true)}
          />
        </div>

        <div id="about">
          <About />
        </div>

        <div>
          <PopularPicks onAddToCart={handleAddToCart} />
        </div>

        <div id="brewing">
          <BrewingGuides />
        </div>

        <div id="locations">
          <Locations />
        </div>
      </main>

      {/* Footer Branding rows */}
      <Footer onNavigate={handleNavigateToSection} />

      {/* Slide-over interactive Drawers */}
      <Sommelier
        isOpen={isSommelierOpen}
        onClose={() => setIsSommelierOpen(false)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onClear={handleClearCart}
      />
    </div>
  );
}
