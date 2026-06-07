/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, Send, Bot, User, CornerDownLeft, Coffee, Flame, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useRef, useEffect } from 'react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface SommelierProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sommelier({ isOpen, onClose }: SommelierProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Humble greetings. I am **The Ritual Coffee Sommelier**. I assist connoisseurs in matching their palate, acidity tolerance, or milk additions to our sustainable microlot collections, or custom tailoring extraction temperatures. What is your sensory goal today?"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const suggestedQuestions = [
    { label: '🍫 Recommend chocolatey dark roasts', q: "I love heavy, dark chocolatey roasts. Which of your collections would match this profile?" },
    { label: '🌸 Show me bright, floral coffee', q: "I enjoy delicate, light-roasted floral coffees that taste like berries or jasmine. Recommend a blend." },
    { label: '☕ Low acidic and heavy body recommendations', q: "My stomach is sensitive, so I need an extremely low-acid coffee with a heavy body. What matches this?" },
    { label: '⏱️ Ideal temperature for Pour Over', q: "What water temperature and grind size do you prescribe for brewing a delicate pour-over?" }
  ];

  const handleScrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(handleScrollToBottom, 150);
    }
  }, [messages, isOpen, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorText(null);
    const userMsg = textToSend.trim();
    setInputValue('');

    // Append user message immediately
    const updatedMessages = [...messages, { role: 'user', text: userMsg }];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch('/api/sommelier', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMsg,
          history: messages // Pass entire history to maintain context!
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Server responded with an error');
      }

      setMessages((prev) => [
        ...prev,
        { role: 'model', text: data.text || 'My apologies. The sensory channel faltered.' }
      ]);
    } catch (err: any) {
      console.error('Sommelier chat failed:', err);
      // Give beautiful feedback
      let detailedErr = err.message || 'Apologies. A connection error occurred.';
      if (detailedErr.includes('GEMINI_API_KEY')) {
        detailedErr = 'Your backend Gemini API Key is missing. Configure it in "Settings > Secrets" inside the Google AI Studio panel, then restart things!';
      }
      setErrorText(detailedErr);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchKeys = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end items-center">
          
          {/* Shadow backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/70 backdrop-blur-sm"
          />

          {/* Interactive Chat Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="w-full max-w-lg h-screen bg-[#151310] border-l border-white/5 relative flex flex-col justify-between overflow-hidden z-10 text-left"
          >
            {/* Sommelier Header */}
            <div className="p-6 border-b border-white/5 bg-[#0B0604] flex justify-between items-center sticky top-0 z-30">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-gradient-to-r from-primary-container/20 to-primary/10 border border-primary/30 rounded-full animate-pulse">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-[#FAF4EE] flex items-center gap-1.5 font-bold tracking-wide">
                    Coffee Sommelier
                  </h3>
                  <p className="text-[10px] text-primary tracking-widest font-mono uppercase">
                    SERVER-SIDE GENAI COMPANION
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

            {/* Conversation Core */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-[#0f0e0b]/50">
              
              {/* Messages Lists */}
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-start gap-3`}
                >
                  {/* Icon on left of support response */}
                  {msg.role === 'model' && (
                    <div className="w-8 h-8 rounded-full bg-[#151310] border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-primary" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] p-4 rounded-sm text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-primary-container/90 text-[#4a2701] font-semibold rounded-br-none font-sans font-medium'
                        : 'bg-[#151310] border border-white/5 text-[#FAF4EE] rounded-bl-none font-sans'
                    }`}
                  >
                    {/* Render standard markdown or text cleanly */}
                    <div className="whitespace-pre-wrap select-text">
                      {msg.text.split('\n').map((para, pidx) => {
                        // Very basic markdown bolding rendering so it looks slick
                        let content = para;
                        const boldReg = /\*\*(.*?)\*\*/g;
                        const parts = [];
                        let lastIdx = 0;
                        let matchVal;

                        while ((matchVal = boldReg.exec(para)) !== null) {
                          if (matchVal.index > lastIdx) {
                            parts.push(para.substring(lastIdx, matchVal.index));
                          }
                          parts.push(
                            <strong key={matchVal.index} className="text-primary font-bold">
                              {matchVal[1]}
                            </strong>
                          );
                          lastIdx = boldReg.lastIndex;
                        }
                        if (lastIdx < para.length) {
                          parts.push(para.substring(lastIdx));
                        }

                        return (
                          <p key={pidx} className={pidx > 0 ? 'mt-2' : ''}>
                            {parts.length > 0 ? parts : content}
                          </p>
                        );
                      })}
                    </div>
                  </div>

                  {/* Icon on right of user statement */}
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                  )}
                </div>
              ))}

              {/* Waiting Indicator */}
              {isLoading && (
                <div className="flex justify-start items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#151310] border border-primary/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary animate-spin" />
                  </div>
                  <div className="bg-[#151310] border border-white/5 p-4 rounded-sm rounded-bl-none text-xs text-[#A89F94] flex items-center gap-2">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                    </div>
                    <span className="italic font-display text-primary">Sommelier is evaluating roast densities...</span>
                  </div>
                </div>
              )}

              {/* Display Errors if any */}
              {errorText && (
                <div className="p-4 bg-red-950/40 border border-red-500/30 rounded-sm text-xs text-red-200 space-y-2 text-left">
                  <div className="flex items-center gap-2 font-bold font-mono">
                    <AlertCircle className="w-4.5 h-4.5 text-red-400" /> API CHANNEL REFRACTORY
                  </div>
                  <p>{errorText}</p>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Context Prompt Cards helper (sticky just above bottom entry) */}
            <div className="p-5 border-t border-white/5 bg-[#0B0604] space-y-4">
              {messages.length === 1 && !isLoading && (
                <div className="space-y-2">
                  <span className="text-[10px] text-[#A89F94] font-mono tracking-widest uppercase">
                    Select Context Inquiries:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.map((sq, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSendMessage(sq.q)}
                        className="text-[11px] bg-[#151310] hover:bg-[#151310]/50 border border-white/5 hover:border-primary/30 text-left px-3.5 py-2 text-[#FAF4EE] rounded-sm transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Coffee className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                        <span>{sq.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Text Input area */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ask Sommelier (e.g., 'pair a berry-heavy espresso with chocolate')"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleSearchKeys}
                  disabled={isLoading}
                  className="w-full bg-[#151310] border border-white/10 p-3.5 pr-24 focus:outline-none focus:border-primary text-xs text-[#FAF4EE] rounded-none custom-scrollbar"
                />
                
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <button
                    onClick={() => handleSendMessage(inputValue)}
                    disabled={isLoading || !inputValue.trim()}
                    className="p-1 px-3 bg-primary hover:bg-[#c18c5d] text-[#2e1500] hover:text-white transition-all rounded-none font-bold text-[10px] uppercase tracking-widest cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
                    title="Send Prompt"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
