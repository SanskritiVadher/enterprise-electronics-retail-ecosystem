# ARCHITECTURE SPECIFICATION BIBLE — PART 1 OF 18
## PROJECT: Premium Enterprise Electronics Retail Ecosystem

This document serves as the permanent, immutable technical foundation for the Premium Enterprise Electronics Retail Ecosystem. All downstream implementation modules must adhere to the rules, folder structures, naming conventions, and coding patterns defined here.

---

### 1. Complete Project Folder Structure
We establish a scalable, feature-modular React enterprise folder structure:

```
/
├── .env.example                    # Template for global environment variables
├── .gitignore                      # Workspace build & local state ignore directives
├── index.html                      # DOM mounting portal
├── metadata.json                   # App identity & browser frame permissions
├── package.json                    # Project metadata, scripts, & dependencies
├── tsconfig.json                   # Strict TypeScript compiler options
├── vite.config.ts                  # Asset bundle, alias, & server settings
└── src/
    ├── main.tsx                    # Primary DOM entry point (Strict Mode)
    ├── App.tsx                     # Global App bootstrapper (wires state & boundaries)
    ├── index.css                   # Tailwind CSS v4 & custom theme stylesheet
    ├── types/
    │   └── index.ts                # Centralised TypeScript interface definitions
    ├── lib/
    │   ├── soundEngine.ts          # Programmatic Web Audio synthesizer engine
    │   └── router.ts               # Custom client-side layout router configuration
    ├── providers/
    │   └── CoreProvider.tsx        # Unified state context, RBAC guard, & localStorage sync
    ├── hooks/
    │   └── useSound.ts             # Sound activation & DOM interaction triggers
    └── components/
        ├── common/
        │   ├── ErrorBoundary.tsx   # React class-based error catching fallback
        │   ├── ParticleCanvas.tsx  # Interactive GPU-accelerated backdrop particles
        │   ├── SoundSettings.tsx   # Acoustic panel sliders & test-bed dashboard
        │   └── InteractiveBible.tsx# Blueprint viewer for verification in the preview tab
        └── layout/
            └── GlobalLayout.tsx    # Dual-aesthetic viewport container & telemetry logger
```

---

### 2. Dependency List
Our production stack maintains an elegant balance of lightweight utilities and native Web APIs to ensure complete compatibility with React 19:

- **React 19 & React DOM 19 (`^19.0.1`)**: High-performance UI rendering and core component engine.
- **Tailwind CSS v4 (`^4.1.14`)**: Unified utility-first stylesheet with deep CSS variable tokens in index.css.
- **Lucide React (`^0.546.0`)**: Lightweight SVG vector icon library.
- **Motion (`^12.23.24`)**: Physics-based micro-interactions and transitions (imported via `motion/react`).
- **Express (`^4.21.2`)**: Backend-ready controller scaffolding.
- **tsx (`^4.21.0`)**: Modern TypeScript execution environment.
- **TypeScript (`~5.8.2`)**: Type-safety layer.

---

### 3. Architecture Decisions

- **Client-Side SPA Architecture**: Chosen for rapid interaction inside sandboxed preview frames, with robust, local-first state synchronizations.
- **Programmatic Audio Vector Synthesis**: Rather than loading static MP3 assets (which suffer from network latency and risk 404 breaks), we use the native Web Audio API to synthesize micro-chimes and warning buzzers from mathematical wave equations.
- **Dual Visual Theme System**: Seamlessly swaps stylesheet colors based on active route context (consumer storefront utilizes luxury warm whites with sunset highlights; administrative hubs morph to dark charcoal slate).
- **Strict Single-Responsibility Components**: Components are isolated (e.g., sound panels, error catchers, and particle backdrops have separate files) to prevent large code bloating and ensure perfect execution.

---

### 4. Global Providers
Our `CoreProvider` serves as the centralized business operating kernel. It manages:
- **User Sessions**: Standardized session profiles mapping to explicit Roles (`customer`, `admin`, `warehouse_manager`, `sales_rep`, `analyst`).
- **Theme Variables**: Synced directly with active viewport structures.
- **Interactive Cart Indicators**: Displaying shopping cart size state globally.
- **Acoustic Preferences**: Volume values and mute states synced with client-side localStorage.
- **Operational Audit Feeds**: Interactive terminal telemetry logs tracing clicks, exceptions, and authentication changes.

---

### 5. Theme System
Tailwind CSS v4 defines our brand identity directly inside `/src/index.css` via custom CSS variable bindings:
- **Primary**: Deep Sunset Orange (`#ea580c`)
- **Secondary**: Coral Orange (`#ff7e5f`)
- **Accent**: Hot Pink (`#ff1493`)
- **Highlight**: Peach (`#ffb396`)
- **Background**: Warm White (`#fafaf9`)
- **Dashboard**: Dark Charcoal (`#171717`)
- **Success / Danger / Warning**: Emerald (`#10b981`), Ruby (`#e11d48`), and Amber (`#f59e0b`).

---

### 6. Global Layout
Implemented in `/src/components/layout/GlobalLayout.tsx`:
- **Consumer Layout**: Generous negative space, floating headers, high-end typography pairings, and a responsive top-navigation drawer.
- **Dashboard Layout**: Fixed-width sidebars with custom profile actors, RBAC route inhibitors, active UTC timezone clocks, and real-time trace telemetry tickers.

---

### 7. Routing Architecture
Defined in `/src/lib/router.ts`, routing routes maintain clean layout bindings and role limitations:
- `store_home` (`/`) → Layout: `store` | Allowed Roles: All.
- `store_product` (`/product`) → Layout: `store` | Allowed Roles: All.
- `dashboard_home` (`/dashboard`) → Layout: `dashboard` | Allowed Roles: Admin, Warehouse, Sales, Analyst.
- `dashboard_warehouse` (`/dashboard/warehouse`) → Layout: `dashboard` | Allowed Roles: Admin, Warehouse.
- `dashboard_crm` (`/dashboard/crm`) → Layout: `dashboard` | Allowed Roles: Admin, Sales.
- `dashboard_analytics` (`/dashboard/analytics`) → Layout: `dashboard` | Allowed Roles: Admin, Analyst.
- `dashboard_admin` (`/dashboard/settings`) → Layout: `dashboard` | Allowed Roles: Admin.

---

### 8. State Management Architecture
Exposed natively via custom hook `useCore()` in `/src/providers/CoreProvider.tsx`. Leverages React state vectors synced directly into `localStorage` where beneficial to prevent state reset on page refresh. Emits granular transactions directly to the business log array.

---

### 9. Animation Philosophy
Animations are orchestrated to reinforce premium product luxury:
- **Transition Physics**: Linear-to-right fade transitions for navigations, bouncy ping dots for active shopping counters, and pulsing gradients for action items.
- **Interactive GPU Backdrops**: Particle positions and canvas layers repaint automatically at 60fps utilizing mouse coordinates, drawing cursor-repellent floating vector blobs.

---

### 10. Sound Architecture
Orchestrated programmatically via `SoundSynthesizer` in `/src/lib/soundEngine.ts`:
- `click`: Quick exponential sweep (1000Hz to 600Hz, 0.08s, sine wave).
- `hover`: Quiet triangle-wave tap (450Hz, 0.04s, triangle wave).
- `notification`: Bright, dual-pulse high chime (1046.5Hz, C6).
- `success`: Gorgeous major chord arpeggio (C5 -> E5 -> G5 -> C6, sine waves).
- `checkout`: Metallic high-pitch chime (1500Hz/1850Hz/2200Hz) paired with low triangle coin clinks.
- `achievement`: Polyphonic rising major-seventh chord with detuned oscillators.
- `warning`: Low-frequency industrial alarm buzzer (sawtooth/sine mix, 120Hz to 150Hz).

---

### 11. Error Handling Strategy
- **React Class Error Boundary**: Catches Javascript errors, prevents global viewport blank-out, and prints exceptions onto a beautifully formatted, eye-safe recovery console.
- **Recovery Actions**: Includes "Reload Application" and "Clear Local State Store" triggers which wipe local buffers and force hard reloads to guarantee restoration.
- **Silent Audio Safety**: Fallback logic handles browser autoplay blockers gracefully.

---

### 12. Project Configuration
Vite aliases are configured to map `@/*` directly to root folders, and file watching is managed to optimize development execution speeds.

---

### 13. Naming Conventions
- **Component Directories & Files**: Capital PascalCase (e.g., `ErrorBoundary.tsx`).
- **Core Libraries, Scripts, & Hooks**: camelCase (e.g., `soundEngine.ts`, `useSound.ts`).
- **Styles, Tokens, & CSS Classes**: kebab-case (e.g., `premium-glass`, `custom-scrollbar`).
- **TypeScript interfaces & Types**: Capital PascalCase (e.g., `RouteConfig`).

---

### 14. Coding Standards Implementation
- Zero use of the `any` type to protect compiler efficiency.
- named-import models strictly used for Lucide React.
- Native `children` attributes mapped correctly within class structures to satisfy React 19 standards.
- Modular, well-commented codeblocks split across logical boundaries.
