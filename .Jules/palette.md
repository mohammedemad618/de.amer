## 2024-07-02 - Accessible View Mode Toggles
**Learning:** Grouped toggle buttons like view mode switches (Grid/List) lack inherent context for screen readers when built with individual `button` elements, and icon-only buttons often lack accessible names.
**Action:** Wrap grouped toggles in a container with `role='group'` and an `aria-label`, use `aria-pressed` on individual buttons to indicate active state, provide `aria-label` for icon-only buttons, and set `aria-hidden='true'` on their inner SVGs.
