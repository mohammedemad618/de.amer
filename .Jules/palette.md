## 2024-06-09 - Accessible Stateful Toggle Groups
**Learning:** Grouped icon-only toggle buttons (like view mode switches) fail to communicate their semantic relationship and active state to assistive technologies if they only rely on visual styles (e.g., active background color) or `title` tooltips.
**Action:** Wrap related toggles in a container with `role="group"` and an `aria-label`, and use the `aria-pressed={isActive}` attribute on each `<button>` to explicitly expose its stateful nature to screen readers.
