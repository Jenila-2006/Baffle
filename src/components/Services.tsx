import { motion } from 'motion/react';
import { Sparkles, ShoppingBag, Gift, Truck } from 'lucide-react';
import { GENERATED_IMAGES } from '../data';

interface ServicesProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Services({ onScrollToSection }: ServicesProps) {
  const services = [
    {
      id: 's1',
      title: 'Custom Waffles',
      icon: <Sparkles className="w-6 h-6 text-gold-500" />,
      image: GENERATED_IMAGES.waffleCustom,
      description: 'Choose your premium waffle base, toppings, white or milk chocolate drips, seasonal organic fruits, delicate fresh creams, and sauces.',
      tag: 'Crispy & Golden',
      actionLabel: 'Build Waffle'
    },
    {
      id: 's2',
      title: 'Customized Brownies',
      icon: <ShoppingBag className="w-6 h-6 text-amber-600" />,
      image: GENERATED_IMAGES.brownieCustom,
      description: 'Bake chocolate fudge brownies with specialized inner fillings (creamy peanut butter, Oreo melts, marshmallow dust), toppings, and customized birthday text.',
      tag: 'Rich & Chocolatier',
      actionLabel: 'Design Brownie'
    },
    {
      id: 's3',
      title: 'Celebration Desserts',
      icon: <Gift className="w-6 h-6 text-berry-500" />,
      image: GENERATED_IMAGES.hero,
      description: 'Order fully-stacked multi-tiered waffle cakes and customized brownie platters perfect for anniversaries, kids parties, weddings, or corporate milestones.',
      tag: 'Event Specialities',
      actionLabel: 'Contact Desk'
    },
    {
      id: 's4',
      title: 'Home Delivery',
      icon: <Truck className="w-6 h-6 text-sky-600" />,
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600&auto=format&fit=crop',
      description: 'Your design is baked inside ultra-safe, clean kitchens and dispatched in insulated boxes, reaching your kitchen counter in pristine condition.',
      tag: 'Safe & Rapid',
      actionLabel: 'View Menu'
    }
  ];

  const handleAction = (label: string) => {
    if (label.includes('Waffle') || label.includes('Brownie')) {
      onScrollToSection('customize');
    } else if (label.includes('Menu') || label.includes('Desserts')) {
      onScrollToSection('menu');
    } else {
      onScrollToSection('contact');
    }
  };

  return (
    <section
      id="services"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-cream-50 relative"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold text-gold-500 font-mono">Creative Services</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-choco-900">What We Bake For You</h2>
          <p className="text-sm text-choco-600 font-sans">
            Whether you want to build personal sweet tooth cravings or order majestic cakes for hundreds of guests, we keep our ovens preheated for you.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc) => (
            <motion.div
              key={svc.id}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl border border-choco-100 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col h-full text-left"
            >
              {/* Image & Tag Container */}
              <div className="relative h-44 w-full overflow-hidden bg-choco-100">
                <img
                  src={svc.image}
                  alt={svc.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-choco-900/80 text-[10px] font-mono tracking-widest uppercase font-bold text-gold-300 px-2.5 py-1 rounded-full backdrop-blur-xs">
                  {svc.tag}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-gold-100/50 rounded-lg text-emerald-800">
                      {svc.icon}
                    </div>
                    <h3 className="font-serif font-bold text-lg text-choco-900 group-hover:text-gold-600 transition-colors">
                      {svc.title}
                    </h3>
                  </div>
                  <p className="text-xs text-choco-600 leading-relaxed font-sans min-h-[72px]">
                    {svc.description}
                  </p>
                </div>

                <button
                  onClick={() => handleAction(svc.actionLabel)}
                  className="mt-5 w-full py-2 bg-cream-50 text-choco-900 font-serif font-black text-xs rounded-xl hover:bg-gold-500 hover:text-choco-900 border border-choco-100 group-hover:border-gold-300 transition-all duration-300 uppercase tracking-wider cursor-pointer"
                >
                  {svc.actionLabel}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
