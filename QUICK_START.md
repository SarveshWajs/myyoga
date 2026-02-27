# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies

```bash
cd /home/sarvesh/myYoga
npm install
```

### Step 2: Set Up Environment

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your API URL
# nano .env or vim .env or code .env
```

Update `.env`:
```env
EXPO_PUBLIC_API_URL=https://your-backend-api.com/v1
```

### Step 3: Start Development Server

```bash
npm start
```

Choose your platform:
- Press `a` for Android
- Press `i` for iOS (Mac only)
- Press `w` for Web

### Step 4: Test the App

The app will open to the login screen. You can:

1. **Test Authentication Screens**:
   - Navigate between Login, Register, and Forgot Password
   - Fill out forms (validation works!)
   - Note: API calls will fail without a backend

2. **Next Steps**:
   - Set up your backend API OR
   - Use mock data for development OR
   - Continue building UI components

---

## 📱 What You Can Do Now

### ✅ Working Features

1. **Navigation**:
   - File-based routing (Expo Router)
   - Protected routes (auth required)
   - Automatic redirects

2. **Authentication UI**:
   - Login screen
   - Register screen
   - Forgot password screen
   - Form validation (Zod)

3. **State Management**:
   - Auth store (Zustand)
   - Shop store (Zustand)
   - Yoga store (Zustand)

4. **Services**:
   - API client
   - Auth service
   - KYC service
   - Yoga service
   - Shop service
   - Payment service
   - Admin service

5. **Utilities**:
   - Secure storage
   - Helpers
   - Encryption
   - Validation

### ⚠️ Needs Backend API

These features require a backend:
- User registration/login
- KYC submission
- Yoga classes
- Products/shopping
- Payments
- Admin panel

---

## 🛠️ Development Workflow

### Create a New Screen

1. **Create the screen file**:
```bash
# Example: Create yoga class list screen
touch app/yoga/index.tsx
```

2. **Add screen code**:
```tsx
import { View, Text, FlatList } from 'react-native';
import { useYogaStore } from '@/src/stores/yoga.store';
import { Card, Loading } from '@/components/common';

export default function YogaClassesScreen() {
  const { classes, isLoading, fetchClasses } = useYogaStore();
  
  useEffect(() => {
    fetchClasses();
  }, []);
  
  if (isLoading) return <Loading />;
  
  return (
    <FlatList
      data={classes}
      renderItem={({ item }) => (
        <Card>
          <Text>{item.title}</Text>
        </Card>
      )}
    />
  );
}
```

3. **Add to navigation** (already configured in root layout)

---

### Create a New Component

1. **Create component file**:
```bash
touch components/yoga/ClassCard.tsx
```

2. **Add component code**:
```tsx
import { View, Text, Image, StyleSheet } from 'react-native';
import { Card } from '@/components/common';
import { YogaClass } from '@/src/types';

interface ClassCardProps {
  yogaClass: YogaClass;
  onPress: () => void;
}

export function ClassCard({ yogaClass, onPress }: ClassCardProps) {
  return (
    <Card>
      <Image source={{ uri: yogaClass.thumbnail }} style={styles.image} />
      <Text style={styles.title}>{yogaClass.title}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 200 },
  title: { fontSize: 18, fontWeight: 'bold' },
});
```

---

### Add a New API Endpoint

1. **Add endpoint to config**:
```tsx
// src/config/api.config.ts
YOGA: {
  // ... existing endpoints
  FAVORITE: '/yoga/favorites',  // Add new endpoint
}
```

2. **Add service method**:
```tsx
// src/services/yoga.service.ts
async favoriteClass(classId: string): Promise<void> {
  await apiClient.post(API_CONFIG.ENDPOINTS.YOGA.FAVORITE, { classId });
}
```

3. **Add to store**:
```tsx
// src/stores/yoga.store.ts
favoriteClass: async (classId: string) => {
  await yogaService.favoriteClass(classId);
  // Update state...
}
```

4. **Use in component**:
```tsx
const { favoriteClass } = useYogaStore();

<Button onPress={() => favoriteClass(class.id)} title="Favorite" />
```

---

## 🧪 Testing Without Backend

### Option 1: Mock Data

Create mock data files:

```tsx
// src/mocks/classes.ts
export const mockClasses = [
  {
    id: '1',
    title: 'Morning Yoga',
    instructor: { name: 'Jane Doe' },
    duration: 30,
    level: 'beginner',
    // ... more fields
  },
];
```

Use in stores:

```tsx
// src/stores/yoga.store.ts
fetchClasses: async () => {
  // Comment out API call temporarily
  // const response = await yogaService.getClasses();
  
  // Use mock data instead
  set({ classes: mockClasses });
}
```

### Option 2: JSON Server

Install json-server for quick mock API:

```bash
npm install -g json-server

# Create db.json with mock data
json-server --watch db.json --port 3001
```

Update `.env`:
```env
EXPO_PUBLIC_API_URL=http://localhost:3001
```

---

## 📂 Important Files

### Configuration
- `src/config/api.config.ts` - API endpoints
- `src/config/app.config.ts` - App settings
- `.env` - Environment variables

### Types
- `src/types/index.ts` - All TypeScript types

### Services (Business Logic)
- `src/services/auth.service.ts` - Authentication
- `src/services/yoga.service.ts` - Yoga features
- `src/services/shop.service.ts` - E-commerce
- `src/services/payment.service.ts` - Payments
- `src/services/admin.service.ts` - Admin

### Stores (State)
- `src/stores/auth.store.ts` - Auth state
- `src/stores/yoga.store.ts` - Yoga state
- `src/stores/shop.store.ts` - Shop state

### Validation
- `src/validation/schemas.ts` - Form validation

### Navigation
- `app/_layout.tsx` - Root layout
- `app/auth/_layout.tsx` - Auth layout
- `app/(tabs)/_layout.tsx` - Tab navigation

---

## 🎯 Next Steps

### Priority 1: Build Core Screens

1. **Yoga Classes** (2-3 days)
   - List view
   - Detail view
   - Video player

2. **E-Commerce** (3-4 days)
   - Product catalog
   - Cart
   - Checkout

3. **KYC** (1-2 days)
   - Submission form
   - Status view

### Priority 2: Payment Integration (2-3 days)

1. Install Razorpay SDK
2. Integrate payment flow
3. Handle success/failure

### Priority 3: Admin Panel (3-4 days)

1. Dashboard
2. User management
3. KYC approval
4. Product management

---

## 💡 Tips

### Development
- Use React DevTools for debugging
- Install Expo Go app on phone for testing
- Use hot reload (`r` in terminal to reload)
- Check console for errors

### Code Quality
- Follow existing patterns
- Add TypeScript types
- Use Zod for validation
- Extract reusable components

### Performance
- Use `React.memo()` for expensive components
- Implement virtualized lists (FlatList)
- Optimize images (use `expo-image`)
- Lazy load heavy components

---

## 🐛 Troubleshooting

### "Module not found"
```bash
npm install
npx expo start -c
```

### TypeScript errors
- Check imports (use `@/` prefix)
- Verify types in `src/types/index.ts`
- Restart TS server in VS Code

### API errors
- Check `.env` file
- Verify API_URL is correct
- Use mock data initially

### Build errors
```bash
rm -rf node_modules
npm install
```

---

## 📚 Resources

- **Expo Docs**: https://docs.expo.dev
- **React Native**: https://reactnative.dev
- **Zustand**: https://github.com/pmndrs/zustand
- **Zod**: https://zod.dev
- **React Hook Form**: https://react-hook-form.com

---

## ✅ Checklist

- [ ] Dependencies installed
- [ ] Environment configured
- [ ] Development server running
- [ ] Tested authentication screens
- [ ] Reviewed project structure
- [ ] Read documentation
- [ ] Ready to build features!

---

**Happy Coding! 🚀**
