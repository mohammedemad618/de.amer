## 2024-06-18 - Input Fields and Stateful Buttons Accessibility
**Learning:** Inputs using only placeholders require an explicit `aria-label` for screen reader accessibility. Stateful toggle buttons like filter buttons need `aria-pressed` to communicate their current state.
**Action:** Added `aria-label` to search inputs and `aria-pressed` to filter toggle buttons in dashboard and settings components. Will ensure these attributes are present for similar components in the future.
