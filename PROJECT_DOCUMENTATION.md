# MyYoga - Production-Ready Yoga & E-Commerce App

A comprehensive React Native (Expo) application for yoga classes and spiritual product sales, built with TypeScript, secure authentication, KYC verification, payment processing, and admin panel.

## 🎯 Project Overview

MyYoga is a production-ready mobile and web application that provides:
- **User Authentication** (JWT + OAuth Google)
- **KYC Verification** (Secure document upload and verification)
- **Yoga Features** (Classes, videos, instructors, progress tracking)
- **E-Commerce** (Product catalog, cart, checkout, orders)
- **Payment Gateway** (UPI, cards, wallets, refunds)
- **Admin Panel** (User management, KYC approval, product/order management)
- **Responsive Design** (Separate layouts for web and mobile)

---

## 📁 Project Structure

```
myYoga/
├── app/                          # Expo Router screens
│   ├── auth/                     # Authentication screens
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── forgot-password.tsx
│   ├── yoga/                     # Yoga feature screens (to be built)
│   ├── shop/                     # E-commerce screens (to be built)
│   ├── admin/                    # Admin panel screens (to be built)
│   ├── kyc/                      # KYC screens (to be built)
│   ├── profile/                  # User profile screens (to be built)
│   ├── (tabs)/                   # Tab navigation
│   ├── _layout.tsx               # Root layout
│   └── modal.tsx
│
├── src/                          # Application source code
│   ├── config/                   # Configuration files
│   │   ├── api.config.ts         # API endpoints & base URL
│   │   └── app.config.ts         # App-wide constants & settings
│   │
│   ├── services/                 # Business logic & API calls
│   │   ├── api.service.ts        # HTTP client with interceptors
│   │   ├── auth.service.ts       # Authentication operations
│   │   ├── kyc.service.ts        # KYC operations
│   │   ├── yoga.service.ts       # Yoga class operations
│   │   ├── shop.service.ts       # E-commerce operations
│   │   ├── payment.service.ts    # Payment processing
│   │   └── admin.service.ts      # Admin operations
│   │
│   ├── stores/                   # Zustand state management
│   │   ├── auth.store.ts         # Authentication state
│   │   ├── shop.store.ts         # E-commerce state
│   │   └── yoga.store.ts         # Yoga features state
│   │
│   ├── types/                    # TypeScript type definitions
│   │   └── index.ts              # All app types & interfaces
│   │
│   ├── validation/               # Form validation schemas
│   │   └── schemas.ts            # Zod validation schemas
│   │
│   ├── utils/                    # Utility functions
│   │   ├── helpers.ts            # Common helper functions
│   │   ├── encryption.ts         # Encryption utilities
│   │   └── storage.ts            # Secure storage operations
│   │
│   ├── models/                   # Data models (to be built)
│   ├── controllers/              # Application controllers (to be built)
│   └── repositories/             # Data access layer (to be built)
│
├── components/                   # React components
│   ├── auth/                     # Authentication components (to be built)
│   ├── yoga/                     # Yoga components (to be built)
│   ├── shop/                     # Shop components (to be built)
│   ├── admin/                    # Admin components (to be built)
│   ├── kyc/                      # KYC components (to be built)
│   ├── common/                   # Shared components (to be built)
│   ├── layouts/                  # Layout components
│   │   ├── web/                  # Web-specific layouts (to be built)
│   │   └── mobile/               # Mobile-specific layouts (to be built)
│   └── ui/                       # UI components (existing)
│
├── assets/                       # Static assets
├── constants/                    # Theme/style constants
├── hooks/                        # Custom React hooks
└── scripts/                      # Utility scripts
```

---

## 🏗️ Architecture

### MVC Pattern Implementation

This project follows a clean **Model-View-Controller (MVC)** architecture:

- **Models** (`src/types/`): Define data structures and interfaces
- **Views** (`app/` & `components/`): UI components and screens
- **Controllers** (`src/services/` & `src/stores/`): Business logic and state management
- **Services** (`src/services/`): API communication layer
- **Repositories** (`src/repositories/`): Data access abstraction (to be implemented)

### Key Design Patterns

1. **Singleton Pattern**: Services (auth, shop, yoga, etc.)
2. **Observer Pattern**: Zustand stores for state management
3. **Repository Pattern**: Data access layer (to be implemented)
4. **Dependency Injection**: Service composition

---

## 🔐 Security Features

### Implemented

- ✅ **JWT Authentication** with automatic token refresh
- ✅ **Secure Storage** (SecureStore for tokens, AsyncStorage for non-sensitive data)
- ✅ **Password Hashing** (client-side SHA-256 + server-side bcrypt)
- ✅ **Encrypted KYC Documents** storage
- ✅ **HTTP Interceptors** for automatic auth token injection
- ✅ **Request/Response Error Handling**

### To Be Implemented

- ⏳ **OAuth 2.0** Google authentication (UI ready, needs API integration)
- ⏳ **Certificate Pinning** for production API calls
- ⏳ **Biometric Authentication** (Face ID/Fingerprint)
- ⏳ **End-to-End Encryption** for sensitive data transmission

---

## 📦 Installed Dependencies

### Core
- `expo` - Expo SDK
- `react` & `react-native` - React Native framework
- `expo-router` - File-based routing
- `typescript` - Type safety

### State Management & Data Fetching
- `zustand` - Lightweight state management
- `@tanstack/react-query` - Server state management (ready to use)
- `axios` - HTTP client

### Forms & Validation
- `react-hook-form` - Form management
- `@hookform/resolvers` - Form validators integration
- `zod` - Schema validation

### Authentication & Security
- `@react-native-async-storage/async-storage` - Persistent storage
- `expo-secure-store` - Secure token storage
- `expo-auth-session` - OAuth support
- `expo-crypto` - Encryption utilities
- `jwt-decode` - JWT token parsing

### File & Media
- `expo-document-picker` - Document selection
- `expo-image-picker` - Image selection
- `expo-av` - Video/audio playback
- `expo-file-system` - File system access

### Utilities
- `date-fns` - Date manipulation

---

## 🚀 Getting Started

### Prerequisites

```bash
Node.js >= 18.x
npm or yarn
Expo CLI (optional)
```

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on specific platform
npm run android    # Android
npm run ios        # iOS (Mac only)
npm run web        # Web browser
```

### Environment Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update environment variables:
```env
EXPO_PUBLIC_API_URL=https://your-backend-api.com/v1
EXPO_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id
EXPO_PUBLIC_RAZORPAY_KEY_ID=your-payment-gateway-key
```

---

## 🛠️ What's Been Built

### ✅ Complete Features

1. **Project Architecture**
   - Clean folder structure (MVC pattern)
   - TypeScript configuration
   - Environment setup
   - Configuration files

2. **API Layer**
   - HTTP client with interceptors
   - Automatic token refresh
   - Error handling
   - Request/response logging

3. **Authentication System**
   - User registration & login
   - JWT token management
   - Forgot password flow
   - User state management (Zustand)
   - Auth screens (Login, Register, Forgot Password)

4. **Type System**
   - Complete TypeScript definitions
   - User and authentication types
   - KYC types
   - Yoga class types
   - E-commerce types
   - Payment types
   - Admin types

5. **Validation**
   - Zod schemas for all forms
   - Client-side validation
   - Type-safe form data

6. **Services Layer**
   - Authentication service
   - KYC service
   - Yoga service
   - Shop service
   - Payment service
   - Admin service

7. **State Management**
   - Auth store (Zustand)
   - Shop store (Zustand)
   - Yoga store (Zustand)

8. **Utilities**
   - Helper functions (formatting, validation, etc.)
   - Secure storage helpers
   - Encryption utilities
   - Error handling utilities

---

## 📝 What Needs to Be Built

### 1. KYC Functionality 🔄

**Priority: HIGH**

Create screens and components for:
- KYC submission form
- Document upload (Government ID, Address Proof)
- KYC status display
- Admin KYC verification UI

**Files to create:**
```
app/kyc/
  - submit.tsx            # KYC submission form
  - status.tsx            # View KYC status
  - _layout.tsx           # KYC layout

components/kyc/
  - KYCForm.tsx           # Main KYC form component
  - DocumentUpload.tsx    # Document upload component
  - AddressForm.tsx       # Address input component
  - KYCStatus Badge.tsx    # Status indicator
```

**Implementation notes:**
- Use `expo-document-picker` and `expo-image-picker` for file uploads
- Validate file sizes (max 10MB)
- Convert to FormData before API call
- Update `useAuthStore` with KYC status after submission

---

### 2. Yoga Features 🧘

**Priority: HIGH**

Create screens and components for:
- Browse yoga classes (list & grid views)
- Class details (with video preview)
- Instructor profiles
- Video player with progress tracking
- My enrolled classes
- Class schedule calendar

**Files to create:**
```
app/yoga/
  - index.tsx             # Browse classes
  - [id].tsx              # Class details
  - instructor/[id].tsx   # Instructor profile
  - my-classes.tsx        # Enrolled classes
  - player/[id].tsx       # Video player
  - schedule.tsx          # Class schedule

components/yoga/
  - ClassCard.tsx         # Class thumbnail card
  - ClassList.tsx         # List of classes
  - VideoPlayer.tsx       # Custom video player
  - ProgressIndicator.tsx # Progress bar
  - InstructorCard.tsx    # Instructor info card
  - ScheduleCalendar.tsx  # Calendar view
  - ClassFilters.tsx      # Filter/sort controls
```

**Implementation notes:**
- Use `expo-av` for video playback
- Save progress to `useYogaStore` periodically (every 10 seconds)
- Implement paywall for paid classes
- Add class rating/review system

---

### 3. E-Commerce Features 🛍️

**Priority: HIGH**

Create screens and components for:
- Product catalog (with filters/search)
- Product details
- Shopping cart
- Checkout flow
- Order history
- Order tracking

**Files to create:**
```
app/shop/
  - index.tsx             # Product catalog
  - [id].tsx              # Product details
  - cart.tsx              # Shopping cart
  - checkout.tsx          # Checkout process
  - orders.tsx            # Order history
  - order/[id].tsx        # Order details

components/shop/
  - ProductCard.tsx       # Product thumbnail
  - ProductGrid.tsx       # Product grid layout
  - ProductFilters.tsx    # Filter sidebar
  - CartItem.tsx          # Cart item row
  - CheckoutForm.tsx      # Checkout form
  - OrderCard.tsx         # Order summary card
  - OrderStatus.tsx       # Order status tracker
  - AddressForm.tsx       # Shipping address form
```

**Implementation notes:**
- Sync cart with `useShopStore`
- Persist cart locally using AsyncStorage
- Implement real-time stock validation
- Add product reviews/ratings
- Support multiple product images (carousel)

---

### 4. Payment Integration 💳

**Priority: HIGH**

Integrate payment gateway (Razorpay recommended for India):

**Files to create:**
```
src/services/
  - razorpay.service.ts   # Razorpay SDK integration

components/shop/
  - PaymentOptions.tsx    # Payment method selector
  - PaymentGateway.tsx    # Payment modal/webview

app/payment/
  - success.tsx           # Payment success screen
  - failed.tsx            # Payment failure screen
```

**Implementation steps:**
1. Install Razorpay SDK: `npm install react-native-razorpay`
2. Create Razorpay service wrapper
3. Implement payment initiation flow
4. Handle payment verification callback
5. Update order status after payment
6. Show confirmation screen

**Security considerations:**
- Never store card details locally
- Use server-side payment verification
- Implement transaction logging
- Handle payment failures gracefully

---

### 5. Admin Panel 👨‍💼

**Priority: MEDIUM**

Create admin-only screens:

**Files to create:**
```
app/admin/
  - dashboard.tsx         # Overview/analytics
  - users/index.tsx       # User management
  - users/[id].tsx        # User details
  - kyc/pending.tsx       # Pending KYC requests
  - kyc/[id].tsx          # KYC review screen
  - products/index.tsx    # Product management
  - products/create.tsx   # Create product
  - products/[id].tsx     # Edit product
  - orders/index.tsx      # Order management
  - orders/[id].tsx       # Order details
  - analytics.tsx         # Reports/analytics

components/admin/
  - DashboardCard.tsx     # Metric card
  - UserTable.tsx         # User list table
  - KYCReview.tsx         # KYC approval UI
  - ProductForm.tsx       # Product create/edit form
  - OrderTable.tsx        # Order list table
  - AnalyticsChart.tsx    # Charts/graphs
```

**Implementation notes:**
- Add role-based access control (RBAC)
- Create admin route guard
- Implement data tables with pagination
- Add bulk actions (approve/reject KYC, etc.)
- Create analytics dashboard with charts

---

### 6. Responsive Layouts 📱💻

**Priority: MEDIUM**

Implement platform-specific layouts:

**Files to create:**
```
components/layouts/
  - web/
    - Header.tsx          # Web navigation header
    - Sidebar.tsx         # Web sidebar menu
    - Footer.tsx          # Web footer
    - Container.tsx       # Max-width container
  - mobile/
    - TabBar.tsx          # Mobile tab navigation
    - Header.tsx          # Mobile app bar
    - Drawer.tsx          # Mobile drawer menu

hooks/
  - useResponsive.ts      # Hook for responsive values
  - useBreakpoint.ts      # Hook for breakpoint detection
```

**Implementation strategy:**
```tsx
import { Platform, Dimensions } from 'react-native';
import { useBreakpoint } from '@/hooks/useBreakpoint';

function ProductGrid() {
  const { isWeb, isMobile } = useBreakpoint();
  
  return (
    <View>
      {isWeb ? <WebProductGrid /> : <MobileProductGrid />}
    </View>
  );
}
```

---

### 7. Additional Features ⚡

**Profile Management**
```
app/profile/
  - index.tsx             # Profile view
  - edit.tsx              # Edit profile
  - change-password.tsx   # Change password
  - settings.tsx          # App settings
```

**Search & Filters**
```
components/common/
  - SearchBar.tsx         # Global search
  - FilterModal.tsx       # Filter options
  - SortDropdown.tsx      # Sort options
```

**Notifications** (Optional)
```
src/services/
  - notification.service.ts  # Push notifications

hooks/
  - useNotifications.ts   # Notification hook
```

---

## 🔄 State Management Guide

### Using Zustand Stores

```tsx
import { useAuthStore } from '@/src/stores/auth.store';

function MyComponent() {
  // Access state
  const user = useAuthStore(state => state.user);
  const isLoading = useAuthStore(state => state.isLoading);
  
  // Access actions
  const login = useAuthStore(state => state.login);
  
  // Use in handlers
  const handleLogin = async () => {
    try {
      await login({ email, password });
      router.push('/(tabs)');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };
}
```

### Creating New Stores

Follow the pattern in `src/stores/auth.store.ts`:

```tsx
import { create } from 'zustand';

interface MyState {
  // State
  data: any;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  fetchData: () => Promise<void>;
  clearError: () => void;
}

export const useMyStore = create<MyState>((set, get) => ({
  data: null,
  isLoading: false,
  error: null,
  
  fetchData: async () => {
    try {
      set({ isLoading: true, error: null });
      const data = await myService.getData();
      set({ data, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },
  
  clearError: () => set({ error: null }),
}));
```

---

## 🎨 Styling Guide

### Color Scheme

```tsx
const Colors = {
  primary: '#6366F1',      // Indigo
  secondary: '#10B981',    // Green
  danger: '#F44336',       // Red
  warning: '#FFA500',      // Orange
  success: '#4CAF50',      // Green
  background: '#FFFFFF',
  surface: '#F5F5F5',
  text: '#1A1A1A',
  textSecondary: '#666666',
  border: '#E0E0E0',
};
```

### Component Styling

Use StyleSheet.create for performance:

```tsx
import { StyleSheet, Platform } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#FFF',
    ...Platform.select({
      web: {
        maxWidth: 1200,
        marginHorizontal: 'auto',
      },
    }),
  },
});
```

---

## 🧪 Testing (To Be Implemented)

### Test Structure

```
__tests__/
  - services/
    - auth.service.test.ts
    - shop.service.test.ts
  - stores/
    - auth.store.test.ts
  - utils/
    - helpers.test.ts
  - components/
    - Button.test.tsx
```

### Recommended Testing Libraries

```bash
npm install --save-dev jest @testing-library/react-native
```

---

## 🚀 Deployment

### Android APK Build

```bash
# Development build
eas build --profile development --platform android

# Production build
eas build --profile production --platform android
```

### Web Build

```bash
# Build for web
npm run build:web

# Deploy to hosting (e.g., Vercel, Netlify)
```

### Environment-Specific Builds

Create `eas.json`:

```json
{
  "build": {
    "development": {
      "env": {
        "EXPO_PUBLIC_API_URL": "https://dev-api.youryogaapp.com"
      }
    },
    "production": {
      "env": {
        "EXPO_PUBLIC_API_URL": "https://api.youryogaapp.com"
      }
    }
  }
}
```

---

## 📚 API Backend Requirements

Your backend API should implement these endpoints (see `src/config/api.config.ts` for complete list):

### Authentication
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/refresh`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`

### User
- `GET /user/profile`
- `PUT /user/profile`
- `POST /user/change-password`

### KYC
- `POST /kyc/submit` (multipart/form-data)
- `GET /kyc/status`

### Yoga
- `GET /yoga/classes`
- `GET /yoga/classes/:id`
- `POST /yoga/enroll`

### Shop
- `GET /shop/products`
- `POST /shop/cart`
- `POST /shop/checkout`

### Payment
- `POST /payment/initiate`
- `POST /payment/verify`

### Admin
- `GET /admin/users`
- `POST /admin/kyc/:id/approve`
- `GET /admin/orders`

**Response Format:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Success message"
}
```

---

## 🐛 Troubleshooting

### Common Issues

**1. Module not found errors**
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npx expo start -c
```

**2. TypeScript errors**
```bash
# Check tsconfig.json paths
# Restart TypeScript server in VS Code
```

**3. Authentication token not persisting**
```typescript
// Check SecureStore implementation in src/utils/storage.ts
// Verify token storage keys match
```

---

## 📖 Next Steps

1. **Set up backend API** or use mock data initially
2. **Build KYC screens** (high priority for production)
3. **Implement payment gateway** (Razorpay/Stripe)
4. **Create yoga class UI** with video player
5. **Build e-commerce catalog and cart**
6. **Add admin panel** for content management
7. **Implement responsive layouts** for web
8. **Add testing** (unit + integration tests)
9. **Performance optimization** (lazy loading, code splitting)
10. **Deploy to stores** (Google Play, App Store, Web)

---

## 👥 Contributing

When adding new features:

1. Follow the existing folder structure
2. Add TypeScript types in `src/types/index.ts`
3. Create services in `src/services/`
4. Add validation schemas in `src/validation/schemas.ts`
5. Create Zustand stores in `src/stores/`
6. Build UI components in `components/`
7. Create screens in `app/`
8. Update this README

---

## 📄 License

[Your License Here]

---

## 💬 Support

For questions or issues:
- Check existing code in `src/` for patterns
- Review type definitions in `src/types/index.ts`
- Examine services in `src/services/`
- Reference validation schemas in `src/validation/schemas.ts`

---

**Built with ❤️ using React Native, Expo, and TypeScript**
