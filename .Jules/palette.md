## 2024-05-24 - Interactive Data Table Accessibility
**Learning:** Data tables with client-side sorting and filtering require explicit ARIA attributes (`aria-sort` on `<th>`, `aria-pressed` on filter toggles, `role="group"` for related filters, and `aria-label` for search placeholders) to communicate their stateful nature to assistive technologies.
**Action:** When building or enhancing data tables, ensure state-driven UI elements explicitly reflect their status via ARIA, rather than relying solely on visual cues or text content.
