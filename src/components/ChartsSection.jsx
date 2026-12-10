import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const COLORS = [
  "#6366f1",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#8b5cf6",
  "#ef4444",
  "#14b8a6",
];

const ChartsSection = ({ transactions }) => {
  // 1. Pie Chart Data: Expenses by Category
  const expenses = transactions.filter((t) => t.type === "expense");
  const categoryMap = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
    return acc;
  }, {});

  const pieData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  // 2. Bar Chart Data: Income vs Expense
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const totalExpense = expenses.reduce((sum, t) => sum + Number(t.amount), 0);

  const barData = [
    { name: "Income", amount: totalIncome },
    { name: "Expense", amount: totalExpense },
  ];

  // 3. Line Chart Data: Per-Day Expenses Trend
  const dailyMap = expenses.reduce((acc, curr) => {
    acc[curr.date] = (acc[curr.date] || 0) + Number(curr.amount);
    return acc;
  }, {});

  const lineData = Object.keys(dailyMap)
    .sort() // Sort chronologically by YYYY-MM-DD
    .map((date) => ({
      date: date.slice(5), // Show MM-DD
      expense: dailyMap[date],
    }));

  return (
    <section className="charts-grid">
      {/* Pie Chart */}
      <div className="card chart-card">
        <h3>Expenses by Category</h3>
        {pieData.length > 0 ? (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {pieData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="chart-empty">No expense data for this month.</p>
        )}
      </div>

      {/* Bar Chart */}
      <div className="card chart-card">
        <h3>Income vs Expense</h3>
        {totalIncome > 0 || totalExpense > 0 ? (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
              <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                <Cell fill="#10b981" />
                <Cell fill="#ef4444" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="chart-empty">No transactions for this month.</p>
        )}
      </div>

      {/* Line Chart */}
      <div className="card chart-card full-width">
        <h3>Daily Expenses Trend</h3>
        {lineData.length > 0 ? (
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
              <Legend />
              <Line
                type="monotone"
                dataKey="expense"
                name="Daily Expense (₹)"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="chart-empty">No daily expense trends to display.</p>
        )}
      </div>
    </section>
  );
};

export default ChartsSection;