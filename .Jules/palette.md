## 2024-05-23 - Interactive Visualization Accessibility
**Learning:** Interactive data visualizations (like Confusion Matrix cells) are often implemented as clickable `div`s, which excludes keyboard and screen reader users.
**Action:** Always wrap interactive data points in `button` elements with descriptive `aria-label`s, even if they are part of a complex grid or chart layout.
