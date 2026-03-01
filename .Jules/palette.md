# Palette's UX Journal

## 2024-05-18 - Initial Observations
**Learning:** Found a few places where accessibility and micro-interactions can be improved, specifically in the `LoginForm` and `RegisterForm`.
**Action:** Let's focus on adding a `PasswordInput` component or improving the form validation states today.

## 2024-05-18 - Interactive Elements in Labels
**Learning:** Nesting interactive elements (like a password visibility toggle button) inside a `<label>` element violates HTML content models and causes accessibility issues, as screen readers can be confused by the label context wrapping a button. Additionally, the standard input padding (`px-4`) isn't sufficient when an icon is positioned absolutely inside the input container; it requires logical padding (`pe-10`) to prevent text from overlapping the icon in RTL layouts.
**Action:** Always separate `<label>` and `<input>` using the `htmlFor` and `id` attributes when building complex input components. Utilize logical padding properties (`pe-10` instead of `pr-10`) for spacing around end-aligned icons to ensure seamless RTL support.
