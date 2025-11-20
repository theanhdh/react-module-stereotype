# Module Stereotype Relationship Diagram

## Architecture Overview

This diagram illustrates the relationships and allowed dependencies between module stereotypes in the framework.

> **Note**: For diagrams including framework components, see [Module Stereotype Diagram with Framework](MODULE_STEREOTYPE_DIAGRAM_WITH_FRAMEWORK.md)

```mermaid
graph TB
    subgraph "APPLICATION LAYER"
        P[Pages<br/>Route Components]
        L[Layouts<br/>Structural Wrappers]
        R[Routes<br/>Auto-discovered]
    end

    subgraph "PRESENTATION LAYER"
        F[Features<br/>Business Features]
        C[Components<br/>Reusable UI]
        W[Widgets<br/>Complex UI Blocks]
    end

    subgraph "BUSINESS LOGIC LAYER"
        SVC[Services<br/>Business Logic]
        ST[Stores<br/>State Management]
        H[Hooks<br/>Reusable React Logic]
    end

    subgraph "DATA LAYER"
        API[API<br/>API Communication]
        M[Models<br/>Data Structures]
        AD[Adapters<br/>External Integrations]
    end

    %% Application Layer Dependencies
    P -->|composes| L
    P -->|composes| F
    R -.->|auto-discovers| P

    %% Presentation Layer Dependencies
    F -->|uses| C
    F -->|uses| W
    F -->|uses| H
    F -->|uses| SVC
    F -->|uses| ST
    F -->|uses| API
    C -->|uses| C
    C -->|uses| H
    W -->|uses| C
    W -->|uses| H
    W -->|uses| SVC
    W -->|uses| API

    %% Business Logic Layer Dependencies
    H -->|uses| SVC
    H -->|uses| ST
    H -->|uses| API
    SVC -->|uses| M
    SVC -->|uses| AD
    ST -->|uses| M

    %% Data Layer Dependencies
    API -->|uses| M

    %% Styling
    classDef appLayer fill:#e1f5ff,stroke:#01579b,stroke-width:2px
    classDef presLayer fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef bizLayer fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef dataLayer fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px

    class P,L,R appLayer
    class F,C,W presLayer
    class SVC,ST,H bizLayer
    class API,M,AD dataLayer
```

## Dependency Rules

### Allowed Dependencies (Green Arrows)

1. **Pages** → Layouts, Features
2. **Layouts** → Components
3. **Features** → Components, Widgets, Hooks, Services, Stores, API
4. **Components** → Components, Hooks
5. **Widgets** → Components, Hooks, Services, API
6. **Services** → Models, Adapters
7. **Stores** → Models
8. **Hooks** → Services, Stores, API
9. **API** → Models

### Forbidden Dependencies (Not Shown)

- ❌ Pages → Services, Stores, API (must use Features)
- ❌ Components → Services, Stores, API (must use Hooks)
- ❌ Services → React, Components, Pages, Features
- ❌ Models → Any other modules
- ❌ Adapters → Any other modules

## Data Flow

```
User Action
    ↓
Pages (Route Entry)
    ↓
Layouts (Structure)
    ↓
Features (Business Logic)
    ↓
Components/Widgets (UI)
    ↓
Hooks (React Logic)
    ↓
Services/Stores/API (Data)
    ↓
Models (Data Structures)
```

## Example Flow: User Dashboard

```
DashboardPage (Page)
    ↓
DashboardLayout (Layout)
    ↓
DashboardFeature (Feature)
    ├─→ StatsCard (Component)
    ├─→ DashboardWidget (Widget)
    │   ├─→ useApi (Hook)
    │   └─→ DashboardApi (API)
    │       └─→ DashboardModel (Model)
    └─→ useStore (Hook)
        └─→ UserStore (Store)
            └─→ UserModel (Model)
```

