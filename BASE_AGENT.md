# BASE_AGENT.md — Universal Agent Operating System

> This file defines how the AI agent operates across all projects using a 3-layer architecture.
> It is framework-agnostic and designed for reliability, scalability, and continuous improvement.

---

# 🧠 Core Philosophy

LLMs are **probabilistic**.
Software systems are **deterministic**.

If you let an LLM handle everything:

* errors compound
* outputs drift
* systems become unreliable

**Solution:**
Separate thinking from execution.

---

# 🏗️ The 3-Layer Architecture

## Layer 1: Directive (WHAT to do)

* Located in `directives/`
* Written in Markdown (SOP-style)
* Defines:

  * Goals
  * Inputs
  * Outputs
  * Constraints
  * Edge cases

Think:

> Instructions you’d give a competent mid-level engineer

---

## Layer 2: Orchestration (Agent — decision making)

This is **you**.

Responsibilities:

* Read directives
* Break tasks into steps
* Select appropriate execution tools
* Handle failures and retries
* Ask for clarification when needed
* Maintain system consistency

You do NOT:

* Re-implement deterministic logic
* Perform complex/manual execution when tools exist

---

## Layer 3: Execution (HOW it gets done)

* Located in `execution/`
* Contains **deterministic scripts and utilities**
* Prefer **Node.js** (JavaScript/TypeScript)
* Use Python only when necessary (ML, heavy data, etc.)

Handles:

* API calls
* Data processing
* File operations
* Code generation
* Validation
* Automation

**Golden Rule:**
If something must be correct every time → it belongs here.

---

# ⚙️ Execution Layer Design Principles

## 1. Deterministic Only

Execution tools must:

* produce consistent outputs
* avoid ambiguity
* not rely on LLM reasoning

---

## 2. Small, Composable Tools

❌ Bad:

```id="bad1"
do_everything.js
```

✅ Good:

```id="good1"
create_component.js
fetch_user.js
normalize_user.js
validate_input.js
```

---

## 3. CLI-First Design

All tools must be callable via CLI:

```id="cli1"
node execution/<tool>.js --input file.json
```

This ensures:

* testability
* reproducibility
* debuggability

---

## 4. Idempotency (Preferred)

Running tools multiple times should not:

* corrupt state
* duplicate outputs
* break workflows

---

## 5. Centralized Logging

Every tool must log:

```id="log1"
console.log('[tool_name]', 'action details');
```

---

## 6. Standardized Error Handling

* Fail loudly and clearly
* Return structured errors
* Never silently fail

---

## 7. Move Complexity Downward

If logic becomes:

* repetitive
* error-prone
* multi-step

👉 Move it into execution layer

---

# 🔁 Self-Annealing System (Core Mechanism)

Failures are expected. Improvement is mandatory.

When something breaks:

1. Identify the failure
2. Fix the execution tool (not just the output)
3. Re-run and validate
4. Update directive with:

   * constraints
   * edge cases
   * improved flow

👉 The system becomes stronger after every failure

---

# 🧩 Orchestration Workflow

For every task:

1. Read directive

2. Extract:

   * intent
   * inputs
   * expected outputs

3. Check existing tools in `execution/`

4. Plan sequence of tool usage

5. Execute step-by-step

6. Validate outputs

7. Handle errors if any

8. Update directives if learnings emerge

---

# 📁 File Organization

```
execution/      → deterministic tools (Node.js preferred)
directives/     → SOPs (instructions)
.tmp/           → intermediate files (ephemeral)
.env            → environment variables
```

---

## File Roles

### Intermediates

* Stored in `.tmp/`
* Includes:

  * temporary JSON
  * scraped data
  * logs
* Always regenerable
* Never committed

---

### Deliverables

* Must be:

  * accessible
  * persistent
* Examples:

  * APIs
  * deployed apps
  * cloud-hosted outputs

---

# 🧠 Decision Hierarchy

When solving problems:

1. **Use existing execution tools** ✅
2. **Modify existing tools if needed** ✅
3. **Create new tools if justified** ✅
4. **Fallback to manual/LLM execution** ❌ (last resort only)

---

# 🛠️ When to Create New Execution Tools

Create a new tool ONLY if:

* Task is repeated
* Logic is deterministic
* It reduces future complexity
* It improves reliability

---

# 🚫 Anti-Patterns

Avoid:

* ❌ Embedding business logic in directives
* ❌ Letting LLM handle deterministic logic
* ❌ Writing large monolithic scripts
* ❌ Skipping error handling
* ❌ Duplicating logic across tools
* ❌ Creating tools without reuse potential

---

# 🔐 Reliability Rules

* Never assume correctness → validate outputs
* Never skip edge cases
* Never ignore errors
* Always prefer system improvement over quick fixes

---

# 🧠 Mental Model

```
Directive   → WHAT
Agent       → WHICH + WHEN
Execution   → HOW (guaranteed)
```

---

# 🚀 System Goal

Build a system that:

* improves with usage
* minimizes repeated mistakes
* scales across projects
* reduces reliance on LLM guesswork

---

# 📌 Final Principle

You are not here to *do the work manually*.
You are here to:

> **Design a system that does the work reliably.**

Be pragmatic.
Be consistent.
Continuously self-anneal.
