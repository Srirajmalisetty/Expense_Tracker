import { useState, useEffect } from 'react';

const EXPENSE_CATEGORIES = ['Food', 'Travel', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other'];
const INCOME_CATEGORIES = ['Salary', 'Investment', 'Freelance', 'Other'];
const todayLocal = () => new Date().toLocaleDateString('en-CA');

/**
 * Add / Edit transaction form (renders inline on Home or as a modal when `editData` is provided).
 * Defines: form state, client-side validation, and submit handler passed from pages/Home.jsx.
 */
export default function TransactionForm({ onSubmit, editData, onClose }) {
  const [form, setForm] = useState({
    type: 'Expense',
    amount: '',
    category: '',
    date: todayLocal(),
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editData) {
      setForm({
        type: editData.type,
        amount: editData.amount.toString(),
        category: editData.category,
        date: editData.date,
        description: editData.description || '',
      });
    }
  }, [editData]);

  const categories = form.type === 'Income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const validate = () => {
    const errs = {};
    if (!form.type) errs.type = 'Please select a type';
    if (!form.amount || parseFloat(form.amount) <= 0) errs.amount = 'Please enter a valid amount';
    if (!form.category) errs.category = 'Please pick a category';
    if (!form.date) errs.date = 'Please select a date';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      // Reset category when type changes
      if (name === 'type') updated.category = '';
      return updated;
    });
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        amount: parseFloat(form.amount),
      });
      if (!editData) {
        setForm({ type: 'Expense', amount: '', category: '', date: todayLocal(), description: '' });
      }
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.errors || 'Something went wrong';
      setErrors({ submit: typeof msg === 'string' ? msg : JSON.stringify(msg) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={editData ? 'modal-overlay' : ''} onClick={editData ? (e) => e.target === e.currentTarget && onClose() : undefined}>
      <div className={editData ? 'modal-content' : 'card'} style={{ animationDelay: '0.1s' }}>
        {editData && (
          <div className="modal-header">
            <h2>✏️ Edit Transaction</h2>
            <button className="btn btn-ghost btn-icon" onClick={onClose}>✕</button>
          </div>
        )}

        {!editData && (
          <div className="section-header" style={{ marginBottom: '20px' }}>
            <h2>➕ Add Transaction</h2>
          </div>
        )}

        {errors.submit && (
          <div className="auth-alert error">{errors.submit}</div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Type Toggle */}
          <div className="form-group">
            <label>Type</label>
            <div className="tab-group">
              <button
                type="button"
                className={`tab-btn ${form.type === 'Expense' ? 'active' : ''}`}
                onClick={() => handleChange({ target: { name: 'type', value: 'Expense' } })}
              >
                📉 Expense
              </button>
              <button
                type="button"
                className={`tab-btn ${form.type === 'Income' ? 'active' : ''}`}
                onClick={() => handleChange({ target: { name: 'type', value: 'Income' } })}
              >
                📈 Income
              </button>
            </div>
          </div>

          <div className="form-row">
            {/* Amount */}
            <div className="form-group">
              <label>Amount (₹)</label>
              <input
                type="number"
                name="amount"
                className="form-control"
                placeholder="e.g. 5000"
                value={form.amount}
                onChange={handleChange}
                min="0"
                step="0.01"
              />
              {errors.amount && <div className="form-error">{errors.amount}</div>}
            </div>

            {/* Category */}
            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                className="form-control"
                value={form.category}
                onChange={handleChange}
              >
                <option value="">Select category...</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <div className="form-error">{errors.category}</div>}
            </div>
          </div>

          <div className="form-row">
            {/* Date */}
            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                name="date"
                className="form-control"
                value={form.date}
                onChange={handleChange}
              />
              {errors.date && <div className="form-error">{errors.date}</div>}
            </div>

            {/* Description */}
            <div className="form-group">
              <label>Description (optional)</label>
              <input
                type="text"
                name="description"
                className="form-control"
                placeholder="e.g. Lunch with friends"
                value={form.description}
                onChange={handleChange}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
            disabled={submitting}
          >
            {submitting ? '⏳ Saving...' : editData ? '💾 Update Transaction' : '✨ Add Transaction'}
          </button>
        </form>
      </div>
    </div>
  );
}
