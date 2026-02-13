# Palette's Journal - UX & Accessibility Learnings

## 2024-02-13 - Async Button States & Layout Stability
**Learning:** When adding loading states to buttons, simply replacing text with a spinner causes layout shifts if the widths differ. Users perceive this as "jank".
**Action:** Use `opacity-0` on the button text to preserve its width in the DOM, and overlay the spinner absolutely. This maintains the button's dimensions perfectly during the loading state transition.
