# React App Template

Example React application demonstrating the use of `@your-org/react-framework`.

## Structure

This template demonstrates all 11 module stereotypes:

```
src/
├── pages/          # Page modules (route components)
├── layouts/        # Layout modules (structural wrappers)
├── features/       # Feature modules (business features)
├── components/     # Component modules (reusable UI)
├── widgets/        # Widget modules (complex UI blocks)
├── services/       # Service modules (business logic)
├── stores/         # Store modules (state management)
├── hooks/          # Hook modules (reusable React logic)
├── api/            # API modules (API communication)
├── models/         # Model modules (data structures)
└── adapters/       # Adapter modules (external integrations)
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Examples

### Page Module

```typescript
// src/pages/dashboard/DashboardPage.tsx
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { DashboardFeature } from '@/features/dashboard/DashboardFeature';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardFeature />
    </DashboardLayout>
  );
}
```

### Store Module

```typescript
// src/stores/user/UserStore.ts
export const UserStore = {
  initialState: {
    user: null,
    isLoading: false,
  },
  actions: {
    setUser: (set, get, user) => {
      set({ user });
    },
  },
  persist: true,
};
```

### Service Module

```typescript
// src/services/user/UserService.ts
export class UserService {
  static validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}
```

## Framework Integration

The app uses the framework in `src/main.tsx`:

```typescript
import { createApp } from '@your-org/react-framework';

const app = createApp({
  pages: () => import('./pages'),
  stores: () => import('./stores'),
  api: {
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  },
});

app.mount('#root');
```

The framework automatically:
- Discovers routes from pages
- Registers stores
- Configures API client
- Sets up authentication
- Applies theme
- Configures i18n

## Learn More

- [Module Stereotypes](../docs/MODULE_STEREOTYPES.md)
- [Framework Documentation](../framework/README.md)

