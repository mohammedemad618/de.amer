## 2025-02-24 - [Standardizing Async Interactions in RTL]
**Learning:** Manual text changes for loading states (e.g., "Login" -> "Logging in...") cause layout shifts and are inconsistent, especially in RTL interfaces where text length varies significantly.
**Action:** Use a standardized `isLoading` prop on Button components that disables the button and injects a spinner using logical properties (`me-2`) to ensure correct spacing in both LTR and RTL contexts without changing the button width drastically.
