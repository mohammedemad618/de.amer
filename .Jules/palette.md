## 2025-05-23 - Form Inputs Must Use forwardRef
**Learning:** The `Input` component was a functional component without `forwardRef`. This silently breaks `react-hook-form` features like focusing on the input when validation fails, because the `ref` is not attached to the DOM node.
**Action:** Always ensure base UI components wrapping native inputs use `React.forwardRef` and pass the `ref` to the underlying element.

## 2025-05-23 - Interactive Elements Inside Labels
**Learning:** Nesting interactive elements (like a password toggle button) inside a `<label>` element violates HTML content models and causes accessibility issues (the button becomes part of the label for the input).
**Action:** Un-nest inputs from labels. Use `<label htmlFor="id">` and `<Input id="id">` instead of wrapping, especially for complex inputs like `PasswordInput`.
