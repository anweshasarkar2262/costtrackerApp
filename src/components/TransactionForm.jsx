import React, { useState } from "react";
import { PlusCircle } from "lucide-react";

const EXPENSE_CATEGORIES = [
  "Food & Dining",
  "Transportation",
  "Housing & Rent",
  "Utilities",
  "Entertainment",
  "Healthcare",
  "Shopping",
  "Other",
];

const INCOME_CATEGORIES = ["Salary", "Freelance", "Investments", "Gift", "Other"];

const TransactionForm = ({ onAddTransaction }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(
      newType === "expense" ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || Number(amount) <= 0 || !date) {
      alert("Please enter valid transaction details.");
      return;
    }

    const newTransaction = {
      id: crypto.randomUUID(),
      title: title.trim(),
      amount: parseFloat(amount),
      type,
      category,
      date,
    };

    onAddTransaction(newTransaction);

    // Reset fields
    setTitle("");
    setAmount("");
  };

  const categories =
    type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  return (
    <div className="card form-card">
      <h3>Add Transaction</h3>
      <form onSubmit={handleSubmit} className="transaction-form">
        <div className="type-toggle">
          <button
            type="button"
            className={`toggle-btn ${type === "expense" ? "active-expense" : ""}`}
            onClick={() => handleTypeChange("expense")}
          >
            Expense
          </button>
          <button
            type="button"
            className={`toggle-btn ${type === "income" ? "active-income" : ""}`}
            onClick={() => handleTypeChange("income")}
          >
            Income
          </button>
        </div>

        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            placeholder="e.g., Groceries, Monthly Salary"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          <PlusCircle size={18} />
          <span>Add {type === "expense" ? "Expense" : "Income"}</span>
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;