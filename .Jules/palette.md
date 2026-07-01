## 2024-05-24 - Grouped Toggle Button Accessibility
**Learning:** Icon-only toggle buttons in groups often lack context for screen readers. Using `title` is insufficient; they require `role="group"` on the container with an `aria-label`, along with `aria-pressed` on the buttons themselves to indicate active state.
**Action:** Always wrap related stateful toggle buttons in a group container and explicitly map their active state to `aria-pressed`.
