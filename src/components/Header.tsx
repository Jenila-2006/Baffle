import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, Flame, Sparkles, Zap } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Header({ cart, onOpenCart, onScrollToSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const menuLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Menu', id: 'menu' },
    { name: 'Customize', id: 'customize' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header
      id="main-app-header"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-cream-100/90 backdrop-blur-md shadow-md py-3.5 border-b border-choco-100'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Creative Waffle / Brownie Brand Logo */}
        <div
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-choco-900 border border-gold-400 flex items-center justify-center shadow-lg group-hover:bg-gold-500 transition-colors duration-300 overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] bg-[size:6px_6px]" />
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="text-gold-400 group-hover:text-choco-900 font-bold font-serif"
            >
              B
            </motion.div>
          </div>
          <div>
            <span className="font-serif font-black text-2xl tracking-tight text-choco-900 group-hover:text-gold-600 transition-colors block leading-none">
              BAFFLE
            </span>
            <span className="text-[9px] uppercase tracking-widest font-bold text-gold-600 font-mono block leading-none mt-1">
              Customized Desserts
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {menuLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="font-serif text-[15px] font-medium text-choco-700 hover:text-gold-600 transition-colors relative pb-1 group cursor-pointer"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gold-400 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </nav>

        {/* CTA "Order Now" & Cart Triggers */}
        <div className="flex items-center gap-3">
          {/* Cart Bag Trigger */}
          <button
            id="header-cart-toggle"
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full bg-choco-900 hover:bg-gold-500 hover:text-choco-900 text-cream-100 transition-all duration-300 shadow-md flex items-center justify-center cursor-pointer group"
            aria-label="Open cart"
          >
            <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <AnimatePresence>
              {totalCartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1.5 w-5 h-5 bg-berry-500 text-cream-50 font-bold font-mono text-[10px] rounded-full flex items-center justify-center border-2 border-cream-100 shadow-xs"
                >
                  {totalCartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Core Order Now Button */}
          <button
            id="order-now-nav-btn"
            onClick={() => onScrollToSection('menu')}
            className="hidden sm:flex items-center gap-1 px-5 py-2 rounded-full bg-gold-500 hover:bg-choco-800 text-choco-900 hover:text-cream-50 font-serif font-bold text-sm transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer leading-none"
          >
            Order Now <Sparkles className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Burger Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-full border border-choco-100 bg-cream-50 hover:bg-choco-100 lg:hidden text-choco-800 transition-all cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Side Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation-tray"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-cream-100 border-t border-choco-100 absolute w-full left-0 overflow-hidden shadow-lg"
          >
            <div className="px-5 py-6 space-y-3 flex flex-col">
              {menuLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left font-serif text-lg font-bold text-choco-800 hover:text-gold-600 bg-white/50 p-3 rounded-2xl border border-choco-100/50 transition-all"
                >
                  {link.name}
                </button>
              ))}
              
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onScrollToSection('customize');
                }}
                className="w-full mt-2 p-3 bg-choco-900 text-cream-50 hover:bg-gold-500 hover:text-choco-900 font-serif font-bold text-center rounded-2xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                Customize Your Dessert <Sparkles className="w-4 h-4 text-gold-400" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
