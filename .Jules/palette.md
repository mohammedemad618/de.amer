## 2024-05-23 - Radix UI Slot Limitations
**Learning:** When using Radix UI's `Slot` component (via `asChild` prop), you cannot inject auxiliary elements (like a loading spinner) alongside the children because `Slot` expects a single child to merge props onto. This creates a constraint where `asChild` components cannot easily have injected loading states.
**Action:** For components using `asChild`, avoid injecting extra elements. Instead, the consumer must handle the loading state within the child component or avoid using `asChild` if the loading state is needed directly on the wrapper.
