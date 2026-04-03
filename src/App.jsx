import { useState, useEffect } from "react";
import { transactions as initialData } from "./data/mockData";
import SummaryCard from "./components/SummaryCard";
import TransactionTable from "./components/TransactionTable";
import Charts from "./components/Charts";
import BalanceChart from "./components/BalanceChart";
import RoleSwitcher from "./components/RoleSwitcher";
import Insights from "./components/Insights";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");

  // load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("transactions");
    if (stored) {
      setTransactions(JSON.parse(stored));
    } else {
      setTransactions(initialData);
    }
  }, []);

  // save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="container">
      <h1>Finance Dashboard</h1>

      <RoleSwitcher role={role} setRole={setRole} />

      <div className="cards">
        <SummaryCard title="Balance" value={balance} />
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expenses" value={expense} />
      </div>

      <Charts transactions={transactions} />

      <BalanceChart transactions={transactions} />

      <TransactionTable
        transactions={transactions}
        setTransactions={setTransactions}
        role={role}
        search={search}
        setSearch={setSearch}
      />

      <Insights transactions={transactions} />
    </div>
  );
}

export default App;
