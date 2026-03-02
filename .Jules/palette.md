## 2024-05-15 - Consistent Button Loading States
**Learning:** Swapping text in buttons during loading states (e.g., "Login" -> "Logging in...") causes layout shift and inconsistent widths, negatively impacting UX.
**Action:** Use an explicit `isLoading` prop on Button components that renders a spinner without removing the original text, ensuring visual stability.
