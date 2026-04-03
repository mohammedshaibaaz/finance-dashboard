import { useState } from "react";

function TransactionTable({
  transactions,
  setTransactions,
  role,
  search,
  setSearch
}) {
  const [newTx, setNewTx] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense"
  });

  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const addTransaction = () => {
    if (!newTx.date || !newTx.amount || !newTx.category) return;

    const newItem = {
      ...newTx,
      id: Date.now(),
      amount: Number(newTx.amount)
    };

    setTransactions([...transactions, newItem]);

    setNewTx({
      date: "",
      amount: "",
      category: "",
      type: "expense"
    });
  };

  return (
    <div className="transactions-section">
      <h2>Transactions</h2>

      <div className="search-container">
        <input
          placeholder="🔍 Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {role === "admin" && (
        <div className="form">
          <input
            type="date"
            value={newTx.date}
            onChange={(e) => setNewTx({ ...newTx, date: e.target.value })}
          />
          <input
            type="number"
            step="100"
            placeholder="Amount"
            value={newTx.amount}
            onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })}
          />
          <input
            placeholder="Category"
            value={newTx.category}
            onChange={(e) => setNewTx({ ...newTx, category: e.target.value })}
          />
          <select
            value={newTx.type}
            onChange={(e) => setNewTx({ ...newTx, type: e.target.value })}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <button onClick={addTransaction}>Add</button>
        </div>
      )}

      <div className="table-wrapper">
        {filtered.length === 0 ? (
          <div className="empty">No transactions found</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td>₹ {t.amount}</td>
                  <td>{t.category}</td>
                  <td>{t.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default TransactionTable;
