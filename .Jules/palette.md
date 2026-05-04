
## 2024-05-15 - [Accessible View Mode Toggles]
**Learning:** The view mode toggle buttons in `settings-client.tsx` relied only on the `title` attribute for accessibility. For grouped stateful toggle buttons, relying only on `title` is insufficient.
**Action:** When implementing grouped toggle buttons, always wrap them in a `role='group'` container with an `aria-label`, use `aria-label` on individual buttons for screen readers, and add `aria-pressed` to indicate active state accurately.
