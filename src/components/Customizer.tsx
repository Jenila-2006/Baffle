import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Sparkles, Check, ShoppingBag, RotateCcw, AlertCircle, Quote } from 'lucide-react';
import { CustomDessert } from '../types';

interface CustomizerProps {
  onAddCustomToCart: (custom: CustomDessert, quantity: number, note: string) => void;
  onOpenCart: () => void;
}

export default function Customizer({ onAddCustomToCart, onOpenCart }: CustomizerProps) {
  const [type, setType] = useState<'waffle' | 'brownie'>('waffle');
  const [baseFlavor, setBaseFlavor] = useState<string>('Classic');
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [selectedSauces, setSelectedSauces] = useState<string[]>([]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [customMessage, setCustomMessage] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);

  // Prices Setup
  const prices = {
    type: { waffle: 5.00, brownie: 4.50 },
    base: { Classic: 0.50, Vanilla: 0.00, Chocolate: 1.00, 'Red Velvet': 1.50 },
    toppings: {
      'Chocolate Chips': 0.75,
      'Fruits (Berries)': 1.25,
      'Roasted Nuts': 1.00,
      'Crushed Cookies': 0.80,
      'Vanilla Ice Cream': 1.50
    } as Record<string, number>,
    sauces: {
      'Dark Chocolate': 0.50,
      'White Chocolate': 0.50,
      'Warm Caramel': 0.50,
      'Wild Strawberry': 0.50
    } as Record<string, number>,
    addons: {
      'Message Writing': 1.50,
      'Gift Packaging': 2.00,
      'Theme Decoration': 2.50
    } as Record<string, number>
  };

  // List arrays
  const baseFlavors = ['Classic', 'Vanilla', 'Chocolate', 'Red Velvet'];
  const toppingsList = ['Chocolate Chips', 'Fruits (Berries)', 'Roasted Nuts', 'Crushed Cookies', 'Vanilla Ice Cream'];
  const saucesList = ['Dark Chocolate', 'White Chocolate', 'Warm Caramel', 'Wild Strawberry'];
  const addonsList = ['Message Writing', 'Gift Packaging', 'Theme Decoration'];

  // Toggle helpers
  const handleToppingToggle = (topping: string) => {
    setSelectedToppings(prev =>
      prev.includes(topping) ? prev.filter(t => t !== topping) : [...prev, topping]
    );
  };

  const handleSauceToggle = (sauce: string) => {
    setSelectedSauces(prev =>
      prev.includes(sauce) ? prev.filter(s => s !== sauce) : [...prev, sauce]
    );
  };

  const handleAddonToggle = (addon: string) => {
    setSelectedAddons(prev => {
      const exists = prev.includes(addon);
      if (addon === 'Message Writing' && exists) {
        setCustomMessage('');
      }
      return exists ? prev.filter(a => a !== addon) : [...prev, addon];
    });
  };

  // Total price calculation
  const getSinglePrice = () => {
    let price = prices.type[type];
    price += prices.base[baseFlavor as keyof typeof prices.base] || 0;
    
    selectedToppings.forEach(t => {
      price += prices.toppings[t] || 0;
    });
    
    selectedSauces.forEach(s => {
      price += prices.sauces[s] || 0;
    });

    selectedAddons.forEach(a => {
      price += prices.addons[a] || 0;
    });

    return price;
  };

  const singlePrice = getSinglePrice();
  const totalPrice = singlePrice * quantity;

  // Reset Customizer
  const handleReset = () => {
    setType('waffle');
    setBaseFlavor('Classic');
    setSelectedToppings([]);
    setSelectedSauces([]);
    setSelectedAddons([]);
    setCustomMessage('');
    setQuantity(1);
  };

  // Add to Bag
  const handleAddToBag = () => {
    const customRecipe: CustomDessert = {
      id: `custom-${Date.now()}`,
      type,
      baseFlavor,
      toppings: selectedToppings,
      sauces: selectedSauces,
      addons: selectedAddons,
      price: singlePrice,
    };

    const finalNote = customMessage ? `Message text: "${customMessage}"` : '';
    onAddCustomToCart(customRecipe, quantity, finalNote);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 2500);
  };

  return (
    <section
      id="customize"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-cream-100 border-b border-choco-100/55 relative overflow-hidden"
    >
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 left-0 w-72 h-72 rounded-full bg-gold-200/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-choco-200/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold text-gold-600 font-mono flex items-center justify-center gap-1.5">
            <ChefHat className="w-4 h-4 text-choco-800" /> Dessert Studio
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-choco-900">Build Your Dream Dessert</h2>
          <p className="text-sm text-choco-600 font-sans">
            Become the head pastry chef! Pick your cake foundations, luxurious melts, and toppings. We will build, bake, and box it exactly to order.
          </p>
        </div>

        {/* Customizer Layout Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Visual Live Preview Stack Card */}
          <div className="lg:col-span-5 bg-white/60 backdrop-blur-md rounded-3xl p-6 border border-choco-100 shadow-lg text-center flex flex-col justify-between h-full min-h-[580px] relative">
            
            {/* Visual Header */}
            <div className="flex justify-between items-center pb-4 border-b border-choco-100">
              <span className="text-[10px] font-mono tracking-wider font-bold uppercase text-choco-400">Live Preview Box</span>
              <button
                onClick={handleReset}
                className="text-xs font-semibold text-choco-500 hover:text-berry-500 flex items-center gap-1 transition-colors"
                title="Reset customizations"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Start Over
              </button>
            </div>

            {/* Interactive Visual Stack Canvas */}
            <div className="my-8 flex-1 flex flex-col items-center justify-center relative min-h-[280px]">
              
              {/* Outer box packaging frame indicator if Gift Packaging is checked */}
              {selectedAddons.includes('Gift Packaging') && (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute inset-0 border-4 border-dashed border-red-400 rounded-3xl p-4 flex items-start justify-end text-red-500 font-mono text-[9px] uppercase font-black tracking-widest pointer-events-none"
                >
                  🎁 Ribbon Wrapped
                </motion.div>
              )}

              {/* Dynamic Stack Elements */}
              <div className="relative w-full max-w-[240px] aspect-square flex flex-col items-center justify-center">
                
                {/* 1. Ice Cream Scoop (Highest layer if selected) */}
                <AnimatePresence>
                  {selectedToppings.includes('Vanilla Ice Cream') && (
                    <motion.div
                      initial={{ y: -60, opacity: 0 }}
                      animate={{ y: -38, opacity: 1 }}
                      exit={{ y: -60, opacity: 0 }}
                      className="absolute z-30 w-16 h-16 rounded-full bg-cream-50 border-2 border-amber-100 shadow-md flex items-center justify-center"
                    >
                      <div className="w-12 h-12 rounded-full bg-cream-100/40 relative">
                        <span className="text-xs absolute inset-0 m-auto w-fit h-fit font-bold text-amber-800">🍦 Gelato</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 2. Topping Items Layer (Chocolate chips, fruits, nuts particles) */}
                <div className="absolute inset-0 z-25 pointer-events-none flex items-center justify-center">
                  {selectedToppings.map((topping, idx) => {
                    if (topping === 'Vanilla Ice Cream') return null;
                    const symbols: Record<string, string> = {
                      'Chocolate Chips': '🍫',
                      'Fruits (Berries)': '🍓',
                      'Roasted Nuts': '🌰',
                      'Crushed Cookies': '🍪'
                    };
                    return (
                      <motion.span
                        key={topping}
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: idx * 30 }}
                        className="absolute text-xl font-bold"
                        style={{
                          top: `${30 + (idx % 2 === 0 ? idx * 20 : idx * -12)}%`,
                          left: `${35 + (idx % 3 === 0 ? idx * 14 : idx * -20)}%`,
                        }}
                      >
                        {symbols[topping] || '✨'}
                      </motion.span>
                    );
                  })}
                </div>

                {/* 3. Sauces Layer (Drizzle overlays) */}
                <AnimatePresence>
                  {selectedSauces.length > 0 && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 0.75 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
                    >
                      <svg viewBox="0 0 100 100" className="w-36 h-36">
                        {selectedSauces.map((sauce, idx) => {
                          const colors: Record<string, string> = {
                            'Dark Chocolate': '#3d251a',
                            'White Chocolate': '#fdfcf7',
                            'Warm Caramel': '#ca9d4c',
                            'Wild Strawberry': '#de3e53'
                          };
                          const color = colors[sauce] || '#ca9d4c';
                          return (
                            <path
                              key={sauce}
                              d={`M 15 ${40 + idx * 8} Q 30 ${30 + idx * 10} 50 ${45 - idx * 5} T 85 ${40 + idx * 6}`}
                              fill="none"
                              stroke={color}
                              strokeWidth="5"
                              strokeLinecap="round"
                              className="animate-pulse"
                            />
                          );
                        })}
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 4. Core Dessert Base (Waffle grid or Brownie block) */}
                <motion.div
                  key={`${type}-${baseFlavor}`}
                  initial={{ y: 20, rotateY: 90, opacity: 0 }}
                  animate={{ y: 0, rotateY: 0, opacity: 1 }}
                  transition={{ type: 'spring', damping: 15 }}
                  className={`w-44 h-36 rounded-2xl relative shadow-xl overflow-hidden flex items-center justify-center border-4 border-white ${
                    type === 'waffle'
                      ? 'bg-amber-100 hover:bg-amber-200'
                      : 'bg-choco-800 hover:bg-choco-900'
                  }`}
                >
                  {/* Grid overlay for waffle texture */}
                  {type === 'waffle' && (
                    <div className="absolute inset-0 opacity-25 bg-[linear-gradient(#4a2b11_2px,transparent_2px),linear-gradient(90deg,#4a2b11_2px,transparent_2px)] bg-[size:16px_16px]" />
                  )}
                  {/* Nut crumbs inside brownie */}
                  {type === 'brownie' && (
                    <div className="absolute w-[80%] h-[80%] rounded-lg border border-dashed border-choco-600/30 flex items-center justify-center">
                      <div className="w-3 h-3 bg-gold-400 rounded-full blur-xs absolute top-4 left-6" />
                      <div className="w-2.5 h-2.5 bg-gold-500 rounded-full blur-2xs absolute bottom-6 right-8" />
                    </div>
                  )}

                  {/* Base Flavor Label Card inside */}
                  <div className={`p-1 px-3 rounded-lg text-center leading-none z-10 ${
                    type === 'waffle' ? 'bg-amber-900/10 text-amber-950 font-bold' : 'bg-cream-50/10 text-cream-100 font-bold'
                  }`}>
                    <p className="text-[10px] uppercase tracking-widest font-mono opacity-80 leading-none">Base</p>
                    <span className="font-serif italic text-xs leading-none">{baseFlavor} {type}</span>
                  </div>

                  {/* Edible Custom Message (Optional) */}
                  <AnimatePresence>
                    {selectedAddons.includes('Message Writing') && customMessage && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute bottom-3 left-0 right-0 mx-auto w-32 py-1 px-1.5 rounded-md bg-white border border-yellow-300 text-[10px] text-yellow-800 font-serif font-bold italic truncate text-center shadow-xs z-15"
                      >
                        ✏️ &quot;{customMessage}&quot;
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* 5. Elegant Rim Ceramic Serving Plate (Base support) */}
                <div className="w-56 h-4 bg-white border-b-4 border-choco-200 rounded-full shadow-lg absolute -bottom-4 z-10 flex items-center justify-center overflow-hidden">
                  <div className="w-full bg-gold-400 h-[2px] absolute top-1" />
                </div>

              </div>
            </div>

            {/* Price Tags & Recipe Overview */}
            <div className="mt-4 pt-4 border-t border-choco-100 text-left space-y-3">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs text-choco-400 font-bold font-mono uppercase">Single Portion Price</p>
                  <span className="font-serif font-black text-2xl text-choco-900">${singlePrice.toFixed(2)}</span>
                </div>
                
                {/* Quantity adjustments */}
                <div className="flex items-center border border-choco-200 rounded-xl overflow-hidden bg-white shadow-3xs">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="px-3.5 py-1.5 bg-cream-50 hover:bg-choco-100 text-choco-800 font-bold text-xs"
                    type="button"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 text-xs text-choco-950 font-black font-mono bg-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="px-3.5 py-1.5 bg-cream-50 hover:bg-choco-100 text-choco-800 font-bold text-xs"
                    type="button"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Recipe Checklist Details */}
              <div className="p-3 bg-cream-50 rounded-2xl text-[11px] font-mono leading-relaxed text-choco-600 border border-choco-100/60 max-h-24 overflow-y-auto">
                <div className="font-bold text-choco-800 uppercase tracking-widest text-[9px] mb-1">Kitchen Card:</div>
                ✓ {baseFlavor} flavor {type} base (${prices.type[type] + prices.base[baseFlavor as keyof typeof prices.base]}) <br />
                {selectedToppings.length > 0 && `✓ Toppings: ${selectedToppings.join(', ')}`} <br />
                {selectedSauces.length > 0 && `✓ Sauces: ${selectedSauces.join(', ')}`} <br />
                {selectedAddons.length > 0 && `✓ Packaging & Add-ons: ${selectedAddons.join(', ')}`}
              </div>

              {/* Add to Bag Button */}
              <div className="pt-2 relative">
                <button
                  id="add-custom-dessert-btn"
                  onClick={handleAddToBag}
                  className="w-full py-3 bg-choco-900 hover:bg-gold-500 text-cream-50 hover:text-choco-900 font-serif font-black text-center text-sm rounded-full transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  Add Creative Stack to Drawer — ${(totalPrice).toFixed(2)}
                </button>

                {/* Success alert bubble */}
                <AnimatePresence>
                  {showSuccess && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0, y: 15 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ scale: 0.8, opacity: 0, y: 15 }}
                      className="absolute inset-0 m-auto w-full bg-emerald-600 text-cream-50 rounded-full flex items-center justify-center font-bold text-xs gap-1.5 shadow-lg"
                    >
                      <Check className="w-4 h-4 stroke-[3]" /> Masterpiece Added! Opening Cart Drawer...
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Control Knobs & Choices */}
          <div className="lg:col-span-7 bg-white p-7 rounded-3xl border border-choco-100 shadow-md flex flex-col justify-between h-full min-h-[580px] text-left space-y-6">
            
            {/* 1. Switch Dessert Type */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-choco-400 font-mono">1. Choose Dessert Vessel</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => { setType('waffle'); setBaseFlavor('Classic'); }}
                  className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                    type === 'waffle'
                      ? 'border-gold-500 bg-gold-50/50 text-choco-900 font-bold ring-2 ring-gold-200 shadow-xs'
                      : 'border-choco-100 hover:bg-cream-50 text-choco-700'
                  }`}
                >
                  <span className="block text-2xl mb-1">🧇</span>
                  <span className="font-serif text-sm block">Gourmet Waffle</span>
                  <span className="font-mono text-[10px] text-choco-400 block mt-0.5">Starts at $5.00</span>
                </button>

                <button
                  onClick={() => { setType('brownie'); setBaseFlavor('Classic'); }}
                  className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                    type === 'brownie'
                      ? 'border-gold-500 bg-gold-50/50 text-choco-900 font-bold ring-2 ring-gold-200 shadow-xs'
                      : 'border-choco-100 hover:bg-cream-50 text-choco-700'
                  }`}
                >
                  <span className="block text-2xl mb-1">🍫</span>
                  <span className="font-serif text-sm block">Fudge Brownie block</span>
                  <span className="font-mono text-[10px] text-choco-400 block mt-0.5">Starts at $4.50</span>
                </button>
              </div>
            </div>

            {/* 2. Select Base Flavor */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-choco-400 font-mono">2. Baking Base Essence</label>
              <div className="grid grid-cols-4 gap-2">
                {baseFlavors.map((flavor) => {
                  const labelPr = prices.base[flavor as keyof typeof prices.base] || 0;
                  return (
                    <button
                      key={flavor}
                      type="button"
                      onClick={() => setBaseFlavor(flavor)}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                        baseFlavor === flavor
                          ? 'border-choco-800 bg-choco-900 text-cream-100 font-bold shadow-xs'
                          : 'border-choco-100 hover:bg-cream-50 text-choco-800'
                      }`}
                    >
                      <span className="text-xs font-serif leading-tight">{flavor}</span>
                      <span className={`text-[9px] font-mono mt-1 ${baseFlavor === flavor ? 'text-gold-300' : 'text-choco-400'}`}>
                        {labelPr === 0 ? 'Free' : `+$${labelPr.toFixed(2)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Choose Toppings */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-choco-400 font-mono">3. Add Toppings (Select Multiple)</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {toppingsList.map((top) => {
                  const isChecked = selectedToppings.includes(top);
                  const topPr = prices.toppings[top] || 0;
                  return (
                    <div
                      key={top}
                      onClick={() => handleToppingToggle(top)}
                      className={`p-2 rounded-xl border cursor-pointer flex items-center justify-between text-left transition-all ${
                        isChecked
                          ? 'border-gold-500 bg-gold-100/30 text-choco-900 font-bold shadow-2xs'
                          : 'border-choco-100 hover:bg-cream-50 text-choco-700'
                      }`}
                    >
                      <span className="text-[11px] font-sans truncate">{top}</span>
                      <span className="text-[10px] font-mono text-gold-600 font-bold">
                        +${topPr.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. Choose Sauces */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-choco-400 font-mono">4. Hot Cocoa & Caramel Drizzles</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {saucesList.map((sc) => {
                  const isChecked = selectedSauces.includes(sc);
                  const scPr = prices.sauces[sc] || 0;
                  return (
                    <div
                      key={sc}
                      onClick={() => handleSauceToggle(sc)}
                      className={`p-2 rounded-xl border cursor-pointer text-center transition-all ${
                        isChecked
                          ? 'border-gold-500 bg-gold-100/30 font-bold text-choco-900 shadow-2xs'
                          : 'border-choco-100 hover:bg-cream-50 text-choco-700'
                      }`}
                    >
                      <div className="text-[11px] font-sans truncate">{sc}</div>
                      <div className="text-[9px] font-mono text-gold-600 font-bold mt-0.5">
                        +${scPr.toFixed(2)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 5. Special Add-ons */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-choco-400 font-mono">5. Special Finishing Touches</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {addonsList.map((ad) => {
                  const isChecked = selectedAddons.includes(ad);
                  const adPr = prices.addons[ad] || 0;
                  return (
                    <div
                      key={ad}
                      onClick={() => handleAddonToggle(ad)}
                      className={`p-2.5 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                        isChecked
                          ? 'border-gold-500 bg-red-50/50 font-bold text-choco-900 shadow-2xs animate-pulse'
                          : 'border-choco-100 hover:bg-cream-50 text-choco-700'
                      }`}
                    >
                      <span className="text-[11px] font-sans">{ad}</span>
                      <span className="text-[10px] font-mono text-gold-600 font-bold">
                        +${adPr.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Render dynamic customizable message input if "Message Writing" selected */}
              <AnimatePresence>
                {selectedAddons.includes('Message Writing') && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden bg-yellow-50/50 border border-yellow-200 rounded-2xl p-3 space-y-1.5"
                  >
                    <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-wide text-yellow-800">
                      <span>✏️ Edible Icing Text (Max 24 chars)</span>
                      <span>{customMessage.length}/24</span>
                    </div>
                    <input
                      type="text"
                      maxLength={24}
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      placeholder="e.g. Happy B-day Liam! 🎂"
                      className="w-full px-3 py-1.5 border border-yellow-200 rounded-xl text-xs text-yellow-950 focus:outline-hidden focus:ring-1 focus:ring-yellow-400 bg-white"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Hygiene Advisory */}
            <div className="p-3.5 bg-cream-50 rounded-2xl border border-choco-150 text-[11px] text-choco-500 flex gap-1.5 leading-relaxed">
              <AlertCircle className="w-4 h-4 text-choco-500 flex-shrink-0" />
              <div>
                <strong>Artisanal Hygiene Standards:</strong> Heated up on safe grids, garnished under sanitary surgical masks, and wrapped airtight immediately. No cross-contamination.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
