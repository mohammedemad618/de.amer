## 2024-05-31 - Password Visibility Toggle UX
**Learning:** Users in Arabic (RTL) environments need password toggles positioned absolutely on the left (`left-3`), not the right, due to text direction. Using `aria-pressed` on the toggle button accurately communicates the "pressed" (shown) state to screen readers.
**Action:** Always verify physical button placement against the logical flow of RTL layouts when adding absolutely positioned icons inside inputs.
