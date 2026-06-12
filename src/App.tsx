import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Customizer from './components/Customizer';
import Menu from './components/Menu';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

import { CartItem, MenuItem, CustomDessert, ReviewItem } from './types';
import { INITIAL_REVIEWS } from './data';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);

  // Scroll offset calculation helper
  const handleScrollToSection = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const headerOffset = 80; // Compensate for sticky header
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Add standard menu item to shopping bag
  const handleAddMenuToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((c) => c.item && c.item.id === item.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }
      return [
        ...prev,
        {
          cartId: `menu-${item.id}-${Date.now()}`,
          item,
          quantity: 1
        }
      ];
    });
    setIsCartOpen(true);
  };

  // Add customized waffles/brownies from Dessert Studio Customizer
  const handleAddCustomToCart = (customRecipe: CustomDessert, quantity: number, note: string) => {
    setCart((prev) => [
      ...prev,
      {
        cartId: `custom-${customRecipe.id}-${Date.now()}`,
        customDessert: customRecipe,
        quantity,
        note
      }
    ]);
    
    // Smooth timing delay to let the customizer's green checkmark display
    setTimeout(() => {
      setIsCartOpen(true);
    }, 1200);
  };

  // Remove individual item from Shopping bag
  const handleRemoveFromCart = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  // Update item counts
  const handleUpdateCartQuantity = (cartId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) => (item.cartId === cartId ? { ...item, quantity } : item))
    );
  };

  // Clear cart entirely (e.g. after successful mock order)
  const handleClearCart = () => {
    setCart([]);
  };

  // Add Review
  const handleAddReview = (newReview: ReviewItem) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-cream-50 overflow-hidden">
      
      {/* 1. Header Sticky Nav */}
      <Header
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      <main className="flex-grow">
        {/* 2. Hero Header Block */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* 3. Editorial About us, quality standards and story */}
        <AboutUs />

        {/* 4. Curated Core Baking Services */}
        <Services onScrollToSection={handleScrollToSection} />

        {/* 5. Customizer Stacker Studio */}
        <Customizer
          onAddCustomToCart={handleAddCustomToCart}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {/* 6. Standard signature Menu Grid list */}
        <Menu
          onAddToBag={handleAddMenuToCart}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {/* 7. Gallery Portfolio Collection */}
        <Portfolio />

        {/* 8. Credentials benefits and 4-step process timeline */}
        <WhyChooseUs />

        {/* 9. Live Star Reviews Feed */}
        <Reviews
          reviews={reviews}
          onAddReview={handleAddReview}
        />

        {/* 10. Contact Support form and dynamic coordinates */}
        <Contact />
      </main>

      {/* 11. Footer subscriptions and credit lines */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* 12. Floating Slide-out Cart Sidebar */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
