## 2024-06-26 - Accessible Custom File Upload Components
**Learning:** Custom file upload components built with generic elements like `div` or `Card` and an `onClick` handler fail to provide keyboard accessibility out-of-the-box, unlike native buttons or inputs.
**Action:** When creating custom file upload zones that trigger hidden file inputs, explicitly include `role="button"`, `tabIndex={0}`, proper `onKeyDown` handlers (listening for 'Enter' or 'Space' and preventing default scrolling), and a clear `focus-visible` state.
