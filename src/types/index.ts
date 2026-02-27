/**
 * Core Type Definitions
 * 
 * Defines all TypeScript types and interfaces used throughout the application.
 */

// ==================== User & Authentication ====================

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: 'user' | 'admin' | 'instructor';
  kycStatus: 'pending' | 'approved' | 'rejected' | 'under_review';
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

// ==================== KYC ====================

export interface KYCData {
  id: string;
  userId: string;
  fullName: string;
  dateOfBirth: string;
  governmentIdType: 'aadhaar' | 'passport' | 'drivers_license' | 'voter_id';
  governmentIdNumber: string;
  governmentIdImage: string; // URL or base64
  address: Address;
  status: 'pending' | 'approved' | 'rejected' | 'under_review';
  rejectionReason?: string;
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
}

// ==================== Yoga Classes ====================

export interface YogaClass {
  id: string;
  title: string;
  description: string;
  instructorId: string;
  instructor?: Instructor;
  duration: number; // in minutes
  level: 'beginner' | 'intermediate' | 'advanced';
  type: 'free' | 'paid';
  price?: number;
  thumbnail: string;
  videoUrl?: string;
  tags: string[];
  rating: number;
  totalEnrollments: number;
  schedule?: ClassSchedule[];
  createdAt: string;
  updatedAt: string;
}

export interface ClassSchedule {
  id: string;
  classId: string;
  startTime: string;
  endTime: string;
  isRecurring: boolean;
  recurringPattern?: 'daily' | 'weekly' | 'monthly';
  maxParticipants?: number;
  enrolledCount: number;
}

export interface Instructor {
  id: string;
  userId: string;
  bio: string;
  specialization: string[];
  experienceYears: number;
  certifications: string[];
  avatar: string;
  rating: number;
  totalClasses: number;
  createdAt: string;
}

export interface UserProgress {
  id: string;
  userId: string;
  classId: string;
  completionPercentage: number;
  lastWatchedPosition: number; // in seconds
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// ==================== E-Commerce ====================

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  price: number;
  discountPrice?: number;
  images: string[];
  inStock: boolean;
  stockQuantity: number;
  rating: number;
  totalReviews: number;
  tags: string[];
  specifications?: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  description?: string;
  image?: string;
  parentId?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  product?: Product;
  quantity: number;
  price: number;
}

export interface Cart {
  items: CartItem[];
  totalAmount: number;
  totalItems: number;
}

export interface Order {
  id: string;
  userId: string;
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shippingCost: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: string;
  shippingAddress: Address;
  billingAddress?: Address;
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  product?: Product;
  quantity: number;
  price: number;
  totalPrice: number;
}

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'processing' 
  | 'shipped' 
  | 'delivered' 
  | 'cancelled' 
  | 'refunded';

export type PaymentStatus = 
  | 'pending' 
  | 'processing' 
  | 'completed' 
  | 'failed' 
  | 'refunded';

// ==================== Payment ====================

export interface Payment {
  id: string;
  userId: string;
  orderId?: string;
  classId?: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  paymentGatewayResponse?: any;
  createdAt: string;
  updatedAt: string;
}

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'wallet';

export interface PaymentInitiateRequest {
  amount: number;
  orderId?: string;
  classId?: string;
  paymentMethod: PaymentMethod;
}

export interface PaymentVerifyRequest {
  paymentId: string;
  transactionId: string;
  signature?: string;
}

// ==================== API Response ====================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: ApiError;
}

export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalPages: number;
    totalItems: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// ==================== Common ====================

export interface SelectOption {
  label: string;
  value: string;
}

export interface FileUpload {
  uri: string;
  name: string;
  type: string;
  size?: number;
}
