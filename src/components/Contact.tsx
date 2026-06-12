import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Sparkles, Send, Check, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preference: 'waffle_berries',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const preferences = [
    { value: 'waffle_berries', label: 'Custom Fruit Waffle Stack' },
    { value: 'waffle_oreo', label: 'Cookie Oreo Crunch Waffle' },
    { value: 'brownie_fudge', label: 'Gourmet Chocolate Fudge Brownie' },
    { value: 'brownie_salted_caramel', label: 'Salted Caramel Walnut Brownie' },
    { value: 'celebration_catering', label: 'Birthday/Event Catering Package' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        preference: 'waffle_berries',
        message: ''
      });
      setSubmitted(false);
    }, 2000);
  };

  // WhatsApp helper
  const handleWhatsAppTrigger = () => {
    const prefLabel = preferences.find(p => p.value === formData.preference)?.label || 'Bespoke Dessert';
    const rawMsg = `Hello BAFFLE! I would like to inquire. Name: ${formData.name || 'Visitor'}, Preference: ${prefLabel}. Message: ${formData.message || 'Tell me more about customized brownie cakes!'}`;
    const uri = `https://wa.me/15550002222?text=${encodeURIComponent(rawMsg)}`;
    window.open(uri, '_blank');
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-cream-50 border-b border-choco-100"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold text-gold-600 font-mono">Let’s Collaborate</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-choco-900">Get In Touch With BAFFLE</h2>
          <p className="text-sm text-choco-600 font-sans">
            Ready to secure catering blocks for an event, check seasonal delivery radii, or simply send sweet greetings? Drop our dispatchers a note!
          </p>
        </div>

        {/* Layout Column divisions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* LEFT: Contact details & Stylized Vector Maps */}
          <div className="lg:col-span-5 bg-choco-900 text-cream-100 rounded-3xl p-7 flex flex-col justify-between space-y-8 shadow-md">
            <div className="space-y-6">
              <div className="text-left">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-bold">Contact Center</span>
                <h3 className="font-serif font-bold text-xl text-cream-50 mt-1">BAFFLE Headquarters</h3>
              </div>

              {/* Direct coordinates details */}
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3.5 text-sm">
                  <div className="p-2 rounded-xl bg-choco-800 text-gold-400 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block font-serif text-cream-300">BAFFLE Flagship Kitchen</strong>
                    <span className="text-xs text-cream-200">124 Gourmet Boulevard, Sweet Ground Level, New York, NY 10013</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-sm">
                  <div className="p-2 rounded-xl bg-choco-800 text-gold-400 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block font-serif text-cream-300">Catering & Order Hotlines</strong>
                    <span className="text-xs text-cream-200">+1 (555) 304-BITE (2483)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-sm">
                  <div className="p-2 rounded-xl bg-choco-800 text-gold-400 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block font-serif text-cream-300">Dispatch Support</strong>
                    <span className="text-xs text-cream-200">hello@baffledesserts.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized contour Vector Google Maps Placeholder */}
            <div className="relative h-48 rounded-2xl bg-choco-950 border border-choco-800 overflow-hidden shadow-inner flex flex-col items-center justify-center p-4">
              {/* Contours SVG Drawing */}
              <svg className="absolute inset-0 opacity-15 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="80" r="120" stroke="#ca9d4c" strokeWidth="1.5" fill="none" />
                <circle cx="100" cy="80" r="80" stroke="#ca9d4c" strokeWidth="1.2" fill="none" />
                <circle cx="100" cy="80" r="40" stroke="#ca9d4c" strokeWidth="1" strokeDasharray="3" fill="none" />
                <path d="M 0 40 L 300 130" stroke="#ca9d4c" strokeWidth="1.5" />
                <path d="M 50 0 L 250 200" stroke="#ca9d4c" strokeWidth="1.2" />
              </svg>

              {/* Glowing Map pin */}
              <div className="relative z-10 flex flex-col items-center space-y-1">
                <div className="relative">
                  <MapPin className="w-8 h-8 text-gold-400 animate-bounce fill-gold-500/20" />
                  <span className="absolute top-1 right-2 block h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
                </div>
                <div className="p-1 px-3 bg-white text-choco-900 rounded-lg text-[10px] font-mono tracking-wide font-black shadow-md uppercase">
                  BAFFLE KITCHEN
                </div>
                <span className="text-[9px] text-cream-300 font-sans tracking-wide">Live GPS Location Active</span>
              </div>
            </div>

            {/* Hours */}
            <div className="pt-2 border-t border-choco-800 text-left text-xs text-cream-300 font-mono flex justify-between items-center">
              <span>Baking Hours:</span>
              <span className="font-bold text-gold-400">10:00 AM – 11:30 PM Daily</span>
            </div>
          </div>

          {/* RIGHT: Sophisticated Multi-channel Contact Support Form */}
          <div className="lg:col-span-7 bg-white p-7.5 rounded-3xl border border-choco-100 shadow-md text-left flex flex-col justify-between h-full">
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-serif font-black text-xl text-choco-900 mb-1 flex items-center gap-2">
                Send a Message <Sparkles className="w-4 h-4 text-gold-500" />
              </h3>

              {submitted ? (
                <div className="py-24 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-green-500 text-cream-50 flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-7 h-7 stroke-[3]" />
                  </div>
                  <h4 className="font-serif font-black text-lg text-choco-900">Message Delivered Successfully!</h4>
                  <p className="text-xs text-choco-500 px-12">Thank you, {formData.name}. Our master dessert dispatchers will send an electronic mail response inside 2 hours.</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-choco-400 mb-1.5 font-mono">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Eleanor Vance"
                        className="w-full px-3.5 py-2.5 border border-choco-150 rounded-xl text-xs bg-cream-50 focus:outline-hidden focus:ring-1 focus:ring-gold-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-choco-400 mb-1.5 font-mono">Your Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. eleanor@baffle.com"
                        className="w-full px-3.5 py-2.5 border border-choco-150 rounded-xl text-xs bg-cream-50 focus:outline-hidden focus:ring-1 focus:ring-gold-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-choco-400 mb-1.5 font-mono">Phone Number (Optional)</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +1 (555) 728-1928"
                        className="w-full px-3.5 py-2.5 border border-choco-150 rounded-xl text-xs bg-cream-50 focus:outline-hidden focus:ring-1 focus:ring-gold-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-choco-400 mb-1.5 font-mono">Dessert Preference</label>
                      <select
                        value={formData.preference}
                        onChange={(e) => setFormData({ ...formData, preference: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-choco-150 rounded-xl text-xs bg-cream-50 text-choco-800 focus:outline-hidden focus:ring-1 focus:ring-gold-500"
                      >
                        {preferences.map((pref) => (
                          <option key={pref.value} value={pref.value}>
                            {pref.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-choco-400 mb-1.5 font-mono">Message / Catering Queries *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please details your customized dessert dreams or party quantities here and we will make it happen..."
                      className="w-full px-3.5 py-2.5 border border-choco-150 rounded-xl text-xs bg-cream-50 focus:outline-hidden focus:ring-1 focus:ring-gold-500 resize-none"
                    />
                  </div>

                  {/* Dual Action buttons (Email form and WhatsApp direct order) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <button
                      type="submit"
                      className="py-3 bg-choco-900 hover:bg-gold-500 text-cream-50 hover:text-choco-950 font-serif font-black text-center text-xs rounded-full transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider"
                    >
                      <Send className="w-3.5 h-3.5" /> Dispatch Message
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppTrigger}
                      className="py-3 bg-semibold border-2 border-emerald-600 hover:bg-emerald-600 text-emerald-700 hover:text-cream-50 font-serif font-black text-center text-xs rounded-full transition-all duration-300 shadow-3xs cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-500 group-hover:text-white" /> Order via WhatsApp
                    </button>
                  </div>
                </>
              )}
            </form>

            {/* Note */}
            {!submitted && (
              <p className="text-[10px] text-choco-400 text-center mt-5 leading-relaxed font-sans">
                ✓ Secure SSL Encryption. We strictly protect your privacy. No junk newsletters or unauthorized telephone calls.
              </p>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
