# Palette's Journal

## 2025-01-28 - [Interactive Inputs & Labels]
**Learning:** Nesting inputs inside labels breaks accessibility when adding interactive elements like password toggles. This violates HTML content models and confuses screen readers.
**Action:** Always use explicit `htmlFor` and `id` associations, separating `<label>` and `<input>` elements, especially for complex inputs.

## 2025-01-28 - [RTL Icon Positioning]
**Learning:** Standard absolute positioning (`right-0`) fails in RTL layouts.
**Action:** Use logical properties (`end-0`, `pe-10`) to ensure icons appear on the correct side regardless of text direction (LTR/RTL).
