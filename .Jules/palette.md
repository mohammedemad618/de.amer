
## 2024-05-14 - Button Loading States
**Learning:** Conditionally changing button text (e.g., from "Submit" to "Loading...") during async operations causes undesirable layout shifts, as the button width changes dynamically depending on the text length.
**Action:** Implemented a reusable `isLoading` prop on the core `Button` component that prepends a visually consistent spinner while keeping the original text and button dimensions intact.
