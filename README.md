# React Module Stereotype Framework

An enterprise-grade React application framework that enforces strict module stereotypes and handles all application wiring automatically.

## 🎯 Philosophy

**Developers focus on business logic. The framework handles everything else.**

This framework provides:
- ✅ **Convention-based auto-wiring** - Routes, stores, API clients are auto-discovered
- ✅ **Strict module stereotypes** - Enforced architecture patterns
- ✅ **Zero boilerplate** - No manual setup required
- ✅ **Type-safe** - Full TypeScript support
- ✅ **Enterprise-ready** - Built for large-scale applications

## 📦 Structure

```
react-module-stereotype/
├── framework/              # The framework package
│   ├── src/
│   │   ├── core/          # Core framework modules
│   │   ├── hooks/         # Framework hooks
│   │   ├── utils/         # Framework utilities
│   │   └── types/         # Type definitions
│   └── package.json
├── app-template/          # Example application
│   └── src/
│       ├── pages/         # Page modules
│       ├── layouts/       # Layout modules
│       ├── features/      # Feature modules
│       ├── components/    # Component modules
│       ├── widgets/       # Widget modules
│       ├── services/      # Service modules
│       ├── stores/        # Store modules
│       ├── hooks/         # Hook modules
│       ├── api/           # API modules
│       ├── models/        # Model modules
│       └── adapters/      # Adapter modules
└── docs/                  # Documentation
    └── MODULE_STEREOTYPES.md
```

## 🚀 Quick Start

### 1. Install Framework

```bash
cd framework
npm install
npm run build
```

### 2. Create Application

```bash
cd app-template
npm install
npm run dev
```

### 3. Use Framework

```typescript
// src/main.tsx
import { createApp } from '@your-org/react-framework';

const app = createApp({
  pages: () => import('./pages'),
  stores: () => import('./stores'),
  api: {
    baseURL: 'http://localhost:3000/api',
  },
});

app.mount('#root');
```

That's it! The framework handles:
- ✅ Route configuration
- ✅ Store registration
- ✅ API client setup
- ✅ Authentication
- ✅ Theming
- ✅ Internationalization

## 📚 Module Stereotypes

The framework enforces **11 module stereotypes**:

1. **Pages** - Top-level route components
2. **Layouts** - Structural wrappers
3. **Features** - Business feature modules
4. **Components** - Reusable UI components
5. **Widgets** - Complex UI blocks
6. **Services** - Business logic
7. **Stores** - State management
8. **Hooks** - Reusable React logic
9. **API** - API communication
10. **Models** - Data structures
11. **Adapters** - External integrations

See [docs/MODULE_STEREOTYPES.md](docs/MODULE_STEREOTYPES.md) for complete documentation.

## 🏗️ Architecture

### Application Layer
- **Pages**: Route-level containers
- **Layouts**: Page structure
- **Routes**: Auto-discovered from pages

### Presentation Layer
- **Features**: Business features
- **Components**: Reusable UI
- **Widgets**: Complex UI blocks

### Business Logic Layer
- **Services**: Business operations
- **Stores**: State management
- **Hooks**: React logic

### Data Layer
- **API**: External communication
- **Models**: Data structures
- **Adapters**: Integrations

## 🔧 Framework Features

### Auto-Wiring

The framework automatically:
- Discovers routes from `pages/` directory
- Registers stores from `stores/` directory
- Configures API clients
- Wires providers and context

### Convention-Based

Follow the stereotypes, and the framework handles the rest:
- File naming conventions
- Directory structure
- Export patterns

### Type-Safe

Full TypeScript support:
- Type-safe stores
- Type-safe API calls
- Type-safe hooks

## 📖 Documentation

- [Module Stereotypes](docs/MODULE_STEREOTYPES.md) - Complete stereotype definitions
- [Module Stereotype Diagrams](docs/MODULE_STEREOTYPE_DIAGRAM.md) - Visual relationship diagrams
- [Module Stereotype Diagrams with Framework](docs/MODULE_STEREOTYPE_DIAGRAM_WITH_FRAMEWORK.md) - Diagrams including framework components
- [Framework API](./framework/README.md) - Framework reference
- [Example App](./app-template/README.md) - Example application guide

## 📊 Visual Diagrams

View interactive diagrams:
- Open `docs/generate-diagram.html` in your browser for interactive Mermaid diagrams
- See [Module Stereotype Diagram](docs/MODULE_STEREOTYPE_DIAGRAM.md) for detailed relationship diagrams

## 🛠️ Development

### Framework Development

```bash
cd framework
npm run dev  # Watch mode
npm run build  # Build
```

### Application Development

```bash
cd app-template
npm run dev  # Start dev server
npm run build  # Build for production
```

## 📝 Rules & Enforcement

### Module Dependency Rules

- **Pages** → Layouts, Features
- **Features** → Components, Widgets, Hooks, Services, Stores, API
- **Components** → Components, Hooks
- **Services** → Models, Adapters

### Forbidden Dependencies

- ❌ Pages → Services, Stores, API (use Features instead)
- ❌ Components → Services, Stores, API (use Hooks instead)
- ❌ Services → React, Components

### Enforcement

- ESLint rules (coming soon)
- TypeScript types
- Code review
- Documentation

## 🤝 Contributing

1. Follow module stereotypes strictly
2. Update documentation
3. Add examples
4. Write tests

## 📄 License

MIT

---

**Remember**: The framework handles all wiring. You only need to create modules following the stereotypes!

