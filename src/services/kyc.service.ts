/**
 * KYC Service
 * 
 * Handles KYC (Know Your Customer) related API calls.
 */

import { API_CONFIG } from '../config/api.config';
import { KYCData } from '../types';
import { apiClient } from './api.service';

export class KYCService {
  /**
   * Submit KYC data
   */
  async submitKYC(data: FormData): Promise<KYCData> {
    const response = await apiClient.uploadFile<KYCData>(
      API_CONFIG.ENDPOINTS.KYC.SUBMIT,
      data
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'KYC submission failed');
  }

  /**
   * Get KYC status
   */
  async getKYCStatus(): Promise<KYCData> {
    const response = await apiClient.get<KYCData>(API_CONFIG.ENDPOINTS.KYC.STATUS);

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch KYC status');
  }

  /**
   * Update KYC data
   */
  async updateKYC(data: FormData): Promise<KYCData> {
    const response = await apiClient.uploadFile<KYCData>(
      API_CONFIG.ENDPOINTS.KYC.UPDATE,
      data
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'KYC update failed');
  }

  /**
   * Get KYC documents
   */
  async getKYCDocuments(): Promise<string[]> {
    const response = await apiClient.get<string[]>(API_CONFIG.ENDPOINTS.KYC.DOCUMENTS);

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch documents');
  }
}

export const kycService = new KYCService();
