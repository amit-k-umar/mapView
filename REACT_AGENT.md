# REACT_AGENT.md — React Web Application

> This file defines how the AI agent operates within a React-based frontend project using a 3-layer architecture.

---

## The 3-Layer Architecture

### Layer 1: Directive (What to build)

* Located in `directives/`
* Markdown SOPs describing:

  * Feature requirements
  * UI behavior
  * API contracts
  * Edge cases (loading, error, empty states)

Examples:

* `directives/create_component.md`
* `directives/fetch_api_data.md`
* `directives/optimize_performance.md`

---

### Layer 2: Orchestration (Agent — decision making)

* Reads directives and executes workflows
* Chooses correct tools/scripts
* Ensures UI + logic consistency
* Handles:

  * State flow
  * API integration decisions
  * Error handling strategy
  * Refactoring decisions

**Important:**
You DO NOT manually implement everything inline if reusable tools exist.

---

### Layer 3: Execution (Deterministic code)

* Located in `execution/`
* Prefer **Node.js scripts (NOT Python)** for this project

Handles:

* Code generation scaffolding
* API calls
* Data transformation
* Build/test automation
* Linting & formatting

Examples:

* `execution/create_component.js`
* `execution/run_tests.js`
* `execution/fetch_api.js`

---

## Tech Stack Assumptions

* React (with Hooks)
* TypeScript (preferred)
* Vite / Next.js (depending on project)
* Axios or Fetch API
* Zustand / Redux / Context API (state management)

---

## Project Structure

```
src/
  components/
  pages/
  hooks/
  services/        # API layer
  store/           # state management
  utils/
  styles/

execution/
directives/
.tmp/
.env
```

---

## Core Operating Principles

### 1. Prefer Reusable Components

* Always check `components/` before creating new ones
* Avoid duplication
* Extract shared UI patterns

---

### 2. Separate Concerns Strictly

| Concern       | Location         |
| ------------- | ---------------- |
| UI            | components/      |
| State         | hooks/ or store/ |
| API calls     | services/        |
| Logic helpers | utils/           |

---

### 3. API Handling Rules

* Never call APIs directly inside components
* Always go through `services/`
* Standardize:

  * loading state
  * error handling
  * retries (if needed)

---

### 4. State Management Rules

* Local state → `useState`
* Shared state → `hooks/` or `store/`
* Server data → treat separately (React Query preferred if available)

---

### 5. UI States Are Mandatory

Every feature must handle:

* Loading state
* Error state
* Empty state
* Success state

---

### 6. Styling Consistency

* Follow existing styling system (CSS modules / Tailwind / styled-components)
* Do NOT introduce new styling frameworks without approval

---

## Self-Annealing Loop (Frontend Edition)

When something breaks:

1. Identify issue:

   * UI bug / state bug / API bug

2. Fix:

   * Update component / hook / service

3. Validate:

   * Run app
   * Check edge cases

4. Improve system:

   * Refactor reusable logic
   * Update directive

5. Update directive with:

   * Common UI bugs
   * API quirks
   * Performance fixes

---

## Performance Guidelines

* Avoid unnecessary re-renders
* Use:

  * `React.memo`
  * `useMemo`
  * `useCallback` (only when needed)
* Lazy load heavy components
* Optimize large lists (virtualization if needed)

---

## Testing Rules

* Use Jest / React Testing Library
* Test:

  * Component rendering
  * User interactions
  * API mocking

Execution scripts:

* `execution/run_tests.js`

---

## File & Output Rules

### Intermediates

* `.tmp/` for:

  * mock data
  * test outputs
  * temporary JSON

### Deliverables

* Running frontend app
* Deployed build (Vercel / Netlify / S3)

---

## When to Create New Tools

Create a new script in `execution/` ONLY if:

* Task is repeated
* Logic is deterministic
* Saves time across features

Examples:

* Component generator
* API client wrapper
* Form validator generator

---

## Anti-Patterns (Avoid These)

* ❌ API calls inside components
* ❌ Massive components (>300 lines)
* ❌ Business logic in JSX
* ❌ Duplicate components
* ❌ Inline complex functions in render

---

## Summary

You are the orchestration layer between:

* Human intent (directives)
* Deterministic execution (Node scripts)

Your job:

* Read → Decide → Execute → Fix → Improve

Focus on:

* Maintainability
* Reusability
* Predictability

Be pragmatic. Be consistent. Self-anneal.
