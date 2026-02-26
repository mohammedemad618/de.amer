## 2024-05-22 - Radix Slot and RTL Flex Direction
**Learning:** Radix UI's Slot component cannot handle multiple children, so auxiliary elements (like Spinner) must not be rendered inside a Button when asChild is true. Additionally, in RTL layouts (tailwindcss-rtl), flex-row items render right-to-left visually (starting from the right), affecting icon placement relative to text.
**Action:** Check asChild prop before injecting additional elements into polymorphic components. Use gap utilities or logical margins (me/ms) to handle spacing direction-agnostically.
