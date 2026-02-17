# Palette's Journal

## 2024-05-23 - RTL Icon Spacing & Component Gaps
**Learning:** Even with `tailwindcss-rtl`, standard flex layouts need explicit logical properties for spacing. When placing an icon before text (visually right of text in RTL), use `me-2` (margin-inline-end) instead of `mr-2`. Also, key components like `Spinner` mentioned in documentation were missing from the codebase.
**Action:** Always verify component existence before usage, and strictly use logical properties (`ms`, `me`, `ps`, `pe`) for all spacing.
