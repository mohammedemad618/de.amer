## 2024-05-23 - Button Loading States and Layout Shifts
**Learning:** Conditionally changing button text (e.g., from 'Submit' to 'Loading...') causes layout shifts and width changes that are jarring to users.
**Action:** Use an explicit `isLoading` prop on the Button component that renders an inline spinner next to the original text, preventing width recalculations and keeping the visual structure stable. Additionally, use `opacity-70` instead of `opacity-50` for disabled/loading buttons to improve text contrast and readability while still conveying the inactive state.
