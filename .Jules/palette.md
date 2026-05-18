## 2023-10-25 - Icon-Only Toggle Accessibility Pattern
**Learning:** Discovered a pattern in this application where grouped, icon-only toggle buttons lack semantic grouping (`role='group'`) and accessible names (`aria-label`, `aria-pressed`), relying only on visual cues and hover `title` attributes.
**Action:** Implemented semantic HTML grouping with `role='group'` and explicit `aria-label`/`aria-pressed` states on the settings view toggles. Will ensure all future toggle groups follow this structured accessibility pattern.
