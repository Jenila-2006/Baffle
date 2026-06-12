import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquareCode, MessageSquarePlus, Check, UserCircle } from 'lucide-react';
import { ReviewItem } from '../types';

interface ReviewsProps {
  reviews: ReviewItem[];
  onAddReview: (review: ReviewItem) => void;
}

export default function Reviews({ reviews, onAddReview }: ReviewsProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [text, setText] = useState('');
  const [tag, setTag] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !text) return;

    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      name,
      rating,
      text,
      date: new Date().toISOString().split('T')[0],
      tag: tag || 'Gourmet Critic',
      avatar: `https://images.unsplash.com/photo-${Math.floor(1500000000000 + Math.random() * 100000000000)}?q=80&w=150&auto=format&fit=crop`
    };

    onAddReview(newReview);
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setText('');
      setTag('');
      setRating(5);
      setFormOpen(false);
      setSubmitted(false);
    }, 1500);
  };

  return (
    <section
      id="reviews"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-choco-100"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title row */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 text-left border-b border-choco-100/60 pb-6">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest font-bold text-gold-600 font-mono flex items-center gap-1.5">
              <MessageSquareCode className="w-4 h-4 text-choco-800" /> Customer Testimonials
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-choco-900">What Our Critics Say</h2>
            <p className="text-sm text-choco-600 max-w-xl font-sans">
              Don’t just take our calculations—explore real reviews written by dessert enthusiasts who had their perfect, personalized sweet cravings delivered straight to their doorstep.
            </p>
          </div>

          <button
            onClick={() => setFormOpen(!formOpen)}
            className="px-5 py-3 rounded-full bg-choco-900 hover:bg-gold-500 text-cream-50 hover:text-choco-900 font-serif font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all duration-300 shadow-sm cursor-pointer whitespace-nowrap"
          >
            <MessageSquarePlus className="w-4 h-4" /> Write A Review
          </button>
        </div>

        {/* Dynamic Add Review Form Tray with AnimatePresence */}
        <AnimatePresence>
          {formOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-6 bg-cream-50 rounded-3xl border border-choco-100 shadow-md space-y-4 text-left">
                <h3 className="font-serif font-bold text-base text-choco-900 mb-1">Your Sweet Experience</h3>
                
                {submitted ? (
                  <div className="py-6 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-green-500 text-cream-50 flex items-center justify-center mx-auto shadow-md">
                      <Check className="w-6 h-6 stroke-[3]" />
                    </div>
                    <p className="font-serif font-bold text-choco-900 text-md">Thank you for your feedback!</p>
                    <p className="text-xs text-choco-500">Your review has been baked into our testimonial boards.</p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-choco-500 mb-1">Your Name *</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Liam Thompson"
                          className="w-full px-3 py-2 border border-choco-200 rounded-xl text-xs bg-white focus:outline-hidden focus:ring-1 focus:ring-gold-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-choco-500 mb-1">Gourmet Title (Optional)</label>
                        <input
                          type="text"
                          value={tag}
                          onChange={(e) => setTag(e.target.value)}
                          placeholder="e.g. Waffle Critic, Dessert Devotee"
                          className="w-full px-3 py-2 border border-choco-200 rounded-xl text-xs bg-white focus:outline-hidden focus:ring-1 focus:ring-gold-500"
                        />
                      </div>
                    </div>

                    {/* Star Selection */}
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-choco-500 mb-1">Your Star Rating</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className="p-1 cursor-pointer transition-transform hover:scale-125 focus:outline-hidden"
                          >
                            <Star
                              className={`w-5 h-5 ${
                                star <= rating ? 'fill-gold-500 text-gold-500' : 'text-choco-200'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-choco-500 mb-1">Your Testimonial *</label>
                      <textarea
                        required
                        rows={3}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Wow! BAFFLE was incredible. I personalized my brownies and they were..."
                        className="w-full px-3 py-2 border border-choco-200 rounded-xl text-xs bg-white focus:outline-hidden focus:ring-1 focus:ring-gold-500 resize-none"
                      />
                    </div>

                    <div className="flex gap-2 justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setFormOpen(false)}
                        className="px-4 py-2 text-xs font-semibold text-choco-500 hover:text-choco-800 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-choco-900 hover:bg-gold-500 text-cream-50 hover:text-choco-950 font-serif font-bold text-xs rounded-full transition-all cursor-pointer shadow-xs"
                      >
                        Submit Testimonial
                      </button>
                    </div>
                  </>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Deck Grid Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6.5">
          <AnimatePresence initial={false}>
            {reviews.map((rev) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="p-6 bg-cream-50 rounded-2xl border border-choco-100 hover:shadow-lg hover:border-gold-300 transition-all text-left flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Star Rating icons */}
                  <div className="flex items-center gap-1 text-gold-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4.5 h-4.5 ${
                          i < Math.floor(rev.rating) ? 'fill-gold-500 text-gold-500' : 'text-choco-200'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Feedback text */}
                  <p className="font-sans text-xs sm:text-sm text-choco-800 italic leading-relaxed">
                    &quot;{rev.text}&quot;
                  </p>
                </div>

                {/* Sender card column with author avatar */}
                <div className="pt-4 border-t border-choco-100/50 mt-4 flex items-center gap-3">
                  {rev.avatar ? (
                    <img
                      src={rev.avatar}
                      alt={rev.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-gold-300 flex-shrink-0"
                    />
                  ) : (
                    <UserCircle className="w-10 h-10 text-choco-400 flex-shrink-0" />
                  )}

                  <div className="text-left leading-tight">
                    <span className="font-serif font-black text-sm text-choco-950 block">{rev.name}</span>
                    <span className="text-[10px] font-mono font-medium text-gold-600 tracking-wide block mt-0.5">
                      {rev.tag} — {rev.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
