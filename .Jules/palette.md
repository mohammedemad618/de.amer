
## 2024-05-19 - Password Visibility Toggle Content Model
**Learning:** In order to add an interactive eye icon inside a password input wrapper without violating the HTML content model, we must avoid wrapping the entire `PasswordInput` inside a `<label>`. The label must be cleanly separated and associated using `htmlFor` matching the inner input's `id`.
**Action:** When creating composite components that include interactive buttons (like password toggles, clear buttons, search buttons), always separate labels from the component using `htmlFor` instead of nesting.
