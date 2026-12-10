import React from "react";
import { Trash2 } from "lucide-react";

const TransactionList = ({ transactions, onDeleteTransaction }) => {
  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <p>No transactions found for the selected filters.</p>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      {transactions.map((t) => (
        <div key={t.id} className={`transaction-item ${t.type}`}>
          <div className="tx-details">
            <h4>{t.title}</h4>
            <div className="tx-meta">
              <span className="badge">{t.category}</span>
              <span className="date">{t.date}</span>
            </div>
          </div>

          <div className="tx-actions">
            <span className={`tx-amount ${t.type}`}>
              {t.type === "income" ? "+" : "-"}₹{Number(t.amount).toFixed(2)}
            </span>
            <button
              className="btn-delete"
              onClick={() => onDeleteTransaction(t.id)}
              title="Delete Transaction"
              aria-label={`Delete ${t.title}`}
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;