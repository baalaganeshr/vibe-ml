## 2024-05-18 - Semantic Elements in Custom Data Visualizations
**Learning:** Custom interactive data visualizations (like a confusion matrix) often use <div> elements for layout convenience, which breaks keyboard navigation and screen reader accessibility.
**Action:** Always replace interactive <div> elements within custom visualizations with semantic <button type="button"> tags, explicitly provide aria-label descriptions for the visual data they represent, and ensure robust focus-visible states.
