/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Clock, Coffee, Sparkles, Calendar, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { CAFE_LOCATIONS } from '../data';
import { CafeLocation } from '../types';

export default function Locations() {
  const [selectedLocation, setSelectedLocation] = useState<CafeLocation | null>(null);
  const [bookingSeatType, setBookingSeatType] = useState('Pour-Over Bar');
  const [bookingTime, setBookingTime] = useState('11:00 AM');
  const [bookingDate, setBookingDate] = useState('2026-06-08');
  const [bookingSuccessful, setBookingSuccessful] = useState(false);

  // Available seats
  const seatTypes = [
    { id: 'bar', name: 'Barista Siphon Bar', desc: 'Watch close-ups of extraction methods' },
    { id: 'alcove', name: 'Cedar Wood Alcove', desc: 'Quiet, secluded, ideal for focus' },
    { id: 'roaster', name: 'Roastery-Side Lounge', desc: 'Filled with warm roasting aromas' }
  ];

  const handleBookSeat = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccessful(true);
    setTimeout(() => {
      setBookingSuccessful(false);
      setSelectedLocation(null);
    }, 4000);
  };

  return (
    <section id="locations" className="py-24 px-6 md:px-16 bg-[#0B0604]">
      <div className="max-w-[1280px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="font-sans font-bold text-xs uppercase tracking-[0.25em] text-primary flex items-center justify-center gap-1.5">
            <MapPin className="w-4 h-4 text-primary" /> Earthly Sanctuaries
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-[#FAF4EE] tracking-tight">
            Our Boutiques &amp; Labs
          </h2>
          <p className="text-[#A89F94] text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
            Temples of silent stone, charred cedar, and heavy brass roasters. Find us in international creative districts.
          </p>
        </div>

        {/* Locations Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {CAFE_LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              className="group border border-white/5 bg-[#151310]/80 p-6 lg:p-8 rounded-sm text-left flex flex-col justify-between min-h-[380px] hover:border-primary/20 transition-all duration-500 hover:shadow-2xl hover:shadow-black"
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="font-display text-2xl text-[#FAF4EE] group-hover:text-primary transition-colors tracking-tight">
                    {loc.name}
                  </h3>
                  <p className="text-xs text-primary italic font-display">{loc.vibe}</p>
                </div>

                {/* Specific Scent details */}
                <div className="space-y-3.5 border-t border-white/5 pt-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-[#A89F94] leading-relaxed">{loc.address}</span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-[#A89F94] font-mono leading-relaxed">{loc.hours}</span>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-xs text-[#A89F94] font-mono leading-relaxed">{loc.phone}</span>
                  </div>
                </div>

                {/* Signature Drink display */}
                <div className="bg-[#0B0604] border border-white/5 p-4 rounded-sm space-y-1">
                  <span className="text-[9px] text-[#A89F94] tracking-widest font-mono uppercase flex items-center gap-1">
                    <Coffee className="w-3.5 h-3.5 text-primary" /> Specialty Boutique Brew
                  </span>
                  <p className="text-xs font-semibold text-[#FAF4EE]">{loc.signatureDrink}</p>
                </div>
              </div>

              {/* Booking trigger */}
              <button
                onClick={() => setSelectedLocation(loc)}
                className="w-full text-xs font-bold font-sans uppercase tracking-widest bg-transparent hover:bg-primary text-[#FAF4EE] hover:text-[#4b2802] border border-primary/40 hover:border-primary py-3 transition-all duration-500 mt-6 cursor-pointer"
              >
                Reserve Bar Seat
              </button>
            </div>
          ))}
        </div>

        {/* Seat Reservation slide-over panel */}
        <AnimatePresence>
          {selectedLocation && (
            <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-end">
              {/* Overlay shadow backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedLocation(null)}
                className="absolute inset-0 bg-neutral-950/70 backdrop-blur-sm"
              />

              {/* Interactive Form Panel */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-full max-w-md h-screen bg-[#151310] border-l border-white/5 p-8 relative flex flex-col justify-between overflow-y-auto custom-scrollbar text-left z-10"
              >
                {/* Header info */}
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[10px] text-primary tracking-widest font-mono uppercase flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> Luxury Experience
                      </span>
                      <h3 className="font-display text-2xl text-[#FAF4EE]">{selectedLocation.name}</h3>
                    </div>
                    <button
                      onClick={() => setSelectedLocation(null)}
                      className="text-[#A89F94] hover:text-[#FAF4EE] text-sm cursor-pointer border-none bg-transparent"
                    >
                      CLOSE
                    </button>
                  </div>

                  <p className="text-xs text-[#A89F94] leading-relaxed italic">
                    "{selectedLocation.vibe}"
                  </p>

                  <div className="border-t border-white/5 pt-6">
                    {bookingSuccessful ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-[#1c140f] border border-primary p-6 text-center space-y-4"
                      >
                        <div className="w-12 h-12 bg-primary text-[#4b2802] rounded-full flex items-center justify-center mx-auto">
                          <Check className="w-6 h-6" />
                        </div>
                        <h4 className="font-display text-xl text-[#FAF4EE] italic">Reservation Confirmed</h4>
                        <div className="space-y-1 text-xs text-[#A89F94]">
                          <p>Seat: <span className="text-primary font-mono font-bold">{bookingSeatType}</span></p>
                          <p>Date: <span className="text-[#FAF4EE] font-mono">{bookingDate}</span></p>
                          <p>Arrival: <span className="text-[#FAF4EE] font-mono">{bookingTime}</span></p>
                        </div>
                        <p className="text-[10px] text-primary tracking-wider uppercase font-mono">
                          Show this screen at the bar lobby. Barista awaits.
                        </p>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleBookSeat} className="space-y-5">
                        
                        {/* Seat Options */}
                        <div className="space-y-2">
                          <label className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase">
                            Choose Your Sanctuary:
                          </label>
                          <div className="grid gap-2">
                            {seatTypes.map((st) => (
                              <button
                                type="button"
                                key={st.id}
                                onClick={() => setBookingSeatType(st.name)}
                                className={`w-full text-left p-3 border cursor-pointer transition-all ${
                                  bookingSeatType === st.name
                                    ? 'border-primary bg-[#0B0604]'
                                    : 'border-white/5 hover:border-white/10 bg-transparent'
                                } rounded-none`}
                              >
                                <div className="flex justify-between items-center">
                                  <span className="text-xs font-bold text-[#FAF4EE]">{st.name}</span>
                                  {bookingSeatType === st.name && <Check className="w-3.5 h-3.5 text-primary" />}
                                </div>
                                <p className="text-[10px] text-[#A89F94] leading-relaxed mt-0.5">{st.desc}</p>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Date selection */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase block">
                            Date:
                          </label>
                          <input
                            type="date"
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            className="w-full bg-[#0B0604] border border-white/5 text-xs text-[#FAF4EE] p-3 focus:outline-none focus:border-primary font-mono cursor-pointer"
                            required
                          />
                        </div>

                        {/* Time Slots */}
                        <div className="space-y-2">
                          <label className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase block">
                            Arrival Slot:
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {['10:00 AM', '11:00 AM', '02:00 PM', '04:00 PM', '06:30 PM'].map((t) => (
                              <button
                                type="button"
                                key={t}
                                onClick={() => setBookingTime(t)}
                                className={`py-2 text-xs border cursor-pointer font-mono ${
                                  bookingTime === t
                                    ? 'border-primary bg-primary/10 text-primary font-bold'
                                    : 'border-white/5 text-[#A89F94]'
                                } rounded-none`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Contact details */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase block">
                            Your Name:
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Elena Rostova"
                            className="w-full bg-[#0B0604] border border-white/5 text-xs text-[#FAF4EE] p-3 focus:outline-none"
                            required
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-primary-container hover:bg-primary-container/90 text-[#4a2701] font-sans font-extrabold text-xs uppercase tracking-widest py-3.5 flex items-center justify-center gap-2 cursor-pointer border-none mt-4 transition-all"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>Finalize Seat Reservation</span>
                        </button>

                      </form>
                    )}
                  </div>
                </div>

                <div className="text-[10px] tracking-wide text-neutral-500 font-mono text-center border-t border-[#dbd7d2]/5 pt-4">
                  Complimentary reservation. Exclusive to Ritual Club.
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
