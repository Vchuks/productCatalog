import { create } from "zustand";
import { Product } from "./cart.store";

interface ProductList {
  allProducts: Product[];
  singleProduct?: Product;
  loading: boolean;
  error: string | null;
  fetchAllProducts: () => Promise<void>;
  getSingleProduct: (id: number) => void;
}
export const useProductStore = create<ProductList>()((set, get) => ({
  allProducts: [],
  loading: false,
  error: null,
  fetchAllProducts: async () => {
    set({ loading: true });
    try {
      const res = await fetch("https://fakestoreapi.com/products", {
        next: { revalidate: 3600 }, // updates the cached data every hour
      });

      if (!res.ok) {
        set({ error: "Failed to fetch products" });
        throw new Error("Failed to fetch products");
      }

      const products = await res.json();
      console.log(products)

      set({ allProducts: products });
    } catch (error) {
      console.error("Error fetching products:", error);
      set({ error: "Failed to fetch products" });
    } finally {
      set({ loading: false });
    }
  },

  getSingleProduct: async (id) => {
    set({ loading: true });
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`);
    const product = await res.json();
    set({ singleProduct: product });
  } catch (error) {
    console.error("Failed to fetch single product", error);
  } finally {
    set({ loading: false });
  }


  },
}));
