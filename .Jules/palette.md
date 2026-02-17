## 2025-02-18 - [Centralizing Async Loading States]
**Learning:** Manually managing loading text and disabled states across multiple components leads to inconsistent UX and code duplication. Centralizing this logic in the base `Button` component simplifies usage and enforces accessibility (`aria-busy`).
**Action:** Always look for opportunities to lift state/logic like loading indicators into the base component library rather than repeating it in consumers.
