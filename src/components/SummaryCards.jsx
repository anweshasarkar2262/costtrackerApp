import React from "react";
import { ArrowUpCircle, ArrowDownCircle, Scale } from "lucide-react";

const SummaryCards = ({ transactions }) => {
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  const formatCurrency = (val) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(val);

  return (
    <section className="summary-grid">
      <div className="card summary-card balance">
        <div className="card-info">
          <span className="card-label">Net Balance</span>
          <h2 className={balance >= 0 ? "positive" : "negative"}>
            {formatCurrency(balance)}
          </h2>
        </div>
        <Scale size={32} className="card-icon blue" />
      </div>

      <div className="card summary-card income">
        <div className="card-info">
          <span className="card-label">Monthly Income</span>
          <h2 className="positive">{formatCurrency(totalIncome)}</h2>
        </div>
        <ArrowUpCircle size={32} className="card-icon green" />
      </div>

      <div className="card summary-card expense">
        <div className="card-info">
          <span className="card-label">Monthly Expense</span>
          <h2 className="negative">{formatCurrency(totalExpense)}</h2>
        </div>
        <ArrowDownCircle size={32} className="card-icon red" />
      </div>
    </section>
  );
};

export default SummaryCards;