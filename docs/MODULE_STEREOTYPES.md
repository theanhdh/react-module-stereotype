# Module Stereotype Diagram

## Overview

This document defines the **Module Stereotype Diagram** for enterprise React applications. All application developers **MUST** strictly follow these stereotypes when implementing features.

## Architecture Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                          │
│  Pages | Layouts | Routes                                     │
├─────────────────────────────────────────────────────────────┤
│                    PRESENTATION LAYER                         │
│  Features | Components | Widgets                              │
├─────────────────────────────────────────────────────────────┤
│                    BUSINESS LOGIC LAYER                       │
│  Services | Stores | Hooks                                    │
├─────────────────────────────────────────────────────────────┤
│                    DATA LAYER                                 │
│  API | Models | Adapters                                      │
└─────────────────────────────────────────────────────────────┘
```

## Module Stereotype Definitions

### 1. Pages (Stereotype: `Page`)

**Purpose**: Top-level route components that compose features and layouts.

**Location**: `src/pages/{feature-name}/`

**Naming Convention**: `{FeatureName}Page.tsx`

**Rules**:
- ✅ One page per route
- ✅ Composes Features and Layouts
- ✅ Handles route-level data fetching
- ✅ NO direct business logic
- ✅ MUST export default component

**Example**:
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

---

### 2. Layouts (Stereotype: `Layout`)

**Purpose**: Structural wrappers for page organization (headers, sidebars, navigation).

**Location**: `src/layouts/`

**Naming Convention**: `{LayoutName}Layout.tsx`

**Rules**:
- ✅ Reusable across multiple pages
- ✅ Handles common UI structure
- ✅ MUST accept `children` prop
- ✅ NO business logic
- ✅ MUST export default component

**Example**:
```typescript
// src/layouts/DashboardLayout.tsx
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dashboard-layout">
      <Header />
      <div className="layout-content">
        <Sidebar />
        <main>{children}</main>
      </div>
    </div>
  );
}
```

---

### 3. Features (Stereotype: `Feature`)

**Purpose**: Self-contained business feature modules.

**Location**: `src/features/{feature-name}/`

**Naming Convention**: `{FeatureName}Feature.tsx`

**Rules**:
- ✅ Contains related components, hooks, services
- ✅ Can be lazy-loaded
- ✅ Encapsulates feature-specific logic
- ✅ MAY have internal state
- ✅ MUST export default component

**Example**:
```typescript
// src/features/dashboard/DashboardFeature.tsx
import { useDashboardData } from './hooks/useDashboardData';
import { DashboardWidget } from './components/DashboardWidget';

export default function DashboardFeature() {
  const { data, loading } = useDashboardData();

  if (loading) return <div>Loading...</div>;

  return (
    <div className="dashboard-feature">
      <DashboardWidget data={data} />
    </div>
  );
}
```

---

### 4. Components (Stereotype: `Component`)

**Purpose**: Reusable presentational/container components.

**Location**: `src/components/{component-name}/`

**Naming Convention**: `{ComponentName}.tsx`

**Rules**:
- ✅ Reusable across features
- ✅ Props-based interface
- ✅ NO business logic
- ✅ MAY have internal UI state
- ✅ MUST export default component

**Example**:
```typescript
// src/components/Button/Button.tsx
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export default function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}
```

---

### 5. Widgets (Stereotype: `Widget`)

**Purpose**: Complex UI blocks with internal state.

**Location**: `src/widgets/{widget-name}/`

**Naming Convention**: `{WidgetName}Widget.tsx`

**Rules**:
- ✅ More complex than components
- ✅ MAY have internal state management
- ✅ Business-aware but reusable
- ✅ Self-contained functionality
- ✅ MUST export default component

**Example**:
```typescript
// src/widgets/DataTable/DataTableWidget.tsx
import { useState } from 'react';
import { useApi } from '@your-org/react-framework';

export default function DataTableWidget({ endpoint }: { endpoint: string }) {
  const api = useApi();
  const [data, setData] = useState([]);
  const [sortBy, setSortBy] = useState('');

  // Widget handles its own data fetching and state
  // ...

  return <table>{/* ... */}</table>;
}
```

---

### 6. Services (Stereotype: `Service`)

**Purpose**: Business logic and operations.

**Location**: `src/services/{service-name}/`

**Naming Convention**: `{ServiceName}Service.ts`

**Rules**:
- ✅ Pure functions/classes
- ✅ NO React dependencies
- ✅ Handles data transformation
- ✅ Framework-agnostic
- ✅ MUST export named exports

**Example**:
```typescript
// src/services/user/UserService.ts
import { UserModel } from '@/models/User';

export class UserService {
  static validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  static formatUserName(user: UserModel): string {
    return `${user.firstName} ${user.lastName}`;
  }

  static calculateAge(birthDate: Date): number {
    // Business logic
  }
}
```

---

### 7. Stores (Stereotype: `Store`)

**Purpose**: Global/feature state management.

**Location**: `src/stores/{store-name}/`

**Naming Convention**: `{StoreName}Store.ts`

**Rules**:
- ✅ Framework-managed (Zustand)
- ✅ Exposes hooks for consumption
- ✅ Immutable updates
- ✅ MUST have `initialState` and `actions`
- ✅ MAY have `persist` and `devtools` flags

**Example**:
```typescript
// src/stores/user/UserStore.ts
export const UserStore = {
  initialState: {
    user: null,
    isLoading: false,
  },
  actions: {
    setUser: (set: any, get: any, user: any) => {
      set({ user });
    },
    setLoading: (set: any, get: any, isLoading: boolean) => {
      set({ isLoading });
    },
  },
  persist: true,
  devtools: true,
};
```

---

### 8. Hooks (Stereotype: `Hook`)

**Purpose**: Reusable React logic.

**Location**: `src/hooks/{hook-name}/`

**Naming Convention**: `use{HookName}.ts`

**Rules**:
- ✅ Custom React hooks
- ✅ MUST start with `use`
- ✅ Composable and testable
- ✅ Framework-agnostic
- ✅ MUST export named export

**Example**:
```typescript
// src/hooks/useDebounce/useDebounce.ts
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
```

---

### 9. API (Stereotype: `API`)

**Purpose**: External API communication.

**Location**: `src/api/{endpoint-group}/`

**Naming Convention**: `{EndpointGroup}Api.ts`

**Rules**:
- ✅ Framework-managed (axios wrapper)
- ✅ Handles auth, interceptors, errors
- ✅ Returns typed responses
- ✅ MUST use framework's API client
- ✅ MUST export named exports

**Example**:
```typescript
// src/api/user/UserApi.ts
import { useApi } from '@your-org/react-framework';
import { UserModel } from '@/models/User';

export const UserApi = {
  getUser: async (id: string): Promise<UserModel> => {
    const api = useApi(); // Framework provides this
    return api.get(`/users/${id}`);
  },

  createUser: async (user: Partial<UserModel>): Promise<UserModel> => {
    const api = useApi();
    return api.post('/users', user);
  },
};
```

---

### 10. Models (Stereotype: `Model`)

**Purpose**: Type definitions and data schemas.

**Location**: `src/models/{model-name}/`

**Naming Convention**: `{ModelName}.ts`

**Rules**:
- ✅ TypeScript interfaces/types
- ✅ Validation schemas (Zod/Yup)
- ✅ Framework-agnostic
- ✅ MUST export named exports

**Example**:
```typescript
// src/models/User.ts
import { z } from 'zod';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
}

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  createdAt: z.date(),
});
```

---

### 11. Adapters (Stereotype: `Adapter`)

**Purpose**: External system integration.

**Location**: `src/adapters/{adapter-name}/`

**Naming Convention**: `{AdapterName}Adapter.ts`

**Rules**:
- ✅ Wraps third-party libraries
- ✅ Provides consistent interface
- ✅ Handles versioning
- ✅ Framework-agnostic
- ✅ MUST export named exports

**Example**:
```typescript
// src/adapters/analytics/AnalyticsAdapter.ts
import * as GoogleAnalytics from 'google-analytics';

export class AnalyticsAdapter {
  private ga: typeof GoogleAnalytics;

  constructor() {
    this.ga = GoogleAnalytics;
  }

  trackEvent(event: string, params?: Record<string, any>): void {
    this.ga.event(event, params);
  }
}
```

---

## Module Dependency Rules

### Allowed Dependencies

- **Pages** → Layouts, Features
- **Layouts** → Components
- **Features** → Components, Widgets, Hooks, Services, Stores, API
- **Components** → Components, Hooks
- **Widgets** → Components, Hooks, Services, API
- **Services** → Models, Adapters
- **Stores** → Models
- **Hooks** → Services, Stores, API
- **API** → Models
- **Models** → (no dependencies)
- **Adapters** → (no dependencies)

### Forbidden Dependencies

- ❌ Pages → Services, Stores, API (use Features instead)
- ❌ Components → Services, Stores, API (use Hooks instead)
- ❌ Services → React, Components, Pages, Features
- ❌ Models → Any other modules

## File Structure Example

```
src/
├── pages/
│   ├── dashboard/
│   │   └── DashboardPage.tsx
│   └── users/
│       └── UsersPage.tsx
├── layouts/
│   ├── DashboardLayout.tsx
│   └── AuthLayout.tsx
├── features/
│   ├── dashboard/
│   │   ├── DashboardFeature.tsx
│   │   ├── components/
│   │   ├── hooks/
│   │   └── services/
│   └── users/
│       └── UsersFeature.tsx
├── components/
│   ├── Button/
│   │   └── Button.tsx
│   └── Input/
│       └── Input.tsx
├── widgets/
│   └── DataTable/
│       └── DataTableWidget.tsx
├── services/
│   └── user/
│       └── UserService.ts
├── stores/
│   └── user/
│       └── UserStore.ts
├── hooks/
│   └── useDebounce/
│       └── useDebounce.ts
├── api/
│   └── user/
│       └── UserApi.ts
├── models/
│   └── User.ts
└── adapters/
    └── analytics/
        └── AnalyticsAdapter.ts
```

## Enforcement

These stereotypes are enforced through:
1. **ESLint Rules** - Automatic validation
2. **TypeScript Types** - Compile-time checks
3. **Code Review** - Manual validation
4. **Documentation** - This document

## Violations

Violations of these stereotypes will result in:
1. Build failures (ESLint errors)
2. Code review rejection
3. Required refactoring

---

**Remember**: The framework handles all wiring. You only need to create modules following these stereotypes!

