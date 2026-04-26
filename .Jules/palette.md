## 2024-05-17 - [Add ARIA attributes to grouped view mode toggles]
**Learning:** For stateful grouped UI elements like view mode switches (grid vs list), screen readers need semantic context to understand their relationship and state.
**Action:** Always wrap grouped toggle buttons in a container with `role='group'` and an appropriate `aria-label`, and use `aria-pressed={isActive}` on the individual buttons to accurately indicate their active state to assistive technologies.
