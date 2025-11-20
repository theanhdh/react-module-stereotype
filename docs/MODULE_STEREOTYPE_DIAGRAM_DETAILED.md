# Detailed Module Stereotype Relationship Diagram

## Complete Dependency Matrix

```mermaid
graph LR
    subgraph "Layer 1: Application"
        P[Pages]
        L[Layouts]
    end

    subgraph "Layer 2: Presentation"
        F[Features]
        C[Components]
        W[Widgets]
    end

    subgraph "Layer 3: Business Logic"
        H[Hooks]
        SVC[Services]
        ST[Stores]
    end

    subgraph "Layer 4: Data"
        API[API]
        M[Models]
        AD[Adapters]
    end

    %% Allowed dependencies
    P --> L
    P --> F
    L --> C
    F --> C
    F --> W
    F --> H
    F --> SVC
    F --> ST
    F --> API
    C --> C
    C --> H
    W --> C
    W --> H
    W --> SVC
    W --> API
    H --> SVC
    H --> ST
    H --> API
    SVC --> M
    SVC --> AD
    ST --> M
    API --> M

    style P fill:#bbdefb
    style L fill:#bbdefb
    style F fill:#c8e6c9
    style C fill:#c8e6c9
    style W fill:#c8e6c9
    style H fill:#fff9c4
    style SVC fill:#fff9c4
    style ST fill:#fff9c4
    style API fill:#f8bbd0
    style M fill:#f8bbd0
    style AD fill:#f8bbd0
```

## Dependency Table

| From | To | Allowed | Reason |
|-----|-----|---------|--------|
| Pages | Layouts | ✅ | Pages compose layouts |
| Pages | Features | ✅ | Pages compose features |
| Pages | Services | ❌ | Use Features instead |
| Pages | Stores | ❌ | Use Features instead |
| Pages | API | ❌ | Use Features instead |
| Layouts | Components | ✅ | Layouts use components |
| Features | Components | ✅ | Features use components |
| Features | Widgets | ✅ | Features use widgets |
| Features | Hooks | ✅ | Features use hooks |
| Features | Services | ✅ | Features use services |
| Features | Stores | ✅ | Features use stores |
| Features | API | ✅ | Features use API |
| Components | Components | ✅ | Components can nest |
| Components | Hooks | ✅ | Components use hooks |
| Components | Services | ❌ | Use Hooks instead |
| Components | Stores | ❌ | Use Hooks instead |
| Components | API | ❌ | Use Hooks instead |
| Widgets | Components | ✅ | Widgets use components |
| Widgets | Hooks | ✅ | Widgets use hooks |
| Widgets | Services | ✅ | Widgets use services |
| Widgets | API | ✅ | Widgets use API |
| Services | Models | ✅ | Services use models |
| Services | Adapters | ✅ | Services use adapters |
| Stores | Models | ✅ | Stores use models |
| Hooks | Services | ✅ | Hooks use services |
| Hooks | Stores | ✅ | Hooks use stores |
| Hooks | API | ✅ | Hooks use API |
| API | Models | ✅ | API uses models |
| Models | * | ❌ | Models have no dependencies |
| Adapters | * | ❌ | Adapters have no dependencies |

## Visual Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                          │
│                                                               │
│  ┌──────────┐         ┌──────────┐                           │
│  │  Pages   │────────▶│ Layouts  │                           │
│  └────┬─────┘         └──────────┘                           │
│       │                                                       │
│       └───────────────┐                                       │
│                       ▼                                       │
├─────────────────────────────────────────────────────────────┤
│                    PRESENTATION LAYER                        │
│                                                               │
│  ┌──────────┐         ┌──────────┐         ┌──────────┐      │
│  │ Features │────────▶│Components│◀───────│ Widgets  │      │
│  └────┬─────┘         └────┬─────┘         └────┬─────┘      │
│       │                    │                    │            │
│       │                    └────────┬────────────┘            │
│       │                             ▼                         │
│       │                    ┌──────────┐                      │
│       │                    │  Hooks   │                      │
│       │                    └────┬─────┘                      │
│       │                         │                             │
├───────┼─────────────────────────┼─────────────────────────────┤
│       │                         │                             │
│  ┌────▼─────┐         ┌─────────▼────┐         ┌──────────┐  │
│  │ Services │         │    Stores    │         │   API    │  │
│  └────┬─────┘         └──────────────┘         └────┬─────┘  │
│       │                                             │         │
├───────┼─────────────────────────────────────────────┼─────────┤
│       │                                             │         │
│  ┌────▼─────┐                              ┌───────▼─────┐   │
│  │  Models  │                              │  Adapters   │   │
│  └──────────┘                              └─────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Real-World Example: User Management Feature

```mermaid
graph TD
    UP[UsersPage] -->|composes| DL[DashboardLayout]
    UP -->|composes| UF[UsersFeature]
    
    DL -->|uses| H[Header Component]
    DL -->|uses| S[Sidebar Component]
    
    UF -->|uses| UTW[UserTableWidget]
    UF -->|uses| B[Button Component]
    UF -->|uses| US[UserService]
    
    UTW -->|uses| useApi[Hook: useApi]
    UTW -->|uses| TC[Table Component]
    
    useApi -->|calls| UA[UserApi]
    UA -->|returns| UM[UserModel]
    
    US -->|uses| UM
    US -->|uses| AA[AnalyticsAdapter]
    
    style UP fill:#bbdefb
    style DL fill:#bbdefb
    style UF fill:#c8e6c9
    style UTW fill:#c8e6c9
    style B fill:#c8e6c9
    style H fill:#c8e6c9
    style S fill:#c8e6c9
    style TC fill:#c8e6c9
    style useApi fill:#fff9c4
    style US fill:#fff9c4
    style UA fill:#f8bbd0
    style UM fill:#f8bbd0
    style AA fill:#f8bbd0
```

## Key Principles

1. **Unidirectional Flow**: Dependencies flow downward (Application → Presentation → Business Logic → Data)
2. **No Circular Dependencies**: Lower layers never depend on higher layers
3. **Separation of Concerns**: Each layer has a specific responsibility
4. **Framework Handles Wiring**: The framework automatically connects these layers

