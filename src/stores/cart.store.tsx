import { create } from "zustand";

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

interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (product: Product) => void;
}

export const useCartStore = create<CartState>()((set, get) => ({
  items: [],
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
  removeFromCart: (product) => {},
}));
