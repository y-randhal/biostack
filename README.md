# BioStack - Biological Data Curation Platform

## Architectural Decisions

### 1. Monorepo with Nx
**Why?** Type sharing between front-end and back-end, incremental builds, and automatic dependency graph.

### 2. Shared Types Library
**Why?** Ensures that the Python API and React front-end use the same data contracts, eliminating integration bugs.

### 3. Clean Architecture in Domain Layer
**Why?** Biomarker validation logic is framework-independent, facilitating:
- Isolated unit tests
- Reuse between front-end (client-side validation) and back-end
- Future framework migration without rewriting business rules

### 4. Pure Functions for Validation
**Why?** Predictability, testability, and functional composition. No side effects.

### 5. Longevity Ranges vs. Clinical Reference
**Why?** Standard clinical ranges indicate "absence of disease". Longevity ranges indicate "optimal health". Product competitive differentiator.

### 6. TypeScript Strict + Pydantic
**Why?** Strict typing on both sides of the stack prevents runtime errors and serves as living documentation.

## Commands

```bash
# Install dependencies
pnpm install

# Run front-end
npx nx serve biostack-web

# Run back-end
cd apps/biostack-api && uvicorn src.main:app --reload

# Run tests
npx nx test biomarker-domain

# Production build
npx nx build biostack-web
```