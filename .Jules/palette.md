
## 2024-05-19 - Stable Loading States on Buttons
**Learning:** Using conditional text (like swapping "Submit" with "Loading...") inside buttons causes layout shifts, width changes, and poor visual stability during asynchronous operations. In RTL layouts (like Arabic), appending elements correctly inside flex row containers requires specific spacing logic.
**Action:** Always prefer using an `isLoading` prop on a Button component to consistently render a spinner alongside the label without shifting layout, automatically handling both `aria-disabled` / `disabled` states and correct `gap` spacing across languages.
