import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShoppingBag, Check, Award, Flame, Filter } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data';

interface MenuProps {
  onAddToBag: (item: MenuItem) => void;
  onOpenCart: () => void;
}

export default function Menu({ onAddToBag, onOpenCart }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'waffle' | 'brownie'>('all');
  const [addedItemIds, setAddedItemIds] = useState<string[]>([]);

  const filteredItems = MENU_ITEMS.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const handleAddClick = (item: MenuItem) => {
    onAddToBag(item);
    setAddedItemIds(prev => [...prev, item.id]);
    setTimeout(() => {
      setAddedItemIds(prev => prev.filter(id => id !== item.id));
    }, 1500);
  };

  return (
    <section
      id="menu"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-choco-100"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 pb-6 border-b border-choco-100/60">
          <div className="text-left space-y-3">
            <span className="text-xs uppercase tracking-widest font-bold text-gold-600 font-mono flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-choco-800" /> Signature Recipe Collection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-choco-900">Sweet Signature Masterpieces</h2>
            <p className="text-sm text-choco-600 max-w-xl font-sans">
              Don’t want to design from scratch? Indulge in our carefully calculated award-winning flavor coordinates crafted by our master dessert architects.
            </p>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Creations', emoji: '✨' },
              { id: 'waffle', label: 'Belgian Waffles', emoji: '🧇' },
              { id: 'brownie', label: 'Fudge Brownies', emoji: '🍫' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-4.5 py-2.5 rounded-full text-xs font-serif font-black tracking-wide flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-choco-900 text-cream-50 shadow-md'
                    : 'bg-cream-50 text-choco-800 hover:bg-choco-100 border border-choco-100/50'
                }`}
              >
                <span>{cat.emoji}</span> {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const isAdded = addedItemIds.includes(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group bg-cream-50 rounded-2xl border border-choco-100/80 p-4.5 hover:bg-white hover:border-gold-400 hover:shadow-xl transition-all duration-300 flex flex-col text-left justify-between h-full"
                >
                  <div className="space-y-4">
                    {/* Item Image with hover expansion & hot sticker */}
                    <div className="relative h-44 rounded-xl overflow-hidden bg-choco-100 border border-choco-100 shadow-2xs">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-md text-[10px] font-mono font-black text-choco-900 px-2 py-0.5 rounded-lg flex items-center gap-0.5 shadow-xs">
                        <Star className="w-3 h-3 fill-gold-500 text-gold-500" /> {item.rating}
                      </div>

                      {/* Best Rating Ribbon */}
                      {item.rating >= 4.9 && (
                        <div className="absolute top-2.5 left-2.5 bg-berry-600 text-cream-50 text-[8px] font-mono tracking-widest font-bold uppercase px-2 py-1 rounded-sm shadow-xs flex items-center gap-1">
                          <Award className="w-2.5 h-2.5 text-gold-400" /> Bestseller
                        </div>
                      )}
                    </div>

                    {/* Metadata column */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] uppercase tracking-wider font-bold text-gold-600 font-mono font-medium">
                          {item.category === 'waffle' ? '🧇 Golden Waffle' : '🍫 Faded Fudge'}
                        </span>
                        <span className="text-xs font-black font-mono text-choco-900">${item.price.toFixed(2)}</span>
                      </div>
                      <h3 className="font-serif font-bold text-base text-choco-900 group-hover:text-gold-600 transition-colors">
                        {item.name}
                      </h3>
                      <p className="font-sans text-xs text-choco-500 leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Add action */}
                  <div className="pt-4 border-t border-choco-100/50 mt-4 flex items-center">
                    <button
                      id={`add-bag-btn-${item.id}`}
                      onClick={() => handleAddClick(item)}
                      className={`w-full py-2.5 font-serif font-black text-xs rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-600 text-cream-50 hover:bg-emerald-700'
                          : 'bg-choco-900 hover:bg-gold-500 text-cream-50 hover:text-choco-900'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[3]" /> Added to Bag
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
