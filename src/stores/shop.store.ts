/**
 * Shop Store
 * 
 * Global state management for e-commerce functionality.
 */

import { create } from 'zustand';
import { shopService } from '../services/shop.service';
import { Cart, Order, Product, ProductCategory } from '../types';

interface ShopState {
  // State
  products: Product[];
  categories: ProductCategory[];
  cart: Cart;
  orders: Order[];
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchProducts: (params?: any) => Promise<void>;
  fetchProductDetails: (productId: string) => Promise<Product>;
  fetchCategories: () => Promise<void>;
  loadCart: () => Promise<void>;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateCartItem: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  checkout: (data: any) => Promise<Order>;
  fetchOrders: (params?: any) => Promise<void>;
  clearError: () => void;
}

export const useShopStore = create<ShopState>((set, get) => ({
  // Initial state
  products: [],
  categories: [],
  cart: { items: [], totalAmount: 0, totalItems: 0 },
  orders: [],
  isLoading: false,
  error: null,

  // Fetch products
  fetchProducts: async (params?: any) => {
    try {
      set({ isLoading: true, error: null });
      const response = await shopService.getProducts(params);
      set({ products: response.data, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Fetch product details
  fetchProductDetails: async (productId: string) => {
    try {
      set({ isLoading: true, error: null });
      const product = await shopService.getProductDetails(productId);
      set({ isLoading: false });
      return product;
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Fetch categories
  fetchCategories: async () => {
    try {
      const categories = await shopService.getCategories();
      set({ categories });
    } catch (error: any) {
      console.error('Failed to fetch categories:', error);
    }
  },

  // Load cart
  loadCart: async () => {
    try {
      const cart = await shopService.getCart();
      set({ cart });
    } catch (error: any) {
      console.error('Failed to load cart:', error);
    }
  },

  // Add to cart
  addToCart: async (productId: string, quantity: number = 1) => {
    try {
      set({ isLoading: true, error: null });
      const cart = await shopService.addToCart(productId, quantity);
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Update cart item
  updateCartItem: async (itemId: string, quantity: number) => {
    try {
      set({ isLoading: true, error: null });
      const cart = await shopService.updateCartItem(itemId, quantity);
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Remove from cart
  removeFromCart: async (itemId: string) => {
    try {
      set({ isLoading: true, error: null });
      const cart = await shopService.removeFromCart(itemId);
      set({ cart, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Clear cart
  clearCart: async () => {
    try {
      await shopService.clearCart();
      set({ cart: { items: [], totalAmount: 0, totalItems: 0 } });
    } catch (error: any) {
      console.error('Failed to clear cart:', error);
    }
  },

  // Checkout
  checkout: async (data: any) => {
    try {
      set({ isLoading: true, error: null });
      const order = await shopService.checkout(data);
      set({ 
        cart: { items: [], totalAmount: 0, totalItems: 0 },
        isLoading: false 
      });
      return order;
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Fetch orders
  fetchOrders: async (params?: any) => {
    try {
      set({ isLoading: true, error: null });
      const response = await shopService.getOrders(params);
      set({ orders: response.data, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Clear error
  clearError: () => set({ error: null }),
}));
