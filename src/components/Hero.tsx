import { motion } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle, Flame, Cookie } from 'lucide-react';
import { GENERATED_IMAGES } from '../data';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden flex items-center bg-radial from-cream-100 via-cream-50 to-cream-100"
    >
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-48 h-48 rounded-full bg-gold-200 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-choco-100 blur-3xl animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(#8e6d5e_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Brand Value Proposition Column */}
        <div className="lg:col-span-7 space-y-8 text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-choco-900/5 border border-choco-900/10 text-choco-800 text-xs font-mono font-bold tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-500 fill-gold-500" /> Premium Dessert Crafting Engine
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-choco-900 leading-tight tracking-tight"
            >
              Create Your <br className="hidden sm:inline" />
              <span className="text-gold-600 relative inline-block">
                Perfect Bite
                <span className="absolute bottom-1.5 left-0 w-full h-[6px] bg-cream-200 -z-10" />
              </span>{" "}
              with <span className="font-serif italic font-normal text-choco-800">BAFFLE</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="font-sans text-base sm:text-lg text-choco-700 max-w-xl leading-relaxed"
            >
              Customize delicious waffles and brownies your way and get happiness delivered to your doorstep.
            </motion.p>
          </div>

          {/* Interactive Calls to action */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 sm:items-center"
          >
            <button
              onClick={() => onScrollToSection('menu')}
              className="px-8 py-4 bg-choco-900 hover:bg-gold-600 text-cream-50 hover:text-choco-900 font-serif font-black text-[15px] rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer group"
            >
              Order Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => onScrollToSection('customize')}
              className="px-8 py-4 bg-white hover:bg-cream-100 text-choco-900 font-serif font-bold text-[15px] rounded-full transition-all duration-300 border border-choco-200 hover:border-gold-500 shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer block-inline hover:shadow-lg"
            >
              Customize Your Dessert <Cookie className="w-4 h-4 text-gold-500 fill-gold-200" />
            </button>
          </motion.div>

          {/* Highlight Checklist Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-3 gap-3 border-t border-choco-100/60 pt-6 max-w-lg"
          >
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-full bg-gold-100 text-gold-700">
                <CheckCircle className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-serif font-bold text-choco-800">Freshly Made</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-full bg-gold-100 text-gold-700">
                <CheckCircle className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-serif font-bold text-choco-800">Fully Customizable</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-full bg-gold-100 text-gold-700">
                <CheckCircle className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-serif font-bold text-choco-800">Home Delivery</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Interactive Image Showcase Stage */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-[400px] h-auto aspect-square flex items-center justify-center"
          >
            {/* Soft backdrop golden halo glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-gold-300 to-choco-100 blur-3xl opacity-30 animate-pulse" />

            {/* Circular dessert pedestal plate decoration with dotted tracks */}
            <div className="absolute w-[110%] h-[110%] border border-dashed border-choco-300/40 rounded-full animate-[spin_40s_linear_infinite] pointer-events-none" />

            {/* Floating Topping details */}
            <div className="absolute -top-4 -right-2 p-2 bg-white/90 backdrop-blur-md rounded-2xl border border-gold-200 shadow-md animate-float flex items-center gap-2 z-20 pointer-events-none">
              <span className="text-xl">🍓</span>
              <div className="text-left leading-none">
                <span className="text-[10px] uppercase font-bold text-choco-400">Layer 01</span>
                <p className="text-xs font-serif font-bold text-choco-900">Fresh Berries</p>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-6 p-2 bg-white/90 backdrop-blur-md rounded-2xl border border-gold-200 shadow-md animate-float [animation-delay:1.5s] flex items-center gap-2 z-20 pointer-events-none">
              <span className="text-xl">🍫</span>
              <div className="text-left leading-none">
                <span className="text-[10px] uppercase font-bold text-choco-400">Layer 02</span>
                <p className="text-xs font-serif font-bold text-choco-900">Belgian Drizzle</p>
              </div>
            </div>

            {/* Main Gourmet Food Visual Image (Stacked waffles & brownies generated asset) */}
            <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-cream-100 relative group cursor-pointer transition-transform duration-500 hover:scale-[1.02]">
              <img
                src={GENERATED_IMAGES.hero || "https://images.unsplash.com/photo-1562376502-6f769499c886?auto=format&fit=crop&w=800&q=80"}
                alt="BAFFLE gourmet custom stacked dessert waffle & fudge brownie"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-choco-900/60 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-[9px] font-mono text-gold-400 uppercase tracking-widest font-bold">Featured Recipe</span>
                <p className="text-cream-100 font-serif font-bold text-sm">Triple-Deck Fudge Caramel Surprise</p>
              </div>
            </div>
            
            {/* Little aesthetic badge overlay on image */}
            <div className="absolute -bottom-3 -right-3 w-16 h-16 rounded-full bg-gold-400 border-2 border-white shadow-lg flex flex-col items-center justify-center text-center animate-bounce z-20 pointer-events-none">
              <span className="text-[10px] uppercase font-bold font-mono text-choco-900 leading-none">100%</span>
              <span className="text-[10px] font-black font-serif text-choco-900 leading-none">Bite</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
