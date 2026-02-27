/**
 * Payment Service
 * 
 * Handles payment processing and transactions.
 */

import { API_CONFIG } from '../config/api.config';
import { Payment, PaymentInitiateRequest, PaymentVerifyRequest } from '../types';
import { apiClient } from './api.service';

export class PaymentService {
  /**
   * Initiate payment
   */
  async initiatePayment(request: PaymentInitiateRequest): Promise<any> {
    const response = await apiClient.post(
      API_CONFIG.ENDPOINTS.PAYMENT.INITIATE,
      request
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Payment initiation failed');
  }

  /**
   * Verify payment
   */
  async verifyPayment(request: PaymentVerifyRequest): Promise<Payment> {
    const response = await apiClient.post<Payment>(
      API_CONFIG.ENDPOINTS.PAYMENT.VERIFY,
      request
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Payment verification failed');
  }

  /**
   * Get payment history
   */
  async getPaymentHistory(params?: {
    page?: number;
    pageSize?: number;
    status?: string;
  }): Promise<Payment[]> {
    const response = await apiClient.get<Payment[]>(
      API_CONFIG.ENDPOINTS.PAYMENT.HISTORY,
      { params }
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch payment history');
  }

  /**
   * Request refund
   */
  async requestRefund(paymentId: string, reason?: string): Promise<void> {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.PAYMENT.REFUND, {
      paymentId,
      reason,
    });

    if (!response.success) {
      throw new Error(response.message || 'Refund request failed');
    }
  }
}

export const paymentService = new PaymentService();
