# Architecture Overview

## Framework Philosophy

**"Developers focus on business logic. The framework handles everything else."**

This framework eliminates boilerplate and enforces architectural patterns through strict module stereotypes.

## Core Principles

1. **Convention over Configuration** - Follow naming and structure conventions, framework handles wiring
2. **Strict Stereotypes** - 11 module types with clear responsibilities
3. **Auto-Wiring** - Routes, stores, API clients are automatically discovered and configured
4. **Type Safety** - Full TypeScript support with compile-time validation
5. **Separation of Concerns** - Clear boundaries between layers

## Framework Architecture

### Core Modules

```
framework/
├── core/
│   ├── app.tsx          # Application initialization
│   ├── routing.tsx      # Route configuration
│   ├── state.ts         # State management (Zustand)
│   ├── api.ts           # API client (Axios)
│   ├── auth.tsx         # Authentication
│   ├── theme.tsx        # Theming
│   └── i18n.tsx         # Internationalization
├── hooks/               # Framework hooks
├── utils/               # Utilities
└── types/               # Type definitions
```

### Auto-Wiring Process

1. **Module Discovery**: Framework scans for modules in standard locations
2. **Route Generation**: Pages are automatically converted to routes
3. **Store Registration**: Stores are registered with Zustand
4. **API Configuration**: API client is configured with interceptors
5. **Provider Setup**: All providers are wired automatically

## Application Architecture

### Layer Structure

```
┌─────────────────────────────────────────┐
│         APPLICATION LAYER                │
│  Pages → Layouts → Routes                │
├─────────────────────────────────────────┤
│         PRESENTATION LAYER               │
│  Features → Components → Widgets         │
├─────────────────────────────────────────┤
│         BUSINESS LOGIC LAYER            │
│  Services → Stores → Hooks               │
├─────────────────────────────────────────┤
│         DATA LAYER                       │
│  API → Models → Adapters                 │
└─────────────────────────────────────────┘
```

### Dependency Flow

```
Pages
  ↓
Layouts
  ↓
Features
  ↓
Components/Widgets
  ↓
Hooks
  ↓
Services/Stores/API
  ↓
Models
```

### Forbidden Dependencies

- ❌ Pages → Services, Stores, API (use Features)
- ❌ Components → Services, Stores, API (use Hooks)
- ❌ Services → React, Components

## Module Stereotypes

### 1. Pages
- **Purpose**: Route-level containers
- **Location**: `src/pages/{feature}/`
- **Naming**: `{Feature}Page.tsx`
- **Dependencies**: Layouts, Features only

### 2. Layouts
- **Purpose**: Structural wrappers
- **Location**: `src/layouts/`
- **Naming**: `{Name}Layout.tsx`
- **Dependencies**: Components only

### 3. Features
- **Purpose**: Business feature modules
- **Location**: `src/features/{feature}/`
- **Naming**: `{Feature}Feature.tsx`
- **Dependencies**: Components, Widgets, Hooks, Services, Stores, API

### 4. Components
- **Purpose**: Reusable UI
- **Location**: `src/components/{name}/`
- **Naming**: `{Name}.tsx`
- **Dependencies**: Components, Hooks

### 5. Widgets
- **Purpose**: Complex UI blocks
- **Location**: `src/widgets/{name}/`
- **Naming**: `{Name}Widget.tsx`
- **Dependencies**: Components, Hooks, Services, API

### 6. Services
- **Purpose**: Business logic
- **Location**: `src/services/{name}/`
- **Naming**: `{Name}Service.ts`
- **Dependencies**: Models, Adapters

### 7. Stores
- **Purpose**: State management
- **Location**: `src/stores/{name}/`
- **Naming**: `{Name}Store.ts`
- **Dependencies**: Models

### 8. Hooks
- **Purpose**: Reusable React logic
- **Location**: `src/hooks/{name}/`
- **Naming**: `use{Name}.ts`
- **Dependencies**: Services, Stores, API

### 9. API
- **Purpose**: API communication
- **Location**: `src/api/{group}/`
- **Naming**: `{Group}Api.ts`
- **Dependencies**: Models

### 10. Models
- **Purpose**: Data structures
- **Location**: `src/models/`
- **Naming**: `{Name}.ts`
- **Dependencies**: None

### 11. Adapters
- **Purpose**: External integrations
- **Location**: `src/adapters/{name}/`
- **Naming**: `{Name}Adapter.ts`
- **Dependencies**: None

## Framework Features

### 1. Auto-Routing

Pages are automatically converted to routes:

```typescript
// src/pages/dashboard/DashboardPage.tsx
export default function DashboardPage() { ... }

// Automatically becomes route: /dashboard
```

### 2. Auto-Store Registration

Stores are automatically registered:

```typescript
// src/stores/user/UserStore.ts
export const UserStore = {
  initialState: { ... },
  actions: { ... },
};

// Automatically available via: useStore('user')
```

### 3. API Client

Pre-configured with:
- Auth token injection
- Request/response interceptors
- Error handling
- Type-safe methods

### 4. Authentication

Built-in auth management:
- Token storage
- Auth state
- Login/logout
- Protected routes (via meta)

### 5. Theming

Theme system with:
- Multiple themes
- Theme switching
- CSS variable injection

### 6. Internationalization

i18n support with:
- Multiple locales
- Translation function
- Locale switching

## Developer Experience

### What Developers Do

1. Create modules following stereotypes
2. Export from stereotype folders
3. Provide configuration
4. Write business logic

### What Framework Does

1. Discovers modules
2. Configures routes
3. Registers stores
4. Sets up API client
5. Wires providers
6. Handles errors
7. Manages loading states

## Benefits

1. **Consistency**: All apps follow same structure
2. **Speed**: No boilerplate setup
3. **Maintainability**: Clear module boundaries
4. **Scalability**: Easy to add features
5. **Type Safety**: Compile-time validation
6. **Developer Focus**: Business logic only

## Enforcement

Stereotypes are enforced through:

1. **ESLint Rules**: Automatic validation
2. **TypeScript Types**: Compile-time checks
3. **Code Review**: Manual validation
4. **Documentation**: Clear guidelines

## Migration Path

To adopt this framework:

1. Install framework package
2. Create module structure
3. Move existing code to appropriate stereotypes
4. Update imports
5. Configure framework
6. Remove old boilerplate

## Best Practices

1. **Follow Stereotypes Strictly**: Don't mix concerns
2. **Use Features for Business Logic**: Keep pages simple
3. **Extract to Services**: Reusable business logic
4. **Use Hooks for React Logic**: Composable and testable
5. **Type Everything**: Leverage TypeScript
6. **Document Complex Logic**: Help future developers

## Future Enhancements

Potential additions:

- Code generators (CLI)
- Visual module diagram generator
- Advanced routing (nested routes, guards)
- Plugin system
- Testing utilities
- Performance monitoring
- Error tracking integration

---

**Remember**: The framework is designed to make your job easier. Follow the stereotypes, and everything else is handled automatically!

