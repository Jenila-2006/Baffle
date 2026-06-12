import { MenuItem, PortfolioItem, ReviewItem } from './types';
import heroImage from './assets/images/baffle_hero_dessert_1781152349116.png';
import waffleCustomImage from './assets/images/baffle_waffle_custom_1781152362897.png';
import brownieCustomImage from './assets/images/baffle_brownie_custom_1781152377151.png';

// Let's import or map our generated image paths to represent them properly.
// Generated image names:
// 1. baffle_hero_dessert
// 2. baffle_waffle_custom
// 3. baffle_brownie_custom
export const GENERATED_IMAGES = {
  hero: heroImage,
  waffleCustom: waffleCustomImage,
  brownieCustom: brownieCustomImage
};

export const MENU_ITEMS: MenuItem[] = [
  // Signature Waffles
  {
    id: 'w1',
    name: 'Chocolate Heaven Waffle',
    description: 'Golden, crispy Belgian waffle infused with premium Belgian milk chocolate, chocolate curls, and standard whipped cream.',
    price: 8.50,
    category: 'waffle',
    rating: 4.9,
    image: 'https://picsum.photos/id/1062/600/400'
  },
  {
    id: 'w2',
    name: 'Strawberry Dream Waffle',
    description: 'Crisp waffle loaded with organic farm-fresh strawberry slices, wild berry coulis, vanilla custard, and white chocolate shavings.',
    price: 9.00,
    category: 'waffle',
    rating: 4.8,
    image: 'https://picsum.photos/id/1080/600/400'
  },
  {
    id: 'w3',
    name: 'Nutty Caramel Gold Waffle',
    description: 'Fresh baked waffle topped with caramelized almonds, pecans, warm caramel fudge sauce, and a highlight of local sea salt.',
    price: 8.75,
    category: 'waffle',
    rating: 4.7,
    image: GENERATED_IMAGES.waffleCustom
  },
  {
    id: 'w4',
    name: 'Oreo Blast Crunch Waffle',
    description: 'Classic Belgian waffle base rolled in ground Oreo cookie crumb, layered with silky vanilla buttercream and Hershey chocolate glaze.',
    price: 8.25,
    category: 'waffle',
    rating: 4.9,
    image: 'https://picsum.photos/id/921/600/400'
  },
  // Signature Brownies
  {
    id: 'b1',
    name: 'Classic Fudgy Brownie',
    description: 'Intensely rich, dense chocolate brownie baked with 70% dark cocoa and containing super fudgy center chocolate chunks.',
    price: 5.50,
    category: 'brownie',
    rating: 4.8,
    image: 'https://picsum.photos/id/431/600/400'
  },
  {
    id: 'b2',
    name: 'Triple Chocolate Melt Brownie',
    description: 'Gourmet brownie baked with three distinct tiers of chocolate: milk, dark, and sweet white chocolate, served warm.',
    price: 6.25,
    category: 'brownie',
    rating: 4.9,
    image: GENERATED_IMAGES.brownieCustom
  },
  {
    id: 'b3',
    name: 'Salted Caramel Pecan Brownie',
    description: 'Our traditional fudge brownie base loaded with buttery roasted pecans and swirled with our house-crafted golden caramel.',
    price: 6.50,
    category: 'brownie',
    rating: 4.7,
    image: 'https://picsum.photos/id/312/600/400'
  },
  {
    id: 'b4',
    name: 'Customized Celebration Brownie',
    description: 'Double-sized luxurious brownie block prepped for any custom message, beautifully garnished with premium sweet toppings.',
    price: 12.00,
    category: 'brownie',
    rating: 5.0,
    image: 'https://picsum.photos/id/514/600/400'
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'The Golden Birthday Waffle Stack',
    category: 'celebration',
    image: GENERATED_IMAGES.hero,
    description: 'Multi-layered custom waffle stack ordered for a golden milestone anniversary, decorated in white chocolate glaze and golden honeycomb.'
  },
  {
    id: 'p2',
    title: 'Dark Crimson Red Velvet Brownies',
    category: 'brownie',
    image: 'https://picsum.photos/id/321/600/400',
    description: 'Crafted with premium red velvet sponge and filled with delicate sweet cream cheese swirls.'
  },
  {
    id: 'p3',
    title: 'Double Trouble Berry Waffle Box',
    category: 'waffle',
    image: 'https://picsum.photos/id/493/600/400',
    description: 'Home delivery box with customized vanilla waffles, fresh blueberries, strawberries, and creamy wild honey glaze.'
  },
  {
    id: 'p4',
    title: 'Holiday Custom Brownie Plate',
    category: 'celebration',
    image: 'https://picsum.photos/id/514/600/400',
    description: 'Holiday customized brownie batch adorned with handmade fondant reindeer, edible forest dust, and message carvings.'
  },
  {
    id: 'p5',
    title: 'Hazelnut Glaze Waffle with Gelato',
    category: 'waffle',
    image: 'https://picsum.photos/id/903/600/400',
    description: 'Delivered in record time for a backyard weekend gathering: hazelnut-creme base with organic vanilla bean gelato.'
  },
  {
    id: 'p6',
    title: 'Peanut Butter Lava Waffle Fudge',
    category: 'brownie',
    image: 'https://picsum.photos/id/1062/600/400',
    description: 'Melting warm peanut butter core sandwiched inside high-percentage dark chocolate brownie quarters.'
  }
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Camila Rodriguez',
    rating: 5,
    text: 'The best customized waffle experience in the city! I chose a Red Velvet base with white chocolate and raspberries. It arrived incredibly fresh and visually stunning!',
    date: '2026-05-12',
    avatar: 'https://picsum.photos/id/64/150/150',
    tag: 'Custom Waffle Lover'
  },
  {
    id: 'r2',
    name: 'Marcus Chen',
    rating: 5,
    text: 'Absolutely blown away by the customized birthday brownie blocks. We had a customized message embedded, and the fudge texture was perfect—neither dry nor too sweet. A true masterpiece!',
    date: '2026-05-28',
    avatar: 'https://picsum.photos/id/91/150/150',
    tag: 'Celebration Organizer'
  },
  {
    id: 'r3',
    name: 'Samantha Jenkins',
    rating: 4.8,
    text: 'I love how intuitive the online dessert customizer is! Stacking chocolate chips, caramel sauce, and writing notes was so easy. Fast home delivery and exceptional hygiene.',
    date: '2026-06-03',
    avatar: 'https://picsum.photos/id/342/150/150',
    tag: 'Satisfied Foodie'
  }
];
