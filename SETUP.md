# Setup Guide

## Prerequisites

- Node.js 18+ and npm
- TypeScript knowledge
- React knowledge

## Initial Setup

### 1. Install Framework Dependencies

```bash
cd framework
npm install
npm run build
```

This will:
- Install all framework dependencies
- Build the framework package
- Generate TypeScript declarations

### 2. Install Application Template Dependencies

```bash
cd app-template
npm install
```

### 3. Link Framework (for local development)

If you're developing locally, you can link the framework:

```bash
# In framework directory
cd framework
npm link

# In app-template directory
cd app-template
npm link @your-org/react-framework
```

### 4. Start Development Server

```bash
cd app-template
npm run dev
```

## Project Structure

```
react-module-stereotype/
├── framework/              # Framework package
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
```

## TypeScript Errors

If you see TypeScript errors about missing modules (`react`, `axios`, etc.), this is expected until you run `npm install` in the respective directories.

## Next Steps

1. Read [Module Stereotypes Documentation](docs/MODULE_STEREOTYPES.md)
2. Review [Framework README](framework/README.md)
3. Explore [Example Application](app-template/README.md)

## Troubleshooting

### Framework not found

If you get "module not found" errors for `@your-org/react-framework`:

1. Make sure you've built the framework: `cd framework && npm run build`
2. If using npm link, make sure you've linked it properly
3. For production, publish the framework to npm or use a private registry

### TypeScript errors

If TypeScript complains about missing types:

1. Make sure all dependencies are installed: `npm install`
2. Make sure the framework is built: `cd framework && npm run build`
3. Restart your TypeScript server in your IDE

### Build errors

If you encounter build errors:

1. Check Node.js version: `node --version` (should be 18+)
2. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
3. Clear build cache: `rm -rf dist build`

## Development Workflow

1. **Framework Development**: Make changes in `framework/src/`, then run `npm run build`
2. **Application Development**: Make changes in `app-template/src/`, the dev server will hot-reload
3. **Testing**: Write tests following the module stereotypes

## Production Build

```bash
# Build framework
cd framework
npm run build

# Build application
cd app-template
npm run build
```

The built application will be in `app-template/dist/`.

