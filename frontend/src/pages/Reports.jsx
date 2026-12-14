import { useState } from 'react';
import ReportChart from '../components/ReportChart';

/**
 * Analytics page (`/reports`).
 * Defines: Expense vs Income tab state and renders components/ReportChart.jsx.
 */
export default function Reports() {
  const [reportType, setReportType] = useState('Expense');

  return (
    <div className="container page-wrapper">
      <div className="section-header">
        <h2>📊 Financial Reports</h2>
        <div className="tab-group">
          <button
            className={`tab-btn ${reportType === 'Expense' ? 'active' : ''}`}
            onClick={() => setReportType('Expense')}
          >
            📉 Expenses
          </button>
          <button
            className={`tab-btn ${reportType === 'Income' ? 'active' : ''}`}
            onClick={() => setReportType('Income')}
          >
            📈 Income
          </button>
        </div>
      </div>

      <ReportChart type={reportType} />
    </div>
  );
}
