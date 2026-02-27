/**
 * Shop Service
 * 
 * Handles e-commerce functionality including products, cart, and orders.
 */

import { API_CONFIG, replaceParams } from '../config/api.config';
import { APP_CONFIG } from '../config/app.config';
import {
    Cart,
    Order,
    PaginatedResponse,
    Product,
    ProductCategory
} from '../types';
import { Storage } from '../utils/storage';
import { apiClient } from './api.service';

export class ShopService {
  /**
   * Get all products
   */
  async getProducts(params?: {
    page?: number;
    pageSize?: number;
    category?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
  }): Promise<PaginatedResponse<Product>> {
    const response = await apiClient.get<PaginatedResponse<Product>>(
      API_CONFIG.ENDPOINTS.SHOP.PRODUCTS,
      { params }
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch products');
  }

  /**
   * Get product details
   */
  async getProductDetails(productId: string): Promise<Product> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.SHOP.PRODUCT_DETAIL, { id: productId });
    const response = await apiClient.get<Product>(url);

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch product details');
  }

  /**
   * Get all categories
   */
  async getCategories(): Promise<ProductCategory[]> {
    const response = await apiClient.get<ProductCategory[]>(
      API_CONFIG.ENDPOINTS.SHOP.CATEGORIES
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch categories');
  }

  /**
   * Get cart items
   */
  async getCart(): Promise<Cart> {
    // Try to get cart from API first
    try {
      const response = await apiClient.get<Cart>(API_CONFIG.ENDPOINTS.SHOP.CART);
      if (response.success && response.data) {
        // Sync with local storage
        await Storage.setObject(APP_CONFIG.STORAGE_KEYS.CART, response.data);
        return response.data;
      }
    } catch (error) {
      // Fallback to local storage
      console.warn('Failed to fetch cart from API, using local storage');
    }

    // Get from local storage
    const localCart = await Storage.getObject<Cart>(APP_CONFIG.STORAGE_KEYS.CART);
    return localCart || { items: [], totalAmount: 0, totalItems: 0 };
  }

  /**
   * Add item to cart
   */
  async addToCart(productId: string, quantity: number = 1): Promise<Cart> {
    const response = await apiClient.post<Cart>(API_CONFIG.ENDPOINTS.SHOP.CART, {
      productId,
      quantity,
    });

    if (response.success && response.data) {
      // Update local storage
      await Storage.setObject(APP_CONFIG.STORAGE_KEYS.CART, response.data);
      return response.data;
    }

    throw new Error(response.message || 'Failed to add to cart');
  }

  /**
   * Update cart item quantity
   */
  async updateCartItem(itemId: string, quantity: number): Promise<Cart> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.SHOP.CART_ITEM, { id: itemId });
    const response = await apiClient.patch<Cart>(url, { quantity });

    if (response.success && response.data) {
      // Update local storage
      await Storage.setObject(APP_CONFIG.STORAGE_KEYS.CART, response.data);
      return response.data;
    }

    throw new Error(response.message || 'Failed to update cart');
  }

  /**
   * Remove item from cart
   */
  async removeFromCart(itemId: string): Promise<Cart> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.SHOP.CART_ITEM, { id: itemId });
    const response = await apiClient.delete<Cart>(url);

    if (response.success && response.data) {
      // Update local storage
      await Storage.setObject(APP_CONFIG.STORAGE_KEYS.CART, response.data);
      return response.data;
    }

    throw new Error(response.message || 'Failed to remove from cart');
  }

  /**
   * Clear cart
   */
  async clearCart(): Promise<void> {
    await apiClient.delete(API_CONFIG.ENDPOINTS.SHOP.CART);
    await Storage.removeItem(APP_CONFIG.STORAGE_KEYS.CART);
  }

  /**
   * Checkout
   */
  async checkout(data: {
    shippingAddress: any;
    billingAddress?: any;
    paymentMethod: string;
    notes?: string;
  }): Promise<Order> {
    const response = await apiClient.post<Order>(
      API_CONFIG.ENDPOINTS.SHOP.CHECKOUT,
      data
    );

    if (response.success && response.data) {
      // Clear cart after successful checkout
      await this.clearCart();
      return response.data;
    }

    throw new Error(response.message || 'Checkout failed');
  }

  /**
   * Get user orders
   */
  async getOrders(params?: {
    page?: number;
    pageSize?: number;
    status?: string;
  }): Promise<PaginatedResponse<Order>> {
    const response = await apiClient.get<PaginatedResponse<Order>>(
      API_CONFIG.ENDPOINTS.SHOP.ORDERS,
      { params }
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch orders');
  }

  /**
   * Get order details
   */
  async getOrderDetails(orderId: string): Promise<Order> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.SHOP.ORDER_DETAIL, { id: orderId });
    const response = await apiClient.get<Order>(url);

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch order details');
  }
}

export const shopService = new ShopService();
