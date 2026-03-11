## 2024-05-24 - Button Loading States
**Learning:** Conditionally changing text inside buttons during async operations causes undesirable layout shifts, making widths inconsistent and breaking visual stability.
**Action:** Always prefer using an `isLoading` prop on buttons to gracefully render an inline spinner next to the stable base text rather than swapping the button's content string.