# Palette UX/Accessibility Journal

## 2024-05-15 - Use Loading Spinners instead of Swapping Button Text
**Learning:** Changing button text during asynchronous operations (e.g., from "Submit" to "Loading...") can cause the button width to change, creating an abrupt layout shift and a jarring UX.
**Action:** Always prefer using an `isLoading` prop on buttons to conditionally render a loading spinner alongside the static text (or replacing an icon) rather than changing the text itself. This ensures the visual footprint remains stable.
