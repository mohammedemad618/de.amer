## 2024-06-13 - Accessible Toggle Groups
**Learning:** When implementing grouped toggle buttons (e.g., view mode switches), they require specific ARIA attributes for screen readers to understand their relationship and state.
**Action:** Wrap grouped toggles in a container with `role="group"` and an `aria-label`. Use the `aria-pressed={isActive}` attribute on the individual buttons to accurately indicate their active state to assistive technologies.
