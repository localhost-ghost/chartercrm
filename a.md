# CharterCRM Project Context Baseline

Last reviewed: February 13, 2026 (static snapshot + implementation verification)
Workspace root: `/Users/madhav/Desktop/Madhav - CharterCRM - Main`

## 1) Project Identity and Purpose
- Package name: `@figma/my-make-file`.
- Product intent: CRM-style lead management prototype for charter bus brokerage operations.
- Current scope: frontend-only prototype with mock/seeded data and local state.
- Lead intake model in this prototype:
  - leads conceptually originate from website form submissions (represented by seeded data)
  - agents can manually create leads from the Add Lead flow.

## 2) Stack and Tooling
- Framework/runtime: React 18 + Vite 6 (`vite@6.4.1`) + TypeScript.
- Styling/UI: Tailwind CSS v4, Radix UI primitives, `lucide-react`, `sonner`.
- Data/time helpers: `date-fns`.
- Charts: `recharts`.
- Build optimizations in place:
  - route-level lazy loading in `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/App.tsx`
  - manual vendor chunking in `/Users/madhav/Desktop/Madhav - CharterCRM - Main/vite.config.ts`.
- Scripts:
  - `npm run dev`
  - `npm run build`
  - `npm run typecheck`
  - `npm run lint` (currently aliases typecheck).

## 3) Architecture Map

### App shell and state ownership
- Root app: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/App.tsx`
- `App.tsx` owns:
  - current page (`design | leads | profile | add-lead`)
  - sidebar hover/collapse interaction state
  - canonical lead list state (`allLeads`).
- Initial seeded data source: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/data/initial-leads.ts`.

### Page modules
- `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/pages/LeadsPage.tsx`
- `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/pages/AddLeadPage.tsx`
- `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/pages/AgentProfilePage.tsx`
- `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/pages/DesignSystemPage.tsx`
- `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/pages/ContactsPage.tsx` (present but not in main navigation path).

### Add Lead architecture
- Page orchestrator: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/pages/AddLeadPage.tsx`
- Form schema/validation/formatting contracts: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/add-lead/form-schema.ts`
- Form section UI composition: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/add-lead/form-sections.tsx`
- Reusable form atoms: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/add-lead/form-parts.tsx`.

### Leads + detail architecture
- Leads table/list: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/pages/LeadsPage.tsx`
- Table variants:
  - `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/table-variants/GroupedRows.tsx`
  - `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/table-variants/BalancedRows.tsx`
- Filter system:
  - UI: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/filters/FacetedFilter.tsx`
  - Logic: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/filters/filter-types.ts`
- Sort system:
  - UI: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/sort/SortControl.tsx`
  - Logic: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/sort/sort-types.ts`
- Lead detail:
  - Page: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/lead-detail/LeadDetailPage.tsx`
  - Shared controls/primitives: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/lead-detail/detail-controls.tsx`
  - Timeline UI: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/lead-detail/ActivityTimeline.tsx`
  - Thread UI: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/lead-detail/EmailThreadView.tsx`
  - Mock dataset: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/lead-detail/activity-data.ts` (now lazily loaded by detail page).

## 4) Core Types and Contracts

### Lead contract
- Source: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/table-variants/types.ts`.
- Includes identity, trip fields, source/status, optional classification (`clientType`, `eventType`, `priority`, `tags`), optional `lostReason`, and optional activity marker.

### Status hierarchy
- Source: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/table-variants/types.ts`.
- Primary statuses: `Open`, `In Progress`, `Closed`.
- Sub-status mapping via `STATUS_HIERARCHY` and reverse lookup via `STATUS_TO_PRIMARY`.

### Filter contract
- Source: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/filters/filter-types.ts`.
- Entry point: `applyFilters(lead, groups, topLogic)`.
- Enum options are sourced from canonical table-variant contracts (`ALL_STATUSES`, `CLIENT_TYPES`, `EVENT_TYPES`, `SOURCE_CONFIG`, `TRIP_TYPE_LABELS`) to reduce drift.

### Sort contract
- Source: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/sort/sort-types.ts`.
- Entry point: `applySortRules(leads, rules)`.

### Add Lead form contract
- Source: `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/add-lead/form-schema.ts`.
- Defines form data shape, trip/source/status constants, optional-field sentinel (`NONE_OPTION_VALUE`), validation, and date/phone formatting helpers.

## 5) Primary Workflows

### Workflow A: lead list -> filter/sort -> detail
1. `App.tsx` passes `leads` and `onUpdateLead` into `LeadsPage.tsx`.
2. `LeadsPage.tsx` applies search + quick filters + structured filters + sort rules.
3. Selecting a lead opens `LeadDetailPage.tsx`.

### Workflow B: detail updates
1. `LeadDetailPage.tsx` receives `lead` + `onUpdateLead`.
2. Status/priority updates mutate parent lead state via callback.
3. Timeline/thread UI is local state on top of lazily loaded mock activity/thread data.

### Workflow C: add lead
1. User navigates to Add Lead page.
2. `AddLeadPage.tsx` validates through `form-schema.ts`.
3. On valid submit, it builds a `Lead`, allocates collision-resistant ID (`createNextLeadId`), normalizes optional fields, and calls `onSubmit`.
4. `App.tsx` prepends lead and returns to leads view.

## 6) State Ownership and Data Flow
- Single source of truth for lead entities: `allLeads` in `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/App.tsx`.
- Child pages mutate via callbacks (`onUpdateLead`, `onSubmit`).
- No global state manager and no backend persistence layer.
- Prototype data model:
  - seeded leads emulate inbound web form records
  - Add Lead creates local records in-memory.

## 7) Current Technical Risks and Debt Hotspots
- No backend persistence/integration yet; full state resets on refresh.
- No automated unit/integration tests for domain logic (filter/sort/date transforms/add-lead validation).
- Several large UI files still merit further decomposition:
  - `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/filters/FacetedFilter.tsx`
  - `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/pages/AgentProfilePage.tsx`
  - `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/lead-detail/ActivityTimeline.tsx`.
- Lint gate is currently typecheck-only; no ESLint rule enforcement yet.

## 8) Commands and Environment Constraints
- Setup:
  - `npm i`
- Dev/build:
  - `npm run dev`
  - `npm run build`
- Checks:
  - `npm run lint`
  - `npm audit --json`
- Snapshot constraint:
  - this directory does not contain `.git`, so review/baseline is snapshot-based.

### Verification status at last review (February 13, 2026)
- `npm run lint`: pass.
- `npm run build`: pass.
- `npm audit --json`: 0 vulnerabilities.

## 9) How To Use This File In Future Chats
1. Start by sharing this file and asking the assistant to treat it as the current project baseline.
2. When requesting changes, point to relevant sections (architecture, contracts, workflows) instead of re-explaining context.
3. After meaningful refactors, update Sections 3, 7, and 8 first (architecture, risks, verification).
4. Keep this doc as decision context and current-state map, not a verbose chronological changelog.

## 10) Update Protocol
1. Update `Last reviewed` with exact date.
2. Re-validate architecture map against current `App.tsx` wiring.
3. Re-check contracts in:
  - `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/table-variants/types.ts`
  - `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/filters/filter-types.ts`
  - `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/sort/sort-types.ts`
  - `/Users/madhav/Desktop/Madhav - CharterCRM - Main/src/app/components/add-lead/form-schema.ts`
4. Move resolved risks out of Section 7 and add newly discovered ones.
5. Keep file references absolute and concrete.

## 11) Assumptions
- Frontend prototype only; no production backend contract integration in this snapshot.
- Lead-management flow is the primary product path.
- Contacts page is currently secondary/unwired in main navigation.
