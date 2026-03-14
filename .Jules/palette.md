## 2024-03-14 - Add loading states to authentication buttons
**Learning:** Adding an inline SVG spinner directly into the `Button` component with an `isLoading` prop prevents layout shifts and improves perceived performance, especially important for authentication forms. Keeping the disabled opacity slightly higher (70% instead of 50%) improves readability while still conveying the disabled state.
**Action:** When creating form submit buttons, always consider adding an `isLoading` state that provides visual feedback, and test the contrast of disabled elements to maintain accessibility.
