## 2024-05-15 - Created Palette Journal
**Learning:** Initialize the file.
**Action:** Keep track of UX and a11y learnings here.

## 2025-03-02 - Added isLoading to Button component
**Learning:** Conditionally rendering string text for loading states creates awkward layout shifts. Radix UI Slot `asChild` cannot have auxiliary children (like a spinner). Finally, RTL layouts need `me-2` (margin inline end) spacing for components aligned next to text.
**Action:** Created `isLoading` property on standard `Button` UI component to gracefully inject an animating SVG. Will continue to apply this prop to forms requiring asynchronous logic instead of modifying string properties.
