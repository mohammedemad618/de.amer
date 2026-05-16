## 2024-05-24 - Grouped Toggle Buttons Accessibility
**Learning:** The memory mentions: 'When implementing grouped toggle buttons (e.g., view mode switches), wrap them in a container with role=\'group\' and an appropriate aria-label to provide semantic context and relationships for assistive technologies.'
**Action:** Add role='group', aria-label='طريقة العرض', and aria-pressed attributes to the grid/list view mode toggle in src/components/admin/settings-client.tsx.
