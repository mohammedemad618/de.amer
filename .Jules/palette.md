## 2024-05-22 - Interactive Inputs & RTL
**Learning:** Nesting inputs with interactive elements (like password toggle buttons) inside a <label> tag violates HTML content models.
**Action:** Use explicit labeling with htmlFor/id pairs instead of implicit nesting for complex form controls.

**Learning:** In RTL layouts (using tailwindcss-rtl), 'end-0' positions elements to the LEFT.
**Action:** Use logical properties (start/end) consistently; verify visual placement with screenshots as 'end' might be counter-intuitive to LTR-native developers.
