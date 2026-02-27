/**
 * Admin Service
 * 
 * Handles admin-related operations including user management,
 * KYC verification, product management, and analytics.
 */

import { API_CONFIG, replaceParams } from '../config/api.config';
import { KYCData, Order, PaginatedResponse, Product, User } from '../types';
import { apiClient } from './api.service';

export class AdminService {
  /**
   * Get all users
   */
  async getUsers(params?: {
    page?: number;
    pageSize?: number;
    role?: string;
    search?: string;
  }): Promise<PaginatedResponse<User>> {
    const response = await apiClient.get<PaginatedResponse<User>>(
      API_CONFIG.ENDPOINTS.ADMIN.USERS,
      { params }
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch users');
  }

  /**
   * Get user details
   */
  async getUserDetails(userId: string): Promise<User> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.ADMIN.USER_DETAIL, { id: userId });
    const response = await apiClient.get<User>(url);

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch user details');
  }

  /**
   * Get pending KYC requests
   */
  async getPendingKYC(params?: {
    page?: number;
    pageSize?: number;
  }): Promise<PaginatedResponse<KYCData>> {
    const response = await apiClient.get<PaginatedResponse<KYCData>>(
      API_CONFIG.ENDPOINTS.ADMIN.KYC_PENDING,
      { params }
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch pending KYC requests');
  }

  /**
   * Approve KYC
   */
  async approveKYC(kycId: string): Promise<void> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.ADMIN.KYC_APPROVE, { id: kycId });
    const response = await apiClient.post(url);

    if (!response.success) {
      throw new Error(response.message || 'KYC approval failed');
    }
  }

  /**
   * Reject KYC
   */
  async rejectKYC(kycId: string, reason: string): Promise<void> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.ADMIN.KYC_REJECT, { id: kycId });
    const response = await apiClient.post(url, { reason });

    if (!response.success) {
      throw new Error(response.message || 'KYC rejection failed');
    }
  }

  /**
   * Get all products (admin)
   */
  async getProducts(params?: {
    page?: number;
    pageSize?: number;
    category?: string;
    inStock?: boolean;
  }): Promise<PaginatedResponse<Product>> {
    const response = await apiClient.get<PaginatedResponse<Product>>(
      API_CONFIG.ENDPOINTS.ADMIN.PRODUCTS,
      { params }
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch products');
  }

  /**
   * Create product
   */
  async createProduct(data: FormData): Promise<Product> {
    const response = await apiClient.uploadFile<Product>(
      API_CONFIG.ENDPOINTS.ADMIN.PRODUCTS,
      data
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Product creation failed');
  }

  /**
   * Update product
   */
  async updateProduct(productId: string, data: FormData): Promise<Product> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.ADMIN.PRODUCT_DETAIL, {
      id: productId,
    });
    const response = await apiClient.uploadFile<Product>(url, data);

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Product update failed');
  }

  /**
   * Delete product
   */
  async deleteProduct(productId: string): Promise<void> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.ADMIN.PRODUCT_DETAIL, {
      id: productId,
    });
    const response = await apiClient.delete(url);

    if (!response.success) {
      throw new Error(response.message || 'Product deletion failed');
    }
  }

  /**
   * Get all orders (admin)
   */
  async getOrders(params?: {
    page?: number;
    pageSize?: number;
    status?: string;
  }): Promise<PaginatedResponse<Order>> {
    const response = await apiClient.get<PaginatedResponse<Order>>(
      API_CONFIG.ENDPOINTS.ADMIN.ORDERS,
      { params }
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch orders');
  }

  /**
   * Get order details (admin)
   */
  async getOrderDetails(orderId: string): Promise<Order> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.ADMIN.ORDER_DETAIL, { id: orderId });
    const response = await apiClient.get<Order>(url);

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch order details');
  }

  /**
   * Update order status
   */
  async updateOrderStatus(orderId: string, status: string): Promise<Order> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.ADMIN.ORDER_DETAIL, { id: orderId });
    const response = await apiClient.patch<Order>(url, { status });

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to update order status');
  }

  /**
   * Get dashboard data
   */
  async getDashboard(): Promise<any> {
    const response = await apiClient.get(API_CONFIG.ENDPOINTS.ADMIN.DASHBOARD);

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch dashboard data');
  }

  /**
   * Get analytics data
   */
  async getAnalytics(params?: {
    startDate?: string;
    endDate?: string;
    metric?: string;
  }): Promise<any> {
    const response = await apiClient.get(API_CONFIG.ENDPOINTS.ADMIN.ANALYTICS, {
      params,
    });

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch analytics');
  }
}

export const adminService = new AdminService();
