/**
 * Category styling registry and badge component.
 * Defines: icon, foreground color, and pastel background for each transaction category.
 * Used by: components/TransactionList.jsx (via getCategoryConfig).
 */
const CATEGORY_CONFIG = {
  Food:          { icon: '🍔', color: '#ffb347', bg: '#fff5e6' },
  Travel:        { icon: '✈️', color: '#87ceeb', bg: '#e8f4f8' },
  Shopping:      { icon: '🛍️', color: '#dda0dd', bg: '#f8eef8' },
  Bills:         { icon: '📄', color: '#f0e68c', bg: '#fefce8' },
  Health:        { icon: '💊', color: '#98fb98', bg: '#eefbee' },
  Entertainment: { icon: '🎬', color: '#ff9999', bg: '#fff0f0' },
  Salary:        { icon: '💼', color: '#7ec8a0', bg: '#e8f8f0' },
  Investment:    { icon: '📈', color: '#87ceeb', bg: '#e8f4f8' },
  Freelance:     { icon: '💻', color: '#c3b1e1', bg: '#f0eaf8' },
  Other:         { icon: '📌', color: '#d3d3d3', bg: '#f5f5f5' },
};

export function getCategoryConfig(category) {
  return CATEGORY_CONFIG[category] || CATEGORY_CONFIG.Other;
}

export default function CategoryBadge({ category }) {
  const config = getCategoryConfig(category);

  return (
    <span
      className="category-badge"
      style={{ background: config.bg, color: config.color }}
    >
      <span>{config.icon}</span>
      {category}
    </span>
  );
}
