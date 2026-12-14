import { useState, useCallback } from 'react';
import Dashboard from '../components/Dashboard';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import { transactionAPI } from '../services/api';

/**
 * Main workspace page (`/`).
 * Defines: refreshKey state to sync Dashboard & TransactionList after CRUD, plus edit modal state.
 * Renders: components/Dashboard.jsx, components/TransactionForm.jsx, components/TransactionList.jsx.
 */
export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const triggerRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  const handleAddTransaction = async (data) => {
    await transactionAPI.create(data);
    triggerRefresh();
  };

  const handleEditTransaction = async (data) => {
    await transactionAPI.update(editingTransaction.id, data);
    setEditingTransaction(null);
    triggerRefresh();
  };

  return (
    <div className="container page-wrapper">
      {/* Dashboard */}
      <Dashboard refreshKey={refreshKey} />

      {/* Add Transaction Form */}
      <div style={{ marginTop: '28px' }}>
        <TransactionForm onSubmit={handleAddTransaction} />
      </div>

      {/* Transaction List */}
      <div style={{ marginTop: '28px' }}>
        <TransactionList
          refreshKey={refreshKey}
          onEdit={(t) => setEditingTransaction(t)}
          onRefresh={triggerRefresh}
        />
      </div>

      {/* Edit Modal */}
      {editingTransaction && (
        <TransactionForm
          editData={editingTransaction}
          onSubmit={handleEditTransaction}
          onClose={() => setEditingTransaction(null)}
        />
      )}
    </div>
  );
}
