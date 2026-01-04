export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  secondaryImages?: string[];
  isNew?: boolean;
  isTrending?: boolean;
  rating: number;
  reviewCount: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export type ViewState = 'HOME' | 'SHOP' | 'PRODUCT_DETAIL' | 'CART' | 'CHECKOUT' | 'PROFILE';

export interface AppState {
  view: ViewState;
  selectedProduct: Product | null;
  cart: CartItem[];
  addToCart: (product: Product, size: string, color: string) => void;
  removeFromCart: (id: string) => void;
  navigate: (view: ViewState, product?: Product) => void;
}