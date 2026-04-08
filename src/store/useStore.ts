import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

interface StoreState {
  products: Product[];
  cart: CartItem[];
  isCartOpen: boolean;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
}

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Brake Pads',
    description: 'High-performance ceramic brake pads for optimal stopping power.',
    price: 450.00,
    category: 'Brakes',
    image: 'https://images.unsplash.com/photo-1506015391300-415214844018?q=80&w=400&auto=format&fit=crop',
    stock: 50,
  },
  {
    id: '2',
    name: 'Synthetic Motor Oil 5W-30',
    description: 'Advanced full synthetic motor oil for engine protection.',
    price: 320.00,
    category: 'Fluids',
    image: 'https://images.unsplash.com/photo-1610312278520-bcc893a3ff1d?q=80&w=400&auto=format&fit=crop',
    stock: 120,
  },
  {
    id: '3',
    name: 'LED Headlight Bulbs',
    description: 'Ultra-bright LED headlight bulbs, 6000K cool white.',
    price: 280.00,
    category: 'Lighting',
    image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=400&auto=format&fit=crop',
    stock: 75,
  },
  {
    id: '4',
    name: 'Performance Air Filter',
    description: 'High-flow air filter for increased horsepower and acceleration.',
    price: 550.00,
    category: 'Engine',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=400&auto=format&fit=crop',
    stock: 30,
  },
];

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      products: initialProducts,
      cart: [],
      isCartOpen: false,
      
      addProduct: (product) => set((state) => ({
        products: [...state.products, { ...product, id: Math.random().toString(36).substr(2, 9) }]
      })),
      
      updateProduct: (id, updatedProduct) => set((state) => ({
        products: state.products.map(p => p.id === id ? { ...p, ...updatedProduct } : p)
      })),
      
      deleteProduct: (id) => set((state) => ({
        products: state.products.filter(p => p.id !== id)
      })),
      
      addToCart: (product) => set((state) => {
        const existingItem = state.cart.find(item => item.id === product.id);
        if (existingItem) {
          return {
            cart: state.cart.map(item => 
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
            isCartOpen: true
          };
        }
        return { cart: [...state.cart, { ...product, quantity: 1 }], isCartOpen: true };
      }),
      
      removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter(item => item.id !== productId)
      })),
      
      updateCartQuantity: (productId, quantity) => set((state) => ({
        cart: state.cart.map(item => 
          item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
        )
      })),
      
      clearCart: () => set({ cart: [] }),
      
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
    }),
    {
      name: 'auto-parts-store',
    }
  )
);
