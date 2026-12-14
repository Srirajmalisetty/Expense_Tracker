import { useEffect, useState } from 'react';
import { transactionAPI } from '../services/api';
import { getCategoryConfig } from './CategoryBadge';

const ALL_CATEGORIES = ['Food', 'Travel', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Salary', 'Investment', 'Freelance', 'Other'];

/**
 * Filterable list of user transactions with Edit and Delete actions.
 * Defines: transactions & filter state; calls services/api.js (transactionAPI.getAll / delete).
 */
export default function TransactionList({ refreshKey, onEdit, onRefresh }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: '', startDate: '', endDate: '' });

  useEffect(() => {
    const loadTransactions = async () => {
      setLoading(true);
      try {
        const params = {};
        if (filters.category) params.category = filters.category;
        if (filters.startDate) params.startDate = filters.startDate;
        if (filters.endDate) params.endDate = filters.endDate;

        const res = await transactionAPI.getAll(params);
        setTransactions(res.data);
      } catch (err) {
        console.error('Failed to load transactions', err);
      } finally {
        setLoading(false);
      }
    };
    loadTransactions();
  }, [refreshKey, filters]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this transaction?')) return;
    try {
      await transactionAPI.delete(id);
      onRefresh();
    } catch (err) {
      console.error('Failed to delete', err);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({ category: '', startDate: '', endDate: '' });
  };

  const formatCurrency = (val) => '₹' + Number(val).toLocaleString('en-IN');

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const hasActiveFilters = filters.category || filters.startDate || filters.endDate;

  return (
    <div className="fade-in-up" style={{ animationDelay: '0.2s' }}>
      <div className="section-header">
        <h2>📋 Transactions</h2>
        {hasActiveFilters && (
          <button className="btn btn-ghost btn-sm" onClick={clearFilters}>
            ✕ Clear filters
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            className="form-control"
            value={filters.category}
            onChange={handleFilterChange}
          >
            <option value="">All categories</option>
            {ALL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>From</label>
          <input
            type="date"
            name="startDate"
            className="form-control"
            value={filters.startDate}
            onChange={handleFilterChange}
          />
        </div>
        <div className="form-group">
          <label>To</label>
          <input
            type="date"
            name="endDate"
            className="form-control"
            value={filters.endDate}
            onChange={handleFilterChange}
          />
        </div>
      </div>

      {/* Transaction List */}
      {loading ? (
        <div className="spinner" />
      ) : transactions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <div className="empty-title">No transactions yet</div>
          <div className="empty-message">
            {hasActiveFilters
              ? "No transactions match your filters. Try adjusting them! 🔍"
              : "Let's add your first one! 🎉"}
          </div>
        </div>
      ) : (
        <div>
          {transactions.map((t) => {
            const config = getCategoryConfig(t.category);
            return (
              <div key={t.id} className="transaction-item">
                <div
                  className="transaction-icon"
                  style={{ background: config.bg }}
                >
                  {config.icon}
                </div>
                <div className="transaction-info">
                  <div className="t-category">{t.category}</div>
                  {t.description && <div className="t-description">{t.description}</div>}
                  <div className="t-date">{formatDate(t.date)}</div>
                </div>
                <div className={`transaction-amount ${t.type.toLowerCase()}`}>
                  {t.type === 'Income' ? '+' : '-'}{formatCurrency(t.amount)}
                </div>
                <div className="transaction-actions">
                  <button
                    className="btn btn-ghost btn-icon"
                    onClick={() => onEdit(t)}
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    className="btn btn-ghost btn-icon"
                    onClick={() => handleDelete(t.id)}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
