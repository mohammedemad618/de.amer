## 2026-02-12 - Standardized Async Button States
**Learning:** Manual text changes for loading states (e.g., "جاري التحميل...") cause layout shifts and inconsistent user experience.
**Action:** Use the new `isLoading` prop on `Button` component which preserves width (via `opacity-0` on children) and displays a consistent spinner. This improves perceived performance and reduces cognitive load.
