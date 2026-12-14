import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  Filler,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { reportAPI } from '../services/api';

ChartJS.register(
  ArcElement, BarElement, CategoryScale, LinearScale,
  Tooltip, Legend, LineElement, PointElement, Filler
);

const CATEGORY_COLORS = {
  Food: '#ffb347',
  Travel: '#87ceeb',
  Shopping: '#dda0dd',
  Bills: '#f0e68c',
  Health: '#98fb98',
  Entertainment: '#ff9999',
  Salary: '#7ec8a0',
  Investment: '#87ceeb',
  Freelance: '#c3b1e1',
  Other: '#d3d3d3',
};

/**
 * Interactive Chart.js analytics view (Pie chart by category + Bar chart by month).
 * Defines: categoryData and monthlyData fetched from services/api.js (reportAPI).
 */
export default function ReportChart({ type = 'Expense' }) {
  const [categoryData, setCategoryData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReports = async () => {
      setLoading(true);
      try {
        const [catRes, monthRes] = await Promise.all([
          reportAPI.getCategory(type),
          reportAPI.getMonthly(),
        ]);
        setCategoryData(catRes.data);
        setMonthlyData(monthRes.data);
      } catch (err) {
        console.error('Failed to load reports', err);
      } finally {
        setLoading(false);
      }
    };
    loadReports();
  }, [type]);

  if (loading) return <div className="spinner" />;

  // --- Pie Chart Data ---
  const pieData = {
    labels: categoryData.map((c) => c.category),
    datasets: [
      {
        data: categoryData.map((c) => c.amount),
        backgroundColor: categoryData.map(
          (c) => CATEGORY_COLORS[c.category] || '#d3d3d3'
        ),
        borderWidth: 2,
        borderColor: '#ffffff',
        hoverOffset: 8,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 10,
          font: { family: "'Quicksand', sans-serif", size: 12, weight: '600' },
        },
      },
      tooltip: {
        backgroundColor: '#3d3654',
        titleFont: { family: "'Quicksand', sans-serif", weight: '600' },
        bodyFont: { family: "'Poppins', sans-serif" },
        padding: 12,
        cornerRadius: 12,
        callbacks: {
          label: (ctx) => {
            const val = ctx.parsed;
            const pct = categoryData[ctx.dataIndex]?.percentage || 0;
            return ` ₹${val.toLocaleString('en-IN')} (${pct}%)`;
          },
        },
      },
    },
  };

  // --- Bar Chart Data ---
  const barData = {
    labels: monthlyData.map((m) => m.monthName),
    datasets: [
      {
        label: 'Income',
        data: monthlyData.map((m) => m.income),
        backgroundColor: 'rgba(126, 200, 160, 0.7)',
        borderColor: '#7ec8a0',
        borderWidth: 2,
        borderRadius: 8,
        barPercentage: 0.7,
      },
      {
        label: 'Expense',
        data: monthlyData.map((m) => m.expense),
        backgroundColor: 'rgba(232, 144, 126, 0.7)',
        borderColor: '#e8907e',
        borderWidth: 2,
        borderRadius: 8,
        barPercentage: 0.7,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          font: { family: "'Quicksand', sans-serif", size: 11, weight: '600' },
        },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.04)' },
        ticks: {
          font: { family: "'Poppins', sans-serif", size: 11 },
          callback: (val) => '₹' + val.toLocaleString('en-IN'),
        },
      },
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 10,
          font: { family: "'Quicksand', sans-serif", size: 12, weight: '600' },
        },
      },
      tooltip: {
        backgroundColor: '#3d3654',
        titleFont: { family: "'Quicksand', sans-serif", weight: '600' },
        bodyFont: { family: "'Poppins', sans-serif" },
        padding: 12,
        cornerRadius: 12,
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: ₹${ctx.parsed.y.toLocaleString('en-IN')}`,
        },
      },
    },
  };

  return (
    <div className="charts-grid fade-in-up">
      {/* Pie Chart — Category Breakdown */}
      <div className="chart-card">
        <h3>🥧 {type} by Category</h3>
        {categoryData.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <div className="empty-message">No {type.toLowerCase()} data yet</div>
          </div>
        ) : (
          <Pie data={pieData} options={pieOptions} />
        )}
      </div>

      {/* Bar Chart — Monthly Trends */}
      <div className="chart-card">
        <h3>📊 Monthly Trends</h3>
        {monthlyData.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📈</div>
            <div className="empty-message">Add transactions to see trends</div>
          </div>
        ) : (
          <Bar data={barData} options={barOptions} />
        )}
      </div>
    </div>
  );
}
