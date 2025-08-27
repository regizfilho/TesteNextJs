import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Product, CartItem, User } from '@/types';

interface StoreState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  
  // Cart
  cart: CartItem[];
  cartTotal: number;
  
  // Products
  products: Product[];
  loading: boolean;
  error: string | null;

  // Actions
  login: (user: User) => void;
  logout: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  setProducts: (products: Product[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useStore = create<StoreState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        user: null,
        isAuthenticated: false,
        cart: [],
        cartTotal: 0,
        products: [],
        loading: false,
        error: null,

        // Auth actions
        login: (user) => 
          set({ user, isAuthenticated: true }, false, 'auth/login'),
        
        logout: () => 
          set({ user: null, isAuthenticated: false, cart: [] }, false, 'auth/logout'),

        // Cart actions
        addToCart: (product, quantity = 1) =>
          set((state) => {
            const existingItem = state.cart.find(item => item.product.id === product.id);
            let newCart;

            if (existingItem) {
              newCart = state.cart.map(item =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              );
            } else {
              newCart = [...state.cart, { product, quantity }];
            }

            const cartTotal = newCart.reduce((total, item) => 
              total + (item.product.price * item.quantity), 0
            );

            return { cart: newCart, cartTotal };
          }, false, 'cart/addToCart'),

        removeFromCart: (productId) =>
          set((state) => {
            const newCart = state.cart.filter(item => item.product.id !== productId);
            const cartTotal = newCart.reduce((total, item) => 
              total + (item.product.price * item.quantity), 0
            );
            return { cart: newCart, cartTotal };
          }, false, 'cart/removeFromCart'),

        updateCartQuantity: (productId, quantity) =>
          set((state) => {
            const newCart = state.cart.map(item =>
              item.product.id === productId ? { ...item, quantity } : item
            );
            const cartTotal = newCart.reduce((total, item) => 
              total + (item.product.price * item.quantity), 0
            );
            return { cart: newCart, cartTotal };
          }, false, 'cart/updateQuantity'),

        clearCart: () => 
          set({ cart: [], cartTotal: 0 }, false, 'cart/clear'),

        // Products actions
        setProducts: (products) => 
          set({ products }, false, 'products/setProducts'),
        
        setLoading: (loading) => 
          set({ loading }, false, 'ui/setLoading'),
        
        setError: (error) => 
          set({ error }, false, 'ui/setError'),
      }),
      {
        name: 'ecommerce-storage',
        partialize: (state) => ({ 
          user: state.user, 
          isAuthenticated: state.isAuthenticated,
          cart: state.cart,
          cartTotal: state.cartTotal 
        }),
      }
    ),
    { name: 'ecommerce-store' }
  )
);