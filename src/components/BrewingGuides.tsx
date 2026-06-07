/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play, Pause, RotateCcw, Clock, Award, Hammer, Flame, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { BREWING_GUIDES } from '../data';
import { BrewingGuide, BrewingStep } from '../types';

export default function BrewingGuides() {
  const [selectedGuideId, setSelectedGuideId] = useState(BREWING_GUIDES[0].id);

  // Timer states
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0); // in seconds
  const [completed, setCompleted] = useState(false);

  const guide = BREWING_GUIDES.find((g) => g.id === selectedGuideId) || BREWING_GUIDES[0];
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize timer for current step of selected guide
  useEffect(() => {
    stopTimer();
    setCurrentStepIndex(0);
    setCompleted(false);
    if (guide.steps.length > 0) {
      setTimeLeft(guide.steps[0].duration);
    }
  }, [selectedGuideId]);

  // Handle countdown progression
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Step finished, go to next step
            if (currentStepIndex < guide.steps.length - 1) {
              const nextIndex = currentStepIndex + 1;
              setCurrentStepIndex(nextIndex);
              return guide.steps[nextIndex].duration;
            } else {
              // Entire ritual finished
              stopTimer();
              setCompleted(true);
              return 0;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, currentStepIndex, guide]);

  const startTimer = () => {
    if (completed) {
      setCompleted(false);
      setCurrentStepIndex(0);
      setTimeLeft(guide.steps[0].duration);
    }
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const stopTimer = () => {
    setIsRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const resetTimer = () => {
    stopTimer();
    setCurrentStepIndex(0);
    setCompleted(false);
    if (guide.steps.length > 0) {
      setTimeLeft(guide.steps[0].duration);
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const ss = secs % 60;
    return `${mins}:${ss.toString().padStart(2, '0')}`;
  };

  // Skip direct to a step
  const selectStepDirect = (index: number) => {
    stopTimer();
    setCurrentStepIndex(index);
    setCompleted(false);
    setTimeLeft(guide.steps[index].duration);
  };

  const activeStep = guide.steps[currentStepIndex];

  // Calculate total water pouring duration
  const totalDuration = guide.steps.reduce((acc, st) => acc + st.duration, 0);

  return (
    <section id="brewing" className="py-24 px-6 md:px-16 bg-[#0f0e0b]">
      <div className="max-w-[1280px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="font-sans font-bold text-xs uppercase tracking-[0.25em] text-primary flex items-center justify-center gap-1.5">
            <Coffee className="w-4 h-4 text-primary animate-bounce" /> Symmetrical Science
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-[#FAF4EE] tracking-tight">
            Artisanal Brewing Guides
          </h2>
          <p className="text-[#A89F94] text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
            Craft is in the timing and precision. Learn our precise ritual guidelines, select a method, and use our dynamic water brewing timer.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {BREWING_GUIDES.map((g) => (
            <button
              key={g.id}
              onClick={() => setSelectedGuideId(g.id)}
              className={`px-6 py-3 text-xs tracking-wider uppercase font-sans font-bold cursor-pointer transition-all duration-300 border ${
                selectedGuideId === g.id
                  ? 'bg-primary-container text-[#4a2701] border-primary'
                  : 'bg-[#151310] hover:bg-[#1c1a17] text-[#A89F94] border-white/5'
              } rounded-none`}
            >
              {g.name.replace('Hario ', '').replace('Immersive ', '').replace('Inverted ', '')}
            </button>
          ))}
        </div>

        {/* Dynamic Detail Dashboard */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Info & Recipes */}
          <div className="lg:col-span-7 bg-[#151310] border border-white/5 p-6 md:p-8 rounded-sm space-y-6 text-left">
            <div>
              <h3 className="font-display text-2xl md:text-3xl text-[#FAF4EE] tracking-tight mb-2">
                {guide.name}
              </h3>
              <p className="text-sm text-[#A89F94] italic font-display">{guide.description}</p>
            </div>

            {/* Brewing Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/5">
              <div className="space-y-1">
                <span className="text-[10px] text-[#A89F94] uppercase tracking-widest font-mono flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-primary" /> TIME
                </span>
                <p className="text-sm font-semibold text-[#FAF4EE]">{guide.duration}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-[#A89F94] uppercase tracking-widest font-mono flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-primary" /> WATER
                </span>
                <p className="text-sm font-semibold text-[#FAF4EE]">{guide.temp}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-[#A89F94] uppercase tracking-widest font-mono flex items-center gap-1">
                  <Hammer className="w-3.5 h-3.5 text-primary" /> GRIND
                </span>
                <p className="text-sm font-semibold text-[#FAF4EE]">{guide.grind}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-[#A89F94] uppercase tracking-widest font-mono flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-primary" /> EXPERIENCE
                </span>
                <p className="text-sm font-semibold text-[#FAF4EE]">{guide.difficulty}</p>
              </div>
            </div>

            {/* Brew Ratio Recommendation */}
            <div className="bg-[#0B0604] border border-white/5 p-4 rounded-sm flex justify-between items-center text-xs">
              <div className="space-y-0.5">
                <span className="font-mono text-primary font-bold">BRUT FORMULA CAP:</span>
                <p className="text-xs text-[#FAF4EE]">{guide.ratio}</p>
              </div>
              <span className="text-[10px] bg-primary/10 border border-primary/20 text-primary px-2.5 py-1 uppercase tracking-widest font-mono">
                Prescribed Ratio
              </span>
            </div>

            {/* Stepped instructions list */}
            <div className="space-y-4">
              <h4 className="font-mono text-[10px] text-primary tracking-widest uppercase">The Stepped Ritual:</h4>
              <div className="space-y-3">
                {guide.steps.map((st, i) => (
                  <button
                    key={i}
                    onClick={() => selectStepDirect(i)}
                    className={`w-full text-left p-4 border rounded-none flex items-start gap-4 transition-all duration-350 cursor-pointer bg-transparent ${
                      currentStepIndex === i && !completed
                        ? 'border-primary bg-[#0B0604]'
                        : 'border-white/5 hover:border-white/15'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs ${
                      currentStepIndex === i && !completed
                        ? 'bg-primary text-[#4b2802] font-semibold'
                        : 'bg-[#0B0604] border border-white/5 text-[#A89F94]'
                    }`}>
                      {i + 1}
                    </span>
                    <div className="space-y-1 flex-1">
                      <div className="flex justify-between items-center">
                        <span className="font-sans font-bold text-sm text-[#FAF4EE]">{st.title}</span>
                        <span className="text-xs font-mono text-primary">{st.duration} seconds</span>
                      </div>
                      <p className="text-xs text-[#A89F94] leading-relaxed">{st.instruction}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel: Active Virtual Digital Brewer Timer */}
          <div className="lg:col-span-5 bg-[#151310] border border-primary/15 p-8 rounded-sm text-center flex flex-col justify-between min-h-[480px] shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

            <div className="space-y-2 z-10">
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-[#FAF4EE] flex items-center justify-center gap-1.5 bg-[#0B0604] border border-white/5 w-fit mx-auto px-4 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-primary animate-ping" /> Digital Brew Timer
              </span>
              <p className="text-[10px] tracking-widest font-mono text-[#A89F94]">
                TOTAL EXTRACTION: {totalDuration}S
              </p>
            </div>

            {/* Big Circular/Elliptical visual Timer Display */}
            <div className="relative py-12 flex flex-col items-center justify-center z-10">
              <div className="w-52 h-52 rounded-full border-2 border-dashed border-white/5 flex items-center justify-center relative">
                {/* Simulated circular progress ring via rotating border */}
                {isRunning && (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border border-t-primary border-r-transparent border-b-transparent border-l-transparent w-full h-full pointer-events-none"
                  />
                )}
                
                {/* Centered digits */}
                <div className="flex flex-col items-center gap-1">
                  <motion.span
                    key={timeLeft}
                    initial={{ scale: 0.95, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-5xl font-display font-medium text-[#FAF4EE]"
                  >
                    {formatTime(timeLeft)}
                  </motion.span>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-primary">
                    {completed ? 'RITUAL OVER' : 'TIME ELAPSED'}
                  </span>
                </div>
              </div>
            </div>

            {/* Stepped Text Feed */}
            <div className="py-2 min-h-[60px] z-10">
              <AnimatePresence mode="wait">
                {completed ? (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="space-y-1"
                  >
                    <h5 className="font-display font-bold text-primary italic text-base">Perfect Pour Complete</h5>
                    <p className="text-xs text-[#A89F94]">Sip slowly and enjoy the harmony of flavors.</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key={currentStepIndex}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="space-y-1"
                  >
                    <h5 className="font-sans font-bold text-[#FAF4EE] text-sm">
                      Active: {activeStep?.title}
                    </h5>
                    <p className="text-xs text-[#A89F94] max-w-xs mx-auto line-clamp-2">
                      {activeStep?.instruction}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Control buttons */}
            <div className="flex justify-center gap-4 z-10 pt-4">
              <button
                onClick={resetTimer}
                className="w-12 h-12 flex items-center justify-center border border-white/10 hover:border-white/20 text-[#A89F94] hover:text-[#FAF4EE] transition-all cursor-pointer rounded-full"
                title="Reset Timer"
              >
                <RotateCcw className="w-4.5 h-4.5" />
              </button>

              {isRunning ? (
                <button
                  onClick={pauseTimer}
                  className="w-14 h-14 flex items-center justify-center bg-primary hover:bg-[#c18c5d] text-[#2e1500] hover:text-white transition-all cursor-pointer rounded-full"
                  title="Pause Timer"
                >
                  <Pause className="w-5.5 h-5.5" />
                </button>
              ) : (
                <button
                  onClick={startTimer}
                  className="w-14 h-14 flex items-center justify-center bg-primary hover:bg-[#c18c5d] text-[#2e1500] hover:text-white transition-all cursor-pointer rounded-full"
                  title="Start Timer"
                >
                  <Play className="w-5.5 h-5.5 pl-0.5" />
                </button>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
