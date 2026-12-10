export const exportTransactionsToCSV = (transactions) => {
  if (!transactions || transactions.length === 0) {
    alert("No transactions available to export.");
    return;
  }

  const headers = ["ID", "Title", "Amount", "Type", "Category", "Date"];
  const rows = transactions.map((t) => [
    t.id,
    `"${t.title.replace(/"/g, '""')}"`, // Escape quotes in title
    t.amount,
    t.type,
    t.category,
    t.date,
  ]);

  const csvContent =
    "data:text/csv;charset=utf-8," +
    [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute(
    "download",
    `expense_tracker_${new Date().toISOString().split("T")[0]}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};