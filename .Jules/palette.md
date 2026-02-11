## 2024-05-23 - Radix UI Slot Composition Constraints
**Learning:** Radix UI's `Slot` component (via `asChild` prop) merges props onto its immediate child and expects a single element. This prevents injecting sibling elements like loading spinners inside the wrapper when `asChild` is active.
**Action:** When adding internal UI elements to a component using `Slot`, conditionally render them only when `!asChild` is true, or redesign the component to avoid `Slot` for those states.

## 2024-05-23 - Logical Properties for RTL Support
**Learning:** In a bi-directional application using `tailwindcss-rtl`, physical spacing utilities like `mr-2` break layout in RTL contexts. Logical properties are essential.
**Action:** Always use logical property utilities (e.g., `me-2` for margin-inline-end, `ps-4` for padding-inline-start) instead of physical direction utilities (`mr-2`, `pl-4`) to ensure correct spacing in both LTR and RTL modes.
