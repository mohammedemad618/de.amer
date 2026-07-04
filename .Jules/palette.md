## 2024-07-04 - Accessible Group Toggle
**Learning:** State toggles lacking structural grouping (role="group") and semantic state identifiers (aria-pressed) fail to properly announce their mutual exclusivity and current active state to screen readers, making navigation confusing.
**Action:** Always wrap related view/state toggle buttons in a `role="group"` with an accessible label, and utilize `aria-pressed` on the individual buttons to definitively convey active context.
