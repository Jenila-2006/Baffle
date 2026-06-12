import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageCircle, Heart, ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const [emailValue, setEmailValue] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailValue) return;

    setSubscribed(true);
    setTimeout(() => {
      setEmailValue('');
      setSubscribed(false);
    }, 2500);
  };

  return (
    <footer className="bg-choco-900 text-cream-100/90 pt-16 pb-8 border-t-4 border-gold-500 overflow-hidden text-left relative">
      
      {/* Background patterns */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-gold-600/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-choco-800 pb-12">
        
        {/* Brand Description Column */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onScrollToSection('home')}>
            <span className="font-serif font-black text-2xl tracking-tight text-white block leading-none">
              BAFFLE
            </span>
            <span className="text-[12px] uppercase tracking-widest font-bold text-gold-400 font-mono block leading-none mt-1">
              Customized Desserts
            </span>
          </div>

          <p className="text-xs sm:text-sm text-cream-200/70 leading-relaxed font-sans max-w-sm">
            BAFFLE is a premium dessert brand specializing in customized waffles and brownies. Customers can customize and personalize their desserts to create their perfect bite, order safely for home delivery, and experience absolute sweet satisfaction.
          </p>

          <div className="flex items-center gap-3 pt-2">
            {[
              { label: 'Instagram', url: '#' },
              { label: 'Facebook', url: '#' },
              { label: 'WhatsApp', url: '#' }
            ].map(social => (
              <a
                key={social.label}
                href={social.url}
                className="p-2 py-1 bg-choco-800 hover:bg-gold-500 hover:text-choco-950 text-cream-200 text-xs font-mono rounded-lg border border-choco-700 hover:border-gold-300 transition-all font-semibold uppercase tracking-wider"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-serif font-bold text-cream-50 text-base uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2.5 text-xs font-serif font-semibold">
            {[
              { label: 'Home Base', id: 'home' },
              { label: 'Our Story', id: 'about' },
              { label: 'Bakes Menu', id: 'menu' },
              { label: 'Customizer Studio', id: 'customize' },
              { label: 'Portfolio Gallery', id: 'portfolio' },
              { label: 'Reviews', id: 'reviews' },
              { label: 'Support Desk', id: 'contact' }
            ].map(link => (
              <li key={link.id}>
                <button
                  onClick={() => onScrollToSection(link.id)}
                  className="hover:text-gold-400 transition-colors cursor-pointer text-left focus:outline-hidden"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Subscription Column */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-serif font-bold text-cream-50 text-base uppercase tracking-wider flex items-center gap-1.5">
            Sweet Monthly Newsletter <Sparkles className="w-4 h-4 text-gold-400" />
          </h4>
          <p className="text-xs text-cream-200/70 leading-relaxed font-sans">
            Subscribe to our newsletters to claim a <strong>15% greeting discount code</strong> and preview raw chef baking experiments first!
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2.5 pt-1 relative">
            <div className="relative">
              <input
                type="email"
                required
                value={emailValue}
                onChange={(e) => setEmailValue(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full px-4 py-3 bg-choco-800 border border-choco-700 rounded-full text-xs text-cream-100 placeholder-choco-400 focus:outline-hidden focus:border-gold-400 focus:ring-1 focus:ring-gold-400 pr-12 font-mono"
              />
              <button
                type="submit"
                className="absolute inset-y-1.5 right-1.5 w-9 h-9 rounded-full bg-gold-400 hover:bg-gold-500 text-choco-950 flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <AnimatePresence>
              {subscribed && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="bg-emerald-600/30 border border-emerald-500 rounded-2xl p-2.5 text-[10px] text-green-200 font-mono text-center flex items-center justify-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" /> Subscribed! Check your inbox for code <strong>BAFFLE15</strong>!
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

      </div>

      {/* Copy footer lines */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-cream-200/50 space-y-4 sm:space-y-0 font-mono">
        <p>© 2026 BAFFLE Customized Desserts. Crafted under hygiene protocols. All Rights Reserved.</p>
        <p className="flex items-center gap-1">
          Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for dessert lovers and investors.
        </p>
      </div>

    </footer>
  );
}
