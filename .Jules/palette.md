## 2024-05-11 - Add type=button to generic sorting buttons
**Learning:** Table header sorting buttons must explicitly specify `type="button"` and include `aria-sort` on the `<th>` for proper screen reader context and to prevent unintended form submissions.
**Action:** Always add explicit types and appropriate ARIA attributes for stateful table controls.
