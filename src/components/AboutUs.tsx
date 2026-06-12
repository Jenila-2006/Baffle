import { motion } from 'motion/react';
import { Leaf, Award, Compass, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AboutUs() {
  const benefitCards = [
    {
      id: 'b1',
      icon: <Leaf className="w-6 h-6 text-emerald-600" />,
      title: 'Fresh Ingredients',
      description: 'We source farm-fresh milk, imported organic baking flours, and direct-trade cocoa blends containing no artificial preservatives.'
    },
    {
      id: 'b2',
      icon: <Compass className="w-6 h-6 text-gold-600" />,
      title: 'Unique Customization',
      description: 'Break free from pre-set formats. Select every layer from base crunch to multiple chocolates and custom letters.'
    },
    {
      id: 'b3',
      icon: <Award className="w-6 h-6 text-choco-600" />,
      title: 'Premium Taste',
      description: 'We use signature fudge processes and Belgian waffle iron techniques to ensure crisp golden shells and moist centers.'
    },
    {
      id: 'b4',
      icon: <Heart className="w-6 h-6 text-red-500 font-bold" />,
      title: 'Customer Satisfaction',
      description: 'Our desserts are packed in secure thermoinsulated boxes, ensuring your sweet treats arrive hot, fresh, and pristine.'
    }
  ];

  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-cream-100 border-y border-choco-100/50 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-cream-200/50 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Editorial Top Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4 text-left">
            <span className="text-xs uppercase tracking-widest font-bold text-gold-600 font-mono flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Handcrafted Heritage
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-choco-900 leading-tight">
              Crafting Desserts That Match Your Imagination
            </h2>
          </div>
          <div className="lg:col-span-4 text-left">
            <p className="font-sans text-sm sm:text-base text-choco-600 border-l-2 border-gold-400 pl-4 py-1">
              At BAFFLE, we believe every dessert should match your imagination. We create handcrafted waffles and brownies customized with your favorite flavors, toppings, and designs.
            </p>
          </div>
        </div>

        {/* Brand Mission, Vision & Detailed Story Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Detailed Narrative */}
          <div className="space-y-6 text-left">
            <h3 className="font-serif text-2xl font-bold text-choco-800">Our Sweet Story</h3>
            
            <p className="text-choco-700 leading-relaxed text-sm sm:text-base">
              Founded by a team of pastry architects and digital crafters, BAFFLE launched with a singular focus: to redefine the dessert delivery landscape. We questioned why desserts were static, generic formulas. We thought, why not let the consumer design their own premium bite, prepared fresh upon purchase?
            </p>

            <p className="text-choco-700 leading-relaxed text-sm sm:text-base">
              Every single order is bespoke. We heat our custom Belgian waffle grids to exactly 184°C, cook our fudge brownie trays with fine dark cocoa nibs, and drizzle with warm melted chocolate lines. This level of premium dedication keeps our food taste absolutely legendary.
            </p>

            {/* Mission & Vision Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-choco-200/40">
              <div className="space-y-2">
                <h4 className="font-serif font-bold text-sm uppercase tracking-wide text-choco-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-gold-500" /> Our Mission
                </h4>
                <p className="text-xs text-choco-600 leading-relaxed">
                  To spark daily joy and creativity through exceptional custom baking, using premium ingredients sourced cleanly.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-serif font-bold text-sm uppercase tracking-wide text-choco-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-gold-500" /> Our Vision
                </h4>
                <p className="text-xs text-choco-600 leading-relaxed">
                  To become the world’s most trusted customizable dessert kitchen, elevating the sweet moments of life with premium quality.
                </p>
              </div>
            </div>
          </div>

          {/* Aesthetic Benefit Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {benefitCards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 bg-white rounded-2xl border border-choco-100/60 shadow-xs hover:shadow-md hover:border-gold-300 transition-all text-left group"
              >
                <div className="p-2.5 bg-cream-50 rounded-xl w-fit mb-4 group-hover:scale-110 group-hover:bg-gold-50 transition-all duration-300">
                  {card.icon}
                </div>
                <h4 className="font-serif font-bold text-base text-choco-900 mb-2 group-hover:text-gold-600 transition-colors">
                  {card.title}
                </h4>
                <p className="font-sans text-xs text-choco-500 leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
