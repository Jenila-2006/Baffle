import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, PlusCircle, Sparkles, SlidersHorizontal } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data';
import { PortfolioItem } from '../types';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'waffle' | 'brownie' | 'celebration'>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredPortfolio = PORTFOLIO_ITEMS.filter(item => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  return (
    <section
      id="portfolio"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-cream-50 border-b border-choco-100"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold text-gold-600 font-mono flex items-center justify-center gap-1.5">
            <Camera className="w-4 h-4 text-choco-800" /> Historical Works Showcase
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-choco-900">Our Sweet Creations</h2>
          <p className="text-sm text-choco-600 font-sans">
            Feast your eyes on the custom orders requested by our clients. Every single piece was constructed lovingly in cooperation with the customer!
          </p>
        </div>

        {/* Gallery Filtering Grid header */}
        <div className="flex justify-center flex-wrap gap-2 pb-2">
          {[
            { id: 'all', label: 'All Creations', count: PORTFOLIO_ITEMS.length },
            { id: 'waffle', label: 'Custom Waffles', count: PORTFOLIO_ITEMS.filter(i => i.category === 'waffle').length },
            { id: 'brownie', label: 'Designer Brownies', count: PORTFOLIO_ITEMS.filter(i => i.category === 'brownie').length },
            { id: 'celebration', label: 'Celebration Desserts', count: PORTFOLIO_ITEMS.filter(i => i.category === 'celebration').length }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setActiveFilter(btn.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-serif font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                activeFilter === btn.id
                  ? 'bg-choco-900 text-cream-50'
                  : 'bg-white hover:bg-choco-100/50 text-choco-700 border border-choco-150'
              }`}
            >
              {btn.label} <span className="text-[10px] opacity-75 font-mono">({btn.count})</span>
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPortfolio.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedItem(item)}
                className="group relative h-72 rounded-2xl overflow-hidden border border-choco-100 shadow-sm hover:shadow-xl cursor-pointer bg-choco-100"
              >
                {/* Visual Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-choco-950 via-choco-900/40 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Card Text Info Floating At Bottom */}
                <div className="absolute bottom-0 left-0 w-full p-5 text-left text-cream-50 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-gold-400 block mb-1">
                    {item.category === 'celebration' ? '✨ Celebration Special' : item.category}
                  </span>
                  <h3 className="font-serif font-bold text-lg leading-snug group-hover:text-gold-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-cream-200/80 line-clamp-1 group-hover:line-clamp-none transition-all duration-300 mt-1 font-sans">
                    {item.description}
                  </p>
                  
                  {/* Small Action indicator */}
                  <div className="mt-3 text-xs font-mono font-bold text-gold-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <PlusCircle className="w-4 h-4" /> Expand Recipe Coordinates
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dynamic Details Modal Backdrop Overlay */}
        <AnimatePresence>
          {selectedItem && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItem(null)}
                className="fixed inset-0 z-50 bg-black backdrop-blur-xs"
              />

              {/* Box Dialog */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="fixed inset-0 m-auto z-50 max-w-xl h-fit max-h-[90vh] bg-cream-50 rounded-3xl border border-choco-100 overflow-hidden shadow-2xl p-6 flex flex-col justify-between"
              >
                <div className="relative">
                  {/* Close trigger */}
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="absolute -top-1 -right-1 p-2 rounded-full bg-choco-900 hover:bg-gold-500 text-cream-50 hover:text-choco-900 transition-all z-20"
                    aria-label="Close modal"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="space-y-4 text-left">
                    {/* Big picture */}
                    <div className="h-64 rounded-2xl overflow-hidden bg-choco-100 border border-choco-150 shadow-2xs relative">
                      <img
                        src={selectedItem.image}
                        alt={selectedItem.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-3 left-3 bg-choco-900/85 text-[10px] font-mono tracking-widest uppercase font-bold text-gold-400 px-3 py-1 rounded-full">
                        {selectedItem.category} Case Study
                      </span>
                    </div>

                    {/* Metadata text */}
                    <div className="space-y-2">
                      <h3 className="font-serif font-black text-xl text-choco-900 flex items-center gap-2">
                        {selectedItem.title} <Sparkles className="w-4 h-4 text-gold-500" />
                      </h3>
                      <p className="font-sans text-sm text-choco-700 leading-relaxed">
                        {selectedItem.description}
                      </p>
                    </div>

                    {/* Fun statistics detailing custom orders */}
                    <div className="grid grid-cols-3 gap-3 p-3 bg-cream-100 border border-choco-100 rounded-xl text-center font-mono">
                      <div>
                        <span className="text-[9px] uppercase font-bold text-choco-400 block">Chef Assembly</span>
                        <span className="text-xs font-bold text-choco-800">45 Minutes</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-bold text-choco-400 block">Drizzle Core</span>
                        <span className="text-xs font-bold text-choco-800">Double Swirl</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-bold text-choco-400 block">Garnish Grade</span>
                        <span className="text-xs font-bold text-choco-800">Bespoke Max</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-choco-150 mt-5 text-right">
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="px-6 py-2.5 bg-choco-900 hover:bg-gold-500 text-cream-50 hover:text-choco-950 font-serif font-bold text-xs rounded-full transition-all cursor-pointer"
                  >
                    Perfect, Back to Creations
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
