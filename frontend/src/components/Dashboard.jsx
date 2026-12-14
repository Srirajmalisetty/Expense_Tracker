import { useEffect, useState } from 'react';
import { transactionAPI } from '../services/api';

/**
 * Wallet summary cards (Balance, Total Income, Total Expenses).
 * Defines: summary state fetched from services/api.js (transactionAPI.getSummary) whenever refreshKey changes.
 */
export default function Dashboard({ refreshKey }) {
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSummary();
  }, [refreshKey]);

  const loadSummary = async () => {
    try {
      const res = await transactionAPI.getSummary();
      setSummary(res.data);
    } catch (err) {
      console.error('Failed to load summary', err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (val) => {
    return '₹' + Number(val || 0).toLocaleString('en-IN');
  };

  const getBalanceMessage = () => {
    const b = summary.balance || 0;
    if (b > 20000) return `You saved ${formatCurrency(b)} this month! 🎉 Keep it up!`;
    if (b > 5000) return `Good going! You have ${formatCurrency(b)} saved 💪`;
    if (b > 0) return `You're in the green with ${formatCurrency(b)} 🌿`;
    if (b === 0) return `Perfectly balanced, as all things should be ⚖️`;
    return `You're over budget by ${formatCurrency(Math.abs(b))} — let's tighten up! 🤔`;
  };

  if (loading) return <div className="spinner" />;

  return (
    <div className="fade-in-up">
      {/* Wallet Balance Card */}
      <div className="wallet-card">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div className="wallet-label">💳 Your Balance</div>
            <div className="wallet-amount">{formatCurrency(summary.balance)}</div>
            <div className="wallet-message">{getBalanceMessage()}</div>
          </div>
          <div className="wallet-emoji">🏦</div>
        </div>
      </div>

      {/* Income / Expense Summary */}
      <div className="summary-row">
        <div className="summary-card income">
          <div className="summary-icon">📈</div>
          <div className="summary-label">Total Income</div>
          <div className="summary-amount">{formatCurrency(summary.totalIncome)}</div>
        </div>
        <div className="summary-card expense">
          <div className="summary-icon">📉</div>
          <div className="summary-label">Total Expenses</div>
          <div className="summary-amount">{formatCurrency(summary.totalExpense)}</div>
        </div>
      </div>
    </div>
  );
}
