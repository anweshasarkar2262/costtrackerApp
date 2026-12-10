import React, { useState, useEffect, useMemo } from "react";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import FilterBar from "./components/FilterBar";
import TransactionList from "./components/TransactionList";
import ChartsSection from "./components/ChartsSection";
import { exportTransactionsToCSV } from "./utils/exportCsv";
import "./App.css";

const STORAGE_KEY = "expense_tracker_transactions_v1";

function App() {
  // Load initial state from localStorage
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Failed to load from localStorage:", error);
      return [];
    }
  });

  // Default to current YYYY-MM
  const [selectedMonth, setSelectedMonth] = useState(() =>
    new Date().toISOString().slice(0, 7)
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("All");

  // Sync changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch (error) {
      console.error("Failed to save to localStorage:", error);
    }
  }, [transactions]);

  const handleAddTransaction = (newTx) => {
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // 1. Filter by selected month (powers Summary Cards & Charts)
  const monthlyTransactions = useMemo(() => {
    return transactions.filter((t) => t.date.startsWith(selectedMonth));
  }, [transactions, selectedMonth]);

  // Extract unique categories present in the selected month
  const availableCategories = useMemo(() => {
    const cats = new Set(monthlyTransactions.map((t) => t.category));
    return Array.from(cats);
  }, [monthlyTransactions]);

  // 2. Apply Search, Type, and Category filters (powers Transaction List & CSV Export)
  const filteredTransactions = useMemo(() => {
    return monthlyTransactions
      .filter((t) => {
        const matchesSearch = t.title
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
        const matchesType = filterType === "all" || t.type === filterType;
        const matchesCategory =
          filterCategory === "All" || t.category === filterCategory;
        return matchesSearch && matchesType && matchesCategory;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [monthlyTransactions, searchQuery, filterType, filterCategory]);

  return (
    <div className="app-container">
      <Header
        selectedMonth={selectedMonth}
        setSelectedMonth={(month) => {
          setSelectedMonth(month);
          setFilterCategory("All");
        }}
        onExport={() => exportTransactionsToCSV(filteredTransactions)}
      />

      <main className="main-content">
        <SummaryCards transactions={monthlyTransactions} />

        <div className="dashboard-layout">
          <aside className="sidebar">
            <TransactionForm onAddTransaction={handleAddTransaction} />
          </aside>

          <section className="content-area">
            <ChartsSection transactions={monthlyTransactions} />

            <div className="card transactions-panel">
              <h3>Transaction History ({selectedMonth})</h3>
              <FilterBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                filterType={filterType}
                setFilterType={setFilterType}
                filterCategory={filterCategory}
                setFilterCategory={setFilterCategory}
                availableCategories={availableCategories}
              />
              <TransactionList
                transactions={filteredTransactions}
                onDeleteTransaction={handleDeleteTransaction}
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;