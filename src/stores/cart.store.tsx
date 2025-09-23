import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartItemType extends Product {
  quantity: number;
}

interface CartState {
  items: CartItemType[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  clearCart: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: null,
      addToCart: (product) => {
        try {
          if (!product) {
            throw new Error("Invalid product");
          }

          const getItems = get().items;
          const existingItem = getItems.find((each) => each.id === product.id);

          if (existingItem) {
            set({
              items: getItems.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            });
          } else {
            set({
              items: [...getItems, { ...product, quantity: 1 }],
            });
          }
        } catch (ex) {
          throw new Error(`Error adding to cart ${ex}`);
        }
      },

      removeFromCart: (productId) => {
        const getItem = get().items;

        set({ items: getItem.filter((item) => item.id !== productId) });
      },

       updateQuantity: (productId: number, qty: number) => {
        if (qty <= 0) {
          get().removeFromCart(productId)
          return
        }
        
        set({
          items: get().items.map(item =>
            item.id === productId
              ? { ...item, quantity: qty }
              : item
          )
        })
      },
      
      getTotalItems: () => {
        const getItem = get().items
        return getItem.reduce( (a , b) => a + b.quantity, 0 )
      },

      getTotalPrice: () => {
        const getItem = get().items
        return getItem.reduce( (a , b) => a + (b.price * b.quantity), 0 )
      },

      clearCart: () => {
        set({items: []})
      }
    }),
    {
      name: "cart-storage",
      // Only persist the items array
      partialize: (state) => ({ items: state.items }),
    }
  )
);
