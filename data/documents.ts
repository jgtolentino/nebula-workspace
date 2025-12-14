import { DocFile } from '../types';

export const documents: DocFile[] = [
  {
    path: 'docs/GROUND_TRUTH.md',
    folder: 'docs',
    name: 'GROUND_TRUTH.md',
    content: `# Nebula — Ground Truth Documentation

This document set is the canonical source of truth for:
- Product scope (Nebula Business = Notion Business parity)
- UI/UX design system and handoff rules (Figma Dev Mode + Variables)
- Architecture (Supabase RLS + Docker MCP tool plane + local model runner)
- Operational readiness (deploy, upgrade, backup/restore, observability)
- Spec-driven delivery (GitHub Spec Kit alignment)

## Canonical decisions (non-negotiable)
1) Security model is DB-enforced RLS first (Supabase), not “UI permissions”.
2) Tokenization: Figma Variables are the source of truth for design tokens; engineers must use Dev Mode variable code syntax where available.
3) Tooling plane is containerized and governed: Docker MCP Gateway runs MCP servers in isolated containers with logging/call tracing.
4) Local inference is supported via Docker Model Runner using OpenAI-compatible APIs (swap local/cloud without app rewrites).
5) Delivery is Spec-Driven Development: Constitution → Spec → Plan → Tasks → Implement via Spec Kit workflow.

## How to read
- Start with: memory/constitution.md
- Then: docs/PRODUCT_SCOPE_NOTION_BUSINESS_PARITY.md
- Then: docs/DESIGN_SYSTEM.md + docs/DEV_HANDOFF.md
- Then: docs/ARCHITECTURE.md + docs/SECURITY_RLS.md
- Then: docs/OPS_RUNBOOK.md + docs/CI_CD.md
- Finally: specs/001-nebula-business/{spec,plan,tasks}.md`
  },
  {
    path: 'docs/PRODUCT_SCOPE_NOTION_BUSINESS_PARITY.md',
    folder: 'docs',
    name: 'PRODUCT_SCOPE_NOTION_BUSINESS_PARITY.md',
    content: `# Nebula Business — Notion Business Parity Scope

Nebula Business targets the same “growing org” capability set as Notion Business:
- Private teamspaces (not discoverable unless added)
- Permission groups for role/department-based access
- Advanced teamspace permission overrides
- SAML SSO (Business+)
- Unlimited charts + integrations (Business/Enterprise)
- Forms with conditional logic (Business/Enterprise)
- Page history depth (Business commonly cited as 90 days)
- Guest scale (commonly cited up to 250 guests)

## Explicit exclusions (Enterprise-only in Nebula)
- Customer-facing audit log export + SIEM/DLP connectors (Enterprise tier later). (Notion positions heavier governance in Enterprise.)

## Nebula Business feature list (authoritative)
### Access control
- Teamspaces: open/closed/private
- Groups: create/manage groups; assign groups to teamspaces/pages/databases
- Permissions: per-teamspace overrides; per-page permission levels

### Databases
- Schema-owner vs content-editor separation (content editors can edit rows, not schema/views)
- Row-level assignment restrictions (server-enforced)

### Identity
- SAML SSO
- Guests supported with explicit sharing boundaries

### Workflows
- Forms w/ conditional logic → database record creation
- Unlimited chart views
- Integrations framework (webhooks/connectors)

### AI
- Search + summarization + drafting + database autofill (AI is additive; app usable without AI)

## Success criteria
- Each feature has a server-side enforcement story (RLS or equivalent)
- Each UI surface has loading/empty/error states
- Each permission has deterministic tests`
  },
  {
    path: 'docs/DESIGN_SYSTEM.md',
    folder: 'docs',
    name: 'DESIGN_SYSTEM.md',
    content: `# Nebula Design System — Source of Truth

## Source of truth hierarchy
1) Figma Variables (tokens) — canonical values and modes
2) Figma Dev Mode Inspect — canonical measurements/specs
3) Code tokens (CSS vars / Tailwind theme) must map 1:1 to Figma variables

## Dev Mode requirements
- Engineers must use Variables in Dev Mode and open variable details when tokens appear in code snippets.

## Token taxonomy (required)
- Color: semantic (bg/surface/text/border/brand/critical/success/warn)
- Typography: font family, sizes, line heights, weights
- Spacing: 4/8px grid; component padding and layout gaps
- Radius, shadow, z-index, motion
- Modes: light/dark (and future “brand themes”)

## Component inventory (required)
Navigation
- Sidebar (collapsible), topbar, breadcrumbs, command palette
Core UI
- Button (variants, sizes, loading), Input, Select, MultiSelect, Checkbox, Toggle, Tabs
Data
- Table, filters, chips, pagination, empty states, skeleton loaders, error states
Overlays
- Modal, Drawer, Popover, Tooltip
Editor blocks (Notion-class)
- Paragraph, heading, callout, divider, checklist, table block, embed block
Collaboration
- Presence avatars, cursors, activity indicators

## Interaction rules (required)
- Every component must include: default/hover/pressed/focus/disabled/loading
- Keyboard navigation is mandatory for all primary flows
- Focus rings follow tokenized style; never removed without replacement

## Accessibility (required)
- Contrast targets at least WCAG AA for text
- Logical tab order
- ARIA patterns for menus, dialogs, tables`
  },
  {
    path: 'docs/DEV_HANDOFF.md',
    folder: 'docs',
    name: 'DEV_HANDOFF.md',
    content: `# Nebula Developer Handoff — Ground Rules

## Dev Mode is the handoff surface
Dev Mode exists to smooth handoff by translating designs into code faster.
Design handoff includes inspectable measurements/specs and production-ready snippet generation.

## Handoff artifacts (must exist before “ready for dev”)
- Component inventory + variant/state matrix
- Token mapping: Figma Variable → CSS var/Tailwind token name
- Page-level route map + responsibilities
- Required API contracts (inputs/outputs)
- Analytics event list
- Accessibility checklist per major component

## Using Figma Make as a handoff assistant
Figma explicitly recommends using Make to generate “production-ready code snippets” as a handoff interface.`
  },
  {
    path: 'docs/ARCHITECTURE.md',
    folder: 'docs',
    name: 'ARCHITECTURE.md',
    content: `# Nebula Architecture — Ground Truth

## High-level system
Frontend
- Web app (Next.js/React equivalent), tokenized UI, editor + database views

Backend
- Supabase Auth + Postgres
- RLS policies enforce all data access
- Optional: Edge Functions for server-only workflows

Tool plane (AI + connectors)
- Docker MCP Gateway: runs MCP servers in isolated Docker containers with restricted privileges and built-in logging/call tracing.
- Docker MCP Toolkit: setup/manage/run containerized MCP servers with secure defaults.

Local inference (optional)
- Docker Model Runner: OpenAI-compatible API endpoints for local LLM inference; supports inference engines (llama.cpp, vLLM).

## Key architectural constraints
- No tool can bypass MCP Gateway (single controlled egress)
- No authorization logic may live only in the UI; RLS is mandatory
- Model integration must be swappable (local via Model Runner vs cloud)

## Data domains
- Identity: users, orgs, memberships
- Spaces: teamspaces, pages, blocks
- Databases: db schemas, properties, views, rows
- Collaboration: presence, change events
- Audit (Business-internal): event stream for support/debug (Enterprise audit export later)`
  },
  {
    path: 'docs/SECURITY_RLS.md',
    folder: 'docs',
    name: 'SECURITY_RLS.md',
    content: `# Nebula Security Model — Supabase RLS First

## Principle
All authorization is enforced at the database with Row Level Security.

## Auth integration
Supabase Auth uses JWTs and integrates naturally with RLS for authorization.

## RLS patterns (canonical)
- Always explicitly check authentication where needed because auth.uid() returns null when unauthenticated.
- Typical policy shape:
  - Teamspace membership check
  - Page permission check
  - Row-level assignment check

## Required tenancy fields
Every user-owned or workspace-owned row MUST include:
- org_id
- workspace_id (teamspace)
- created_by (user id)
- optional: assigned_to (user id)

## Required test coverage
- Unit tests for policy functions (if using SQL helpers)
- Integration tests: authenticated user cannot access unauthorized org/workspace/page/row`
  },
  {
    path: 'docs/OPS_RUNBOOK.md',
    folder: 'docs',
    name: 'OPS_RUNBOOK.md',
    content: `# Nebula Ops Runbook — Production Readiness

## Tool governance plane (mandatory)
- Run MCP servers via Docker MCP Gateway to isolate tools and ensure logging/call tracing.
- Use Docker MCP Toolkit to standardize setup/management with secure defaults.

## Local inference (optional)
- Run local models via Docker Model Runner; integrate using OpenAI-compatible APIs.

## Backup/restore
- Postgres backups (daily + PITR if enabled)
- Verify restore drills (RPO/RTO targets defined in spec)
- Store encrypted backups

## Observability
- Structured logs (request_id, user_id, org_id)
- Tool call logs from MCP Gateway are part of the audit trail
- Metrics: latency, error rate, DB saturation

## Incident response
- Severity rubric
- Rollback steps
- Data integrity checks`
  },
  {
    path: 'docs/CI_CD.md',
    folder: 'docs',
    name: 'CI_CD.md',
    content: `# Nebula CI/CD — Ground Rules

## Required pipeline stages
- lint + typecheck
- unit tests
- e2e smoke test
- build
- migration validation (no drift)
- security checks (dependency scan, secret scan)

## Spec-driven gates
Changes are not “ready” unless:
- spec acceptance criteria are met
- tasks are complete and verified
- docs updated (this bundle stays authoritative)`
  },
  {
    path: 'memory/constitution.md',
    folder: 'memory',
    name: 'constitution.md',
    content: `# Nebula Constitution (Business Tier)

## Purpose
Nebula is a Notion-class workspace built for teams and organizations, with strict access controls, safe database collaboration, and an AI tool layer that is governed and containerized.

## Non-negotiables
1) RLS-first authorization in Supabase (no UI-only auth).
2) Tokenized design system: Figma Variables are canonical; Dev Mode variable code syntax is used in code.
3) Tool governance: MCP servers must run via Docker MCP Gateway (isolated containers + logging/tracing).
4) Model portability: local inference via Docker Model Runner (OpenAI-compatible) is supported and cloud is swappable.
5) Spec-driven delivery using Spec Kit phases.

## Anti-goals
- Shipping features without deterministic permission tests
- Hard-coded design values when token exists
- Tools that bypass governance plane`
  },
  {
    path: 'specs/001-nebula-business/spec.md',
    folder: 'specs',
    name: 'spec.md',
    content: `# Spec — Nebula Business (Notion Business Parity)

## Outcomes
Ship Nebula Business with:
- Private teamspaces
- Permission groups
- Advanced permission overrides
- SAML SSO
- Unlimited charts + integrations
- Forms w/ conditional logic
- 90-day history + ~250 guest scalability (parity target)

## User journeys (acceptance)
J1 Private teamspace is undiscoverable unless added.
J2 Group-based permissions apply across pages/teamspaces.
J3 Database content editors can edit rows but not schema/views.
J4 Row-level “assigned-to” enforcement is server-side.
J5 SAML SSO login works and respects org membership.
J6 Forms w/ logic write to DB; charts render without cap.
J7 AI is additive; core app works without AI.

## Definition of Done
- All permissions are enforced by RLS and tested.
- All pages have loading/empty/error states.
- Design token mapping complete and verified in Dev Mode.`
  },
  {
    path: 'specs/001-nebula-business/plan.md',
    folder: 'specs',
    name: 'plan.md',
    content: `# Plan — Nebula Business

## Phase 1: Foundations
- Implement org/workspace/teamspace schema
- Implement RLS policies and tests
- Implement groups + permission resolution

## Phase 2: UX + workflow parity
- Private teamspace UX + membership management
- Database roles (schema owner vs content editor)
- Forms w/ conditional logic
- Charts + integrations framework

## Phase 3: Identity + AI + tool plane
- SAML SSO integration
- AI tool layer behind Docker MCP Gateway
- Optional local inference via Docker Model Runner

## Phase 4: Production readiness
- Observability + runbooks
- Backup/restore drills
- CI/CD gates`
  },
  {
    path: 'specs/001-nebula-business/tasks.md',
    folder: 'specs',
    name: 'tasks.md',
    content: `# Tasks — Nebula Business

## Access control
- [ ] Add teamspace types (open/closed/private) and membership rules
- [ ] Implement permission groups and assignment UI
- [ ] Implement permission evaluation service (server-side)
- [ ] RLS: enforce membership and permissions on all relevant tables
- [ ] Tests: permission matrix integration tests

## Databases
- [ ] Implement database roles: owner vs content editor
- [ ] RLS: prevent schema/view mutation by content editor
- [ ] Row-level assignment enforcement + tests

## Workflows
- [ ] Forms w/ conditional logic → DB writes
- [ ] Charts module (unlimited, pagination safe)
- [ ] Integrations framework (webhook + connector pattern)

## Identity
- [ ] SAML SSO support and org enforcement

## Tool plane + AI
- [ ] Docker MCP Gateway baseline + tool allowlist
- [ ] Model Runner optional integration via OpenAI-compatible endpoint

## Production
- [ ] Ops runbook complete
- [ ] CI/CD gates enforced
- [ ] Backup/restore drill pass`
  },
  {
    path: 'docs/GROUND_TRUTH_NEBULA.md',
    folder: 'docs',
    name: 'GROUND_TRUTH_NEBULA.md',
    content: `# Nebula — Ground Truth (Business Tier)
Version: 1.0
Status: Canonical source of truth
Scope: Nebula Business (Notion Business parity) + productionization standards

---

## 0. What this document is

This is the single source of truth for:
- Product scope: Nebula Business parity with Notion Business (capability targets and explicit exclusions)
- UI/UX contract: tokens/components/states/accessibility, with Figma Variables + Dev Mode as the canonical design interface
- Architecture: Supabase Auth + Postgres with RLS-first enforcement
- Tool governance plane: Docker MCP Gateway + Docker MCP Toolkit for tool discovery and controlled tool execution
- Local inference: Docker Model Runner with OpenAI-compatible endpoints
- Delivery method: Spec-Driven Development using GitHub Spec Kit phases/commands

If something conflicts with this document, this document wins.

---

## 1. Constitution (non-negotiables)

### 1.1 Security model
1) **RLS-first authorization**: all sensitive authorization rules must be enforced in Postgres Row Level Security (not “UI-only permissions”).
2) Auth tokens are required for user-context data access; assume unauthenticated requests yield \`auth.uid() = null\` and must be handled explicitly in policies.

### 1.2 Design system contract
1) **Figma Dev Mode + Variables are canonical** for tokens and inspect values. Dev Mode exists specifically for developer inspection/navigation, and Variables in Dev Mode expose token code syntax.
2) **No hard-coded values** when a token exists (colors, spacing, typography, radii, shadows, motion).

### 1.3 Tool governance
1) All agent/tool calls must go through **Docker MCP Gateway** (single proxy) running MCP servers in isolated Docker containers with restricted privileges plus built-in logging/call tracing.
2) Tool onboarding/discovery uses **Docker MCP Toolkit/Catalog**.
3) “Direct tool calls” that bypass the gateway are forbidden.

### 1.4 Model portability
1) Local inference must be supported via **Docker Model Runner** and integrated through **OpenAI-compatible APIs** so app code can swap local/cloud without rewrites.

### 1.5 Delivery method
Nebula uses Spec-Driven Development: Constitution → Specify → Plan → Tasks → Implement via GitHub Spec Kit commands and artifacts.

---

## 2. Product scope: Nebula Business parity (authoritative)

Nebula Business targets the “growing org” feature set commonly associated with Notion Business:
- **Up to 250 guests** (parity target)
- **90-day page history** (parity target)
- **Unlimited file uploads** on paid tiers (parity expectation)
- **Integrations + unlimited chart views** for Business/Enterprise class workflows

### 2.1 Business features (Must Ship)

#### Access control & org structure
- Teamspaces: open / closed / private
- Private teamspaces: **undiscoverable unless explicitly added**
- Groups: permission groups for role/department sharing
- Advanced permission overrides per teamspace/page/database

#### Databases (safe collaboration)
- Role split: **Database Owner** (schema/views) vs **Content Editor** (rows only)
- Row-level assignment: “assignee sees only assigned rows” (server enforced)

#### Workflows
- Forms with conditional logic → writes to database
- Charts/views: unlimited chart views (no caps)
- Integrations framework (connectors/webhooks) aligned to “Business unlocks integrations”

#### Identity
- SSO capability target: Business-grade SSO support (SAML-class parity target)
- Guests: explicit page/database-level invite boundaries

#### AI
- AI features are additive: app remains usable without AI
- AI scope includes: summarize, draft, extract, and search across workspace (and optionally connected sources)

### 2.2 Explicit exclusions (Not in Business)
These are reserved for Nebula Enterprise:
- Enterprise-grade governance controls like exportable audit logs / deeper compliance integrations (Enterprise tier posture)

---

## 3. UX & design system (ground truth)

### 3.1 Source of truth order
1) Figma Variables (token values + modes)
2) Figma Dev Mode Inspect (measurements/specs)
3) Code tokens must map 1:1 to Figma Variables (CSS vars/Tailwind/etc.)

**Rule:** If a value appears in a code snippet in Dev Mode, you must click the variable in Inspect to confirm its variable details/code syntax.

### 3.2 Token taxonomy (required)
- Color (semantic): bg/surface/text/border/brand/info/success/warn/danger
- Typography: font-family, sizes, line-heights, weights
- Spacing: layout grid + component spacing scale
- Radius, shadow, z-index
- Motion: duration/easing; reduced-motion mode
- Modes: light/dark (and future brand themes)

### 3.3 Component inventory (required)
Navigation
- Sidebar (collapsible), topbar, breadcrumbs, command palette
Core controls
- Button (variants/sizes/loading), Input, Select, MultiSelect, Checkbox, Toggle, Tabs
Data surfaces
- Table, filters, chips, pagination, sort, group, empty states, skeleton loaders, error states
Overlays
- Modal, Drawer, Popover, Tooltip
Editor blocks
- Paragraph, Heading, Callout, Divider, Checklist, Table block, Embed block
Collaboration UI
- Presence avatars/cursors, live status indicators

### 3.4 States (non-negotiable)
Every interactive element: default / hover / pressed / focus / disabled / loading
Every data surface: loading / empty / error (non-breaking layout)

### 3.5 Accessibility
- Keyboard navigation everywhere (tab order, ESC closes modals)
- Focus rings must exist (tokenized style)
- ARIA patterns for menus/dialogs/tables

---

## 4. System architecture (ground truth)

### 4.1 Backend: Supabase Auth + Postgres
- Supabase users are issued access tokens; RLS uses the token’s user context to restrict access.
- RLS policies must explicitly handle unauthenticated access (\`auth.uid()\` returns null).

### 4.2 Tool plane: Docker MCP Gateway + Toolkit
- MCP Gateway acts as centralized proxy, orchestrating MCP servers and managing configuration/credentials/access control.
- It runs MCP servers as isolated Docker containers and includes built-in logging + call tracing.
- Tool discovery and secure running is supported by Docker’s MCP Catalog/Toolkit.

### 4.3 Local inference: Docker Model Runner
- Docker Model Runner supports OpenAI-compatible APIs and can be used as a local endpoint for \`chat/completions\`.
- It supports inference engines like llama.cpp and vLLM.
- Compose integration note: Model Runner API can be accessed via a host-gateway alias when needed.

---

## 5. Data model (canonical)

### 5.1 Tenancy & identities (must exist)
- orgs
- users (Supabase Auth)
- memberships (org_id, user_id, role)
- teamspaces/workspaces (org_id, visibility, metadata)
- pages (org_id, teamspace_id, owner_id, permissions)
- blocks (page_id, type, props, order, content)
- databases (org_id, teamspace_id)
- db_properties (database_id, schema definition)
- db_views (database_id, view definition)
- db_rows (database_id, row data, assigned_to)
- attachments (org_id, owner_id, storage pointer)
- events (support/debug stream; Enterprise audit export later)

### 5.2 Required columns for RLS
Every row tied to tenant scope must include:
- org_id
- teamspace_id (or workspace_id)
- created_by
Optional for row restrictions:
- assigned_to

---

## 6. RLS policy standards (canonical)

### 6.1 Policy shape
- Policies must explicitly guard authentication if required because unauthenticated \`auth.uid()\` is null.
- Use helper functions for permission checks to keep policies consistent.

### 6.2 Minimum tests
- Anonymous user cannot access protected tables
- Authenticated user can only read/write within org/teamspace membership
- Content Editor cannot mutate db schema/views
- Assigned-only row access is enforced server-side

---

## 7. Production readiness (GA gates)

### 7.1 Reliability
- Health checks cover app + DB + tool plane
- Backups + restore drills documented and executed

### 7.2 Observability
- Structured logs with request correlation
- Tool call logs/traces via MCP Gateway are retained for debugging

### 7.3 Release engineering
- CI gates: lint, typecheck, tests, build, migration checks, secret scan
- Upgrade playbook documented

---

## 8. Delivery: GitHub Spec Kit alignment (authoritative)

Nebula delivery MUST follow Spec Kit workflow and artifacts:
- Constitution (this section)
- Spec (feature spec)
- Plan (technical plan)
- Tasks (executable tasks)
This maps to Spec Kit commands/workflow described by GitHub Spec Kit.

### 8.1 Required repo artifacts
- \`memory/constitution.md\` (or keep constitution embedded here + generate it)
- \`specs/001-nebula-business/spec.md\`
- \`specs/001-nebula-business/plan.md\`
- \`specs/001-nebula-business/tasks.md\`

---

## 9. Appendices

### 9.1 Environment contract (minimum)
App:
- SUPABASE_URL
- SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY (server-only; never shipped to client)
Tool plane:
- MCP_GATEWAY_URL
- MCP_GATEWAY_AUTH (if enabled)
Model:
- MODEL_PROVIDER = (model-runner|cloud)
- MODEL_RUNNER_BASE_URL (OpenAI-compatible)

### 9.2 Compliance notes
- “Notion Business parity targets” are derived from Notion’s published plan features (page history, uploads) and Notion guidance on integrations and unlimited chart views.
- The AI/tool plane is governed through Docker’s documented agentic AI stack (MCP Gateway + Model Runner + Toolkit).`
  }
];
