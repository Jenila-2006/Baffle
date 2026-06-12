import { motion } from 'motion/react';
import { Sparkles, Trophy, Users, ShieldAlert, Award, Coffee, ShoppingBag, ArrowRight, Truck } from 'lucide-react';

export default function WhyChooseUs() {
  const stats = [
    { id: 'st1', icon: <Users className="w-5 h-5 text-amber-700" />, number: '1,000+', label: 'Happy Customers' },
    { id: 'st2', icon: <Coffee className="w-5 h-5 text-amber-700" />, number: '50+', label: 'Custom Flavors' },
    { id: 'st3', icon: <Award className="w-5 h-5 text-amber-700" />, number: '100%', label: 'Fresh Daily Prep' },
    { id: 'st4', icon: <Truck className="w-5 h-5 text-amber-700" />, number: 'Under 40m', label: 'Home Delivery' }
  ];

  const steps = [
    {
      number: '01',
      title: 'Choose Dessert',
      description: 'Pick between a crisp, golden Belgian Waffle base or a premium Triple-Chocolate Fudge brownie block.',
      icon: '🧇'
    },
    {
      number: '02',
      title: 'Customize Ingredients',
      description: 'Select your layers: fudge creams, vanilla glazes, crushed Oreos, berry slices, pecans or high-end gelatos.',
      icon: '🍓'
    },
    {
      number: '03',
      title: 'Place Order Online',
      description: 'Check out securely with rapid instant delivery pathways, selecting cash or contactless verification payment.',
      icon: '💳'
    },
    {
      number: '04',
      title: 'Enjoy Home Delivery',
      description: 'Your desserts are baked fresh and delivered at optimum temperatures right to your kitchen counter.',
      icon: '🎁'
    }
  ];

  return (
    <div id="why-baffle-benefits" className="relative">
      
      {/* SECTION 1: WHY CHOOSE BAFFLE stats panel */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-choco-100 relative overflow-hidden">
        <div className="absolute top-10 left-1/3 w-80 h-80 rounded-full bg-gold-200/20 blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text benefits */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-xs uppercase tracking-widest font-bold text-gold-600 font-mono flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-choco-800" /> Premium Credentials
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-choco-900 leading-tight">
              Why Dessert Enthusiasts Choose BAFFLE
            </h2>
            <p className="text-sm sm:text-base text-choco-600 leading-relaxed font-sans">
              We did not just launch a bakery; we created a sensory design workbench. Every customized order undergoes delicate calculations to ensure perfect crisp-to-crumb ratios with premium sanitation guidelines.
            </p>

            <ul className="space-y-3.5 pt-2">
              {[
                { title: 'Pure Belgian Ingredients', desc: 'Imported high-potency single-origin cocoa pastes and fresh high-fat dairy.' },
                { title: 'Zero Pre-made Inventory', desc: 'We preheat and bake your order from raw batter only after checkout completes.' },
                { title: 'Eco-Insulated Transport', desc: 'We ship inside secure biodegradable thermal containers to preserve hot centers.' }
              ].map(f => (
                <li key={f.title} className="flex gap-3">
                  <div className="p-1 rounded-full bg-gold-100 text-gold-600 h-fit w-fit mt-0.5">
                    <Sparkles className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif font-bold text-sm text-choco-900 leading-none mb-1">{f.title}</h4>
                    <p className="text-xs text-choco-500 font-sans leading-relaxed">{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right side Grid layout */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-5">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 bg-cream-50 rounded-2xl border border-choco-100/50 text-center space-y-3 hover:border-gold-300 hover:bg-white shadow-2xs hover:shadow-md transition-all group"
              >
                <div className="p-3 bg-white group-hover:bg-gold-100 rounded-full w-fit mx-auto transition-colors duration-300">
                  {stat.icon}
                </div>
                <h3 className="font-serif font-black text-3xl md:text-4xl text-choco-900">
                  {stat.number}
                </h3>
                <p className="text-xs uppercase tracking-widest font-bold text-choco-500 font-mono">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 2: HOW IT WORKS timeline */}
      <section id="process" className="py-24 px-4 sm:px-6 lg:px-8 bg-cream-100 border-b border-choco-100 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Header Title */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-widest font-bold text-gold-600 font-mono">Simplicity Engineered</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-choco-900">Four Steps to Sweet Perfection</h2>
            <p className="text-sm text-choco-600 font-sans">
              Designing your dream custom plate takes less than 60 seconds. Our delivery network takes care of the rest.
            </p>
          </div>

          {/* Timeline Process flex-row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((st, idx) => (
              <div key={st.number} className="relative group text-left">
                
                {/* Horizontal connection line decoration for desktop spacer */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-[2px] bg-dashed border-t-2 border-dashed border-choco-200/60 -z-10" />
                )}

                {/* Card Container block */}
                <div className="p-6 bg-white rounded-2xl border border-choco-100/50 h-full flex flex-col justify-between hover:shadow-xl transition-all hover:border-gold-300">
                  <div className="space-y-4">
                    
                    {/* Header circle and step count */}
                    <div className="flex justify-between items-center">
                      <div className="w-12 h-12 rounded-xl bg-choco-900 font-mono text-xl text-cream-50 flex items-center justify-center font-bold">
                        {st.icon}
                      </div>
                      <span className="font-mono text-2xl font-black text-choco-150 group-hover:text-gold-200 transition-colors">
                        {st.number}
                      </span>
                    </div>

                    {/* Step description */}
                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-base text-choco-900 group-hover:text-gold-600 transition-colors">
                        {st.title}
                      </h4>
                      <p className="text-xs text-choco-500 leading-relaxed font-sans">
                        {st.description}
                      </p>
                    </div>

                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
