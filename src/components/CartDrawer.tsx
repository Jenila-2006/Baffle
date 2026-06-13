import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Trash2, ShieldCheck, Truck, Check, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemoveItem: (cartId: string) => void;
  onUpdateQuantity: (cartId: string, quantity: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onRemoveItem,
  onUpdateQuantity,
  onClearCart
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form' | 'baking' | 'done'>('cart');
  const [deliveryInfo, setDeliveryInfo] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
    payment: 'cod'
  });
  const [bakingProgress, setBakingProgress] = useState(0);

  const subtotal = cart.reduce((sum, item) => {
    const itemPrice = item.item ? item.item.price : (item.customDessert?.price || 0);
    return sum + itemPrice * item.quantity;
  }, 0);

  const deliveryFee = subtotal > 20 ? 0 : 3.50;
  const total = subtotal + deliveryFee;

  const handleStartCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutStep('form');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryInfo.name || !deliveryInfo.phone || !deliveryInfo.address) {
      alert('Please fill out all required fields for delivery.');
      return;
    }
    
    // Start baking milestone animation
    setCheckoutStep('baking');
    setBakingProgress(0);
    
    // Animate the progress bar over a few steps
    const interval = setInterval(() => {
      setBakingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setCheckoutStep('done');
          return 100;
        }
        return prev + 25;
      });
    }, 1000);
  };

  const handleCloseAndReset = () => {
    onClose();
    // After drawer transitions close, reset steps (with slight delay)
    setTimeout(() => {
      setCheckoutStep('cart');
      if (checkoutStep === 'done') {
        onClearCart();
      }
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            id="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseAndReset}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
          />

          {/* Cart Sidebar */}
          <motion.div
            id="cart-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-cream-50 shadow-2xl flex flex-col border-l border-choco-100"
          >
            {/* Header */}
            <div className="p-4 border-b border-choco-100 flex justify-between items-center bg-choco-900 text-cream-50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-gold-400" />
                <h3 className="font-serif font-semibold text-lg tracking-wide">
                  {checkoutStep === 'cart' && 'Your Dessert Bag'}
                  {checkoutStep === 'form' && 'Delivery Coordinates'}
                  {checkoutStep === 'baking' && 'Dessert Kitchen'}
                  {checkoutStep === 'done' && 'Order Dispatched!'}
                </h3>
              </div>
              <button
                id="close-cart-btn"
                onClick={handleCloseAndReset}
                className="p-1 rounded-full hover:bg-choco-800 text-cream-300 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Content Areas */}
            <div className="flex-1 overflow-y-auto p-5">
              {checkoutStep === 'cart' && (
                <>
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-20">
                      <ShoppingBag className="w-16 h-16 text-choco-200 mb-4 stroke-[1.5]" />
                      <p className="text-choco-600 font-serif text-lg font-medium mb-1">Your bag is empty</p>
                      <p className="text-choco-400 text-sm max-w-xs mb-6">Explore the BAFFLE menu or customize your ultimate dessert stack to fill it!</p>
                      <button
                        onClick={onClose}
                        className="px-6 py-2.5 bg-choco-800 hover:bg-gold-600 text-cream-50 rounded-full font-semibold text-sm transition-all duration-300 shadow-md"
                      >
                        Start Crafting
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center pb-2 border-b border-choco-100">
                        <span className="text-xs font-mono uppercase tracking-widest text-choco-500 font-semibold">{cart.length} item{cart.length > 1 ? 's' : ''} added</span>
                        <button 
                          onClick={onClearCart}
                          className="text-xs font-semibold text-berry-600 hover:text-berry-500 flex items-center gap-1 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Clear All
                        </button>
                      </div>

                      <div className="space-y-3 divide-y divide-choco-100/50">
                        {cart.map((cartItem) => {
                          const isCustom = !cartItem.item;
                          const name = isCustom ? `Custom Created ${cartItem.customDessert?.type === 'waffle' ? 'Waffle' : 'Brownie'}` : cartItem.item?.name;
                          const price = isCustom ? (cartItem.customDessert?.price || 0) : (cartItem.item?.price || 0);
                          const image = isCustom ? (cartItem.customDessert?.type === 'waffle' ? 'https://images.unsplash.com/photo-1562376502-6f769499c886?auto=format&fit=crop&w=300&q=80' : 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=300&q=80') : cartItem.item?.image;

                          return (
                            <div key={cartItem.cartId} className="pt-3 flex gap-3 group">
                              <img
                                src={image}
                                alt={name}
                                referrerPolicy="no-referrer"
                                className="w-16 h-16 rounded-xl object-cover border border-choco-100 shadow-xs flex-shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <h4 className="font-serif font-semibold text-sm text-choco-900 leading-tight group-hover:text-gold-600 transition-colors">
                                  {name}
                                </h4>
                                
                                {isCustom && cartItem.customDessert && (
                                  <div className="mt-1 text-[11px] text-choco-500 leading-relaxed font-mono">
                                    <div>Base: <span className="text-choco-700 capitalize font-medium">{cartItem.customDessert.baseFlavor}</span></div>
                                    {cartItem.customDessert.toppings.length > 0 && (
                                      <div className="truncate">Topping: {cartItem.customDessert.toppings.join(', ')}</div>
                                    )}
                                    {cartItem.customDessert.sauces.length > 0 && (
                                      <div className="truncate font-medium text-amber-700">Sauces: {cartItem.customDessert.sauces.join(', ')}</div>
                                    )}
                                    {cartItem.customDessert.addons.length > 0 && (
                                      <div className="truncate text-berry-600">Addons: {cartItem.customDessert.addons.join(', ')}</div>
                                    )}
                                  </div>
                                )}

                                {!isCustom && (
                                  <p className="text-xs text-choco-500 line-clamp-1 mt-0.5">{cartItem.item?.description}</p>
                                )}

                                <div className="mt-2 flex justify-between items-center">
                                  <span className="font-mono text-sm font-bold text-choco-800">${price.toFixed(2)}</span>
                                  
                                  <div className="flex items-center gap-2">
                                    <div className="flex items-center border border-choco-200 rounded-lg bg-white overflow-hidden shadow-2xs">
                                      <button
                                        onClick={() => onUpdateQuantity(cartItem.cartId, Math.max(1, cartItem.quantity - 1))}
                                        className="px-2 py-0.5 text-xs text-choco-600 hover:bg-choco-100 font-bold"
                                      >
                                        -
                                      </button>
                                      <span className="px-2.5 py-0.5 text-xs text-choco-900 font-bold font-mono">
                                        {cartItem.quantity}
                                      </span>
                                      <button
                                        onClick={() => onUpdateQuantity(cartItem.cartId, cartItem.quantity + 1)}
                                        className="px-2 py-0.5 text-xs text-choco-600 hover:bg-choco-100 font-bold"
                                      >
                                        +
                                      </button>
                                    </div>

                                    <button
                                      onClick={() => onRemoveItem(cartItem.cartId)}
                                      className="p-1 rounded-md text-choco-400 hover:text-berry-500 hover:bg-berry-50 transition-colors"
                                      title="Remove item"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}

              {checkoutStep === 'form' && (
                <form onSubmit={handlePlaceOrder} className="space-y-4">
                  <div className="p-3 bg-gold-50 border border-gold-200 rounded-xl text-gold-800 text-xs flex gap-2">
                    <Truck className="w-4 h-4 flex-shrink-0 text-gold-600" />
                    <div>
                      <strong>Free Home Delivery</strong> on orders over $20.00! Enjoy pristine luxury dessert boxes delivered still warm.
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-choco-800 border-b border-choco-100 pb-1 mt-2 text-sm uppercase tracking-wide">Recipient Info</h3>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-choco-700 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={deliveryInfo.name}
                        onChange={(e) => setDeliveryInfo({ ...deliveryInfo, name: e.target.value })}
                        placeholder="e.g. Liam Thompson"
                        className="w-full px-3 py-2 border border-choco-200 rounded-xl text-sm focus:outline-hidden focus:ring-1 focus:ring-gold-500 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-choco-700 mb-1">Contact Phone *</label>
                      <input
                        type="tel"
                        required
                        value={deliveryInfo.phone}
                        onChange={(e) => setDeliveryInfo({ ...deliveryInfo, phone: e.target.value })}
                        placeholder="e.g. +1 (555) 019-2834"
                        className="w-full px-3 py-2 border border-choco-200 rounded-xl text-sm focus:outline-hidden focus:ring-1 focus:ring-gold-500 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-choco-700 mb-1">Delivery Address *</label>
                      <textarea
                        required
                        rows={3}
                        value={deliveryInfo.address}
                        onChange={(e) => setDeliveryInfo({ ...deliveryInfo, address: e.target.value })}
                        placeholder="Street details, Room/Apt Number, City zip code"
                        className="w-full px-3 py-2 border border-choco-200 rounded-xl text-sm focus:outline-hidden focus:ring-1 focus:ring-gold-500 bg-white resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-choco-700 mb-1">Special Delivery Instructions (Optional)</label>
                      <input
                        type="text"
                        value={deliveryInfo.notes}
                        onChange={(e) => setDeliveryInfo({ ...deliveryInfo, notes: e.target.value })}
                        placeholder="Leave at front desk, ring bell, draw a smiley on box..."
                        className="w-full px-3 py-2 border border-choco-200 rounded-xl text-sm focus:outline-hidden focus:ring-1 focus:ring-gold-500 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-choco-700 mb-1.5">Payment Method</label>
                      <div className="grid grid-cols-2 gap-2">
                        <div
                          onClick={() => setDeliveryInfo({ ...deliveryInfo, payment: 'cod' })}
                          className={`p-2.5 border rounded-xl text-center cursor-pointer transition-all ${
                            deliveryInfo.payment === 'cod'
                              ? 'border-gold-500 bg-gold-50/50 text-gold-700 font-semibold shadow-2xs'
                              : 'border-choco-200 hover:bg-choco-100 bg-white text-choco-700'
                          }`}
                        >
                          <span className="text-xs">Cash on Delivery</span>
                        </div>
                        <div
                          onClick={() => setDeliveryInfo({ ...deliveryInfo, payment: 'wa' })}
                          className={`p-2.5 border rounded-xl text-center cursor-pointer transition-all ${
                            deliveryInfo.payment === 'wa'
                              ? 'border-gold-500 bg-gold-50/50 text-gold-700 font-semibold shadow-2xs'
                              : 'border-choco-200 hover:bg-choco-100 bg-white text-choco-700'
                          }`}
                        >
                          <span className="text-xs">WhatsApp Link Pay</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-6 py-3 bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-choco-900 font-serif font-bold text-center rounded-full transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Place Live Order — ${(total).toFixed(2)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="w-full py-2 bg-transparent hover:bg-choco-100 text-choco-700 font-semibold text-xs rounded-full transition-all text-center"
                  >
                    Back to Desserts Bag
                  </button>
                </form>
              )}

              {checkoutStep === 'baking' && (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full border-4 border-gold-200 border-t-gold-500 animate-spin flex items-center justify-center" />
                    <Sparkles className="absolute inset-x-0 inset-y-0 m-auto w-8 h-8 text-gold-500 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif font-bold text-xl text-choco-800">Baking Your Perfect Bite!</h4>
                    <p className="text-choco-500 text-xs px-6">Our master dessert chefs are customizing, pouring fillings, and packaging your waffles & brownies with maximum sanitization standards.</p>
                  </div>

                  {/* Baking Progress Indicator */}
                  <div className="w-full px-6 space-y-4">
                    <div className="w-full bg-choco-100 rounded-full h-2 overflow-hidden shadow-inner">
                      <div
                        className="bg-gold-500 h-full transition-all duration-1000 ease-out"
                        style={{ width: `${bakingProgress}%` }}
                      />
                    </div>
                    
                    <div className="grid grid-cols-4 text-[10px] uppercase tracking-wider font-semibold font-mono text-choco-500 text-center">
                      <span className={bakingProgress >= 25 ? 'text-gold-600 font-bold' : ''}>Mix Base</span>
                      <span className={bakingProgress >= 50 ? 'text-gold-600 font-bold' : ''}>Waffle Iron</span>
                      <span className={bakingProgress >= 75 ? 'text-gold-600 font-bold' : ''}>Sweet Glaze</span>
                      <span className={bakingProgress >= 100 ? 'text-gold-600 font-bold' : ''}>Pack Box</span>
                    </div>
                  </div>
                </div>
              )}

              {checkoutStep === 'done' && (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-6">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-cream-50 shadow-lg"
                  >
                    <Check className="w-10 h-10 stroke-[3]" />
                  </motion.div>

                  <div className="space-y-2">
                    <h4 className="font-serif font-bold text-2xl text-choco-900">Dessert on the Way!</h4>
                    <p className="text-choco-600 text-sm max-w-xs mx-auto">
                      Congratulations, {deliveryInfo.name}! Your specialized order is baked and handled to perfection. Our courier partner is sprinting towards your doorstep!
                    </p>
                  </div>

                  <div className="p-4 bg-choco-900 text-cream-100 rounded-2xl w-full text-left space-y-2 text-xs font-mono">
                    <div className="font-semibold text-gold-400 border-b border-choco-800 pb-1 flex justify-between">
                      <span>ORDER #BAF-{Math.floor(100000 + Math.random() * 900000)}</span>
                      <span>LIVE DISPATCH</span>
                    </div>
                    <div>Address: <span className="text-cream-200">{deliveryInfo.address}</span></div>
                    <div>Phone: <span className="text-cream-200">{deliveryInfo.phone}</span></div>
                    <div>Payment: <span className="text-gold-300 capitalize">{deliveryInfo.payment === 'cod' ? 'Cash On Delivery' : 'WhatsApp Link Verified'}</span></div>
                    <div className="pt-2 border-t border-choco-800 text-right text-gold-400 font-bold text-sm">
                      Charged: ${total.toFixed(2)}
                    </div>
                  </div>

                  <button
                    onClick={handleCloseAndReset}
                    className="px-8 py-3 bg-choco-800 hover:bg-choco-900 text-cream-50 rounded-full font-serif font-bold transition-all duration-300 shadow-md cursor-pointer"
                  >
                    Bake Another Creative Stack
                  </button>
                </div>
              )}
            </div>

            {/* Sticky Summary Footer (For Cart step) */}
            {checkoutStep === 'cart' && cart.length > 0 && (
              <div className="p-5 border-t border-choco-100 bg-white space-y-4">
                <div className="space-y-2 text-sm text-choco-600 font-medium">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-choco-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>
                      {deliveryFee === 0 ? (
                        <span className="text-green-600 font-bold font-mono">FREE</span>
                      ) : (
                        <span className="font-mono text-choco-900">${deliveryFee.toFixed(2)}</span>
                      )}
                    </span>
                  </div>
                  {deliveryFee > 0 && (
                    <p className="text-[10px] text-right text-gold-600">
                      Add ${(20 - subtotal).toFixed(2)} more for free delivery!
                    </p>
                  )}
                  <div className="border-t border-choco-100/50 my-2" />
                  <div className="flex justify-between text-base font-serif font-bold text-choco-900">
                    <span>Estimated Total</span>
                    <span className="font-mono text-gold-600">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  id="checkout-btn"
                  onClick={handleStartCheckout}
                  className="w-full py-3 bg-choco-900 hover:bg-gold-600 text-cream-50 rounded-full font-serif font-bold tracking-wide transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  Proceed to Delivery <Sparkles className="w-4 h-4 text-gold-400" />
                </button>

                <p className="text-center text-[10px] text-choco-400 flex items-center justify-center gap-1.5 leading-none">
                  <ShieldCheck className="w-3.5 h-3.5 text-choco-500" /> Secured artisanal preparation process
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
