## 2026-02-24 - Standardizing Button Loading States
**Learning:** Manual loading text updates (e.g., "Loading...") cause layout shifts and inconsistency. A centralized `isLoading` prop with a spinner provides a smoother, predictable UX, especially in RTL interfaces where icon placement (`me-2`) is critical.
**Action:** Always prefer `isLoading` prop on buttons over manual text manipulation.
