import React from "react";
import { Download, Wallet } from "lucide-react";

const Header = ({ selectedMonth, setSelectedMonth, onExport }) => {
  return (
    <header className="app-header">
      <div className="logo">
        <Wallet size={28} className="logo-icon" />
        <h1>ExpenseTracker</h1>
      </div>

      <div className="header-actions">
        <div className="month-picker">
          <label htmlFor="month-select">Month:</label>
          <input
            id="month-select"
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          />
        </div>

        <button className="btn btn-export" onClick={onExport}>
          <Download size={16} />
          <span>Export CSV</span>
        </button>
      </div>
    </header>
  );
};

export default Header;