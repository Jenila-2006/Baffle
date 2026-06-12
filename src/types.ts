export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'waffle' | 'brownie';
  rating: number;
  image: string;
}

export interface CustomDessert {
  id: string;
  type: 'waffle' | 'brownie';
  baseFlavor: string;
  toppings: string[];
  sauces: string[];
  addons: string[];
  price: number;
}

export interface CartItem {
  cartId: string;
  item?: MenuItem;
  customDessert?: CustomDessert;
  quantity: number;
  note?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'waffle' | 'brownie' | 'celebration';
  image: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  avatar?: string;
  tag?: string;
}
