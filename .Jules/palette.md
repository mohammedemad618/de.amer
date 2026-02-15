## 2024-05-21 - Standardizing Loading States
**Learning:** Several components (`LogoutButton`, `LoginPage`) manually implemented loading states by changing button text, leading to inconsistent UI and potential accessibility gaps (loss of button width context).
**Action:** Always check base UI components like `Button` for built-in `isLoading` props before implementing custom loading logic in features.
