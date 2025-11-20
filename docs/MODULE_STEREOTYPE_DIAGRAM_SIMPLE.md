# Simple Module Stereotype Diagram

## Quick Reference

```
┌─────────────────────────────────────────────────────────┐
│              APPLICATION LAYER                           │
│  Pages ──▶ Layouts                                      │
│    │                                                     │
│    └────▶ Features                                      │
├─────────────────────────────────────────────────────────┤
│              PRESENTATION LAYER                          │
│  Features ──▶ Components ──▶ Widgets                    │
│     │            │            │                          │
│     └────────────┴────────────┘                          │
│                    │                                     │
│                    ▼                                     │
│                  Hooks                                   │
├─────────────────────────────────────────────────────────┤
│              BUSINESS LOGIC LAYER                        │
│  Hooks ──▶ Services ──▶ Stores                          │
│    │         │          │                                │
│    └─────────┴──────────┘                                │
│              │                                           │
│              ▼                                          │
│            API                                          │
├─────────────────────────────────────────────────────────┤
│              DATA LAYER                                  │
│  API ──▶ Models ◀── Adapters                             │
│         Services ──▶ Models                              │
│         Stores ──▶ Models                                │
└─────────────────────────────────────────────────────────┘
```

## Dependency Rules Summary

### ✅ Allowed
- **Pages** → Layouts, Features
- **Layouts** → Components  
- **Features** → Components, Widgets, Hooks, Services, Stores, API
- **Components** → Components, Hooks
- **Widgets** → Components, Hooks, Services, API
- **Hooks** → Services, Stores, API
- **Services** → Models, Adapters
- **Stores** → Models
- **API** → Models

### ❌ Forbidden
- Pages → Services, Stores, API
- Components → Services, Stores, API
- Services → React, Components, Pages, Features
- Models → Anything
- Adapters → Anything

