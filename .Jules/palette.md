## 2026-05-07 - View Mode Toggle Accessibility
**Learning:** Grouped icon-only toggle buttons require multiple layers of accessibility: `role='group'` with `aria-label` on the container, `aria-pressed` to denote active state, `aria-label` for screen reader naming (alongside visual `title` tooltips), and `aria-hidden='true'` on decorative SVGs.
**Action:** Always verify icon-only grouped toggles have complete semantic context, especially in RTL/Arabic interfaces where accessible names must match the UI language.
