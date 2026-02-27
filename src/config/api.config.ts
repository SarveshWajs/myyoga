/**
 * API Configuration
 * 
 * Centralizes API endpoints and configuration for the application.
 * Update BASE_URL with your backend API URL.
 */

export const API_CONFIG = {
  // Update this with your backend API URL
  BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'https://api.youryogaapp.com/v1',
  TIMEOUT: 30000, // 30 seconds
  
  // API Endpoints
  ENDPOINTS: {
    // Authentication
    AUTH: {
      LOGIN: '/auth/login',
      REGISTER: '/auth/register',
      LOGOUT: '/auth/logout',
      REFRESH_TOKEN: '/auth/refresh',
      FORGOT_PASSWORD: '/auth/forgot-password',
      RESET_PASSWORD: '/auth/reset-password',
      VERIFY_EMAIL: '/auth/verify-email',
      GOOGLE_AUTH: '/auth/google',
    },
    
    // User Management
    USER: {
      PROFILE: '/user/profile',
      UPDATE_PROFILE: '/user/profile',
      CHANGE_PASSWORD: '/user/change-password',
      DELETE_ACCOUNT: '/user/delete',
    },
    
    // KYC
    KYC: {
      SUBMIT: '/kyc/submit',
      STATUS: '/kyc/status',
      DOCUMENTS: '/kyc/documents',
      UPDATE: '/kyc/update',
    },
    
    // Yoga Classes
    YOGA: {
      CLASSES: '/yoga/classes',
      CLASS_DETAIL: '/yoga/classes/:id',
      INSTRUCTORS: '/yoga/instructors',
      INSTRUCTOR_DETAIL: '/yoga/instructors/:id',
      ENROLL: '/yoga/enroll',
      MY_CLASSES: '/yoga/my-classes',
      PROGRESS: '/yoga/progress',
      SCHEDULE: '/yoga/schedule',
    },
    
    // E-Commerce
    SHOP: {
      PRODUCTS: '/shop/products',
      PRODUCT_DETAIL: '/shop/products/:id',
      CATEGORIES: '/shop/categories',
      CART: '/shop/cart',
      CART_ITEM: '/shop/cart/:id',
      CHECKOUT: '/shop/checkout',
      ORDERS: '/shop/orders',
      ORDER_DETAIL: '/shop/orders/:id',
    },
    
    // Payment
    PAYMENT: {
      INITIATE: '/payment/initiate',
      VERIFY: '/payment/verify',
      HISTORY: '/payment/history',
      REFUND: '/payment/refund',
    },
    
    // Admin
    ADMIN: {
      USERS: '/admin/users',
      USER_DETAIL: '/admin/users/:id',
      KYC_PENDING: '/admin/kyc/pending',
      KYC_APPROVE: '/admin/kyc/:id/approve',
      KYC_REJECT: '/admin/kyc/:id/reject',
      PRODUCTS: '/admin/products',
      PRODUCT_DETAIL: '/admin/products/:id',
      ORDERS: '/admin/orders',
      ORDER_DETAIL: '/admin/orders/:id',
      DASHBOARD: '/admin/dashboard',
      ANALYTICS: '/admin/analytics',
    },
  },
} as const;

/**
 * Replace route parameters with actual values
 * Example: replaceParams('/users/:id', { id: '123' }) => '/users/123'
 */
export function replaceParams(
  endpoint: string,
  params: Record<string, string | number>
): string {
  let result = endpoint;
  Object.entries(params).forEach(([key, value]) => {
    result = result.replace(`:${key}`, String(value));
  });
  return result;
}
