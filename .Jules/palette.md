## 2024-05-17 - [Accessible Icon Buttons & Disabled Opacity]
**Learning:** Icon-only buttons frequently lack explicit labels, making them inaccessible to screen readers, while disabled states with 50% opacity can fail contrast guidelines and appear too faint.
**Action:** Always provide explicit labels for icon-only buttons via `aria-label` (and `title` for visual tooltips), set `aria-hidden="true"` on their child SVGs, and prefer a minimum of 70% opacity for disabled interactive elements to maintain contrast and readability.
