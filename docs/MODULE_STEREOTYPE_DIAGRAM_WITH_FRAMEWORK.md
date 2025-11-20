# Module Stereotype Diagram with Framework Components

## Complete Architecture Including Framework

This diagram shows both the module stereotypes AND the framework components that wire them together.

```mermaid
graph TB
    subgraph "FRAMEWORK LAYER"
        FA[createApp<br/>App Initialization]
        FR[createRouter<br/>Route Discovery]
        FS[createStore<br/>Store Registry]
        FAPI[createApiClient<br/>API Configuration]
        FAUTH[createAuthProvider<br/>Auth Management]
        FT[createThemeProvider<br/>Theme Management]
        FI[createI18nProvider<br/>i18n Management]
        FC[FrameworkContext<br/>Service Access]
        FU[Module Discovery<br/>Auto-wiring]
    end

    subgraph "APPLICATION LAYER"
        P[Pages<br/>Route Components]
        L[Layouts<br/>Structural Wrappers]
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
        FH[useStore Hook<br/>useApi Hook<br/>useAuth Hook]
    end

    subgraph "DATA LAYER"
        API[API<br/>API Communication]
        M[Models<br/>Data Structures]
        AD[Adapters<br/>External Integrations]
    end

    %% Framework wiring
    FA -->|discovers| FU
    FA -->|creates| FR
    FA -->|creates| FS
    FA -->|creates| FAPI
    FA -->|creates| FAUTH
    FA -->|creates| FT
    FA -->|creates| FI
    FA -->|provides| FC
    
    FU -->|scans| P
    FU -->|scans| ST
    FU -->|scans| F
    FR -->|generates routes from| P
    FS -->|registers| ST
    FAPI -->|configures| API
    FC -->|exposes| FS
    FC -->|exposes| FAPI
    FC -->|exposes| FAUTH
    FC -->|exposes| FT
    FC -->|exposes| FI
    
    FH -->|accesses| FC
    H -->|uses| FH

    %% Application dependencies
    P -->|composes| L
    P -->|composes| F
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
    H -->|uses| SVC
    H -->|uses| ST
    H -->|uses| API
    SVC -->|uses| M
    SVC -->|uses| AD
    ST -->|uses| M
    API -->|uses| M

    %% Styling
    classDef framework fill:#ffebee,stroke:#c62828,stroke-width:3px
    classDef appLayer fill:#e1f5ff,stroke:#01579b,stroke-width:2px
    classDef presLayer fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef bizLayer fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef dataLayer fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px

    class FA,FR,FS,FAPI,FAUTH,FT,FI,FC,FU framework
    class P,L appLayer
    class F,C,W presLayer
    class SVC,ST,H,FH bizLayer
    class API,M,AD dataLayer
```

## Framework Component Responsibilities

### Core Framework Components

| Component | Responsibility | Wires |
|-----------|---------------|-------|
| `createApp` | Application initialization | All framework services |
| `createRouter` | Route discovery & configuration | Pages → Routes |
| `createStore` | Store registration & management | Stores → Zustand |
| `createApiClient` | API client setup | API modules → Axios |
| `createAuthProvider` | Authentication state | Auth flow |
| `createThemeProvider` | Theme management | Theme switching |
| `createI18nProvider` | Internationalization | Translations |
| `FrameworkContext` | Service access | All services → Components |
| `Module Discovery` | Auto-discovery | All modules |

### Framework Hooks

| Hook | Provides Access To | Used By |
|------|-------------------|---------|
| `useFramework` | All framework services | Any component |
| `useStore` | Specific store | Components, Features |
| `useApi` | API client | Components, Features, Widgets |
| `useAuth` | Authentication | Components, Features |

## Framework Auto-Wiring Flow

```mermaid
sequenceDiagram
    participant Dev as Developer
    participant App as createApp
    participant Disc as Module Discovery
    participant Router as createRouter
    participant Store as createStore
    participant API as createApiClient
    participant Pages as Pages
    participant Stores as Stores

    Dev->>App: createApp({ pages, stores, ... })
    App->>Disc: discoverModules()
    Disc->>Pages: scan pages/
    Disc->>Stores: scan stores/
    Disc-->>App: return modules
    
    App->>Router: createRouter(pages)
    Router->>Pages: generate routes
    Router-->>App: routes configured
    
    App->>Store: createStore(stores)
    Store->>Stores: register each store
    Store-->>App: stores registered
    
    App->>API: createApiClient(config)
    API-->>App: api client ready
    
    App->>App: mount application
    App-->>Dev: App running
```

## Complete System Architecture

```mermaid
graph LR
    subgraph "Developer Code"
        P[Pages]
        L[Layouts]
        F[Features]
        C[Components]
        W[Widgets]
        SVC[Services]
        ST[Stores]
        H[Hooks]
        API[API Modules]
        M[Models]
    end

    subgraph "Framework Auto-Wiring"
        FA[createApp]
        FR[Router]
        FS[Store Registry]
        FAPI[API Client]
        FC[FrameworkContext]
    end

    subgraph "Framework Hooks"
        FH1[useStore]
        FH2[useApi]
        FH3[useAuth]
        FH4[useFramework]
    end

    P -->|auto-discovered| FR
    ST -->|auto-registered| FS
    API -->|configured by| FAPI
    
    FA -->|provides| FC
    FC -->|exposes| FH1
    FC -->|exposes| FH2
    FC -->|exposes| FH3
    FC -->|exposes| FH4
    
    F -->|uses| FH1
    F -->|uses| FH2
    C -->|uses| FH1
    W -->|uses| FH2

    style FA fill:#ffcdd2
    style FR fill:#ffcdd2
    style FS fill:#ffcdd2
    style FAPI fill:#ffcdd2
    style FC fill:#ffcdd2
    style FH1 fill:#f8bbd0
    style FH2 fill:#f8bbd0
    style FH3 fill:#f8bbd0
    style FH4 fill:#f8bbd0
```

## Framework vs Application Modules

### Framework Components (Red/Pink)
- **Auto-wiring**: Framework discovers and wires modules
- **Configuration**: Framework configures services
- **Access**: Framework provides hooks for access
- **No Business Logic**: Framework has no business logic

### Application Modules (Blue/Green/Yellow)
- **Business Logic**: Contains all business logic
- **Framework Usage**: Uses framework hooks and services
- **Auto-discovered**: Framework automatically finds them
- **Stereotype Compliance**: Must follow strict stereotypes

## Example: Complete Flow with Framework

```mermaid
graph TD
    Start[Developer: createApp] --> FW[Framework: createApp]
    FW --> Disc[Framework: Module Discovery]
    Disc --> P1[Discovers: Pages]
    Disc --> ST1[Discovers: Stores]
    Disc --> API1[Discovers: API modules]
    
    FW --> Router[Framework: createRouter]
    Router --> P1
    Router --> Routes[Generated Routes]
    
    FW --> StoreReg[Framework: createStore]
    StoreReg --> ST1
    StoreReg --> Zustand[Zustand Stores]
    
    FW --> APIClient[Framework: createApiClient]
    APIClient --> API1
    APIClient --> Axios[Axios Instance]
    
    FW --> Context[Framework: FrameworkContext]
    Context --> Hooks[Framework Hooks]
    
    Routes --> Page[Page Component]
    Page --> Feature[Feature Component]
    Feature --> Hook[Custom Hook]
    Hook --> FH[Framework Hook: useStore]
    FH --> Context
    Context --> Zustand
    
    Feature --> API2[API Module]
    API2 --> FH2[Framework Hook: useApi]
    FH2 --> Context
    Context --> Axios

    style FW fill:#ffcdd2
    style Disc fill:#ffcdd2
    style Router fill:#ffcdd2
    style StoreReg fill:#ffcdd2
    style APIClient fill:#ffcdd2
    style Context fill:#ffcdd2
    style Hooks fill:#f8bbd0
    style FH fill:#f8bbd0
    style FH2 fill:#f8bbd0
```

