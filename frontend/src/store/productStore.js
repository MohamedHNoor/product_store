import { create } from "zustand";

export const useProductStore = create((set) => ({
  products: [],
  setProducts: (products) => set({ products }),
  fetchProducts: async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();

      if (!res.ok) {
        return {
          success: false,
          message: data.message || "Failed to load products",
        };
      }

      set({ products: data.data || [] });
      return { success: true, message: "Products loaded successfully" };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Failed to load products",
      };
    }
  },
  createProducts: async (newProduct) => {
    if (!newProduct.name || !newProduct.image || !newProduct.price) {
      return { success: false, message: "Please fill in all fields" };
    }

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      const data = await res.json();

      if (!res.ok) {
        return {
          success: false,
          message: data.message || "Failed to create product",
        };
      }

      set((state) => ({ products: [...state.products, data.data] }));
      return { success: true, message: "Product created successfully" };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Failed to create product",
      };
    }
  },
  deleteProduct: async (id) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!res.ok) {
        return {
          success: false,
          message: data.message || "Failed to delete product",
        };
      }

      set((state) => ({
        products: state.products.filter((product) => product._id !== id),
      }));

      return {
        success: true,
        message: data.message || "Product deleted successfully",
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Failed to delete product",
      };
    }
  },
}));
