/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingBag, Trash2, Plus, Minus, CreditCard, Ship, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemove,
  onClear
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'payment' | 'placed'>('cart');
  
  // Shipping form fields
  const [shippingName, setShippingName] = useState('John Doe');
  const [shippingAddress, setShippingAddress] = useState('123 Espresso Way');
  const [shippingCity, setShippingCity] = useState('Brewtown');
  const [shippingZip, setShippingZip] = useState('10001');

  // Credit card form fields
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');

  // Math totals
  const subtotal = cartItems.reduce((acc, item) => acc + item.pricePerUnit * item.quantity, 0);
  const deliveryFee = subtotal > 50 || subtotal === 0 ? 0 : 5.00;
  const estimatedTax = subtotal * 0.0825;
  const total = subtotal + deliveryFee + estimatedTax;

  const handleProceedToShipping = () => {
    if (cartItems.length > 0) setCheckoutStep('shipping');
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('payment');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('placed');
  };

  const handleResetCheckout = () => {
    onClear();
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end items-center">
          
          {/* Black background overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/70 backdrop-blur-sm"
          />

          {/* Slider core panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="w-full max-w-md h-screen bg-[#151310] border-l border-white/5 relative flex flex-col justify-between overflow-hidden z-20 text-left"
          >
            {/* Header info */}
            <div className="p-6 border-b border-white/5 bg-[#0B0604] flex justify-between items-center sticky top-0 z-30">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5.5 h-5.5 text-primary" />
                <div>
                  <h3 className="font-display text-xl text-[#FAF4EE] font-bold">Shopping Bag</h3>
                  <p className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase">
                    {checkoutStep === 'cart' && 'ACTIVE BASKET'}
                    {checkoutStep === 'shipping' && 'DELIVERY ADDRESS'}
                    {checkoutStep === 'payment' && 'CARD DETAILS'}
                    {checkoutStep === 'placed' && 'THE RITUAL RECEIPT'}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-xs font-mono font-bold text-[#A89F94] hover:text-[#FAF4EE] tracking-widest bg-transparent border-none cursor-pointer"
              >
                CLOSE
              </button>
            </div>

            {/* Stepped display container */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-[#0f0e0b]/30">
              
              {/* STATUS INDICATOR BAR */}
              {checkoutStep !== 'placed' && (
                <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-white/5 text-center text-[9px] font-mono tracking-wider font-bold">
                  <span className={`${checkoutStep === 'cart' ? 'text-primary' : 'text-[#A89F94]/50'}`}>1. BASKET</span>
                  <span className={`${checkoutStep === 'shipping' ? 'text-primary' : 'text-[#A89F94]/50'}`}>2. SHIP INFO</span>
                  <span className={`${checkoutStep === 'payment' ? 'text-primary' : 'text-[#A89F94]/50'}`}>3. PAYMENT</span>
                </div>
              )}

              {/* STEP 1: CART LISTING */}
              {checkoutStep === 'cart' && (
                <>
                  {cartItems.length === 0 ? (
                    <div className="py-20 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full border border-dashed border-white/10 flex items-center justify-center mx-auto">
                        <ShoppingBag className="w-6 h-6 text-neutral-500" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-[#FAF4EE]">Your basket is empty</p>
                        <p className="text-xs text-[#A89F94] max-w-xs mx-auto">
                          Take a look at our single-origin custom collections or signature pre-brewed picks.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-4 p-4 border border-white/5 bg-[#151310] relative rounded-none hover:border-primary/20 transition-all group"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-none bg-black flex-shrink-0"
                          />
                          <div className="flex-1 space-y-1">
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="text-xs font-bold font-sans text-[#FAF4EE] line-clamp-1">{item.name}</h4>
                              <button
                                onClick={() => onRemove(item.id)}
                                className="text-[#A89F94] hover:text-red-400 p-1 cursor-pointer"
                                title="Remove item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            
                            <div className="text-[10px] text-primary space-y-0.5">
                              <p>Grind: <span className="font-mono">{item.grindSize}</span></p>
                              {item.bagSize !== 'Serving Cup' && (
                                <p>Bag size: <span className="font-mono">{item.bagSize}</span></p>
                              )}
                            </div>

                            <div className="flex justify-between items-center pt-2">
                              {/* Quantity increments */}
                              <div className="flex items-center gap-1.5 bg-[#0B0604] border border-white/5 p-1">
                                <button
                                  onClick={() => onUpdateQty(item.id, -1)}
                                  className="p-1 hover:text-primary text-neutral-400 bg-transparent border-none cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-xs font-mono font-bold text-[#FAF4EE] min-w-[20px] text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQty(item.id, 1)}
                                  className="p-1 hover:text-primary text-neutral-400 bg-transparent border-none cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <span className="text-xs font-mono text-primary font-bold">
                                ${(item.pricePerUnit * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* STEP 2: SHIPPING ENTRY */}
              {checkoutStep === 'shipping' && (
                <form id="shipping-form" onSubmit={handleProceedToPayment} className="space-y-4">
                  <h4 className="font-display text-lg text-[#FAF4EE] italic flex items-center gap-2">
                    <Ship className="w-4 h-4 text-primary" /> Delivery Sanctuary Location
                  </h4>
                  
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase block">
                        Recipient Name:
                      </label>
                      <input
                        type="text"
                        value={shippingName}
                        onChange={(e) => setShippingName(e.target.value)}
                        className="w-full bg-[#0B0604] border border-white/5 text-xs text-[#FAF4EE] p-3 focus:outline-none focus:border-primary"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase block">
                        Delivery Address:
                      </label>
                      <input
                        type="text"
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        className="w-full bg-[#0B0604] border border-white/5 text-xs text-[#FAF4EE] p-3 focus:outline-none focus:border-primary"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase block">
                          City/Town:
                        </label>
                        <input
                          type="text"
                          value={shippingCity}
                          onChange={(e) => setShippingCity(e.target.value)}
                          className="w-full bg-[#0B0604] border border-white/5 text-xs text-[#FAF4EE] p-3 focus:outline-none focus:border-primary"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase block">
                          Zip Code:
                        </label>
                        <input
                          type="text"
                          value={shippingZip}
                          onChange={(e) => setShippingZip(e.target.value)}
                          className="w-full bg-[#0B0604] border border-white/5 text-xs text-[#FAF4EE] p-3 focus:outline-none focus:border-primary"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {/* STEP 3: CREDIT CARD PAYMENT */}
              {checkoutStep === 'payment' && (
                <form id="payment-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <h4 className="font-display text-lg text-[#FAF4EE] italic flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-primary" /> Premium Encrypted Checkout
                  </h4>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase block">
                        Credit Card Number:
                      </label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4111 2222 3333 4444"
                        className="w-full bg-[#0B0604] border border-white/5 text-xs text-[#FAF4EE] p-3 focus:outline-none focus:border-primary font-mono"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase block">
                          Expiry:
                        </label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full bg-[#0B0604] border border-white/5 text-xs text-[#FAF4EE] p-3 focus:outline-none focus:border-primary font-mono"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase block">
                          CVV:
                        </label>
                        <input
                          type="password"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="123"
                          maxLength={4}
                          className="w-full bg-[#0B0604] border border-white/5 text-xs text-[#FAF4EE] p-3 focus:outline-none focus:border-primary font-mono"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {/* STEP 4: PLACED - MOVIE RECEIPT */}
              {checkoutStep === 'placed' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#151310] border-2 border-dashed border-primary/20 p-6 space-y-6 text-center select-text relative overflow-hidden text-left"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/2 filter blur-2xl pointer-events-none" />
                  
                  {/* Confirmed checkmark */}
                  <div className="w-12 h-12 rounded-full bg-primary text-[#2e1500] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>

                  <div className="text-center space-y-1">
                    <h4 className="font-display text-xl text-[#FAF4EE] italic">Order Transmitted</h4>
                    <p className="text-[10px] text-primary tracking-widest font-mono">ORDER ID: RIT-2819-LDN</p>
                  </div>

                  {/* Summary of Shipping */}
                  <div className="border-t border-[#A89F94]/10 pt-4 space-y-1.5">
                    <span className="text-[9px] text-[#A89F94] font-mono tracking-widest uppercase">Destination</span>
                    <p className="text-xs font-bold text-[#FAF4EE]">{shippingName}</p>
                    <p className="text-[11px] text-[#A89F94]">{shippingAddress}, {shippingCity}, {shippingZip}</p>
                  </div>

                  {/* ordered items list summary */}
                  <div className="border-t border-[#A89F94]/10 pt-4 space-y-2">
                    <span className="text-[9px] text-[#A89F94] font-mono tracking-widest uppercase">Harvest Breakdown</span>
                    <div className="space-y-1 text-[11px]">
                      {cartItems.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-[#A89F94]">
                          <span>{item.name} (x{item.quantity})</span>
                          <span className="font-mono text-[#FAF4EE]">${(item.pricePerUnit * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Math Summary */}
                  <div className="border-t border-[#A89F94]/10 pt-4 space-y-1.5">
                    <div className="flex justify-between text-xs text-[#FAF4EE]">
                      <span>Tax and Shipping:</span>
                      <span className="font-mono">${(estimatedTax + deliveryFee).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-primary border-t border-white/5 pt-2">
                      <span>Grand Total Paid:</span>
                      <span className="font-mono">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Aesthetic barcode */}
                  <div className="border-t border-[#A89F94]/10 pt-6 text-center space-y-2">
                    <div className="h-8 bg-[#0B0604] w-fit mx-auto px-4 flex items-center justify-center filter brightness-110">
                      {/* Barcode line mock */}
                      <div className="flex gap-0.5 select-none pointer-events-none">
                        {[2,1,3,1,4,1,2,3,1,2,4,1,2,1,3,2,1,2].map((w, i) => (
                          <div key={i} className="bg-primary/80 h-5" style={{ width: `${w}px` }} />
                        ))}
                      </div>
                    </div>
                    <p className="text-[8px] font-mono tracking-widest text-[#A89F94]">
                      THANK YOU FOR DEVOTING TO THE RITUAL
                    </p>
                  </div>
                </motion.div>
              )}

            </div>

            {/* Bottom calculation bar and button triggers */}
            {checkoutStep !== 'placed' && (
              <div className="p-6 border-t border-white/5 bg-[#0B0604] space-y-4">
                
                {/* Math values */}
                <div className="space-y-1.5 text-xs text-[#A89F94] border-b border-white/5 pb-3">
                  <div className="flex justify-between">
                    <span>Draft subtotal:</span>
                    <span className="font-mono text-[#FAF4EE]">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Vessel delivery fee:</span>
                    <span className="font-mono text-[#FAF4EE]">
                      {deliveryFee === 0 ? 'COMPLIMENTARY' : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated duty tax:</span>
                    <span className="font-mono text-[#FAF4EE]">${estimatedTax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-xs font-sans font-bold text-[#FAF4EE] uppercase tracking-wider">Estimated Total</span>
                  <span className="text-xl font-mono text-primary font-extrabold">${total.toFixed(2)}</span>
                </div>

                {/* Actions indicators based on checkout status */}
                {checkoutStep === 'cart' && (
                  <button
                    onClick={handleProceedToShipping}
                    disabled={cartItems.length === 0}
                    className="w-full bg-primary-container hover:bg-primary-container/95 text-[#4a2701] font-sans font-extrabold text-xs uppercase tracking-widest py-4 flex items-center justify-center gap-2 cursor-pointer border-none shadow-[0_0_20px_rgba(193,140,93,0.15)] select-none disabled:opacity-30 disabled:pointer-events-none"
                  >
                    <span>Proceed To Shipping</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                {checkoutStep === 'shipping' && (
                  <button
                    type="submit"
                    form="shipping-form"
                    className="w-full bg-primary-container hover:bg-primary-container/95 text-[#4a2701] font-sans font-extrabold text-xs uppercase tracking-widest py-4 flex items-center justify-center gap-2 cursor-pointer border-none shadow-[0_0_20px_rgba(193,140,93,0.15)] select-none"
                  >
                    <span>Continue To Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                {checkoutStep === 'payment' && (
                  <button
                    type="submit"
                    form="payment-form"
                    className="w-full bg-primary hover:bg-[#c18c5d] text-[#2e1500] hover:text-white font-sans font-extrabold text-xs uppercase tracking-widest py-4 flex items-center justify-center gap-2 cursor-pointer border-none shadow-[0_0_20px_rgba(193,140,93,0.15)] select-none"
                  >
                    <span>Securely Transmit Order</span>
                    <Check className="w-4 h-4" />
                  </button>
                )}

              </div>
            )}

            {checkoutStep === 'placed' && (
              <div className="p-6 border-t border-white/5 bg-[#0B0604]">
                <button
                  onClick={handleResetCheckout}
                  className="w-full bg-primary-container hover:bg-primary-container/95 text-[#4a2701] font-sans font-extrabold text-xs uppercase tracking-widest py-3.5 flex items-center justify-center gap-2 cursor-pointer border-none"
                >
                  <span>Acknowledge Sips &amp; Clear</span>
                </button>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
