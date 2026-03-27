## 2024-03-27 - Initializing Palette Journal\n**Learning:** Started keeping track of critical UX/a11y learnings.\n**Action:** Will document important insights here.

## 2024-03-27 - Settings Accordion Accessibility
**Learning:** React state-driven components acting as collapsible accordion sections (like in `settings-client.tsx`) need an explicit association via `aria-controls` linked to a static DOM element (like a wrapper `div` with an ID), and `aria-expanded` attributes on the toggle buttons to accurately communicate visibility changes to screen readers.
**Action:** When implementing expandable cards/accordions, always verify the presence of `aria-expanded` and `aria-controls`, and ensure the controlled content has a reliable `id`.
