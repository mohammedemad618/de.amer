## 2025-05-30 - Interactive Inputs Accessibility
**Learning:** Nesting `input` elements inside `label` prevents adding other interactive controls (like show/hide password toggles) without violating HTML content models.
**Action:** Always separate `label` and `input` using `htmlFor` and `id` when the input requires adjacent interactive elements. Use a wrapper `div` for layout.

## 2025-05-30 - RTL Input Icons
**Learning:** For inputs with end-aligned icons in a `tailwindcss-rtl` environment, use `pe-10` (padding-end) on the input and `end-0` (inset-inline-end) on the icon wrapper.
**Action:** Use these logical properties instead of `pr-10` or `right-0` to ensure correct layout in both LTR and RTL (Arabic) contexts.
